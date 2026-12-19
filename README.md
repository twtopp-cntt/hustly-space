<div align="center">

# 🚀 hustly space — Hướng dẫn sử dụng

**Trang demo nền tảng kết nối thí sinh và ban tổ chức cuộc thi**

![Demo](https://img.shields.io/badge/status-demo-blue?style=flat-square)
![Stack](https://img.shields.io/badge/built%20with-HTML%20%7C%20CSS%20%7C%20JS-0f172a?style=flat-square)
![Theme](https://img.shields.io/badge/theme-Light%20%26%20Dark%20◐-6366f1?style=flat-square)
![Deploy](https://img.shields.io/badge/deploy-GitHub%20Pages-22c55e?style=flat-square)

[✨ Tổng quan](#-tổng-quan) • [🧑‍🎓 Dành cho thí sinh](#-1-dành-cho-thí-sinh-điền-hồ-sơ-trong-1-lần-bấm) • [🏢 Dành cho BTC](#-2-dành-cho-btc-đăng-cuộc-thi) • [🧪 Thử nhanh](#-3-thử-nhanh-với-dữ-liệu-mẫu-btc) • [🛠️ Triển khai](#-4-dành-cho-người-triển-khai)

</div>

---

> [!NOTE]
> **Lưu ý về bản demo:** Tính năng "AI" hiện được mô phỏng, dữ liệu CV mẫu là cố định và việc kiểm tra dữ liệu (Smart Validation) hoạt động bằng luật và từ khóa.

## ✨ Tổng quan

Trang demo gồm **2 phân hệ chính**, chuyển đổi nhanh qua các tab trên thanh đầu trang. Bấm nút **◐** để đổi giao diện sáng / tối.

```mermaid
flowchart LR
    A[("hustly space<br/>Demo App")] --> B["🧑‍🎓 Tab: Thí sinh — Profile"]
    A --> C["🏢 Tab: BTC — Post a competition"]

    B --> B1["Tải CV (PDF/DOCX)<br/>hoặc dán LinkedIn / GitHub"]
    B1 --> B2["Autofill bằng AI<br/>(điền sẵn 5+ mục)"]
    B2 --> B3["Kiểm tra & Xác nhận hồ sơ"]

    C --> C1["Nhập form / Thả file thể lệ"]
    C1 --> C2["Live Preview +<br/>Smart Validation thời gian thực"]
    C2 --> C3["Publish cuộc thi"]
```

---

## 🧑‍🎓 1. Dành cho thí sinh: điền hồ sơ trong 1 lần bấm

Vào tab **Thí sinh: Profile**. Hồ sơ gồm **12 mục** và thanh tiến độ ban đầu ở mức `8%`.

```text
Tiến độ ban đầu:  [▓░░░░░░░░░░░]  8%   (1/12 mục)
Sau khi Autofill: [▓▓▓▓▓▓▓░░░░░]  ~58% (tự động điền 5 mục + link tương ứng)
```

| Bước | Thao tác | Kết quả |
|:---:|---|---|
| **1** | Bấm **Chọn file CV** (`PDF` / `DOCX`) **hoặc** dán link `LinkedIn` / `GitHub` vào ô bên cạnh | Đưa dữ liệu đầu vào cho hệ thống |
| **2** | Bấm **Autofill bằng AI** và chờ vài giây | AI phân tích và điền tự động |
| **3** | Xem lại **5 mục được điền sẵn** | *Trường học, Giới thiệu ngắn, Kỹ năng, Dự án, Cuộc thi đã tham gia* (+ ô link tương ứng nếu bạn dán) |
| **4** | Rà soát các ô có **viền xanh** | Chỉnh sửa lại thông tin nếu cần |
| **5** | Bấm **Xác nhận hồ sơ** | Thanh tiến độ tăng theo số mục đã hoàn thành |

> [!TIP]
> Các mục thông tin cá nhân còn lại (*họ tên, email, số điện thoại, ngành, năm học*) bạn tự nhập trực tiếp.

---

## 🏢 2. Dành cho BTC: đăng cuộc thi

Vào tab **BTC: Post a competition**. Giao diện chia 2 cột: **Form nhập liệu** bên trái và **Live Preview** bên phải (cập nhật ngay khi bạn gõ).

```text
┌──────────────────────────────────────────────────────────────┐
│  hustly space   [Drafts] [Reset form] [Publish]         ◐   │
├─────────────────────────────┬────────────────────────────────┤
│  📝 FORM NHẬP LIỆU          │  👁️ LIVE PREVIEW   [Draft]     │
│                             │  ┌──────────────────────────┐  │
│  • Drop file auto-fill      │  │   Banner Image (1:1)     │  │
│  • Title & Social links     │  └──────────────────────────┘  │
│  • Team Size (Min - Max)    │  Tên cuộc thi & thông tin...   │
│  • Host Type & Organization │                                │
│  • Location & Open To       │  ┌──────────────────────────┐  │
│  • Rounds & Timeline        │  │  ✓ Smart Validation      │  │
│                             │  │  Báo lỗi theo thời gian  │  │
│                             │  └──────────────────────────┘  │
└─────────────────────────────┴────────────────────────────────┘
```

### 📋 Hướng dẫn điền thông tin

| Mục | Cách dùng |
|---|---|
| **Drop a file to auto-fill** | Thả hoặc chọn file thể lệ. AI đọc file và điền form, sau đó khung kiểm tra bên phải sẽ báo lỗi (nếu có). |
| **Competition title** & **mạng xã hội** | Bắt buộc có **ít nhất 1 trong 3 link** (`Facebook`, `Instagram`, `Website`). |
| **Team Size** | Nhập số thành viên tối thiểu (`Min`) và tối đa (`Max`) mỗi đội. |
| **Host Type** | Chọn 1 trong 2: *Student Organization / University* hoặc *Company / Corporate / NGO*. |
| **Organization** | Cách nhập thay đổi tùy theo `Host Type` (xem chi tiết ngay bên dưới). |
| **Location** & **Open To** | Chọn thành phố và đối tượng tham gia *(cho phép chọn nhiều)*. |
| **Rounds & Timeline** | Chọn ngày bắt đầu / kết thúc cho từng vòng. Dùng **+ Add round** để thêm và **Remove** để xóa. |
| **Banner Image** | Bấm trực tiếp vào khung banner ở **Live Preview** để tải ảnh tỉ lệ `1:1` lên xem thử. |

<details>
<summary><b>🏫 Cách nhập tên đơn vị tổ chức (Organization)</b></summary>

- **Student Organization / University:** Gõ tên trường hoặc viết tắt (ví dụ: `HCMUS`, `KHTN`, `UIT`) rồi chọn trong danh sách.
  - Nếu chỉ khớp **1 trường**: tên tự động chuẩn hóa khi bạn rời khỏi ô.
  - Nếu khớp **nhiều trường** (ví dụ: `ĐHQG`): bấm vào gợi ý bên dưới ô để chọn.
- **Company / Corporate / NGO:** Tự nhập tên đơn vị.
  - Hệ thống gợi ý nếu tên gần giống đơn vị đã có.
  - Nhắc bạn đổi `Host Type` nếu tên nhập vào là một trường đại học.

</details>

### 🛡️ Khung Smart Validation (trong Live Preview)

Khung kiểm tra hoạt động theo thời gian thực ngay khi bạn nhập liệu:

| Mức độ | Trạng thái | Ý nghĩa | Ví dụ |
|:---:|---|---|---|
| 🔴 | **✕ Lỗi** | **Chặn đăng**, bắt buộc sửa | `Max > 20`; `Min > Max`; ngày kết thúc trước ngày bắt đầu; ngày lệch quá 2 năm (như `2036`, `2067`); tên test (`test`, `demo`, `asdf`, `mega cooking`…); trường không có trong danh sách chuẩn |
| 🟡 | **! Cảnh báo** | Nên kiểm tra, **vẫn đăng được** | Đội trên 10 người; ngày bắt đầu đã qua; vòng thi dài hơn 1 năm; tên công ty trùng đơn vị đã có |
| 🟢 | **✓ Hợp lệ** | Dữ liệu đạt yêu cầu | Sẵn sàng đăng cuộc thi |

> [!IMPORTANT]
> Các mục **bắt buộc** chỉ báo thiếu sau khi bạn bấm **Publish** lần đầu — giúp tránh gây rối khi mới bắt đầu điền form.

### 🚦 Luồng đăng cuộc thi & thanh công cụ

```mermaid
flowchart TD
    S["Bấm Publish"] --> V{"Còn lỗi đỏ (✕)?"}
    V -- "Có" --> E["Cuộn tới khung<br/>Smart Validation để sửa"]
    E --> S
    V -- "Không" --> P["Nhãn Draft → Published ✅"]
    P --> M["Chỉnh sửa bất kỳ ô nào"]
    M --> D["Nhãn quay về Draft"]
```

| Nút | Chức năng |
|---|---|
| **Drafts** | Lưu bản nháp ngay trên trình duyệt. Khi form **có nội dung** → bấm để **lưu**; khi form **trống** → bấm để **tải lại** bản nháp. |
| **Reset form** | Xóa toàn bộ dữ liệu trên form. |
| **Publish** | Đăng cuộc thi *(chỉ thực hiện khi không còn lỗi đỏ)*. |

---

## 🧪 3. Thử nhanh với dữ liệu mẫu (BTC)

| Chế độ thử | Các bước thực hiện | Kết quả mong đợi |
|---|---|---|
| **🔴 Test bắt lỗi** | 1. Bấm **Điền mẫu có lỗi** *(Team `10000–100000000`, ngày `2036–2067`, tên `mega cooking`, đơn vị `HCMUS`)*<br>2. Quan sát khung **Smart Validation**<br>3. Bấm gợi ý chuẩn hóa dưới ô **Organization** cho `HCMUS`, sau đó sửa các lỗi còn lại | Thấy rõ toàn bộ cơ chế cảnh báo, chặn lỗi và chuẩn hóa tên trường |
| **🟢 Test đăng thành công** | 1. Bấm **Điền mẫu hợp lệ**<br>2. Bấm **Publish** | Nhãn chuyển sang **Published** |

---

## 🛠️ 4. Dành cho người triển khai

- **Chạy local:** Mở trực tiếp file `index.html` trên trình duyệt.
- **Deploy GitHub Pages:** Vào **Settings → Pages → Deploy from a branch → `main` / root**.
- **Tùy chỉnh dữ liệu mẫu:** Chỉnh sửa 2 danh sách `UNI` *(trường đại học)* và `BIZ` *(doanh nghiệp)* trong file `app.js`.
- **Tích hợp AI thật:** Thay thế các hàm xử lý sau trong `app.js` bằng lời gọi tới backend:
  - `$('#parse').onclick` — autofill hồ sơ thí sinh
  - `validate()` — kiểm tra dữ liệu cuộc thi

> [!CAUTION]
> **Bảo mật:** Tuyệt đối không đặt API key trực tiếp trong mã nguồn frontend.
