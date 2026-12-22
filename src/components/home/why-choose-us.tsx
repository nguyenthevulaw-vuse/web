import { CheckCircle2, Lightbulb, ShieldCheck, Users2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Nền icon luân phiên xanh lá - cam - xanh dương thay vì một màu cố định
// cho đỡ đơn điệu.
const ICON_BG = ["bg-primary text-white", "bg-secondary text-ink", "bg-accent text-white"];
const ICONS = [Users2, ShieldCheck, Lightbulb, CheckCircle2];

const T = {
  vi: {
    eyebrow: "Vì sao chọn chúng tôi",
    title: "Đối tác pháp lý đáng tin cậy",
    description:
      "Chúng tôi đặt lợi ích của khách hàng làm trọng tâm trong mọi tư vấn và giải pháp pháp lý.",
    reasons: [
      {
        title: "Đội ngũ luật sư chuyên môn cao",
        description:
          "Luật sư và chuyên viên pháp lý được đào tạo bài bản, nhiều năm kinh nghiệm thực tiễn trong từng lĩnh vực.",
      },
      {
        title: "Bảo mật & Đạo đức nghề nghiệp",
        description:
          "Cam kết bảo mật tuyệt đối thông tin khách hàng, tuân thủ nghiêm ngặt quy tắc đạo đức hành nghề luật sư.",
      },
      {
        title: "Trao quyền pháp lý cho khách hàng",
        description:
          "Không chỉ xử lý vụ việc, chúng tôi giúp khách hàng hiểu rõ quyền lợi để chủ động, tự tin hơn trong những quyết định pháp lý về sau.",
      },
      {
        title: "Chi phí minh bạch",
        description:
          "Báo giá dịch vụ rõ ràng, minh bạch ngay từ đầu, không phát sinh chi phí ẩn trong quá trình thực hiện.",
      },
    ],
  },
  en: {
    eyebrow: "Why Choose Us",
    title: "A Trusted Legal Partner",
    description:
      "We put our clients' interests at the heart of every piece of advice and legal solution.",
    reasons: [
      {
        title: "Highly qualified legal team",
        description:
          "Our lawyers and legal specialists are professionally trained, with years of hands-on experience in each field.",
      },
      {
        title: "Confidentiality & Professional Ethics",
        description:
          "We guarantee absolute confidentiality of client information and strictly observe the rules of legal professional ethics.",
      },
      {
        title: "Empowering our clients",
        description:
          "Beyond handling each matter, we help clients understand their rights so they can act more confidently and independently in future legal decisions.",
      },
      {
        title: "Transparent fees",
        description:
          "Clear, transparent service quotes from the outset, with no hidden costs during the engagement.",
      },
    ],
  },
};

export function WhyChooseUs({ lang = "vi" }: { lang?: Lang }) {
  const t = T[lang];
  return (
    <section className="bg-primary-dark/[0.03] py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.reasons.map((reason, index) => {
            const Icon = ICONS[index];
            return (
              <div
                key={reason.title}
                className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-ink/5"
              >
                <span
                  className={cn(
                    "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl",
                    ICON_BG[index % ICON_BG.length],
                  )}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-base font-bold text-ink">{reason.title}</h3>
                <p className="mt-2 text-justify text-sm leading-relaxed text-ink/60">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
