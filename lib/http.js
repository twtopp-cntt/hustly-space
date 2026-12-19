import multer from 'multer';
import { HttpError } from './core.js';

/* Nhận 1 file (field "file") từ multipart/form-data, tối đa 10MB (Vercel còn giới hạn body ~4.5MB). */
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024, files: 1 } }).single('file');
export const parseUpload = (req, res) => new Promise((ok, no) => upload(req, res, err => {
  if (!err) return ok();
  no(new HttpError(400, err.code === 'LIMIT_FILE_SIZE' ? 'File quá lớn (tối đa 10MB)' : 'Không nhận được file'));
}));

/* Giới hạn lượt gọi theo IP. Lưu trong RAM của từng instance nên chỉ mang tính tương đối trên serverless. */
const hits = new Map();
const RATE = { max: Number(process.env.RATE_LIMIT_PER_MIN) || 12, windowMs: 60000 };
function rateLimited(req) {
  const now = Date.now();
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'x').split(',')[0].trim();
  const arr = (hits.get(ip) || []).filter(t => now - t < RATE.windowMs);
  if (arr.length >= RATE.max) return true;
  arr.push(now); hits.set(ip, arr);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some(t => now - t < RATE.windowMs)) hits.delete(k);
  return false;
}

/* Bọc handler: chỉ nhận POST, giới hạn lượt gọi, bắt lỗi và trả JSON {error}. */
export const postHandler = fn => async (req, res) => {
  try {
    if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); throw new HttpError(405, 'Method not allowed'); }
    if (rateLimited(req)) throw new HttpError(429, 'Bạn thao tác quá nhanh, đợi một chút rồi thử lại.');
    await fn(req, res);
  } catch (err) {
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
    console.error(err);
    res.status(500).json({ error: 'Lỗi máy chủ' });
  }
};
