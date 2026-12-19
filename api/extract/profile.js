import { HttpError, fileToBlocks, extract, profSystem, PROFILE_TOOL, githubText } from '../../lib/core.js';
import { parseUpload, postHandler } from '../../lib/http.js';

export default postHandler(async (req, res) => {
  await parseUpload(req, res);
  const link = String(req.body?.link || '').trim().slice(0, 300);
  const blocks = [];
  let note = '';
  if (req.file) blocks.push(...await fileToBlocks(req.file));
  if (link) {
    if (/github\.com/i.test(link)) blocks.push({ text: await githubText(link) });
    else if (/linkedin\.com/i.test(link)) {
      if (!req.file) throw new HttpError(422, 'LinkedIn chặn đọc tự động. Hãy xuất hồ sơ ra PDF (Profile → More → Save to PDF) rồi tải file lên.');
      note += `\nLink LinkedIn người dùng cung cấp: ${link}`;
    } else note += `\nLink người dùng cung cấp (chưa đọc được nội dung): ${link}`;
  }
  if (!blocks.length) throw new HttpError(400, 'Chưa có file hoặc link đọc được');
  blocks.push({ text: 'Trích xuất hồ sơ thí sinh từ tài liệu trên.' + note });
  res.status(200).json(await extract({ system: profSystem, blocks, tool: PROFILE_TOOL }));
});
