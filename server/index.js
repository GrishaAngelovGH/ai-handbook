import express from "express";
import { analyze, getEncoding, SUPPORTED_ENCODINGS, ENCODING_INFO } from "./tokenizer.js";
import { EXAMPLE_TEXTS } from "./examples.js";

const app = express();
const port = process.env.PORT || 3000;
const MAX_CHARS = 10_000;

app.use(express.json());

/** Token counts for every supported vocabulary – used for the comparison bar. */
function compareEncodings(text) {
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

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/encodings", (_req, res) => {
  res.json({
    encodings: SUPPORTED_ENCODINGS.map((id) => ({ id, ...ENCODING_INFO[id] })),
    examples: EXAMPLE_TEXTS,
  });
});

app.post("/api/tokenize", (req, res) => {
  const rawText = req.body?.text;
  const encoding = String(req.body?.encoding ?? "o200k_base");

  if (typeof rawText !== "string") {
    return res.status(400).json({ error: "Request body must contain a `text` string." });
  }
  if (!SUPPORTED_ENCODINGS.includes(encoding)) {
    return res.status(400).json({ error: `Unknown encoding "${encoding}".` });
  }

  const truncated = rawText.length > MAX_CHARS;
  const text = truncated ? rawText.slice(0, MAX_CHARS) : rawText;

  try {
    // Round/detail limits come from analyze()'s defaults, so long inputs
    // cannot blow up the response size.
    const result = analyze(text, encoding);

    res.json({
      ...result,
      truncated,
      originalLength: rawText.length,
      comparison: compareEncodings(text),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Tokenization failed.", detail: String(error?.message ?? error) });
  }
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API server listening on http://localhost:${port}`);
});
