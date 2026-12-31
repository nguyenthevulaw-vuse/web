"use client";

import { useSyncExternalStore } from "react";
import { guideVideos } from "@/lib/data";
import type { GuideVideo } from "@/lib/types";
import type { Lang } from "@/lib/i18n";

/**
 * Danh sách video đang hiển thị, theo ngôn ngữ của trang. Dùng chung cho khung
 * video bên phải và trang /video: thêm một mục vào `guideVideos` là video có
 * mặt ở cả hai nơi. Video hẹn giờ (publishAt) tự hiện khi tới giờ.
 */
export function useGuideVideos(lang: Lang): GuideVideo[] {
  const published = useSyncExternalStore(subscribeClock, publishedCount, () => 0);
  return guideVideos
    .filter((v) => !v.publishAt || (published > 0 && isPublished(v)))
    .map((v) => localize(v, lang));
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
