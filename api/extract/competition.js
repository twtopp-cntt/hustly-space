import { HttpError, fileToBlocks, extract, normalizeCompetition, compSystem, COMP_TOOL } from '../../lib/core.js';
import { parseUpload, postHandler } from '../../lib/http.js';

export default postHandler(async (req, res) => {
  await parseUpload(req, res);
  if (!req.file) throw new HttpError(400, 'Chưa có file');
  const blocks = [...await fileToBlocks(req.file), { text: 'Trích xuất thông tin cuộc thi từ tài liệu trên.' }];
  res.status(200).json(normalizeCompetition(await extract({ system: compSystem(), blocks, tool: COMP_TOOL })));
});
