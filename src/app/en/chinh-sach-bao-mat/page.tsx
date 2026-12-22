import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";
import { dict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `The client information privacy policy of ${dict.en.company.full}.`,
  alternates: {
    canonical: "/en/chinh-sach-bao-mat",
    languages: { "vi-VN": "/chinh-sach-bao-mat", en: "/en/chinh-sach-bao-mat" },
  },
};

export default function PrivacyPolicyPageEn() {
  return (
    <>
      <PageHero title="Privacy Policy" breadcrumb="Privacy Policy" lang="en" />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="prose-legal mx-auto max-w-3xl text-base">
            <p>
              {dict.en.company.full} (&quot;we&quot;) is committed to respecting and protecting the
              privacy of the personal information of clients who access and use this website. This
              policy explains how we collect, use, and protect your information.
            </p>
            <h2 className="mt-8 text-lg font-bold text-ink">1. Information we collect</h2>
            <p>
              We may collect your full name, phone number, email address, and the content of your
              consultation request when you voluntarily fill in the contact form on our website.
            </p>
            <h2 className="mt-8 text-lg font-bold text-ink">2. How we use your information</h2>
            <p>
              The information is used to respond to consultation requests, to communicate about the
              work, and to improve the quality of our services. We do not sell, exchange, or share
              clients&apos; personal information with third parties for commercial purposes.
            </p>
            <h2 className="mt-8 text-lg font-bold text-ink">3. Information security</h2>
            <p>
              We apply appropriate technical and organizational measures to protect client
              information from unauthorized access, use, or disclosure, consistent with the
              principle of client confidentiality in the legal profession.
            </p>
            <h2 className="mt-8 text-lg font-bold text-ink">4. Client rights</h2>
            <p>
              Clients have the right to request access to, correction of, or deletion of the
              personal information they have provided by contacting us at {siteConfig.contact.email}.
            </p>
            <h2 className="mt-8 text-lg font-bold text-ink">5. Changes to this policy</h2>
            <p>
              This privacy policy may be updated from time to time. Any changes will be posted on
              this page.
            </p>
            <p className="mt-8 text-sm text-ink/50">Last updated: 04 September 2026</p>
          </div>
        </Container>
      </section>
    </>
  );
}
