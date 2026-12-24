# Merry Christmas ♡ — Deluxe

Website Giáng sinh tĩnh bằng HTML, CSS và JavaScript, chạy trên GitHub Pages.

## Thành phần chính
- `index.html`: nội dung website và các khu vực tương tác.
- `style.css`: giao diện pastel hồng – kem – vàng champagne và animation.
- `script.js`: tuyết rơi, hạt sáng, hiệu ứng nhấn, mở phong thư, hộp quà và nhạc nền.
- `assets/images/my-christmas-tree.jpg`: ảnh cây thông thật bạn gửi, chỉ crop và chỉnh sáng/tương phản nhẹ.

## Thay ảnh kỷ niệm
Đặt ba ảnh cá nhân vào `assets/images/` với tên:
- `memory-1.jpg`
- `memory-2.jpg`
- `memory-3.jpg`

## Thêm nhạc piano
Đặt tệp nhạc bạn có quyền sử dụng tại `assets/music/piano.mp3`. Người xem cần nhấn nút Nhạc nền để phát; trang không tự bật tiếng.

## Chỉnh lời nhắn
Mở `index.html`, tìm `data-message` trong các nút phong thư, phần `.gift-message` và `.final-letter` để sửa nội dung theo ý bạn.

## Hiệu ứng đã thêm
- Tuyết rơi và bụi sao tương tác theo con trỏ.
- Hạt sáng bùng nhẹ khi nhấn, mở thư và mở hộp quà.
- Thanh tiến trình cuộn trang và điều hướng đánh dấu chương đang xem.
- Các phần nội dung xuất hiện khi cuộn đến.
- Các phong thư có hiệu ứng mở nắp, lá thư trượt lên và hộp lời nhắn xuất hiện theo nhịp.
- Hiệu ứng nghiêng nhẹ trên ảnh cây thông.
- Ánh sáng lướt trên nút và khung tranh, các ngôi sao nhấp nháy, cây thông nổi nhẹ.
- Nút thả tim và pháo bụi hình trái tim.
- Tôn trọng cài đặt giảm chuyển động của thiết bị và giới hạn hiệu ứng để chạy mượt hơn trên điện thoại.

## Đưa lên GitHub Pages
1. Tạo repository mới trên GitHub.
2. Tải toàn bộ nội dung thư mục này lên nhánh `main`, giữ nguyên cấu trúc.
3. Vào **Settings → Pages**.
4. Chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, sau đó Save.
5. Mở đường dẫn GitHub Pages mà GitHub cung cấp.

Không cần cài backend hoặc framework. Google Fonts cần kết nối Internet; nếu ngoại tuyến, trang sẽ dùng font dự phòng.
