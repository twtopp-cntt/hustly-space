# hustly space – Hướng dẫn sử dụng

Trang demo gồm hai phần: **Thí sinh: Profile** và **BTC: Post a competition**. Bấm tab trên thanh đầu trang để chuyển qua lại. Nút ◐ để đổi giao diện sáng/tối.

> Đây là bản demo. Phần "AI" được mô phỏng, dữ liệu CV mẫu là cố định và việc kiểm tra dữ liệu dùng luật và từ khóa.

---

## 1. Dành cho thí sinh: điền hồ sơ trong 1 lần bấm

Vào tab **Thí sinh: Profile**. Hồ sơ có 12 mục và thanh tiến độ ban đầu ở mức 8%.

1. Chọn cách đưa thông tin vào:
   - Bấm **Chọn file CV** và chọn file PDF hoặc DOCX, hoặc
   - Dán link LinkedIn hoặc GitHub vào ô bên cạnh.
2. Bấm **Autofill bằng AI** và chờ vài giây.
3. AI điền sẵn 5 mục: *Trường học, Giới thiệu ngắn, Kỹ năng, Dự án, Cuộc thi đã tham gia*. Nếu bạn dán link GitHub hoặc LinkedIn, ô link tương ứng cũng được điền.
4. Các ô do AI điền có **viền xanh**. Kiểm tra, sửa nếu cần.
5. Bấm **Xác nhận hồ sơ**. Thanh tiến độ tăng theo số mục đã điền.

Các mục còn lại (họ tên, email, số điện thoại, ngành, năm học) bạn tự nhập.

---

## 2. Dành cho BTC: đăng cuộc thi

Vào tab **BTC: Post a competition**. Form nằm bên trái, **Live Preview** (cuộc thi hiển thị với thí sinh) nằm bên phải và cập nhật khi bạn gõ.

### Điền thông tin
| Mục | Cách dùng |
|---|---|
| **Drop a file to auto-fill** | Thả hoặc chọn file thể lệ. AI đọc file và điền form, sau đó phần kiểm tra bên phải báo lỗi (nếu có). |
| **Competition title** và **link mạng xã hội** | Cần ít nhất 1 trong 3 link (Facebook, Instagram, Website). |
| **Team Size** | Nhập Min và Max số thành viên mỗi đội. |
| **Host Type** | Chọn 1 trong 2: *Student Organization / University* hoặc *Company / Corporate / NGO*. |
| **Organization** | Cách nhập phụ thuộc vào Host Type (xem bên dưới). |
| **Location** và **Open To** | Chọn thành phố và đối tượng tham gia (chọn được nhiều). |
| **Rounds & Timeline** | Chọn ngày bắt đầu và kết thúc cho mỗi vòng. **+ Add round** để thêm vòng, **Remove** để xóa. |
| **Banner Image** | Bấm vào khung banner ở Live Preview để tải ảnh 1:1 lên xem thử. |

### Nhập tên đơn vị tổ chức
- **Student Organization / University**: gõ tên trường hoặc tên viết tắt (ví dụ `HCMUS`, `KHTN`, `UIT`) rồi chọn trong danh sách. Nếu chỉ khớp một trường, tên được chuẩn hóa khi bạn rời khỏi ô. Nếu khớp nhiều trường (ví dụ `ĐHQG`), bấm một gợi ý bên dưới ô để chọn.
- **Company / Corporate / NGO**: tự nhập tên. Trang sẽ gợi ý nếu tên giống một đơn vị đã có, hoặc nhắc bạn đổi Host Type nếu tên đó là một trường đại học.

### Khung Smart Validation (trong Live Preview)
Khung này báo lỗi ngay khi bạn gõ.

| Loại | Ý nghĩa | Ví dụ |
|---|---|---|
| ✕ Lỗi (đỏ) | **Chặn đăng**, phải sửa | Tối đa trên 20 người/đội; Min lớn hơn Max; ngày kết thúc trước ngày bắt đầu; ngày cách hiện tại quá 2 năm (như 2036 hoặc 2067); tên cuộc thi hoặc đơn vị giống bài test (`test`, `demo`, `asdf`, `mega cooking`…); trường không có trong danh sách chuẩn |
| ! Cảnh báo (vàng) | Nên kiểm tra, **vẫn đăng được** | Đội trên 10 người; ngày bắt đầu đã qua; vòng thi dài hơn 1 năm; tên công ty trùng đơn vị đã có |
| ✓ (xanh) | Dữ liệu hợp lệ | Sẵn sàng đăng |

Các mục bắt buộc chỉ báo thiếu sau khi bạn bấm **Publish** lần đầu, để không báo lỗi khi bạn mới bắt đầu điền.

### Đăng cuộc thi
Bấm **Publish**. Nếu còn lỗi đỏ, trang cuộn tới khung Smart Validation để bạn sửa. Khi hết lỗi, nhãn **Draft** trên Live Preview đổi thành **Published**. Sửa lại bất kỳ ô nào thì nhãn trở về **Draft**.

### Các nút trên thanh đầu trang
- **Drafts**: lưu một bản nháp ngay trên trình duyệt của bạn. Khi form đang có nội dung, bấm để lưu. Khi form trống, bấm để tải lại bản nháp.
- **Reset form**: xóa toàn bộ form.
- **Publish**: đăng cuộc thi (chỉ chạy khi không còn lỗi).

---

## 3. Thử nhanh với dữ liệu mẫu (BTC)
1. Bấm **Điền mẫu có lỗi**. Form được điền các giá trị vô lý: Team 10000–100000000, ngày 2036–2067, tên `mega cooking`, đơn vị `HCMUS`.
2. Nhìn khung Smart Validation để xem các lỗi được bắt.
3. Bấm gợi ý chuẩn hóa dưới ô Organization để đổi `HCMUS` thành tên trường chuẩn, rồi sửa các lỗi còn lại.
4. Hoặc bấm **Điền mẫu hợp lệ** rồi **Publish** để xem luồng đăng thành công.

---

## 4. Dành cho người triển khai
- Mở `index.html` trực tiếp trên trình duyệt, hoặc bật GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.
- Danh sách trường và doanh nghiệp mẫu nằm ở `UNI` và `BIZ` trong `app.js`.
- Để dùng AI thật, thay `$('#parse').onclick` (autofill hồ sơ) và `validate()` (kiểm tra cuộc thi) trong `app.js` bằng lời gọi tới backend. Không đặt API key trong code frontend.
