import { HandHeart, Lock, MessageSquareText } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Nền icon luân phiên xanh lá - cam - xanh dương thay vì một màu cố định
// cho đỡ đơn điệu.
const ICON_BG = ["bg-primary text-white", "bg-secondary text-ink", "bg-accent text-white"];
const ICONS = [MessageSquareText, Lock, HandHeart];

/**
 * Cam kết dịch vụ — chỉ nêu cam kết của công ty (không gán phát ngôn cho
 * khách hàng cụ thể nào chưa được xác nhận).
 */
const T = {
  vi: {
    eyebrow: "Cam kết dịch vụ",
    title: "Điều khách hàng có thể tin tưởng ở chúng tôi",
    items: [
      {
        title: "Tư vấn rõ ràng, dễ hiểu",
        description:
          "Luật sư giải thích quy định pháp luật và phương án xử lý bằng ngôn ngữ dễ hiểu, giúp khách hàng nắm rõ quyền lợi và tự tin đưa ra quyết định mang tính chiến lược cho riêng mình.",
      },
      {
        title: "Bảo mật thông tin khách hàng",
        description:
          "Mọi thông tin, hồ sơ vụ việc của khách hàng được bảo mật tuyệt đối theo quy tắc đạo đức và ứng xử nghề nghiệp luật sư.",
      },
      {
        title: "Đồng hành đến khi hoàn tất",
        description:
          "Luật sư trực tiếp theo sát, cập nhật tiến độ vụ việc thường xuyên cho khách hàng đến khi công việc được giải quyết xong.",
      },
    ],
  },
  en: {
    eyebrow: "Our Commitments",
    title: "What clients can rely on",
    items: [
      {
        title: "Clear, easy-to-understand advice",
        description:
          "Our lawyers explain the law and the proposed course of action in plain language, helping clients understand their rights and confidently make strategic decisions of their own.",
      },
      {
        title: "Client confidentiality",
        description:
          "All client information and case files are kept strictly confidential in accordance with the rules of legal professional ethics and conduct.",
      },
      {
        title: "With you until the matter is resolved",
        description:
          "The lawyer personally follows each case and keeps clients regularly updated on progress until the work is fully completed.",
      },
    ],
  },
};

export function Commitments({ lang = "vi" }: { lang?: Lang }) {
  const t = T[lang];
  return (
    <section className="bg-primary/5 py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={t.eyebrow} title={t.title} align="center" className="mx-auto" />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {t.items.map((c, index) => {
            const Icon = ICONS[index];
            return (
              <div key={c.title} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
                <span
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl",
                    ICON_BG[index % ICON_BG.length],
                  )}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-base font-bold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{c.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
