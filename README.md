# VinhPortfolio – Portfolio cá nhân song ngữ

<p align="center">
  <strong>Khám phá dự án · Xem cách giải quyết vấn đề · Kết nối với Vinh</strong><br>
  Trang giới thiệu Nguyễn Quang Vinh bằng HTML, CSS và JavaScript thuần.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML-5-E34F26" alt="HTML 5">
  <img src="https://img.shields.io/badge/CSS-Responsive-663399" alt="CSS Responsive">
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E" alt="JavaScript Vanilla">
  <img src="https://img.shields.io/badge/Language-VI%20%2F%20EN-16866D" alt="Language VI / EN">
</p>

<p align="center"><a href="https://vinh-portfolio-flax.vercel.app"><strong>Xem bản demo</strong></a></p>

## Giới thiệu

Mình là **Nguyễn Quang Vinh**, sinh viên Công nghệ thông tin tại Trường Đại học Kinh doanh và Công nghệ Hà Nội (HUBT). Mình xây dựng portfolio này để giới thiệu những dự án đã làm khi tìm cơ hội thực tập Web Developer.

Trang gồm sáu chương. Nếu muốn xem dự án trước, bạn có thể vào thẳng [bộ sưu tập sản phẩm](https://vinh-portfolio-flax.vercel.app/#projects). Mỗi dự án có phần mô tả vấn đề, cách mình xử lý, công nghệ đã dùng và những giới hạn còn lại.

> Phiên bản hiện tại là một trang tĩnh. Mã giao diện, nội dung song ngữ và ảnh minh họa đều nằm trong [index.html](index.html).

## Mục lục

- [Tính năng](#tính-năng)
- [Luồng khám phá dự án](#luồng-khám-phá-dự-án)
- [Công nghệ](#công-nghệ)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Cài đặt và chạy](#cài-đặt-và-chạy)
- [Cập nhật nội dung](#cập-nhật-nội-dung)
- [Cấu hình và an toàn](#cấu-hình-và-an-toàn)
- [Giới hạn hiện tại](#giới-hạn-hiện-tại)
- [Tác giả](#tác-giả)

## Tính năng

| Khu vực | Chức năng |
| --- | --- |
| 01 · Giới thiệu | Đọc lý do mình chọn công nghệ và cách mình học qua dự án |
| 02 · Sản phẩm | Xem 9 dự án, mở phần chi tiết và truy cập bản demo hoặc mã nguồn khi có liên kết |
| 03 · Hành trang | Khám phá 28 công cụ thuộc 5 nhóm kỹ năng. Rê chuột để dừng dải công cụ |
| 04 · Cộng sự AI | Đọc cách mình làm việc cùng AI: các công cụ AI thường dùng (Claude, Claude Code, ChatGPT, Codex, Gemini, Antigravity), quy trình 4 bước, việc giao cho AI và việc mình tự giữ lại |
| 05 · Chặng đường | Mở từng mốc về đại học, công việc bán thời gian, các dự án cá nhân và dự định tiếp theo |
| 06 · Liên hệ | Sao chép email hoặc mở các kênh liên hệ như LinkedIn, GitHub và Zalo |
| Ngôn ngữ | Chuyển giữa tiếng Việt và tiếng Anh ngay trên trang |

### Luồng khám phá dự án

1. Chọn **Sản phẩm** trên thanh điều hướng.
2. Rê chuột hoặc chạm vào thẻ để xem ảnh và tên dự án.
3. Mở thẻ để đọc bối cảnh, giải pháp và giới hạn trong hộp thoại.
4. Chọn liên kết đến bản demo hoặc GitHub nếu có. Đóng hộp thoại để xem dự án khác.
5. Chuyển đến [Liên hệ](https://vinh-portfolio-flax.vercel.app/#contact) nếu muốn trao đổi thêm.

## Công nghệ

- **HTML5** tổ chức nội dung theo từng chương và dùng `<dialog>` cho chi tiết dự án.
- **CSS** điều chỉnh bố cục theo kích thước màn hình và tạo chuyển động cho các dải kỹ năng.
- **JavaScript thuần** chuyển ngôn ngữ, mở hộp thoại và sao chép email.
- **IntersectionObserver** kích hoạt hiệu ứng khi nội dung đi vào vùng nhìn thấy.
- **Google Fonts** cung cấp Anton, Be Vietnam Pro, IBM Plex Mono và Patrick Hand.

## Cấu trúc thư mục

~~~text
VinhPortfolio/
├── index.html      # Nội dung, kiểu hiển thị, JavaScript và ảnh nhúng
├── vercel.json     # Cấu hình phục vụ trang tĩnh từ thư mục gốc
├── .gitignore      # Tệp cục bộ được Git bỏ qua
└── README.md       # Hướng dẫn xem và cập nhật portfolio
~~~

## Cài đặt và chạy

### Yêu cầu

Bạn chỉ cần trình duyệt hiện đại để mở trang. Nếu muốn chạy qua HTTP, cài thêm Python 3.

### 1. Tải mã nguồn

~~~bash
git clone https://github.com/NguyenVinh68/VinhPortfolio.git
cd VinhPortfolio
~~~

### 2. Mở trang trên máy

Mở trực tiếp `index.html` hoặc khởi động máy chủ cục bộ trong thư mục dự án.

~~~bash
python -m http.server 8000 --bind 127.0.0.1
~~~

Truy cập [http://127.0.0.1:8000](http://127.0.0.1:8000). Thử đổi ngôn ngữ, mở một dự án và đóng bằng phím `Esc`.

### 3. Triển khai

Trên Vercel, chọn thư mục gốc làm nguồn triển khai. [vercel.json](vercel.json) đã tắt bước cài thư viện và biên dịch, đồng thời đặt `outputDirectory` thành `.`.

## Cập nhật nội dung

- **Văn bản** · Sửa nội dung tiếng Việt trong thẻ HTML và bản tiếng Anh ở thuộc tính `data-en` tương ứng.
- **Dự án** · Đối chiếu giá trị `data-project` trên thẻ với khóa dữ liệu trong JavaScript. Cập nhật cả hai ngôn ngữ, ảnh, công nghệ và liên kết.
- **Kiểm tra** · Xem lại bố cục ở chiều rộng 375, 1280 và 1440 px. Thử điều hướng bàn phím và chế độ giảm chuyển động.

## Cấu hình và an toàn

- Trang không cần khóa API hoặc cơ sở dữ liệu. Toàn bộ nội dung trong HTML đều có thể đọc công khai.
- Khi dùng lại mã nguồn, thay ảnh, thông tin cá nhân và đường dẫn liên hệ của tác giả trước khi triển khai.
- Logo các công cụ AI ở Chương 04 lấy từ [LobeHub Icons](https://github.com/lobehub/lobe-icons) (giấy phép MIT). Các logo là thương hiệu của chủ sở hữu tương ứng, chỉ dùng để nhận diện công cụ.
- Giao diện hỗ trợ `prefers-reduced-motion`. Trình duyệt cần kết nối Internet để tải phông từ Google Fonts.

## Giới hạn hiện tại

- Ảnh nhúng Base64 khiến `index.html` có dung lượng khoảng 2 MB. Trình duyệt phải tải lại cả tệp khi nội dung thay đổi.
- Thông tin từng dự án được cập nhật thủ công. Khi một dự án đổi địa chỉ hoặc chức năng, cần cập nhật lại phần giới thiệu.
- Hình giao diện AmiVie là bản minh họa với số liệu mẫu.

## Tác giả

**Nguyễn Quang Vinh** · [GitHub](https://github.com/NguyenVinh68)

Có thể xem lại [phiên bản React và Vite](https://github.com/NguyenVinh68/VinhPortfolio/tree/ee0c36fd48700962694f8d2d7e27fa41b665b7b9) trong lịch sử Git.

---

<p align="center"><sub>VinhPortfolio · Hành trình học và làm sản phẩm của Nguyễn Quang Vinh</sub></p>
