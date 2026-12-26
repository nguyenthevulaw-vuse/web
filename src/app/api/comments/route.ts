import { NextResponse } from "next/server";
import { z } from "zod";
import { createComment, getApprovedComments } from "@/lib/comments";

// GET /api/comments?slug=... → danh sách bình luận ĐÃ duyệt của một bài.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim();
  if (!slug) {
    return NextResponse.json({ error: "Thiếu slug bài viết." }, { status: 400 });
  }
  const comments = await getApprovedComments(slug);
  return NextResponse.json({ comments });
}

const createSchema = z.object({
  slug: z.string().trim().min(1).max(200),
  content: z.string().trim().min(2, "Nội dung quá ngắn").max(2000, "Nội dung quá dài"),
  // Bình luận trả lời (tuỳ chọn) — id của bình luận cha.
  parentId: z.string().uuid().nullish(),
  // Honeypot chống spam bot — trường ẩn, người thật không điền.
  website: z.string().max(0).optional(),
});

// POST /api/comments → gửi một bình luận mới (chờ duyệt). Chỉ cần nội dung.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ." }, { status: 400 });
  }

  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Dữ liệu chưa hợp lệ.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // Honeypot bị điền → coi như spam, trả về "thành công" giả để không lộ cơ chế.
  if (parsed.data.website) {
    return NextResponse.json({ success: true, pending: true });
  }

  const result = await createComment({
    slug: parsed.data.slug,
    content: parsed.data.content,
    parentId: parsed.data.parentId ?? null,
  });

  if (!result.ok) {
    if (result.reason === "not_configured") {
      return NextResponse.json(
        { error: "Tính năng bình luận chưa sẵn sàng." },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { error: "Có lỗi xảy ra, vui lòng thử lại sau." },
      { status: 500 },
    );
  }

  // pending = true: bình luận đã nhận nhưng đang chờ duyệt, chưa hiển thị công khai.
  return NextResponse.json({ success: true, pending: true });
}
