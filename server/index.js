import express from "express";
import { SUPPORTED_ENCODINGS, ENCODING_INFO } from "./tokenizer.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/encodings", (_req, res) => {
  res.json({
    encodings: SUPPORTED_ENCODINGS.map((id) => ({ id, ...ENCODING_INFO[id] })),
  });
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API server listening on http://localhost:${port}`);
});
