# hustly space – Demo Founder Memo

Prototype tĩnh (HTML/CSS/JS thuần, không cần build) cho 2 cải tiến nhập liệu của hustlyspace.

| Trang | Mở bằng | Nội dung |
|---|---|---|
| Thí sinh: Profile | `#profile` | 1-Click AI Profile Autofill: tải CV hoặc dán link, AI điền 5 trường, bấm Xác nhận |
| BTC: Post a competition | `#create` (mặc định) | Smart Validation + chuẩn hóa Host Type (Trường học chọn từ danh sách, Doanh nghiệp tự nhập kèm gợi ý trùng) |

## Cách thử nhanh (BTC)
1. Bấm **Điền mẫu có lỗi**: Team 10000–100000000, ngày 2036–2067, tên `mega cooking`, org `HCMUS` chưa chuẩn.
2. Xem khung **Smart Validation** ở Live Preview, bấm gợi ý để chuẩn hóa `HCMUS` thành tên trường chuẩn.
3. Bấm **Publish**: bị chặn khi còn lỗi. **Điền mẫu hợp lệ** rồi Publish để thấy luồng thành công.

## Chạy / đăng
- Mở `index.html` trực tiếp, hoặc bật **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root).

## Lưu ý
- Phần "AI" đang được **mô phỏng** (dữ liệu CV mẫu, luật + từ khóa). Để dùng AI thật: thay `$('#parse').onclick` và `validate()` trong `app.js` bằng lời gọi tới backend/LLM của bạn (không để API key trong code frontend).
- Danh sách trường/doanh nghiệp (`UNI`, `BIZ` trong `app.js`) chỉ là mẫu.
