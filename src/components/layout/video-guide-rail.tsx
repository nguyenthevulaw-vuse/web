"use client";

import { useEffect, useState } from "react";
import { Play, Video, X } from "lucide-react";
import { guideVideos } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Bảng "Video hướng dẫn pháp luật" đặt dọc theo cạnh phải mọi trang.
 *
 * - Ở trạng thái thu gọn: một tab dọc nhỏ nằm sát cạnh phải, giữa màn hình.
 * - Khi mở: trượt ra một bảng liệt kê video theo chiều dọc (ảnh thu nhỏ +
 *   tiêu đề + chủ đề). Bấm vào một video sẽ mở trình phát YouTube dạng cửa
 *   sổ nổi; iframe chỉ được tải khi người xem thực sự bấm phát (nhẹ trang).
 *
 * Đặt trong layout gốc nên hiển thị trên toàn bộ website. Tab thu gọn nằm
 * ở giữa chiều dọc, không đè lên thanh nút liên hệ nổi ở góc dưới bên phải.
 */
export function VideoGuideRail() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeVideo = guideVideos.find((v) => v.youtubeId === activeId) ?? null;

  // Phím Esc: ưu tiên đóng trình phát trước, sau đó mới đóng bảng danh sách.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (activeId) setActiveId(null);
      else if (open) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, open]);

  if (guideVideos.length === 0) return null;

  return (
    <>
      {/* Tab thu gọn ở cạnh phải, giữa chiều dọc */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Mở danh sách video hướng dẫn pháp luật"
        className={cn(
          "fixed right-0 top-1/2 z-30 -translate-y-1/2 rounded-l-xl bg-primary py-4 pl-3 pr-2.5 text-white shadow-lg shadow-ink/20 transition-all hover:brightness-95",
          open ? "pointer-events-none translate-x-full opacity-0" : "opacity-100",
        )}
      >
        <span className="flex flex-col items-center gap-2">
          <Video className="h-5 w-5" />
          <span className="text-xs font-semibold [writing-mode:vertical-rl]">
            Video pháp luật
          </span>
        </span>
      </button>

      {/* Lớp nền mờ khi mở bảng (bấm để đóng) */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden
        className={cn(
          "fixed inset-0 z-40 bg-ink/20 transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Bảng danh sách video dọc bên phải */}
      <aside
        aria-label="Video hướng dẫn pháp luật"
        className={cn(
          "fixed right-0 top-1/2 z-50 flex max-h-[82vh] w-[340px] max-w-[85vw] -translate-y-1/2 flex-col overflow-hidden rounded-l-2xl bg-white shadow-2xl shadow-ink/25 ring-1 ring-ink/10 transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between gap-2 bg-primary px-4 py-3 text-white">
          <span className="flex items-center gap-2 text-sm font-bold">
            <Video className="h-4 w-4" /> Video hướng dẫn pháp luật
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Đóng"
            className="rounded-full p-1 transition-colors hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto p-4">
          {guideVideos.map((video) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setActiveId(video.youtubeId)}
              className="group text-left"
            >
              <span className="relative block overflow-hidden rounded-xl ring-1 ring-ink/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                  alt={video.title}
                  loading="lazy"
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/10 transition-colors group-hover:bg-ink/25">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-primary shadow-md">
                    <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                  </span>
                </span>
              </span>
              <span className="mt-2 block text-sm font-semibold text-ink transition-colors group-hover:text-primary">
                {video.title}
              </span>
              {video.topic ? (
                <span className="mt-1 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                  {video.topic}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </aside>

      {/* Trình phát video dạng cửa sổ nổi — iframe chỉ tải khi bấm phát */}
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
              aria-label="Đóng video"
              className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow transition-colors hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
            <p className="bg-white px-4 py-3 text-sm font-semibold text-ink">
              {activeVideo.title}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
