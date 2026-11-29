import fs from "node:fs";
import { createRequire } from "node:module";
import { get_encoding } from "tiktoken";

const require = createRequire(import.meta.url);

/** The six vocabularies the visualizer supports. */
export const SUPPORTED_ENCODINGS = [
  "o200k_base",
  "cl100k_base",
  "p50k_base",
  "p50k_edit",
  "r50k_base",
  "gpt2",
];

/** Human readable notes about which models use which vocabulary. */
export const ENCODING_INFO = {
  o200k_base: {
    label: "o200k_base",
    usedBy: "GPT-4o, GPT-4.1, o1, o3, o4-mini, GPT-4.5, GPT-5",
    vocabSize: 199_998,
  },
  cl100k_base: {
    label: "cl100k_base",
    usedBy: "GPT-4 / GPT-4 Turbo, GPT-3.5-turbo, text-embedding-3",
    vocabSize: 100_256,
  },
  p50k_base: {
    label: "p50k_base",
    usedBy: "Codex, older GPT-3 models (text-davinci-003)",
    vocabSize: 50_256,
  },
  p50k_edit: {
    label: "p50k_edit",
    usedBy: "text-davinci-edit-001",
    vocabSize: 50_256,
  },
  r50k_base: {
    label: "r50k_base",
    usedBy: "GPT-3 (davinci, curie, babbage, ada)",
    vocabSize: 50_256,
  },
  gpt2: {
    label: "gpt2",
    usedBy: "GPT-2 / BERT era tokenizers",
    vocabSize: 50_257,
  },
};

/** Turns a byte array into a string usable as a Map key (1 char per byte). */
function bytesKey(bytes) {
  let key = "";
  for (const b of bytes) key += String.fromCharCode(b);
  return key;
}

function hexOf(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(" ");
}

/**
 * Decodes bytes for display. A token can legally end inside a multi-byte
 * UTF-8 character, so its bytes are not always valid text. We try a strict
 * decode first and fall back to a byte-accurate `\xNN` form when that fails,
 * so nothing is silently lost.
 */
export function decodeBytes(bytes) {
  const arr = Array.from(bytes);
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(arr));
    return { text, valid: true };
  } catch {
    let out = "";
    for (const b of arr) {
      if (b === 0x20 || (b >= 0x21 && b <= 0x7e)) {
        out += String.fromCharCode(b);
      } else {
        out += "\\x" + b.toString(16).padStart(2, "0");
      }
    }
    return { text: out, valid: false };
  }
}

/**
 * Splits a regex pattern on its top-level `|` (ignoring `|` nested inside
 * groups or character classes) so we can label each pre-token with the
 * alternative that matched it.
 */
export function splitTopLevelAlternatives(pattern) {
  const parts = [];
  let depth = 0;
  let inClass = false;
  let current = "";
  for (let i = 0; i < pattern.length; i++) {
    const ch = pattern[i];
    if (ch === "\\") {
      current += ch + (pattern[i + 1] ?? "");
      i++;
      continue;
    }
    if (inClass) {
      if (ch === "]") inClass = false;
    } else if (ch === "[") {
      inClass = true;
    } else if (ch === "(") {
      depth++;
    } else if (ch === ")") {
      depth--;
    } else if (ch === "|" && depth === 0) {
      parts.push(current);
      current = "";
      continue;
    }
    current += ch;
  }
  parts.push(current);
  return parts;
}

/**
 * Works out what a single alternative of the pre-tokeniser regex does.
 *
 * The order of the alternatives differs between vocabularies (cl100k starts
 * with a contraction branch, o200k folds contractions into its word branches),
 * so the label has to be derived from the pattern itself, never from its index.
 */
