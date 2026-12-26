-- ============================================================================
-- NTVLaw — Bình luận độc giả: ĐĂNG NGAY, không cần duyệt thủ công
--
-- Chạy file này trong Supabase SQL Editor SAU `0002_comments.sql`.
-- An toàn khi chạy lại nhiều lần.
--
-- Sau khi chạy:
--   - Bình luận mới hiển thị công khai NGAY (approved = true).
--   - Quản trị viên vẫn có thể ẩn một bình luận (đổi approved = false) hoặc
--     xoá dòng trong Table Editor.
-- ============================================================================

-- 1) Bình luận mới mặc định đã được đăng.
alter table public.article_comments
  alter column approved set default true;

-- 2) Cho phép gửi bình luận đã đăng (approved = true). Vẫn chặn tự thêm like.
drop policy if exists "Anyone can submit a pending comment" on public.article_comments;
drop policy if exists "Anyone can submit a comment" on public.article_comments;
create policy "Anyone can submit a comment"
  on public.article_comments for insert
  with check (likes = 0);

-- 3) Hiển thị ngay những bình luận đang chờ từ trước (nếu có).
update public.article_comments
  set approved = true
  where approved = false;
