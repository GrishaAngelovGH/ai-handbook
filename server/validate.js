/**
 * Validation harness: proves that our JS re-implementation of the tiktoken
 * pipeline produces exactly the same token ids as the official WASM encoder.
 *
 *   node server/validate.js
 */
import { analyze, getEncoding, SUPPORTED_ENCODINGS, compareEncodings } from "./tokenizer.js";

const SAMPLES = [
  "",
  "Hello world!",
  "The quick brown fox jumps over the lazy dog.",
  "  leading and   multiple   spaces  ",
  "It's a test, isn't it? I'd've gone.",
  "Numbers: 1234567890 42 3.14159 1,000,000",
  "Newlines\n\nand\r\nCRLF\rmixed",
  "Tabs\tand\u00a0nbsp and\u2009thin space",
  "Emoji: 🚀🎉👨‍👩‍👧‍👦 and skin tone 👍🏽",
  "Unicode: café naïve Zürich Ελληνικά Русский 日本語 한국어",
  "Math: ∑∫√≈ ≠ ≤ ≥ ± × ÷",
  "Code: const x = () => { return `hi ${name}`; };",
  "JSON: {\"key\": [1, 2, 3], \"nested\": {\"a\": true}}",
  "URL: https://example.com/path?query=1&x=2#frag",
  "Mixed123abc456",
  "CamelCaseIdentifier snake_case_name kebab-case-name",
  "a".repeat(500),
  "🦄".repeat(50),
  "<|endoftext|> and <|endofprompt|>",
  "supercalifragilisticexpialidocious antidisestablishmentarianism",
  "Line1\nLine2\nLine3\n",
  "   ",
  "\n\n\n",
  "trailing whitespace    ",
  "Mr. O'Neill's 3rd-place 42nd time",
  "\uD800", // lone surrogate
  "<|endoftext|><|endofprompt|>", // text made only of special tokens
];

const RANDOM_POOL = [
  "a", "z", " ", "\n", "\t", ".", ",", "'", '"', "-", "_", "é", "日", "🚀", "1", "9", "0",
  "the", "ing", "ion", "tion", "hello", "world", "🙂", "€", "##", "<<", ">>", "  ",
];

function randomText(rng, len) {
  let out = "";
  for (let i = 0; i < len; i++) {
    out += RANDOM_POOL[Math.floor(rng() * RANDOM_POOL.length)];
  }
  return out;
}

function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let failures = 0;
let checks = 0;

for (const encName of SUPPORTED_ENCODINGS) {
  const enc = getEncoding(encName);
  const reference = enc.wasm.encode.bind(enc.wasm);

  const texts = [...SAMPLES];
  const rng = mulberry32(42);
  for (let i = 0; i < 400; i++) texts.push(randomText(rng, 1 + Math.floor(rng() * 60)));

  for (const text of texts) {
    checks++;
    const expected = Array.from(reference(text, "all", "all"));
    const result = analyze(text, encName);
    const got = result.tokens.map((t) => t.id);

    if (expected.length !== got.length || !expected.every((v, i) => v === got[i])) {
      failures++;
      if (failures <= 5) {
        console.error(`\nMISMATCH [${encName}] ${JSON.stringify(text.slice(0, 80))}`);
        console.error("  expected:", expected.join(","));
        console.error("  got     :", got.join(","));
      }
    }
  }
  console.log(`${encName}: done`);
}

for (const encName of SUPPORTED_ENCODINGS) {
  const result = compareEncodings("Hello world!");
  const entry = result.find((c) => c.id === encName);
  const expected = Array.from(getEncoding(encName).wasm.encode("Hello world!", "all", "all")).length;

  checks++;
  if (!entry || entry.count !== expected) {
    failures++;
    console.error(`\nMISMATCH compareEncodings [${encName}] expected ${expected}, got ${entry?.count ?? "missing"}`);
  }
}

console.log(`\n${checks - failures}/${checks} checks passed`);
process.exit(failures === 0 ? 0 : 1);
