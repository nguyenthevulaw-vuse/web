# Bàn giao dự án Website Công ty Luật NTVLaw

Tài liệu này giúp bất kỳ phiên làm việc Claude (hoặc tài khoản Claude khác)
tiếp tục phát triển website mà không cần đọc lại lịch sử chat cũ.

> **Nguồn dữ liệu duy nhất là GitHub repo `nguyenthevulaw-vuse/web`, nhánh `main`.**
> Mọi thứ đã làm đều được commit + push lên đây. Tài khoản Claude nào kết nối
> được repo này là có đủ toàn bộ công việc để làm tiếp.

## 1. Tổng quan

- **Sản phẩm:** Website công ty Luật TNHH MTV Nguyễn Thế Vũ (NTVLaw).
- **Tên miền:** https://www.ntvlaw.vn
- **Công nghệ:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4.
- **Hosting:** Vercel — team "ASIF", project "web". **Push vào `main` là Vercel tự động deploy.**
- **Repo:** `nguyenthevulaw-vuse/web`. Nhánh sản phẩm: `main`.

## 2. Chạy & kiểm tra tại máy

```bash
npm install
npm run dev     # chạy thử local
npm run build   # BẮT BUỘC chạy trước khi đăng — không lỗi mới merge vào main
npm run lint
```

## 3. Các file quan trọng

- `src/lib/site-config.ts` — thông tin công ty (tên, hotline, email, địa chỉ, mạng xã hội). Sửa 1 nơi, toàn site cập nhật.
- `src/lib/data.ts` — dữ liệu: bài viết "Kiến thức pháp luật" (`articles`), lĩnh vực hành nghề, đội ngũ luật sư, FAQ.
- `src/lib/email.ts` — gửi email khi khách gửi form liên hệ.
- `src/app/kien-thuc-phap-luat/[slug]/page.tsx` — trang chi tiết bài viết (cách render nội dung).
- `public/` — ảnh (ví dụ `public/kien-thuc/<slug>.jpg`).
- `AGENTS.md` / `CLAUDE.md` — lưu ý về phiên bản Next.js.

## 4. Chức năng đã xây dựng

### a) Form liên hệ → email
- Luồng: form `/lien-he` → `POST /api/contact` → `src/lib/email.ts`.
- Gửi email qua **Microsoft Graph (Microsoft 365)**; nếu chưa cấu hình thì dùng **Resend** làm dự phòng.
- Khi khách gửi form: (1) email **thông báo** về `vunt@ntvlaw.vn`; (2) email **cảm ơn** gửi cho khách. Cả hai có nhận diện thương hiệu.
- **Biến môi trường** (giá trị lưu trong Vercel, KHÔNG để trong repo): `MS_GRAPH_TENANT_ID`, `MS_GRAPH_CLIENT_ID`, `MS_GRAPH_CLIENT_SECRET`, `MS_GRAPH_SENDER_EMAIL` (= `no-reply@ntvlaw.vn`); dự phòng: `RESEND_API_KEY`, `RESEND_FROM_EMAIL`; tùy chọn: `CONTACT_NOTIFICATION_EMAIL`, Supabase.

### b) Bài viết "Kiến thức pháp luật"
Thêm bài = thêm object vào đầu mảng `export const articles` trong `src/lib/data.ts`:
```ts
{
  id: "<số kế tiếp>",
  slug: "<không dấu, gạch nối>",
  title: "...",
  excerpt: "...",
  content: "<đoạn cách nhau 1 dòng trống; '## ' = tiêu đề mục; chèn ảnh: ![chú thích. Nguồn: ...](/kien-thuc/<slug>.jpg =1200x675)>",
  category: "doanh-nghiep | dan-su | lao-dong | dat-dai | hon-nhan-gia-dinh | hinh-su | thue | toa-an",
  author: "LS. Nguyễn Thế Vũ",
  published_at: "YYYY-MM-DD",
  image: "/kien-thuc/<slug>.jpg", // tùy chọn (ảnh đại diện)
},
```
Website tự thêm dòng miễn trừ trách nhiệm cuối mỗi bài.

