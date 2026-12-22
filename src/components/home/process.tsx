import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Lang } from "@/lib/i18n";

const T = {
  vi: {
    eyebrow: "Quy trình làm việc",
    title: "Đơn giản, minh bạch, hiệu quả",
    steps: [
      { step: "01", title: "Tiếp nhận yêu cầu", description: "Khách hàng gửi yêu cầu tư vấn qua điện thoại, email hoặc form liên hệ trên website." },
      { step: "02", title: "Phân tích hồ sơ", description: "Luật sư nghiên cứu, phân tích hồ sơ và đánh giá sơ bộ vấn đề pháp lý của khách hàng." },
      { step: "03", title: "Đề xuất giải pháp", description: "Đưa ra phương án tư vấn, báo giá dịch vụ minh bạch và lộ trình xử lý cụ thể." },
      { step: "04", title: "Triển khai & Đồng hành", description: "Thực hiện công việc, cập nhật tiến độ thường xuyên đến khi vụ việc hoàn tất." },
    ],
  },
  en: {
    eyebrow: "Our Process",
    title: "Simple, Transparent, Effective",
    steps: [
      { step: "01", title: "Receiving your request", description: "You send a consultation request by phone, email, or the contact form on our website." },
      { step: "02", title: "Reviewing the file", description: "The lawyer studies and analyzes the file and makes an initial assessment of your legal issue." },
      { step: "03", title: "Proposing solutions", description: "We present an advisory plan, a transparent fee quote, and a concrete roadmap." },
      { step: "04", title: "Execution & Support", description: "We carry out the work and update you regularly until the matter is completed." },
    ],
  },
};

export function Process({ lang = "vi" }: { lang?: Lang }) {
  const t = T[lang];
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={t.eyebrow} title={t.title} align="center" className="mx-auto" />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((item, index) => (
            <div key={item.step} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-extrabold text-white">
                  {item.step}
                </span>
                {index < t.steps.length - 1 ? (
                  <span className="hidden h-px flex-1 bg-gradient-to-r from-ink/20 to-transparent lg:block" />
                ) : null}
              </div>
              <h3 className="mt-5 text-base font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
