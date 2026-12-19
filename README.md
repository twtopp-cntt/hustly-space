# hustly space

Ứng dụng web demo kết nối **thí sinh** với **ban tổ chức (BTC)** các cuộc thi. Ứng dụng có hai phân hệ, chuyển đổi qua thanh điều hướng ở đầu trang:

| Phân hệ | Route | Mục đích |
| --- | --- | --- |
| **Thí sinh: Profile** | `#profile` | Thí sinh tải CV hoặc dán link LinkedIn/GitHub, ứng dụng tự động điền hồ sơ và thí sinh xác nhận lại. |
| **BTC: Post a competition** | `#create` | BTC nhập form (hoặc thả file thể lệ), xem trước trực tiếp, được kiểm tra dữ liệu theo thời gian thực rồi đăng cuộc thi. |

> **Lưu ý về bản demo:** các tính năng "AI" hiện được mô phỏng. Dữ liệu CV mẫu là cố định và Smart Validation hoạt động bằng luật và từ khóa. Xem phần [Tích hợp AI thật](#tích-hợp-ai-thật).

Giao diện bằng tiếng Việt, hỗ trợ chế độ sáng / tối (bấm nút **◐** để đổi).

---

## Tính năng

### Hồ sơ thí sinh
- Hồ sơ gồm 12 mục, có thanh tiến độ (ban đầu khoảng 8%).
- Tải CV (`.pdf`, `.docx`, `.txt`, `.png`, `.jpg`, `.webp`) **hoặc** dán link LinkedIn / GitHub.
- **Autofill bằng AI** điền sẵn 5 mục: trường học, giới thiệu ngắn, kỹ năng, dự án, cuộc thi đã tham gia.
- Các ô được điền sẵn sẽ được làm nổi bật để rà soát, sau đó bấm **Xác nhận hồ sơ**.
- Họ tên, email, số điện thoại, ngành và năm học do thí sinh tự nhập.

### BTC: đăng cuộc thi
- **Drop a file to auto-fill:** tự điền form từ file thể lệ (PDF/DOCX/ảnh).
- Các phần của form: Basic info (tên cuộc thi, Facebook / Instagram / Website, bắt buộc có ít nhất 1 link), Team & Eligibility (số thành viên tối thiểu/tối đa, loại đơn vị tổ chức, tên đơn vị, thành phố, đối tượng tham gia), Rounds & Timeline (thêm/xóa vòng thi cùng ngày bắt đầu/kết thúc).
- **Live preview:** xem trước những gì thí sinh sẽ thấy, gồm cả ảnh banner tỉ lệ 1:1.
- **Gợi ý tên đơn vị:** với *Student Organization / University*, gõ tên hoặc viết tắt (`HCMUS`, `UIT`, …) và hệ thống chuẩn hóa về tên trường chuẩn; với *Company / Corporate / NGO*, hệ thống gợi ý tên gần giống đơn vị đã có và cảnh báo nếu bạn nhập tên một trường đại học.
- **Drafts** (lưu trên trình duyệt), **Reset form**, **Publish**.

### Smart Validation

| Mức độ | Ý nghĩa | Ví dụ |
| --- | --- | --- |
| 🔴 Lỗi | Chặn đăng | Max > 20; Min > Max; ngày kết thúc trước ngày bắt đầu; ngày lệch quá 2 năm; tên test (`test`, `demo`, `asdf`, …); trường không có trong danh sách chuẩn |
| 🟡 Cảnh báo | Vẫn đăng được | Đội trên 10 người; ngày bắt đầu đã qua; vòng thi dài hơn 1 năm; tên công ty trùng đơn vị đã có |
| 🟢 Hợp lệ | Sẵn sàng đăng | — |

Lỗi thiếu trường bắt buộc chỉ hiện sau khi bạn bấm **Publish** lần đầu.

---

## Cấu trúc dự án

```
hustly-space/
├── index.html     # Giao diện của cả hai phân hệ (nạp style.css và app.js)
├── server.js      # Điểm khởi chạy của server Node
├── package.json   # Thư viện phụ thuộc và các script
├── public/        # Tài nguyên tĩnh
├── .env           # Biến môi trường (xem phần Bảo mật)
└── README.md
```

`index.html` tham chiếu tới `style.css` và `app.js`. Hãy đảm bảo hai file này nằm đúng đường dẫn mà `index.html` mong đợi (hoặc được `server.js` phục vụ từ thư mục `public/`).

Công nghệ: HTML + CSS + JavaScript thuần ở phía giao diện, cùng một server Node.js nhỏ.

---

## Bắt đầu

### Cách 1: chạy tĩnh (không cần server)
Mở file `index.html` trực tiếp trên trình duyệt. Cách này đủ cho bản demo vì tính năng AI đang được mô phỏng.

### Cách 2: chạy cùng server Node

Yêu cầu: Node.js 18+ và npm.

```bash
git clone https://github.com/twtopp-cntt/hustly-space.git
cd hustly-space
npm install
cp .env .env.local   # hoặc tự tạo file .env; không bao giờ commit key thật
npm start            # xem mục "scripts" trong package.json để biết lệnh chính xác
```

Sau đó mở địa chỉ được in ra trong terminal (thường là `http://localhost:3000`).

> Hãy kiểm tra `package.json` để biết script khởi chạy thực tế và `server.js` để biết cổng; chỉnh các lệnh trên nếu khác.

### Deploy lên GitHub Pages
Vào **Settings → Pages → Deploy from a branch → `main` / root.** Cách này chỉ host phần giao diện tĩnh; `server.js` sẽ không chạy trên GitHub Pages.

---

## Thử nhanh (phân hệ BTC)

1. **Test bắt lỗi:** bấm **Điền mẫu có lỗi**. Hệ thống nạp dữ liệu sai (team `10000–100000000`, ngày `2036–2067`, tên `mega cooking`, đơn vị `HCMUS`). Quan sát Smart Validation báo lỗi, bấm gợi ý tên trường dưới ô **Organization**, rồi sửa các lỗi còn lại.
2. **Test đăng thành công:** bấm **Điền mẫu hợp lệ**, rồi bấm **Publish**. Nhãn chuyển từ **Draft** sang **Published**; chỉnh sửa bất kỳ ô nào sẽ đưa nhãn về **Draft**.

---

## Tùy chỉnh

- **Dữ liệu mẫu:** chỉnh hai danh sách `UNI` (trường đại học) và `BIZ` (doanh nghiệp) trong `app.js`.
- **Thành phố:** chỉnh các tùy chọn của `<select id="city">` trong `index.html`.

## Tích hợp AI thật

Thay các hàm mô phỏng sau trong `app.js` bằng lời gọi tới backend của bạn:

- `$('#parse').onclick`: autofill hồ sơ thí sinh
- `validate()`: kiểm tra dữ liệu cuộc thi

Hãy gọi nhà cung cấp AI từ `server.js` (phía server) và để giao diện gọi tới server của bạn.

## Bảo mật

- **Tuyệt đối không đặt API key trong mã nguồn frontend** (`index.html`, `app.js`).
- Hiện có một file `.env` đang được theo dõi trong repo công khai này. Nếu nó chứa bí mật thật, hãy xóa khỏi lịch sử git, đổi (rotate) các khóa đó, thêm `.env` vào `.gitignore` và commit file `.env.example` với giá trị giả thay thế.
