"use client";

import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useGuideVideos } from "@/components/video/use-guide-videos";
import { VideoPlayerModal } from "@/components/video/video-player-modal";
import type { GuideVideo } from "@/lib/types";
import { dict, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const T = {
  vi: { all: "Tất cả", newest: "Mới nhất", watch: "Xem video", filter: "Lọc video theo chủ đề" },
  en: { all: "All", newest: "Latest", watch: "Watch video", filter: "Filter videos by topic" },
};

/**
 * Thư viện video của trang /video: video mới nhất hiện lớn ở trên, các video
 * còn lại xếp lưới bên dưới, kèm nút lọc theo chủ đề. Chủ đề lấy từ chính danh
 * sách video nên không phải khai báo thêm.
 */
export function VideoLibrary({ lang = "vi" }: { lang?: Lang }) {
  const t = T[lang];
  const videos = useGuideVideos(lang);
  const [topic, setTopic] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeId) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveId(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId]);

  const topics = [...new Set(videos.flatMap((v) => (v.topic ? [v.topic] : [])))];
  const shown = topic ? videos.filter((v) => v.topic === topic) : videos;
  const featured = topic ? null : shown[0];
  const rest = featured ? shown.slice(1) : shown;
  const activeVideo = videos.find((v) => v.id === activeId) ?? null;

  return (
    <>
      {topics.length > 1 ? (
        <div role="group" aria-label={t.filter} className="flex flex-wrap gap-2">
          {[null, ...topics].map((item) => (
            <button
              key={item ?? "all"}
              type="button"
              aria-pressed={topic === item}
              onClick={() => setTopic(item)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                topic === item ? "bg-primary text-white" : "bg-ink/5 text-ink/70 hover:bg-ink/10",
              )}
            >
              {item ?? t.all}
            </button>
          ))}
        </div>
      ) : null}

      {featured ? (
        <article className="group relative mt-10 grid overflow-hidden rounded-2xl border border-ink/10 bg-white transition-shadow hover:shadow-lg hover:shadow-primary/5 lg:grid-cols-2">
          <VideoThumb video={featured} large />
          <div className="flex flex-col justify-center p-5 sm:p-8">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                {t.newest}
              </span>
              {featured.topic ? <Badge>{featured.topic}</Badge> : null}
            </div>
            <VideoTitle
              video={featured}
              onPlay={setActiveId}
              className="mt-4 text-xl leading-snug sm:text-2xl"
            />
            {featured.note ? (
              <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-ink/60">
                {featured.note}
              </p>
            ) : null}
            <span
              aria-hidden
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-dark"
            >
              <Play className="h-4 w-4 fill-current" />
              {t.watch}
            </span>
          </div>
        </article>
      ) : null}

      {rest.length > 0 ? (
        <div className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3", featured ? "mt-6" : "mt-10")}>
          {rest.map((video) => (
            <article
              key={video.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
            >
              <VideoThumb video={video} />
              <div className="flex flex-1 flex-col items-start p-5">
                {video.topic ? <Badge>{video.topic}</Badge> : null}
                <VideoTitle video={video} onPlay={setActiveId} className="mt-3 text-base" />
                {video.note ? (
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">
                    {video.note}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {activeVideo ? (
        <VideoPlayerModal
          video={activeVideo}
          closeLabel={dict[lang].videoRail.close}
          onClose={() => setActiveId(null)}
        />
      ) : null}
    </>
  );
}

/** Tựa video là nút phát; vùng bấm phủ kín cả thẻ. */
function VideoTitle({
  video,
  onPlay,
  className,
}: {
  video: GuideVideo;
  onPlay: (id: string) => void;
  className?: string;
}) {
  return (
    <h2 className={cn("font-bold text-ink group-hover:text-primary-dark", className)}>
      <button
        type="button"
        onClick={() => onPlay(video.id)}
        className="text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary"
      >
        {video.title}
      </button>
    </h2>
  );
}

/**
 * Ảnh bìa. YouTube không phải video nào cũng có ảnh lớn (maxresdefault): khi
 * thiếu, YouTube trả về một ảnh xám 120px, lúc đó đổi sang ảnh hqdefault.
 */
function VideoThumb({ video, large = false }: { video: GuideVideo; large?: boolean }) {
  const base = `https://img.youtube.com/vi/${video.youtubeId}`;

  function swapIfMissing(img: HTMLImageElement | null) {
    const smaller = `${base}/hqdefault.jpg`;
    if (video.poster || !img?.complete || img.src === smaller) return;
    if (img.naturalWidth <= 120) img.src = smaller;
  }

  return (
    <div className={cn("relative aspect-video overflow-hidden bg-ink/5", large && "lg:h-full lg:w-full")}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={swapIfMissing}
        src={video.poster ?? `${base}/maxresdefault.jpg`}
        alt=""
        loading={large ? "eager" : "lazy"}
        onLoad={(e) => swapIfMissing(e.currentTarget)}
        onError={(e) => swapIfMissing(e.currentTarget)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-ink/10 transition-colors group-hover:bg-ink/25">
        <span
          className={cn(
            "flex items-center justify-center rounded-full bg-white/90 text-primary shadow-md",
            large ? "h-16 w-16" : "h-12 w-12",
          )}
        >
          <Play className={cn("translate-x-0.5 fill-current", large ? "h-8 w-8" : "h-6 w-6")} />
        </span>
      </span>
    </div>
  );
}
