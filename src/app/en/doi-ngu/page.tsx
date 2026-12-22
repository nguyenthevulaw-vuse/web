import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { TeamCard } from "@/components/team/team-card";
import { getTeamMembers } from "@/lib/queries";
import { localizeMembers } from "@/lib/data-en";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet our experienced team of lawyers and legal specialists with deep expertise.",
  alternates: { canonical: "/en/doi-ngu", languages: { "vi-VN": "/doi-ngu", en: "/en/doi-ngu" } },
};

export default async function TeamPageEn() {
  const members = localizeMembers(await getTeamMembers(), "en");

  return (
    <>
      <PageHero
        eyebrow="Our People"
        title="Our Team"
        description="An experienced team of lawyers and legal specialists with deep expertise, always ready to support and protect our clients' lawful rights and interests."
        breadcrumb="Our Team"
        lang="en"
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((member) => (
              <TeamCard key={member.slug} member={member} lang="en" />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
