"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Heart, Loader2, MessageCircle } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";

type Comment = {
  id: string;
  article_slug: string;
  content: string;
  parent_id: string | null;
  likes: number;
  created_at: string;
};

const T = {
  vi: {
    heading: "Bình luận",
    privacy:
      "Lưu ý: vui lòng không chia sẻ thông tin cá nhân hay chi tiết vụ việc riêng của bạn trong phần bình luận công khai. Bình luận sẽ hiển thị sau khi được kiểm duyệt.",
    placeholder: "Chia sẻ ý kiến của bạn về bài viết...",
    replyPlaceholder: "Viết trả lời...",
    submit: "Gửi bình luận",
    sending: "Đang gửi...",
    reply: "Trả lời",
    cancel: "Huỷ",
    pending:
      "Cảm ơn bạn! Bình luận đang chờ kiểm duyệt và sẽ hiển thị sau khi được duyệt.",
    error: "Có lỗi xảy ra, vui lòng thử lại.",
    notReady: "Tính năng bình luận sẽ sớm có mặt.",
    empty: "Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ ý kiến.",
    loading: "Đang tải bình luận...",
    reader: "Độc giả",
    tooShort: "Nội dung quá ngắn.",
    like: "Thích",
  },
  en: {
    heading: "Comments",
    privacy:
      "Note: please do not share personal information or private details of your case in this public comment section. Comments appear after moderation.",
    placeholder: "Share your thoughts on this article...",
    replyPlaceholder: "Write a reply...",
    submit: "Post comment",
    sending: "Sending...",
    reply: "Reply",
    cancel: "Cancel",
    pending:
      "Thank you! Your comment is awaiting moderation and will appear once approved.",
    error: "Something went wrong, please try again.",
    notReady: "Comments are coming soon.",
    empty: "No comments yet. Be the first to share your thoughts.",
    loading: "Loading comments...",
    reader: "Reader",
    tooShort: "Comment is too short.",
    like: "Like",
  },
};

const LIKED_KEY = "ntvlaw_liked_comments";

function readLiked(): Set<string> {
  try {
    const raw = localStorage.getItem(LIKED_KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}
function persistLiked(set: Set<string>) {
  try {
    localStorage.setItem(LIKED_KEY, JSON.stringify([...set]));
  } catch {
    /* localStorage có thể bị chặn — bỏ qua */
  }
}

function CommentForm({
  slug,
  parentId,
  lang,
  compact,
  onPending,
  onCancel,
}: {
  slug: string;
  parentId?: string | null;
  lang: Lang;
  compact?: boolean;
  onPending: () => void;
  onCancel?: () => void;
}) {
  const t = T[lang];
  const [content, setContent] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "notReady">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (content.trim().length < 2) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, content: content.trim(), parentId: parentId ?? null, website }),
      });
      if (res.status === 503) {
        setStatus("notReady");
        return;
      }
      if (!res.ok) {
        setStatus("error");
        return;
      }
      setContent("");
      setStatus("idle");
      onPending();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} className={compact ? "mt-3" : "mt-6"}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={compact ? 2 : 3}
        maxLength={2000}
        placeholder={compact ? t.replyPlaceholder : t.placeholder}
        className="w-full resize-y rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-primary-dark"
      />
      {/* Honeypot chống spam — ẩn với người dùng thật */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="mt-2 flex items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
        >
          {status === "sending" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : null}
          {status === "sending" ? t.sending : t.submit}
        </button>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="text-sm font-medium text-ink/50 hover:text-ink"
          >
            {t.cancel}
          </button>
        ) : null}
        {status === "error" ? (
          <span className="text-xs text-red-600">{t.tooShort}</span>
        ) : null}
        {status === "notReady" ? (
          <span className="text-xs text-ink/60">{t.notReady}</span>
        ) : null}
      </div>
    </form>
  );
}

