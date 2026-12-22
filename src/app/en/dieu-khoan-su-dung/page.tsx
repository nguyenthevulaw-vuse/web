import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";
import { dict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The website terms of use of ${dict.en.company.full}.`,
  alternates: {
    canonical: "/en/dieu-khoan-su-dung",
    languages: { "vi-VN": "/dieu-khoan-su-dung", en: "/en/dieu-khoan-su-dung" },
  },
};

export default function TermsPageEn() {
  return (
    <>
      <PageHero title="Terms of Use" breadcrumb="Terms of Use" lang="en" />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="prose-legal mx-auto max-w-3xl text-base">
            <p>
              By accessing and using the website of {dict.en.company.full}, you agree to comply with
              the following terms of use.
            </p>
            <h2 className="mt-8 text-lg font-bold text-ink">1. Purpose of the information</h2>
            <p>
              The content on this website, including the articles in the &quot;Legal Knowledge&quot;
              and &quot;FAQ&quot; sections, is provided for general reference only and does not
              constitute formal legal advice for any specific case. For advice on a specific
              situation, please contact our lawyers directly.
            </p>
            <h2 className="mt-8 text-lg font-bold text-ink">2. Intellectual property</h2>
            <p>
              All content, images, logos, and designs on this website are owned by{" "}
              {dict.en.company.full}, unless otherwise noted. Copying or redistributing the content
              without prior written consent is strictly prohibited.
            </p>
            <h2 className="mt-8 text-lg font-bold text-ink">3. Limitation of liability</h2>
            <p>
              We strive to ensure the information on this website is accurate at the time of
              publication; however, legal regulations may change over time. We are not responsible
              for decisions made solely on the basis of information from this website without direct
              advice from a lawyer.
            </p>
            <h2 className="mt-8 text-lg font-bold text-ink">4. Contact</h2>
            <p>
              For any questions regarding these terms of use, please contact us at{" "}
              {siteConfig.contact.email}.
            </p>
            <p className="mt-8 text-sm text-ink/50">Last updated: 04 September 2026</p>
          </div>
        </Container>
      </section>
    </>
  );
}
