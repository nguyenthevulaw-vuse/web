import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/contact/contact-form";
import { siteConfig } from "@/lib/site-config";
import { dict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${dict.en.company.full} for a free legal consultation.`,
  alternates: { canonical: "/en/lien-he", languages: { "vi-VN": "/lien-he", en: "/en/lien-he" } },
};

const contactItems = [
  { icon: MapPin, label: "Office address", value: siteConfig.contact.address },
  { icon: Phone, label: "Hotline", value: siteConfig.contact.hotline },
  { icon: Mail, label: "Email", value: siteConfig.contact.email },
  { icon: Clock, label: "Working hours", value: dict.en.header.hours },
];

export default function ContactPageEn() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Contact"
        description="Leave your details and our lawyers will get back to you with a free consultation as soon as possible."
        breadcrumb="Contact"
        lang="en"
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="text-xl font-bold text-ink">Contact Information</h2>
              <div className="mt-6 space-y-5">
                {contactItems.map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">{item.label}</p>
                      <p className="mt-0.5 text-sm text-ink/60">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl border border-ink/10">
                <iframe
                  src={siteConfig.contact.mapEmbedUrl}
                  className="h-64 w-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office map"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-ink">Send a consultation request</h2>
              <p className="mt-2 text-sm text-ink/60">
                Fill in the form below; we are committed to keeping your information confidential.
              </p>
              <div className="relative mt-6">
                <ContactForm lang="en" />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
