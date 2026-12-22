import type { Metadata } from "next";
import { Compass, Eye, Target, ShieldCheck, Telescope, Rocket } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TeamPreview } from "@/components/home/team-preview";
import { siteConfig } from "@/lib/site-config";
import { getTeamMembers } from "@/lib/queries";
import { localizeMembers } from "@/lib/data-en";
import { dict } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.fullName} — our mission, vision, and core values.`,
  alternates: {
    canonical: "/en/gioi-thieu",
    languages: { "vi-VN": "/gioi-thieu", en: "/en/gioi-thieu" },
  },
};

const ICON_BG = ["bg-primary text-white", "bg-secondary text-ink", "bg-accent text-white"];

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description: "We practice honestly and transparently, placing professional ethics first.",
  },
  {
    icon: Target,
    title: "Dedication",
    description:
      "We always put our clients' interests and peace of mind at the center of everything we do.",
  },
  {
    icon: Compass,
    title: "Professionalism",
    description:
      "We continuously update our legal knowledge and improve the quality of our services.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Clear information and service costs, with no hidden charges during our engagement.",
  },
];

const visionMission = [
  {
    icon: Telescope,
    iconBg: "bg-primary text-white",
    title: "Vision",
    description:
      "NTVLaw's vision is to advance legal understanding and capability for every client, helping them make informed and strategic decisions. Through our services, we aim to build a community with strong legal awareness, able to use the law to its advantage.",
  },
  {
    icon: Rocket,
    iconBg: "bg-accent text-white",
    title: "Mission",
    description:
      "Our mission is to deliver the most effective legal solutions, tailored to each client's needs. By combining deep legal expertise with a client-centered approach, we strive to help individuals and businesses overcome challenges with confidence and efficiency.",
  },
];

export default async function AboutPageEn() {
  const members = localizeMembers(await getTeamMembers(), "en");

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="About Us"
        description={dict.en.siteDescription}
        breadcrumb="About Us"
        lang="en"
        descriptionEmphasis
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <SectionHeading eyebrow="Our story" title="Our journey" />
            <p className="prose-legal mt-6 text-base">
              {siteConfig.fullName} was established with the aspiration of becoming a trusted legal
              partner for businesses and individuals in Vietnam. Over many years of operation, we
              have continuously expanded our team and deepened our expertise to meet our clients&apos;
              increasingly diverse legal needs.
            </p>
            <p className="prose-legal mt-4 text-base">
              Alongside our advisory work, we are committed to sharing legal knowledge with the
              community through articles and practical guides — helping clients take a more active
              role in protecting their lawful rights and interests.
            </p>

            <div className="mt-6 rounded-2xl border border-ink/10 bg-primary-dark/[0.03] p-5 text-sm text-ink/70">
              <p>
                <span className="font-semibold text-ink">Operating license:</span> No.{" "}
                {siteConfig.license.number}, issued by {siteConfig.license.issuer}, first issued on{" "}
                {siteConfig.license.issuedFirstDate} and last amended on{" "}
                {siteConfig.license.lastAmendedDate}.
              </p>
              <p className="mt-2">
                <span className="font-semibold text-ink">Legal representative:</span>{" "}
                {siteConfig.director.name} — Director.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-primary/5 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Our direction"
            title="Vision & Mission"
            description="The guiding principles behind all our advisory work and partnership with clients."
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {visionMission.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-ink/10 bg-white p-8 shadow-sm sm:p-10"
              >
                <span
                  className={cn("flex h-14 w-14 items-center justify-center rounded-2xl", item.iconBg)}
                >
                  <item.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-ink">{item.title}</h3>
                <p className="prose-legal mt-4 text-justify text-base">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Core values"
            title="What sets us apart"
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div key={value.title} className="rounded-2xl border border-ink/10 p-6 text-center">
                <span
                  className={cn(
                    "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl",
                    ICON_BG[index % ICON_BG.length],
                  )}
                >
                  <value.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-base font-bold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <TeamPreview members={members} lang="en" />
    </>
  );
}
