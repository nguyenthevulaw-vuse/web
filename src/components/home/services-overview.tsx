import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PracticeIcon } from "@/components/ui/practice-icon";
import type { PracticeArea } from "@/lib/types";
import { type Lang, localizedHref } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Icon nền màu đậm (không dùng tint mờ /10 nữa vì các màu tint nhìn quá
// giống nhau, thiếu nổi bật) luân phiên xanh lá - cam - xanh dương, kèm dải
// màu nhấn cùng tông phía trên mỗi thẻ để phân biệt trực quan hơn.
const ICON_BG = ["bg-primary text-white", "bg-secondary text-ink", "bg-accent text-white"];
const CARD_ACCENT = ["border-t-primary", "border-t-secondary", "border-t-accent"];

const T = {
  vi: {
    eyebrow: "Lĩnh vực hành nghề",
    title: "Dịch vụ pháp lý toàn diện",
    description:
      "Chúng tôi cung cấp dịch vụ tư vấn pháp lý chuyên sâu, đồng hành cùng khách hàng trong nhiều lĩnh vực khác nhau.",
    viewAll: "Xem tất cả dịch vụ",
    learnMore: "Tìm hiểu thêm",
  },
  en: {
    eyebrow: "Practice Areas",
    title: "Comprehensive Legal Services",
    description:
      "We provide in-depth legal advisory services, supporting clients across a wide range of practice areas.",
    viewAll: "View all services",
    learnMore: "Learn more",
  },
};

export function ServicesOverview({ areas, lang = "vi" }: { areas: PracticeArea[]; lang?: Lang }) {
  const t = T[lang];
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
          <Link
            href={localizedHref("/dich-vu", lang)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-dark hover:text-ink"
          >
            {t.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {areas.slice(0, 8).map((area, index) => (
            <Link
              key={area.slug}
              href={localizedHref(`/dich-vu/${area.slug}`, lang)}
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
              <h3 className="mt-5 text-base font-bold text-ink">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{area.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-dark opacity-0 transition-opacity group-hover:opacity-100">
                {t.learnMore} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
