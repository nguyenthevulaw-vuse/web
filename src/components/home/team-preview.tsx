import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TeamCard } from "@/components/team/team-card";
import type { TeamMember } from "@/lib/types";
import { type Lang, localizedHref } from "@/lib/i18n";

const T = {
  vi: {
    eyebrow: "Đội ngũ luật sư",
    title: "Gặp gỡ những luật sư đồng hành cùng bạn",
    description:
      "Đội ngũ luật sư giàu kinh nghiệm, chuyên môn sâu, luôn sẵn sàng bảo vệ quyền và lợi ích hợp pháp của khách hàng.",
    viewAll: "Xem toàn bộ đội ngũ",
  },
  en: {
    eyebrow: "Our Team",
    title: "Meet the lawyers who stand by you",
    description:
      "An experienced team with deep expertise, always ready to protect our clients' lawful rights and interests.",
    viewAll: "View the full team",
  },
};

export function TeamPreview({ members, lang = "vi" }: { members: TeamMember[]; lang?: Lang }) {
  const t = T[lang];
  return (
    <section className="bg-primary-dark/[0.03] py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
          <Link
            href={localizedHref("/doi-ngu", lang)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-dark hover:text-ink"
          >
            {t.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {members.slice(0, 4).map((member) => (
            <TeamCard key={member.slug} member={member} lang={lang} />
          ))}
        </div>
      </Container>
    </section>
  );
}
