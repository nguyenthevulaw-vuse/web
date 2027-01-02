import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/home/cta-banner";
import { TikTokBanner } from "@/components/video/tiktok-banner";
import { VideoLibrary } from "@/components/video/video-library";

const title = "Video hướng dẫn pháp luật";
const description =
  "Video ngắn, dễ hiểu về những quy định mới và các vấn đề pháp lý thường gặp, do NTVLaw thực hiện.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/video", languages: { "vi-VN": "/video", en: "/en/video" } },
  openGraph: { url: "/video", title, description, images: ["/brand/ntvlaw-logo-original.png"] },
};

export default function VideoPage() {
  return (
    <div className="no-video-rail">
      <PageHero
        eyebrow="Kiến thức pháp luật qua video"
        title={title}
        description="Video ngắn, dễ hiểu về những quy định mới và các vấn đề pháp lý thường gặp. Bấm vào video để xem ngay trên trang."
        breadcrumb="Video"
      />

      <section className="pt-16 sm:pt-20">
        <Container>
          <VideoLibrary />
          <TikTokBanner />
        </Container>
      </section>

      <CtaBanner />
    </div>
  );
}
