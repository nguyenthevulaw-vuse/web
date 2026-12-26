-- ============================================================================
-- NTVLaw — Bình luận độc giả dưới mỗi bài Kiến thức pháp luật
--
-- Chạy file này trong Supabase SQL Editor (hoặc `supabase db push`) SAU
-- `0001_init.sql`. An toàn khi chạy lại nhiều lần.
--
-- Nguyên tắc:
--   - Độc giả CHỈ gửi nội dung bình luận (không tên, không email).
--   - Bình luận mặc định ở trạng thái CHỜ DUYỆT (approved = false) và KHÔNG
--     hiển thị công khai cho tới khi được duyệt.
--   - Qua API công khai (anon key): ai cũng GỬI được bình luận chờ duyệt và
--     ĐỌC được bình luận ĐÃ duyệt; không ai sửa/xoá/duyệt được.
--   - Duyệt bình luận: đổi cột approved = true trong Supabase Dashboard
--     (hoặc dùng service role key qua trang quản trị tuỳ chọn).
-- ============================================================================

create table if not exists public.article_comments (
  id uuid primary key default gen_random_uuid(),
  -- slug của bài viết (khớp public.articles.slug; không đặt khoá ngoại để bình
  -- luận vẫn giữ được kể cả khi bài dùng dữ liệu mẫu, chưa có trong bảng).
  article_slug text not null,
  content text not null check (char_length(content) between 2 and 2000),
  -- Bình luận trả lời: trỏ tới bình luận cha (1 cấp). Null = bình luận gốc.
  parent_id uuid references public.article_comments(id) on delete cascade,
  likes integer not null default 0 check (likes >= 0),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists article_comments_slug_idx
  on public.article_comments (article_slug, approved, created_at);
create index if not exists article_comments_parent_idx
  on public.article_comments (parent_id);

alter table public.article_comments enable row level security;

-- Công khai: chỉ ĐỌC được bình luận đã duyệt.
drop policy if exists "Public can read approved comments" on public.article_comments;
create policy "Public can read approved comments"
  on public.article_comments for select
  using (approved = true);

-- Công khai: ai cũng GỬI được, nhưng bắt buộc approved = false và không có
-- lượt thích sẵn — không thể tự duyệt hay tự thêm like khi tạo.
drop policy if exists "Anyone can submit a pending comment" on public.article_comments;
create policy "Anyone can submit a pending comment"
  on public.article_comments for insert
  with check (approved = false and likes = 0);

-- Không tạo policy UPDATE/DELETE cho anon → không ai sửa/xoá qua API công khai.
-- Việc duyệt (approved = true) làm trong Dashboard hoặc bằng service role key.

-- Tăng lượt thích an toàn: hàm security definer, chỉ cộng 1 cho bình luận ĐÃ
-- duyệt. Cho phép anon gọi mà không cần quyền UPDATE trực tiếp lên bảng.
create or replace function public.increment_comment_like(comment_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  new_likes integer;
begin
  update public.article_comments
    set likes = likes + 1
    where id = comment_id and approved = true
    returning likes into new_likes;
  return new_likes; -- null nếu không tìm thấy / chưa duyệt
end;
$$;

grant execute on function public.increment_comment_like(uuid) to anon, authenticated;
