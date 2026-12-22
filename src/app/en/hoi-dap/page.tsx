import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { faqLd } from "@/lib/structured-data";
import { getFaqs } from "@/lib/queries";
import { localizeFaqs } from "@/lib/data-en";
import { localizedHref } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common legal questions from our clients.",
  alternates: { canonical: "/en/hoi-dap", languages: { "vi-VN": "/hoi-dap", en: "/en/hoi-dap" } },
};

export default async function FaqPageEn() {
  const faqs = localizeFaqs(await getFaqs(), "en");

  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <PageHero
        eyebrow="Your questions answered"
        title="Frequently Asked Questions"
        description="Common legal questions our clients ask. If you can't find a suitable answer, contact us directly for advice from a lawyer."
        breadcrumb="FAQ"
        lang="en"
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <FaqAccordion items={faqs} />

            <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-primary-dark/[0.04] px-6 py-10 text-center">
              <h2 className="text-lg font-bold text-ink">Can&apos;t find the answer you need?</h2>
              <p className="max-w-md text-sm text-ink/60">
                Ask our lawyers directly — completely free for your first consultation.
              </p>
              <Button href={localizedHref("/lien-he", "en")}>
                Ask a question now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