### c) Tin pháp luật tự động (2 lần/ngày)
- Có một **tác vụ định kỳ (scheduled task)** chạy ~8h42 sáng & ~14h42 chiều (giờ VN): tự tìm tin pháp luật mới từ nguồn chính thống, viết 1–2 bài và **tự đăng** lên website.
- **Nguồn ảnh:** chỉ dùng ảnh giấy phép tự do (Unsplash/Pexels) hoặc cổng thông tin cơ quan nhà nước, có ghi nguồn. **Tuyệt đối không dùng ảnh có bản quyền của báo chí tư nhân.**
- **Quy tắc nội dung:** chỉ viết đúng theo nguồn, ghi rõ số hiệu/cơ quan/ngày hiệu lực, không bịa; dự thảo ghi rõ "Dự thảo"; chạy `build` trước, lỗi thì không đăng.
- ⚠️ **Lưu ý về quyền sở hữu:** tác vụ định kỳ này **gắn với tài khoản Claude đã tạo ra nó**. Tài khoản Claude khác KHÔNG xem/sửa/tạm dừng được nó (nhưng nó vẫn tự chạy). Muốn quản lý từ tài khoản khác thì tạo lại tác vụ trên tài khoản đó (dùng prompt chuẩn ở mục 6).

## 5. Quy trình đăng bài / deploy

1. `git fetch origin main && git checkout -B <nhánh-mới> origin/main`
2. Sửa code (thêm bài, ảnh...).
3. `npm run build` + `npm run lint` — phải sạch.
4. Commit, push nhánh.
5. Tạo PR vào `main` rồi merge (squash). Push vào `main` = website tự đăng.

## 6. Prompt chuẩn cho tin tự động

Prompt đầy đủ của tác vụ định kỳ (tìm tin → viết bài → đăng) được lưu trong cấu hình tác vụ trên tài khoản đã tạo. Tóm tắt yêu cầu: chỉ dùng nguồn chính thống (Quốc hội, Chính phủ, các bộ, Tòa án, VKS, VTV, VOV, Nhân Dân, Tuổi Trẻ, Pháp Luật); phạm vi doanh nghiệp/đầu tư/đất đai/hôn nhân gia đình/hình sự/dân sự/lao động/thuế/giấy phép; bố cục bài: mở bài → `## Nội dung mới đáng chú ý` → `## Đối tượng & phạm vi áp dụng` → `## Khuyến nghị từ NTVLaw`.

## 7. Cái gì KHÔNG nằm trong GitHub (cần truy cập riêng)

- **Biến bí mật / cấu hình:** nằm trong **Vercel** (project "web"), không nằm trong repo. Cần đăng nhập Vercel để xem/sửa.
- **Email Microsoft 365:** cấu hình trong Entra/Microsoft 365 admin (App registration + hộp thư `no-reply@ntvlaw.vn`).
- **Lịch sử hội thoại Claude:** không chuyển giữa các tài khoản — đó là lý do có tài liệu này.
- **Tác vụ định kỳ:** gắn với 1 tài khoản Claude (xem mục 4c).

## 8. Tài khoản Claude khác muốn làm tiếp — cần gì

1. Đăng nhập tài khoản Claude đó, mở Claude Code.
2. Kết nối GitHub và chọn repo `nguyenthevulaw-vuse/web` (tài khoản GitHub phải có quyền truy cập repo — là chủ sở hữu, hoặc được thêm làm collaborator).
3. Đọc file `ONBOARDING.md` này để nắm bối cảnh, rồi làm tiếp bình thường.
4. Nếu cần sửa email/biến môi trường: đăng nhập Vercel. Nếu cần quản lý tin tự động: tạo lại tác vụ định kỳ trên tài khoản đó.
