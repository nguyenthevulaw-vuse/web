import { ArrowRight, ShieldCheck, Award, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { type Lang, localizedHref, dict } from "@/lib/i18n";

const T = {
  vi: {
    tail: " Chúng tôi giúp bạn hiểu rõ quyền lợi và đưa ra quyết định đúng đắn trong mọi vấn đề pháp lý.",
    bookFree: "Đặt lịch tư vấn miễn phí",
    viewServices: "Xem dịch vụ pháp lý",
    cards: [
      { title: "Đội ngũ luật sư giàu kinh nghiệm", sub: "Chuyên môn sâu trong nhiều lĩnh vực" },
      { title: "Đồng hành cùng khách hàng", sub: "Hỗ trợ xuyên suốt quá trình xử lý vụ việc" },
      { title: "Bảo mật thông tin tuyệt đối", sub: "Tuân thủ nghiêm ngặt đạo đức nghề luật" },
    ],
  },
  en: {
    tail: " We help you understand your rights and make sound decisions in every legal matter.",
    bookFree: "Book a Free Consultation",
    viewServices: "View Legal Services",
    cards: [
      { title: "Experienced team of lawyers", sub: "Deep expertise across many fields" },
      { title: "By our clients' side", sub: "Support throughout the entire case" },
      { title: "Absolute confidentiality", sub: "Strict adherence to legal professional ethics" },
    ],
  },
};

const CARD_ICONS = [Award, Users, ShieldCheck];
const CARD_STYLES = [
  { box: "bg-primary/5", icon: "bg-primary text-white" },
  { box: "bg-accent/5", icon: "bg-accent text-ink" },
  { box: "bg-secondary/5", icon: "bg-secondary text-ink" },
];

export function Hero({ lang = "vi" }: { lang?: Lang }) {
  const t = T[lang];

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-white to-secondary/10" />
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <Container className="relative py-20 sm:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="relative z-0">
              <div
                aria-hidden
                className="absolute -inset-x-6 -inset-y-5 -z-10 rounded-3xl border border-ink/10 bg-white shadow-lg shadow-primary/10 sm:-inset-x-8 sm:-inset-y-6"
              />
              <p className="max-w-xl text-justify text-lg italic leading-relaxed text-ink/60">
                <span aria-hidden className="mr-1 font-serif text-3xl font-bold text-secondary">
                  “
                </span>
                {dict[lang].siteDescription}
                {t.tail}
                <span aria-hidden className="ml-1 font-serif text-3xl font-bold text-secondary">
                  ”
                </span>
              </p>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href={localizedHref("/lien-he", lang)} size="lg">
                {t.bookFree}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href={localizedHref("/dich-vu", lang)} size="lg" variant="outline">
                {t.viewServices}
              </Button>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="rounded-3xl border border-ink/10 bg-white/80 p-8 shadow-xl shadow-primary/5 backdrop-blur-sm">
              {t.cards.map((card, i) => {
                const Icon = CARD_ICONS[i];
                const style = CARD_STYLES[i];
                return (
                  <div
                    key={card.title}
                    className={`flex items-center gap-3 rounded-2xl p-4 ${style.box} ${i > 0 ? "mt-4" : ""}`}
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.icon}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">{card.title}</p>
                      <p className="text-xs text-ink/50">{card.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
