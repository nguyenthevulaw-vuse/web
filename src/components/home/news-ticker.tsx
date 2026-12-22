"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Megaphone } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Article } from "@/lib/types";
import { type Lang, localizedHref } from "@/lib/i18n";

const T = {
  vi: { label: "Tin mới", prev: "Tin trước", next: "Tin tiếp theo" },
  en: { label: "Latest", prev: "Previous", next: "Next" },
};

// Tốc độ chữ chạy: ~90ms cho mỗi ký tự trong tiêu đề, giới hạn trong
// khoảng 10-22s để tiêu đề ngắn không chạy quá nhanh, tiêu đề dài không
// chạy quá lâu.
function marqueeDuration(title: string) {
  return Math.min(22, Math.max(10, title.length * 0.09));
}

/**
 * Thanh tin tức chạy — tiêu đề bài viết mới nhất trượt ngang liên tục
 * (marquee) qua thanh, tự động chuyển sang tin tiếp theo khi chạy hết một
 * lượt; có thể chuyển tay bằng nút mũi tên trái/phải hoặc dừng khi rê chuột.
 */
export function NewsTicker({ articles, lang = "vi" }: { articles: Article[]; lang?: Lang }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = T[lang];

  if (articles.length === 0) return null;

  const current = articles[index];

  function goTo(delta: number) {
    setIndex((i) => (i + delta + articles.length) % articles.length);
  }

  return (
    <div
      className="border-b border-ink/10 bg-primary/5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Container className="flex items-center gap-3 py-2.5">
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-white sm:flex">
          <Megaphone className="h-3.5 w-3.5" />
          {t.label}
        </span>

        <button
          type="button"
          onClick={() => goTo(-1)}
          aria-label={t.prev}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:border-primary-dark hover:text-primary-dark"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <Link
            key={current.slug}
            href={localizedHref(`/kien-thuc-phap-luat/${current.slug}`, lang)}
            onAnimationEnd={() => {
              if (articles.length > 1) goTo(1);
            }}
            style={{
              "--marquee-duration": `${marqueeDuration(current.title)}s`,
              animationPlayState: paused ? "paused" : "running",
              animationIterationCount: articles.length > 1 ? 1 : Infinity,
            } as React.CSSProperties}
            className="animate-marquee inline-block whitespace-nowrap text-sm font-medium text-ink/80 transition-colors hover:text-primary-dark"
          >
            {current.title}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => goTo(1)}
          aria-label={t.next}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:border-primary-dark hover:text-primary-dark"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </Container>
    </div>
  );
}
