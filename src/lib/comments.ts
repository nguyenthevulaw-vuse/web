/**
 * Lớp truy vấn bình luận độc giả dưới mỗi bài Kiến thức pháp luật.
 *
 * Bình luận lưu ở Supabase (bảng `article_comments`, xem
 * `supabase/migrations/0002_comments.sql`). Khi CHƯA cấu hình Supabase, các
 * hàm ở đây trả về rỗng / báo "chưa sẵn sàng" để trang không lỗi.
 *
 * Độc giả chỉ gửi NỘI DUNG (không tên, không email). Bình luận được đăng công
 * khai ngay (approved = true), không cần duyệt thủ công. Quản trị viên vẫn có
 * thể ẩn/xoá một bình luận trong Supabase (đổi approved = false hoặc xoá dòng).
 */
import { createSupabaseServerClient } from "./supabase/server";

export type ArticleComment = {
  id: string;
  article_slug: string;
  content: string;
  parent_id: string | null;
  likes: number;
  created_at: string;
};

export async function getApprovedComments(slug: string): Promise<ArticleComment[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("article_comments")
    .select("id, article_slug, content, parent_id, likes, created_at")
    .eq("article_slug", slug)
    .eq("approved", true)
    .order("created_at", { ascending: true });

  if (error || !data) {
    if (error) console.error("[comments] Lỗi đọc bình luận:", error.message);
    return [];
  }
  return data as ArticleComment[];
}

export type CreateCommentResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "error" };

export async function createComment(input: {
  slug: string;
  content: string;
  parentId?: string | null;
}): Promise<CreateCommentResult> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { ok: false, reason: "not_configured" };

  const { error } = await supabase.from("article_comments").insert({
    article_slug: input.slug,
    content: input.content,
    parent_id: input.parentId ?? null,
    approved: true, // đăng ngay, không cần duyệt
    likes: 0,
  });

  if (error) {
    console.error("[comments] Lỗi lưu bình luận:", error.message);
    return { ok: false, reason: "error" };
  }
  return { ok: true };
}

/** Tăng 1 lượt thích cho bình luận đã duyệt. Trả về số like mới, hoặc null. */
export async function likeComment(id: string): Promise<number | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase.rpc("increment_comment_like", {
    comment_id: id,
  });
  if (error) {
    console.error("[comments] Lỗi tăng lượt thích:", error.message);
    return null;
  }
  return typeof data === "number" ? data : null;
}
