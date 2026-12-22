import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { PracticeIcon } from "@/components/ui/practice-icon";
import { getPracticeAreas } from "@/lib/queries";
import { localizeAreas } from "@/lib/data-en";
import { localizedHref } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const ICON_BG = ["bg-primary text-white", "bg-secondary text-ink", "bg-accent text-white"];
const CARD_ACCENT = ["border-t-primary", "border-t-secondary", "border-t-accent"];

export const metadata: Metadata = {
  title: "Legal Services",
  description:
    "The practice areas in which NTVLaw advises businesses and individuals — from corporate and investment matters to civil and family law.",
  alternates: { canonical: "/en/dich-vu", languages: { "vi-VN": "/dich-vu", en: "/en/dich-vu" } },
};

export default async function ServicesPageEn() {
  const areas = localizeAreas(await getPracticeAreas(), "en");

  return (
    <>
      <PageHero
        eyebrow="Practice Areas"
        title="Legal Services"
        description="We provide in-depth legal advisory services across a wide range of areas — from corporate and investment matters to civil and family law."
        breadcrumb="Legal Services"
        lang="en"
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((area, index) => (
              <Link
                key={area.slug}
                href={localizedHref(`/dich-vu/${area.slug}`, "en")}
                className={cn(
                  "group rounded-2xl border border-t-4 border-ink/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10",
                  CARD_ACCENT[index % CARD_ACCENT.length],
                )}
              >
                <span
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl shadow-sm transition-transform group-hover:scale-105",
                    ICON_BG[index % ICON_BG.length],
                  )}
                >
                  <PracticeIcon name={area.icon} className="h-6 w-6" />
                </span>
                <h2 className="mt-5 text-lg font-bold text-ink">{area.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{area.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-dark opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
