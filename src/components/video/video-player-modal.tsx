import { X } from "lucide-react";
import type { GuideVideo } from "@/lib/types";

/**
 * Trình phát dạng cửa sổ nổi, chỉ tải video khi người xem bấm phát: iframe
 * youtube-nocookie với video YouTube, thẻ <video> với file mp4 trong public/video/.
 */
export function VideoPlayerModal({
  video,
  closeLabel,
  onClose,
}: {
  video: GuideVideo;
  closeLabel: string;
  onClose: () => void;
}) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/70 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow transition-colors hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="aspect-video w-full">
          {video.src ? (
            <video
              src={video.src}
              poster={video.poster}
              aria-label={video.title}
              controls
              autoPlay
              playsInline
              className="h-full w-full"
            />
          ) : (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full"
            />
          )}
        </div>
        <div className="bg-white px-4 py-3">
          <p className="text-sm font-semibold text-ink">{video.title}</p>
          {video.note ? (
            <p className="mt-1 text-xs leading-relaxed text-ink/70">{video.note}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
