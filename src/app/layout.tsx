import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { VideoGuideRail } from "@/components/layout/video-guide-rail";
import { HtmlLangSync } from "@/components/layout/html-lang-sync";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationLd } from "@/lib/structured-data";
import { siteConfig } from "@/lib/site-config";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

const ogImage = {
  url: "/brand/ntvlaw-logo-original.png",
  width: 1920,
  height: 1080,
  alt: siteConfig.shortLegalName,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "công ty luật",
    "luật sư",
    "tư vấn pháp luật",
    "dịch vụ pháp lý",
    "luật sư doanh nghiệp",
    "luật đất đai",
    "luật lao động",
    "luật hôn nhân gia đình",
    "luật hình sự",
    "tư vấn thuế",
    "NTVLaw",
    "Nguyễn Thế Vũ",
    "luật sư TP.HCM",
  ],
  authors: [{ name: siteConfig.fullName, url: siteConfig.url }],
  creator: siteConfig.fullName,
  publisher: siteConfig.fullName,
  category: "Legal",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [ogImage.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd data={organizationLd()} />
        <HtmlLangSync />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <VideoGuideRail />
        <FloatingActions />
      </body>
    </html>
  );
}
