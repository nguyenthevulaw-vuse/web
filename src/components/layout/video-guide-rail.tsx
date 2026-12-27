"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Play, Video, X } from "lucide-react";
import { guideVideos } from "@/lib/data";
import type { GuideVideo } from "@/lib/types";
import { langFromPathname, dict, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Cột "Video hướng dẫn pháp luật" — một hộp video gọn gàng:
 * video nổi bật (mới nhất) ở trên, các video còn lại liệt kê bên dưới.
 *
 * - Màn hình ≥1280px: hộp cố định LUÔN hiển thị ở bên phải, nằm trong khoảng
 *   lề đã chừa sẵn (xem .video-rail trong globals.css) nên không đè nội dung.
 * - Màn hình nhỏ hơn: nút nhỏ ở cạnh phải, bấm để mở hộp dạng trượt.
 * - Bấm một video sẽ mở trình phát dạng cửa sổ nổi, chỉ tải khi người xem bấm
 *   phát: iframe youtube-nocookie với video YouTube, thẻ <video> với file mp4
 *   lưu trong public/video/.
 * - Hộp tự ẩn khi cuộn tới Footer để không che chân trang.
 */
export function VideoGuideRail() {
  const pathname = usePathname();
  const lang = langFromPathname(pathname);
  const t = dict[lang].videoRail;
  const [open, setOpen] = useState(false); // hộp trượt ở màn hình nhỏ
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false); // ẩn khi tới Footer

  const published = useSyncExternalStore(subscribeClock, publishedCount, () => 0);
  const videos = guideVideos
    .filter((v) => !v.publishAt || (published > 0 && isPublished(v)))
    .map((v) => localize(v, lang));
  const activeVideo = videos.find((v) => v.id === activeId) ?? null;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (activeId) setActiveId(null);
      else if (open) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, open]);

  // Ẩn hộp video cố định khi Footer lọt vào khung nhìn.
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (videos.length === 0) return null;

  return (
    <>
      {/* ===== Màn hình lớn: hộp video cố định luôn hiển thị ===== */}
      <aside
        aria-label={t.title}
        className={cn(
          "video-rail hidden max-h-[max(20rem,calc(100vh-21rem))] flex-col overflow-hidden rounded-2xl bg-white shadow-xl shadow-ink/15 ring-1 ring-ink/10 transition-opacity duration-300 xl:flex",
          hidden ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        <PanelHeader title={t.title} />
        <VideoBox videos={videos} onPlay={setActiveId} />
      </aside>

      {/* ===== Màn hình nhỏ: nút mở + hộp trượt ===== */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t.open}
        className={cn(
          "fixed right-0 top-1/2 z-30 -translate-y-1/2 rounded-l-xl bg-primary py-4 pl-3 pr-2.5 text-white shadow-lg shadow-ink/20 transition-all hover:brightness-95 xl:hidden",
          open ? "pointer-events-none translate-x-full opacity-0" : "opacity-100",
        )}
      >
        <span className="flex flex-col items-center gap-2">
          <Video className="h-5 w-5" />
          <span className="text-xs font-semibold [writing-mode:vertical-rl]">
            {t.short}
          </span>
        </span>
      </button>

      <div
        onClick={() => setOpen(false)}
        aria-hidden
        className={cn(
          "fixed inset-0 z-40 bg-ink/20 transition-opacity xl:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <aside
        aria-label="Video hướng dẫn pháp luật"
        className={cn(
          "fixed right-0 top-1/2 z-50 flex max-h-[85vh] w-[340px] max-w-[88vw] -translate-y-1/2 flex-col overflow-hidden rounded-l-2xl bg-white shadow-2xl shadow-ink/25 ring-1 ring-ink/10 transition-transform duration-300 xl:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <PanelHeader title={t.title} closeLabel={t.close} onClose={() => setOpen(false)} />
        <VideoBox videos={videos} onPlay={setActiveId} />
      </aside>

      {/* ===== Trình phát video (mọi kích thước) ===== */}
      {activeVideo ? (
        <div
          onClick={() => setActiveId(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/70 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveId(null)}
              aria-label={t.close}
              className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow transition-colors hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-video w-full">
              {activeVideo.src ? (
                <video
                  src={activeVideo.src}
                  poster={activeVideo.poster}
                  aria-label={activeVideo.title}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full"
                />
              ) : (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full"
                />
              )}
            </div>
            <div className="bg-white px-4 py-3">
              <p className="text-sm font-semibold text-ink">{activeVideo.title}</p>
              {activeVideo.note ? (
                <p className="mt-1 text-xs leading-relaxed text-ink/70">{activeVideo.note}</p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

/** Video hẹn giờ: trang tĩnh không biết giờ hiện tại nên chỉ xét ở trình duyệt. */
function isPublished(video: GuideVideo): boolean {
  return !video.publishAt || Date.parse(video.publishAt) <= Date.now();
}

function publishedCount(): number {
  return guideVideos.filter((v) => v.publishAt && isPublished(v)).length;
}

function subscribeClock(onChange: () => void): () => void {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}

/** Lấy phần chữ theo ngôn ngữ của trang; thiếu bản tiếng Anh thì giữ tiếng Việt. */
function localize(video: GuideVideo, lang: Lang): GuideVideo {
  return lang === "en" && video.en ? { ...video, ...video.en } : video;
}

function PanelHeader({
  title,
  closeLabel = "Đóng",
  onClose,
}: {
  title: string;
  closeLabel?: string;
  onClose?: () => void;
}): ReactNode {
  return (
    <div className="flex items-center justify-between gap-2 bg-primary px-4 py-3 text-white">
      <span className="flex items-center gap-2 text-sm font-bold leading-tight">
        <Video className="h-4 w-4 shrink-0" /> {title}
      </span>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="rounded-full p-1 transition-colors hover:bg-white/15"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}

/**
 * Nội dung hộp video: video nổi bật (đầu danh sách) hiển thị lớn kèm ảnh
 * đại diện; các video còn lại liệt kê bên dưới theo dạng dòng gọn.
 */
function VideoBox({
  videos,
  onPlay,
}: {
  videos: GuideVideo[];
  onPlay: (id: string) => void;
}): ReactNode {
  const [featured, ...rest] = videos;

  return (
    <div className="flex flex-col gap-3 overflow-y-auto p-3">
      {/* Video nổi bật */}
      <button type="button" onClick={() => onPlay(featured.id)} className="group text-left">
        <span className="relative block overflow-hidden rounded-xl ring-1 ring-ink/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={featured.poster ?? `https://img.youtube.com/vi/${featured.youtubeId}/hqdefault.jpg`}
            alt={featured.title}
            loading="lazy"
            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-ink/10 transition-colors group-hover:bg-ink/25">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-primary shadow-md">
              <Play className="h-6 w-6 translate-x-0.5 fill-current" />
            </span>
          </span>
        </span>
        <span className="mt-2 block text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-primary">
          {featured.title}
        </span>
        {featured.topic ? (
          <span className="mt-1 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
            {featured.topic}
          </span>
        ) : null}
      </button>

      {/* Các video còn lại */}
      {rest.length > 0 ? (
        <ul className="flex flex-col divide-y divide-ink/10 border-t border-ink/10">
          {rest.map((video) => (
            <li key={video.id}>
              <button
                type="button"
                onClick={() => onPlay(video.id)}
                className="group flex w-full items-start gap-2 py-2.5 text-left"
              >
                <Video className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm leading-snug text-ink/80 transition-colors group-hover:text-primary">
                  {video.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
