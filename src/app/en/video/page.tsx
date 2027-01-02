import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/home/cta-banner";
import { TikTokBanner } from "@/components/video/tiktok-banner";
import { VideoLibrary } from "@/components/video/video-library";

const title = "Legal Guidance Videos";
const description =
  "Short, easy-to-follow videos by NTVLaw on new Vietnamese regulations and common legal issues. In Vietnamese.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/video", languages: { "vi-VN": "/video", en: "/en/video" } },
  openGraph: { url: "/en/video", title, description, images: ["/brand/ntvlaw-logo-original.png"] },
};

export default function VideoPageEn() {
  return (
    <div className="no-video-rail">
      <PageHero
        eyebrow="Legal insights on video"
        title={title}
        description="Short, easy-to-follow videos on new regulations and common legal issues. Select a video to watch it here. All videos are in Vietnamese."
        breadcrumb="Videos"
        lang="en"
      />

      <section className="pt-16 sm:pt-20">
        <Container>
          <VideoLibrary lang="en" />
          <TikTokBanner lang="en" />
        </Container>
      </section>

      <CtaBanner lang="en" />
    </div>
  );
}
