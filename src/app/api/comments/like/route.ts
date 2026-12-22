import { NextResponse } from "next/server";
import { z } from "zod";
import { likeComment } from "@/lib/comments";

const likeSchema = z.object({ id: z.string().uuid() });

// POST /api/comments/like → tăng 1 lượt thích cho một bình luận đã duyệt.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ." }, { status: 400 });
  }

  const parsed = likeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu chưa hợp lệ." }, { status: 400 });
  }

  const likes = await likeComment(parsed.data.id);
  if (likes === null) {
    return NextResponse.json(
      { error: "Không thể thực hiện, vui lòng thử lại sau." },
      { status: 400 },
    );
  }
  return NextResponse.json({ likes });
}
