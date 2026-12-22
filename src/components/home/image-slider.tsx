"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SLIDE_SRC = [
  "/slides/doanh-nghiep.jpg",
  "/slides/thue.jpg",
  "/slides/hop-dong.jpg",
  "/slides/phap-ly-nha-dat.jpg",
  "/slides/to-tung-tai-toa.jpg",
];

const T = {
  vi: {
    prev: "Ảnh trước",
    next: "Ảnh tiếp theo",
    goto: (n: number) => `Chuyển đến ảnh ${n}`,
    slides: [
      { title: "Tư vấn pháp lý doanh nghiệp", description: "Đồng hành cùng doanh nghiệp trong mọi hoạt động kinh doanh, đầu tư." },
      { title: "Tư vấn pháp luật thuế", description: "Hỗ trợ tuân thủ và xử lý các vấn đề pháp lý liên quan đến thuế." },
      { title: "Soạn thảo, rà soát hợp đồng", description: "Đảm bảo quyền lợi, giảm thiểu rủi ro pháp lý trong từng điều khoản." },
      { title: "Pháp lý nhà đất, bất động sản", description: "Tư vấn giao dịch, thủ tục pháp lý nhà đất an toàn, minh bạch." },
      { title: "Tố tụng, đại diện tại Tòa án", description: "Đại diện, bảo vệ quyền và lợi ích hợp pháp của khách hàng." },
    ],
  },
  en: {
    prev: "Previous image",
    next: "Next image",
    goto: (n: number) => `Go to image ${n}`,
    slides: [
      { title: "Corporate legal advisory", description: "Supporting businesses throughout their operations and investments." },
      { title: "Tax law advisory", description: "Helping you stay compliant and resolve tax-related legal issues." },
      { title: "Contract drafting & review", description: "Protecting your interests and minimizing legal risk in every clause." },
      { title: "Real estate & property law", description: "Advising on safe, transparent property transactions and procedures." },
      { title: "Litigation & court representation", description: "Representing and protecting clients' lawful rights and interests." },
    ],
  },
};

/**
 * Slide ảnh chuyển động mượt mà bên dưới Header — điều hướng bằng nút mũi
 * tên tròn "<" ">" hai bên, tự động chuyển sau vài giây, dừng khi rê chuột.
 */
export function ImageSlider({ lang = "vi" }: { lang?: Lang }) {
  const t = T[lang];
  const slides = t.slides.map((s, i) => ({ ...s, src: SLIDE_SRC[i] }));
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  function goTo(delta: number) {
    setIndex((i) => (i + delta + slides.length) % slides.length);
  }

  return (
    <section className="py-6 sm:py-8">
      <Container>
        <div
          className="group relative overflow-hidden rounded-3xl border border-ink/10 shadow-lg shadow-ink/5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div
                key={slide.src}
                className="relative h-[240px] w-full shrink-0 sm:h-[340px] lg:h-[440px]"
              >
                <Image
                  src={slide.src}
                  alt={slide.title}
                  fill
                  sizes="(min-width: 1024px) 1200px, 100vw"
                  className="object-cover"
                  priority={i === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-white sm:text-2xl">{slides[index].title}</h3>
              <p className="mt-1 max-w-lg text-sm text-white/80 sm:text-base">
                {slides[index].description}
              </p>
            </div>
            <div className="pointer-events-auto flex items-center gap-2">
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={t.goto(i + 1)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80",
                  )}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => goTo(-1)}
            aria-label={t.prev}
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur transition-colors hover:bg-white sm:left-5 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(1)}
            aria-label={t.next}
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur transition-colors hover:bg-white sm:right-5 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </Container>
    </section>
  );
}
