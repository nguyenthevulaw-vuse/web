"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { langFromPathname, switchLangHref, dict } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Cờ Việt Nam. */
function FlagVN({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
      <rect width="30" height="20" fill="#da251d" />
      <path
        fill="#ff0"
        d="M15 4.2l1.76 5.4h5.68l-4.6 3.34 1.76 5.4L15 14.98l-4.6 3.36 1.76-5.4-4.6-3.34h5.68z"
      />
    </svg>
  );
}

/** Cờ Anh (Union Jack) — phiên bản đơn giản hoá cho biểu tượng nhỏ. */
function FlagGB({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
      <rect width="30" height="20" fill="#012169" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" strokeWidth="4" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#c8102e" strokeWidth="2" />
      <path d="M15,0 V20 M0,10 H30" stroke="#fff" strokeWidth="6" />
      <path d="M15,0 V20 M0,10 H30" stroke="#c8102e" strokeWidth="3.5" />
    </svg>
  );
}

/**
 * Nút chuyển ngôn ngữ Việt – Anh bằng biểu tượng lá cờ. Lá cờ của ngôn ngữ
 * đang xem được làm nổi; bấm lá cờ còn lại để chuyển sang trang tương ứng.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const lang = langFromPathname(pathname);
  const t = dict[lang];

  const items = [
    { code: "vi" as const, flag: <FlagVN className="h-full w-full" />, label: t.header.langVi },
    { code: "en" as const, flag: <FlagGB className="h-full w-full" />, label: t.header.langEn },
  ];

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {items.map((item) => {
        const active = lang === item.code;
        const content = (
          <span
            className={cn(
              "flex h-5 w-[30px] items-center justify-center overflow-hidden rounded-[3px] ring-1 transition",
              active ? "ring-white/80" : "opacity-55 ring-black/10 hover:opacity-100",
            )}
          >
            {item.flag}
          </span>
        );
        return active ? (
          <span key={item.code} aria-current="true" aria-label={item.label} title={item.label}>
            {content}
          </span>
        ) : (
          <Link
            key={item.code}
            href={switchLangHref(pathname, item.code)}
            aria-label={item.label}
            title={item.label}
          >
            {content}
          </Link>
        );
      })}
    </div>
  );
}
