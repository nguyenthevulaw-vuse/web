import type { Metadata } from "next";
import { NewsTicker } from "@/components/home/news-ticker";
import { ImageSlider } from "@/components/home/image-slider";
import { Hero } from "@/components/home/hero";
import { ServicesOverview } from "@/components/home/services-overview";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Process } from "@/components/home/process";
import { TeamPreview } from "@/components/home/team-preview";
import { LatestNews } from "@/components/home/latest-news";
import { Commitments } from "@/components/home/commitments";
import { CtaBanner } from "@/components/home/cta-banner";
import { getLatestArticles, getPracticeAreas, getTeamMembers } from "@/lib/queries";
import { localizeAreas, localizeMembers } from "@/lib/data-en";
import { localizeArticles } from "@/lib/data-en-articles";
import { dict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "NTVLaw | Your Trusted Legal Partner",
  description: dict.en.siteDescription,
  alternates: { canonical: "/en", languages: { "vi-VN": "/", en: "/en" } },
};

export default async function HomePageEn() {
  const [areasVi, membersVi, articlesVi] = await Promise.all([
    getPracticeAreas(),
    getTeamMembers(),
    getLatestArticles(6),
  ]);
  const areas = localizeAreas(areasVi, "en");
  const members = localizeMembers(membersVi, "en");
  const articles = localizeArticles(articlesVi, "en");

  return (
    <>
      <NewsTicker articles={articles} lang="en" />
      <ImageSlider lang="en" />
      <Hero lang="en" />
      <ServicesOverview areas={areas} lang="en" />
      <LatestNews articles={articles.slice(0, 3)} lang="en" />
      <WhyChooseUs lang="en" />
      <Process lang="en" />
      <TeamPreview members={members} lang="en" />
      <Commitments lang="en" />
      <CtaBanner lang="en" />
    </>
  );
}
