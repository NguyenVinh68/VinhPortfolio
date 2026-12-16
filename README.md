# VinhPortfolio

Portfolio cá nhân của **Nguyễn Quang Vinh**, sinh viên Công nghệ thông tin tại Trường Đại học Kinh doanh và Công nghệ Hà Nội (HUBT), đang tìm cơ hội thực tập Web Developer.

Trang được viết như một câu chuyện năm chương, có hai ngôn ngữ Việt/Anh.

## Nội dung

| Chương | Nội dung |
| --- | --- |
| 01 · Giới thiệu | Mình là ai, điều gì khiến mình chọn công nghệ |
| 02 · Dự án | Các dự án cá nhân, mỗi dự án có trang case study: vấn đề, giải pháp, công nghệ, giới hạn hiện tại |
| 03 · Kỹ năng | Công cụ đã dùng, nhóm theo Frontend, Backend, Database, Testing & Deploy, Desktop & Mobile |
| 04 · Hành trình | Các mốc học tập và làm việc, bấm vào từng mốc để đọc tiếp |
| 05 · Liên hệ | Email, điện thoại, Zalo, LinkedIn, GitHub, Facebook |

## Kỹ thuật

- **Một file `index.html` duy nhất**: HTML, CSS và JavaScript thuần, không framework, không bước build. Ảnh được nhúng base64.
- **Song ngữ**: nội dung tiếng Anh nằm trong thuộc tính `data-en`, JavaScript đổi chữ khi bấm nút EN/VI.
- **Chuyển động**: hiện dần khi cuộn bằng `IntersectionObserver`, dải công cụ chạy bằng CSS animation, tôn trọng `prefers-reduced-motion`.
- **Responsive**: kiểm tra ở 375px, 1280px và 1440px.
- **Phông chữ**: Anton, Be Vietnam Pro, IBM Plex Mono, Patrick Hand (Google Fonts), đều đủ dấu tiếng Việt.

## Chạy trên máy

Không cần cài đặt. Mở `index.html` bằng trình duyệt, hoặc chạy một máy chủ tĩnh:

```bash
python -m http.server 8000
```

rồi mở http://localhost:8000.

## Triển khai

Triển khai trên Vercel dưới dạng trang tĩnh. `vercel.json` tắt bước cài đặt và build, phục vụ thẳng thư mục gốc.

## Giới hạn hiện tại

- File khoảng 2 MB vì ảnh nhúng base64; tách ảnh ra file riêng sẽ giúp tải nhanh hơn và cache tốt hơn.
- Ảnh minh họa và bản phác giao diện AmiVie là ảnh minh họa, số liệu trong đó là dữ liệu mẫu.

## Lịch sử

Phiên bản trước (React 19 + Vite) vẫn còn trong lịch sử git, ở commit `ee0c36f`.
