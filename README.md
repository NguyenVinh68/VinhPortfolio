# ✨ VinhPortfolio – Hồ sơ cá nhân

<p align="center">
  <strong>Trang portfolio song ngữ giới thiệu hành trình học tập, kỹ năng và kinh nghiệm.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8">
  <img src="https://img.shields.io/badge/JavaScript-ESM-F7DF1E?logo=javascript&logoColor=222" alt="JavaScript">
  <img src="https://img.shields.io/badge/Responsive-yes-16866D" alt="Responsive">
</p>

## 📖 Giới thiệu

VinhPortfolio là website cá nhân của **Nguyễn Quang Vinh**, sinh viên Công nghệ thông tin tại Trường Đại học Kinh doanh và Công nghệ Hà Nội. Trang giới thiệu bản thân, học vấn, kỹ năng, kinh nghiệm làm việc và các liên kết liên hệ bằng tiếng Việt và tiếng Anh.

Dự án dùng React và Vite, hướng tới bố cục dễ đọc trên điện thoại lẫn máy tính cùng hiệu ứng chuyển động nhẹ khi cuộn trang.

## 🧭 Mục lục

- [Nội dung trang](#-nội-dung-trang)
- [Trải nghiệm giao diện](#-trải-nghiệm-giao-diện)
- [Công nghệ](#-công-nghệ)
- [Cấu trúc dự án](#-cấu-trúc-dự-án)
- [Chạy trên máy](#-chạy-trên-máy)
- [Tùy chỉnh nội dung](#-tùy-chỉnh-nội-dung)
- [Điểm cần hoàn thiện](#-điểm-cần-hoàn-thiện)
- [Tác giả](#-tác-giả)

## 🧑‍💻 Nội dung trang

| Mục | Nội dung |
| --- | --- |
| Giới thiệu | Tên, định hướng Web Developer, địa điểm và trạng thái tìm cơ hội thực tập |
| Bản thân | Ngành học, mục tiêu nghề nghiệp và thông tin nổi bật |
| Kỹ năng | Java, PHP, JavaScript, HTML/CSS, MySQL, Android, Firebase và công cụ phát triển |
| Học vấn | Chương trình Công nghệ thông tin tại HUBT, giai đoạn 2023–2027 |
| Kinh nghiệm | Công việc bán thời gian tại KOI Thé |
| Phát triển | Liên kết tới hồ sơ GitHub |
| Liên hệ | Email, LinkedIn và các kênh liên hệ trên trang |

Thông tin như GPA, mốc thời gian và nội dung nghề nghiệp được viết trực tiếp trong giao diện. Hãy cập nhật chúng trong mã nguồn nếu có thay đổi.

## 🎨 Trải nghiệm giao diện

- Nút chuyển đổi ngôn ngữ Việt/Anh.
- Thanh điều hướng thích ứng với màn hình nhỏ.
- Bố cục responsive với phong cách ấm, khoảng thở rộng và các thẻ thông tin.
- Hiệu ứng hiện dần khi cuộn bằng Intersection Observer.
- Tôn trọng cài đặt giảm chuyển động của hệ điều hành/trình duyệt.
- Ảnh chân dung đặt tại `public/images/profile.jpg`.

## 🧰 Công nghệ

- **React 19** – dựng giao diện
- **Vite 8** – máy chủ phát triển và đóng gói
- **JavaScript ES Modules**
- **CSS** – bố cục, màu sắc, responsive và hiệu ứng
- **Lucide React** – biểu tượng giao diện
- **Oxlint** – kiểm tra mã nguồn

## 🗂️ Cấu trúc dự án

~~~text
VinhPortfolio/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── images/profile.jpg      # Ảnh chân dung
├── src/
│   ├── App.jsx                 # Nội dung và tương tác chính
│   ├── App.css                 # Kiểu dáng các phần của trang
│   ├── index.css               # Kiểu nền tảng
│   └── main.jsx                # Điểm khởi chạy React
├── index.html
├── package.json
└── vite.config.js
~~~

## 🚀 Chạy trên máy

Cần cài Node.js và npm.

~~~bash
git clone https://github.com/NguyenVinh68/VinhPortfolio.git
cd VinhPortfolio
npm install
npm run dev
~~~

Vite sẽ in địa chỉ truy cập trong terminal, thường là [http://localhost:5173](http://localhost:5173).

### Lệnh thường dùng

| Lệnh | Tác dụng |
| --- | --- |
| `npm run dev` | Chạy máy chủ phát triển có cập nhật nóng |
| `npm run lint` | Kiểm tra mã với Oxlint |
| `npm run build` | Tạo bản build trong `dist/` |
| `npm run preview` | Xem thử bản build trên máy |

## 📝 Tùy chỉnh nội dung

- Sửa phần giới thiệu, kỹ năng, học vấn, kinh nghiệm và bản dịch trong `src/App.jsx`.
- Sửa màu, khoảng cách, bố cục và hiệu ứng trong `src/App.css` và `src/index.css`.
- Thay ảnh chân dung tại `public/images/profile.jpg`.
- Cập nhật favicon và tiêu đề tab trong `index.html`.
- Thay URL GitHub/LinkedIn và địa chỉ liên hệ mẫu trong `src/App.jsx` bằng thông tin bạn muốn công khai.

## 🧩 Điểm cần hoàn thiện

- Khu trưng bày dự án chưa được dựng thành một mục riêng; nút “Khám phá dự án” hiện trỏ tới neo `#projects`. Có thể bổ sung thẻ dự án, ảnh minh họa và liên kết demo để hoàn chỉnh luồng này.
- Tiêu đề và ngôn ngữ mặc định của tab trình duyệt trong `index.html` còn giá trị khởi tạo từ dự án.
- Nội dung trang là dữ liệu tĩnh; chưa có CMS hay trang quản trị để cập nhật từ xa.

## 👤 Tác giả

**Nguyễn Quang Vinh**

- GitHub: [NguyenVinh68](https://github.com/NguyenVinh68)
- LinkedIn: [Nguyễn Quang Vinh](https://www.linkedin.com/in/nguyen-vinh-093087452/)

---

<p align="center"><sub>VinhPortfolio · Learn, build, and grow</sub></p>
