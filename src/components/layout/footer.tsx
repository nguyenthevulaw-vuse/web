"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SocialIcon } from "@/components/ui/social-icon";
import { ZaloIcon } from "@/components/icons/zalo-icon";
import { siteConfig } from "@/lib/site-config";
import { practiceAreas } from "@/lib/data";
import { localizeAreas } from "@/lib/data-en";
import { langFromPathname, localizedHref, dict } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Footer() {
  const pathname = usePathname();
  const lang = langFromPathname(pathname);
  const t = dict[lang];
  const areas = localizeAreas(practiceAreas, lang);

  const year = new Date().getFullYear();
  const socialLinks = [
    { href: siteConfig.social.facebook, short: "FB", label: "Facebook" },
    { href: siteConfig.social.linkedin, short: "in", label: "LinkedIn" },
    { href: siteConfig.social.youtube, short: "YT", label: "YouTube" },
    { href: siteConfig.social.tiktok, short: "TikTok", label: "TikTok" },
    { href: siteConfig.social.zalo, short: "Za", label: "Zalo" },
    { href: siteConfig.social.viber, short: "Vi", label: "Viber" },
    { href: siteConfig.social.whatsapp, short: "WA", label: "WhatsApp" },
  ].filter((link) => link.href);

  return (
    <footer className="border-t border-ink/10 bg-primary/5 text-ink/70">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href={localizedHref("/", lang)} className="flex items-center">
            <Image
              src="/brand/ntvlaw-logo.png"
              alt={siteConfig.name}
              width={1000}
              height={833}
              className="h-14 w-auto"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed">{t.siteDescription}</p>
          {socialLinks.length > 0 ? (
            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map(({ href, short, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={cn(
                    "flex h-9 min-w-9 items-center justify-center overflow-hidden rounded-full shadow-sm transition-colors",
                    label === "Zalo"
                      ? ""
                      : "bg-white text-ink/70 hover:bg-primary hover:text-white",
                    short.length > 2 && "px-3",
                  )}
                >
                  {label === "Zalo" ? <ZaloIcon className="h-9 w-9" /> : <SocialIcon label={short} />}
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">
            {t.footer.services}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {areas.slice(0, 6).map((area) => (
              <li key={area.slug}>
                <Link
                  href={localizedHref(`/dich-vu/${area.slug}`, lang)}
                  className="hover:text-primary-dark"
                >
                  {area.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">
            {t.footer.links}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {t.nav.map((item) => (
              <li key={item.href}>
                <Link href={localizedHref(item.href, lang)} className="hover:text-primary-dark">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">
            {t.footer.contact}
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark" />
              <span>{siteConfig.contact.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark" />
              <span>{siteConfig.contact.hotline}</span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark" />
              <span>{siteConfig.contact.email}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-ink/10 py-5">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs sm:flex-row">
          <div className="text-center sm:text-left">
            <p>
              © {year} {t.company.full}. {t.footer.rights}
            </p>
            <p className="mt-1 text-ink/50">
              {t.footer.license(siteConfig.license.number, t.licenseIssuer)}
            </p>
          </div>
          <div className="flex items-center gap-5">
            {t.footer.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={localizedHref(link.href, lang)}
                className="hover:text-primary-dark"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}