export function classifyBranch(pattern) {
  if (/^\(\?i:'/.test(pattern)) return "contraction";
  if (/^\\p\{N\}\{1,3\}$/.test(pattern)) return "number";
  if (pattern.includes("[^\\s\\p{L}\\p{N}]")) return "punctuation";
  if (pattern.includes("\\s*[\\r\\n]")) return "newlines";
  if (pattern.includes("(?!\\S)")) return "trailing whitespace";
  if (/^\\s\+$/.test(pattern)) return "whitespace";
  // Some vocabularies (o200k) have two word branches: one for words that must
  // start with a capital letter and one for words that may start lower-case.
  if (pattern.includes("]+[\\p{Ll}")) return "capitalised word";
  if (pattern.includes("\\p{L}")) return "word";
  return "text";
}

/** A short, human explanation for each branch of the tiktoken regex. */
export const BRANCH_EXPLANATIONS = {
  contraction: "A common English contraction ('s, 't, 're …) is kept as one unit.",
  word: "A run of letters, optionally preceded by one non-letter character (usually a space).",
  "capitalised word": "A word that has to start with a capital letter, optionally preceded by one non-letter character.",
  number: "Digits are grouped in blocks of up to three.",
  punctuation: "A run of punctuation/symbols, optionally preceded by a single space.",
  newlines: "Whitespace ending in a line break.",
  "trailing whitespace": "Whitespace at the end of a gap – it is glued to the *next* word.",
  whitespace: "Remaining whitespace.",
};

/**
 * Same pattern, but every alternative wrapped in a capture group so that
 * `matchAll` / `exec` tells us *which* alternative produced each match.
 */
export function buildBranchRegex(pattern) {
  const alternatives = splitTopLevelAlternatives(pattern);
  const annotated = alternatives.map((alt) => `((?:${alt}))`).join("|");
  return new RegExp(annotated, "gu");
}

const encoderCache = new Map();

/**
 * Loads one encoding's vocabulary from tiktoken.
 *
 * Trap: `token_byte_values()` is sorted lexicographically, not by id. We use
 * `decode_single_token_bytes(id)` which *is* indexed by id, so the ranks map
 * (bytes -> id) is correct for every vocabulary.
 */
export function getEncoding(name) {
  if (!SUPPORTED_ENCODINGS.includes(name)) {
    throw new Error(`Unsupported encoding: ${name}`);
  }
  if (encoderCache.has(name)) return encoderCache.get(name);

  const metaPath = require.resolve(`tiktoken/encoders/${name}.json`);
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  const wasm = get_encoding(name);

  const byteValues = wasm.token_byte_values();
  const ranks = new Map();
  for (let id = 0; id < byteValues.length; id++) {
    const bytes = Array.from(wasm.decode_single_token_bytes(id));
    if (bytes.length === 0) continue;
    ranks.set(bytesKey(bytes), id);
  }

  const enc = {
    name,
    patStr: meta.pat_str,
    specialTokens: meta.special_tokens,
    vocabSize: wasm.token_byte_values().length,
    ranks,
    wasm,
    regex: buildBranchRegex(meta.pat_str),
    branches: splitTopLevelAlternatives(meta.pat_str),
  };
  enc.branchLabels = enc.branches.map(classifyBranch);

  encoderCache.set(name, enc);
  return enc;
}

/**
 * Splits text with the vocabulary's pre-tokenizer pattern and records which
 * branch matched each piece, along with character offsets.
 */
export function preTokenize(text, enc) {
  const pieces = [];
  let match;
  let charOffset = 0;
  enc.regex.lastIndex = 0;

  while ((match = enc.regex.exec(text)) !== null) {
    const raw = match[0];
    let branch = 0;
    for (let g = 1; g < match.length; g++) {
      if (match[g] !== undefined) {
        branch = g - 1;
        break;
      }
    }
    pieces.push({
      text: raw,
      start: charOffset,
      end: charOffset + raw.length,
      branch,
      branchLabel: enc.branchLabels[branch] ?? "text",
    });
    charOffset += raw.length;
    if (match[0] === "") enc.regex.lastIndex++; // guard against zero-length matches
  }

  return pieces;
}

/**
 * Greedy BPE exactly as tiktoken does it: repeatedly find the adjacent pair of
 * parts whose concatenation has the lowest vocabulary id (i.e. was learned
 * earliest / is most frequent) and merge it. Leftmost wins on ties.
 */
export function bytePairEncode(bytes, ranks) {
  const n = bytes.length;
  const rounds = [];
  if (n === 0) return { parts: [], rounds };

  // Each part is a [start, length) slice of the original bytes.
  let parts = [];
  for (let i = 0; i < n; i++) parts.push({ start: i, len: 1 });

  for (;;) {
    let bestIndex = -1;
    let bestId = Infinity;

    for (let i = 0; i < parts.length - 1; i++) {
      const a = parts[i];
      const b = parts[i + 1];
      const id = ranks.get(bytesKey(bytes.slice(a.start, a.start + a.len + b.len)));
      if (id !== undefined && id < bestId) {
        bestId = id;
        bestIndex = i;
      }
    }

    if (bestIndex === -1) break; // no pair can be merged any further

    const left = parts[bestIndex];
    const right = parts[bestIndex + 1];
    const merged = { start: left.start, len: left.len + right.len };
    parts.splice(bestIndex, 2, merged);

    rounds.push({
      round: rounds.length + 1,
      left: Array.from(bytes.slice(left.start, left.start + left.len)),
      right: Array.from(bytes.slice(right.start, right.start + right.len)),
      merged: Array.from(bytes.slice(merged.start, merged.start + merged.len)),
      id: bestId,
    });
  }

  return { parts, rounds };
}

function splitOnSpecialTokens(text, specialTokens) {
  const names = Object.keys(specialTokens).sort((a, b) => b.length - a.length);
  const segments = [];
  let buffer = "";
  let i = 0;

  const flush = () => {
    if (buffer) {
      segments.push({ type: "text", text: buffer });
      buffer = "";
    }
  };

  while (i < text.length) {
    let hit = null;
    for (const name of names) {
      if (text.startsWith(name, i)) {
        hit = name;
        break;
      }
    }
    if (hit) {
      flush();
      segments.push({ type: "special", text: hit, id: specialTokens[hit] });
      i += hit.length;
    } else {
      buffer += text[i];
      i++;
    }
  }
  flush();
  return segments;
}

/**
 * Runs the analysis pipeline and returns the pieces, tokens and ids.
 */
export function analyze(text, encodingName, options = {}) {
  const { maxRounds = 24, maxDetailedPieces = 300 } = options;
  const enc = getEncoding(encodingName);
  const segments = splitOnSpecialTokens(text, enc.specialTokens);

  const pieces = [];
  const tokens = [];
  let charCursor = 0;
  let tokenCursor = 0;

  for (const segment of segments) {
    if (segment.type === "special") {
      const bytes = Array.from(new TextEncoder().encode(segment.text));
      tokens.push({
        id: segment.id,
        text: segment.text,
        hex: hexOf(bytes),
        special: true,
        pieceIndex: -1,
        index: tokenCursor++,
      });
      charCursor += segment.text.length;
      continue;
    }

    for (const piece of preTokenize(segment.text, enc)) {
      const bytes = Array.from(new TextEncoder().encode(piece.text));
      const detailed = pieces.length < maxDetailedPieces;
      const { parts, rounds } = bytePairEncode(bytes, enc.ranks);

      const pieceTokenIds = parts.map((part) => {
        const slice = bytes.slice(part.start, part.start + part.len);
        const id = enc.ranks.get(bytesKey(slice));
        const decoded = decodeBytes(slice);
        tokens.push({
          id,
          text: decoded.text,
          hex: hexOf(slice),
          special: false,
          pieceIndex: pieces.length,
          index: tokenCursor++,
        });
        return id;
      });

      pieces.push({
        index: pieces.length,
        text: piece.text,
        start: charCursor + piece.start,
        end: charCursor + piece.end,
        branch: piece.branchLabel,
        byteCount: bytes.length,
        rounds: detailed
          ? rounds.slice(0, maxRounds).map((r) => ({
              round: r.round,
              left: decodeBytes(r.left),
              right: decodeBytes(r.right),
              merged: decodeBytes(r.merged),
              mergedHex: hexOf(r.merged),
              id: r.id,
            }))
          : [],
        roundsTruncated: rounds.length > maxRounds,
        roundsOmitted: !detailed,
        totalRounds: rounds.length,
        tokenIds: pieceTokenIds,
      });
    }

    charCursor += segment.text.length;
  }

  const byteLength = new TextEncoder().encode(text).length;
  const codePoints = [...text].length;

  // Reference encoding straight from the WASM build – used to prove that our
  // re-implementation matches the real thing.
  let reference = null;
  try {
    reference = Array.from(enc.wasm.encode(text, "all", "all"));
  } catch {
    reference = null;
  }
  const ourIds = tokens.map((t) => t.id);
  const matchesReference =
    reference === null ? null : reference.length === ourIds.length && reference.every((v, i) => v === ourIds[i]);

  return {
    encoding: encodingName,
    text,
    patStr: enc.patStr,
    branches: enc.branches.map((alt, i) => ({
      index: i,
      pattern: alt,
      label: enc.branchLabels[i] ?? "text",
      explanation: BRANCH_EXPLANATIONS[enc.branchLabels[i]] ?? "",
    })),
    specialTokens: enc.specialTokens,
    stats: {
      characters: text.length,
      codePoints,
      bytes: byteLength,
      tokens: tokens.length,
      pieces: pieces.length,
      charsPerToken: tokens.length ? +(text.length / tokens.length).toFixed(2) : 0,
      bytesPerToken: tokens.length ? +(byteLength / tokens.length).toFixed(2) : 0,
      vocabSize: enc.vocabSize,
    },
    pieces,
    tokens,
    matchesReference,
  };
}

/**
 * Token counts for every supported vocabulary – used for the comparison bar.
 */
export function compareEncodings(text) {
  return SUPPORTED_ENCODINGS.map((id) => {
    const enc = getEncoding(id);
    let count = 0;
    try {
      count = enc.wasm.encode(text, "all", "all").length;
    } catch {
      count = enc.wasm.encode_ordinary(text).length;
    }
    return {
      id,
      label: ENCODING_INFO[id].label,
      count,
      usedBy: ENCODING_INFO[id].usedBy,
      vocabSize: ENCODING_INFO[id].vocabSize,
    };
  });
}