function CommentItem({
  comment,
  replies,
  slug,
  lang,
  liked,
  onLike,
  onPending,
}: {
  comment: Comment;
  replies: Comment[];
  slug: string;
  lang: Lang;
  liked: Set<string>;
  onLike: (id: string) => void;
  onPending: (msg: string) => void;
}) {
  const t = T[lang];
  const [showReply, setShowReply] = useState(false);
  const [replyPending, setReplyPending] = useState(false);
  const isLiked = liked.has(comment.id);

  return (
    <div className="border-t border-ink/10 py-5 first:border-t-0">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary-dark">
          {t.reader.slice(0, 1)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs text-ink/50">
            <span className="font-semibold text-ink/80">{t.reader}</span>
            <span>·</span>
            <span>{formatDate(comment.created_at)}</span>
          </div>
          <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-ink/80">
            {comment.content}
          </p>
          <div className="mt-2 flex items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => onLike(comment.id)}
              aria-label={t.like}
              className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                isLiked ? "text-accent" : "text-ink/50 hover:text-accent"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isLiked ? "fill-accent" : ""}`} />
              {comment.likes > 0 ? comment.likes : null}
            </button>
            <button
              type="button"
              onClick={() => setShowReply((v) => !v)}
              className="font-medium text-ink/50 hover:text-primary-dark"
            >
              {t.reply}
            </button>
          </div>

          {showReply ? (
            replyPending ? (
              <p className="mt-3 rounded-lg bg-primary/5 px-3 py-2 text-xs text-ink/70">
                {t.pending}
              </p>
            ) : (
              <CommentForm
                slug={slug}
                parentId={comment.id}
                lang={lang}
                compact
                onCancel={() => setShowReply(false)}
                onPending={() => {
                  setReplyPending(true);
                  onPending(t.pending);
                }}
              />
            )
          ) : null}

          {replies.length > 0 ? (
            <div className="mt-4 space-y-4 border-l-2 border-ink/5 pl-4">
              {replies.map((r) => {
                const rLiked = liked.has(r.id);
                return (
                  <div key={r.id}>
                    <div className="flex items-center gap-2 text-xs text-ink/50">
                      <span className="font-semibold text-ink/80">{t.reader}</span>
                      <span>·</span>
                      <span>{formatDate(r.created_at)}</span>
                    </div>
                    <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-ink/80">
                      {r.content}
                    </p>
                    <button
                      type="button"
                      onClick={() => onLike(r.id)}
                      aria-label={t.like}
                      className={`mt-2 inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                        rLiked ? "text-accent" : "text-ink/50 hover:text-accent"
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${rLiked ? "fill-accent" : ""}`} />
                      {r.likes > 0 ? r.likes : null}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function ArticleComments({ slug, lang = "vi" }: { slug: string; lang?: Lang }) {
  const t = T[lang];
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [flash, setFlash] = useState<string | null>(null);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const likedRef = useRef<Set<string>>(new Set());

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/comments?slug=${encodeURIComponent(slug)}`);
      const data = await res.json();
      setComments(Array.isArray(data.comments) ? data.comments : []);
    } catch {
      setComments([]);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    let active = true;
    (async () => {
      await load();
      if (!active) return;
      // Đọc danh sách đã thích từ localStorage (chỉ có ở phía trình duyệt).
      const init = readLiked();
      likedRef.current = init;
      setLiked(new Set(init));
    })();
    return () => {
      active = false;
    };
  }, [load]);

  const onLike = useCallback(async (id: string) => {
    if (likedRef.current.has(id)) return; // mỗi trình duyệt chỉ thích 1 lần
    const next = new Set(likedRef.current);
    next.add(id);
    likedRef.current = next;
    setLiked(new Set(next));
    persistLiked(next);
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, likes: c.likes + 1 } : c)),
    );
    try {
      await fetch("/api/comments/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
    } catch {
      /* bỏ qua lỗi mạng — số hiển thị vẫn lạc quan */
    }
  }, []);

  const topLevel = comments.filter((c) => !c.parent_id);
  const repliesByParent = new Map<string, Comment[]>();
  for (const c of comments) {
    if (c.parent_id) {
      const arr = repliesByParent.get(c.parent_id) ?? [];
      arr.push(c);
      repliesByParent.set(c.parent_id, arr);
    }
  }

  return (
    <section className="mx-auto mt-16 max-w-3xl border-t border-ink/10 pt-10">
      <h2 className="flex items-center gap-2 text-xl font-bold text-ink">
        <MessageCircle className="h-5 w-5 text-primary-dark" />
        {t.heading}
        {topLevel.length > 0 ? (
          <span className="text-base font-semibold text-ink/40">({comments.length})</span>
        ) : null}
      </h2>

      <p className="mt-3 rounded-xl bg-primary-dark/[0.03] px-4 py-3 text-xs leading-relaxed text-ink/60">
        {t.privacy}
      </p>

      <CommentForm slug={slug} lang={lang} onPending={() => setFlash(t.pending)} />

      {flash ? (
        <p className="mt-3 rounded-lg bg-primary/5 px-4 py-3 text-sm text-ink/80">{flash}</p>
      ) : null}

      <div className="mt-8">
        {loading ? (
          <p className="flex items-center gap-2 text-sm text-ink/50">
            <Loader2 className="h-4 w-4 animate-spin" />
            {t.loading}
          </p>
        ) : topLevel.length === 0 ? (
          <p className="text-sm text-ink/50">{t.empty}</p>
        ) : (
          <div>
            {topLevel.map((c) => (
              <CommentItem
                key={c.id}
                comment={c}
                replies={repliesByParent.get(c.id) ?? []}
                slug={slug}
                lang={lang}
                liked={liked}
                onLike={onLike}
                onPending={(msg) => setFlash(msg)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
