# Website trường học lập trình

## 1. Sửa thông tin
Mở `index.html`, sửa khối `CONFIG` (tên, địa chỉ, SĐT, Zalo) và mảng `COURSES` (khóa học, học phí...).

## 2. Nhận thông báo đăng ký
**Đã cấu hình sẵn: email qua FormSubmit** → longgiang382@gmail.com. Sau khi đưa web lên mạng, hãy tự gửi 1 đăng ký thử; FormSubmit gửi email xác nhận, bấm *Activate Form* một lần là xong. Các đăng ký sau về thẳng hộp thư.

Muốn thông báo tức thì qua Telegram thì dùng phương án dưới (tùy chọn):
**A. Telegram – tức thì trên điện thoại (khuyên dùng, miễn phí)**
1. Telegram → chat với @BotFather → `/newbot` → lấy **TOKEN**.
2. Nhắn bot của bạn 1 tin, mở `https://api.telegram.org/bot<TOKEN>/getUpdates` lấy `chat.id`.
3. cloudflare.com → Workers → tạo Worker, dán `worker.js`, thêm Secrets `TG_TOKEN`, `TG_CHAT_ID`, Deploy.
4. Dán URL Worker vào `CONFIG.endpoint` trong `index.html`.

**B. Email – Formspree.io**: tạo form, dán URL `https://formspree.io/f/xxxx` vào `CONFIG.endpoint` (mỗi đăng ký gửi về email bạn).

## 3. Đưa lên mạng lấy link
Kéo thả thư mục lên Netlify Drop / Cloudflare Pages / Vercel (miễn phí) → gửi link cho khách.

## Trợ lý AI (chatbot)

Nút robot ở cụm nút góc phải (trên Zalo và nút gọi). Trợ lý dùng chung máy chủ với kids.evo.edu.vn (`https://kids.evo.edu.vn/api/chat`, chạy Gemini trên Vercel), nên chỉ cần đặt `GEMINI_API_KEY` một lần ở dự án Vercel `kids-evo-edu-vn`. Ảnh trợ lý: `tro-ly.png`. Trợ lý không tự hiện khi popup đăng ký đang mở, và popup không tự hiện khi phụ huynh đang chat.

## Ảnh lớp học

Ảnh thật nằm trong `anh/lop/` (mỗi ảnh 2 cỡ: `-s.jpg` để hiển thị, bản không `-s` để phóng to). Mục "Ảnh lớp học" (`#anh-lop`) có lọc theo môn và xem ảnh lớn; mục "Ngoại khóa & cuộc thi" có thêm khối ảnh đội EVO STAR tại giải VEX. Thêm ảnh: chép 2 cỡ vào `anh/lop/` rồi thêm một dòng `<figure data-nhom="code|robo|art|thi">` giống các dòng sẵn có.
