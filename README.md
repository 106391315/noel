# 🎄 Giáng sinh cùng anh nhé?

Trang web nhỏ để mời người ấy đi chơi Giáng sinh: hỏi "Em đi chơi Giáng sinh với anh nhé?", rồi cùng chọn ngày, món ăn, tráng miệng và hoạt động. Cuối cùng em ấy thấy bảng tóm tắt, và kết quả được gửi về cho bạn.

## Luồng trang

`index.html` → `thankyou.html` → `date.html` → `food.html` → `dessert.html` → `activities.html` → `lastpage.html`

## Nhận lựa chọn của em ấy

Sửa file `js/config.js`:
- `WEB3FORMS_KEY`: đăng ký email ở https://web3forms.com, dán access key nhận được vào đây → mỗi khi em chọn xong, email về hộp thư của bạn.
- `MY_PHONE`: số điện thoại của bạn → hiện thêm nút nhắn SMS.

Dù không cài gì, trang cuối luôn có nút "Gửi cho anh" (chia sẻ qua Messenger/Zalo/tin nhắn hoặc sao chép).

## Cấu trúc

- `css/base.css` – màu sắc, nút, lưới chọn món, hiệu ứng dùng chung
- `js/snow.js` – tuyết, pháo giấy, lấp lánh, biểu tượng bay lên (tự tắt khi máy bật "giảm chuyển động")
- `js/plan.js` – lưu lựa chọn giữa các trang
- `js/config.js` – cấu hình nhận kết quả
- `css/christmas.css`, `css/lastpage.css`, `css/date.css`, `css/tree.css` – style riêng từng trang
- `food/`, `activities/` – ảnh các lựa chọn (`.jpeg`)
- `cat.mp4` (+ `cat_poster.jpg`) – bản nhẹ của `cat.gif`; `cat.gif` giữ làm dự phòng

HTML, CSS, JavaScript thuần – chạy được trên GitHub Pages.
