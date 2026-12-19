import { MODEL, FALLBACKS, getPreferred } from '../lib/core.js';

export default function handler(req, res) {
  res.status(200).json({ ok: true, model: MODEL, fallbacks: FALLBACKS, using: getPreferred(), hasKey: Boolean(process.env.GEMINI_API_KEY) });
}
