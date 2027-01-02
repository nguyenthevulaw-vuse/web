import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { dict, type Lang } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

/** Khối mời theo dõi kênh TikTok trên trang Video. Tự ẩn khi chưa khai báo kênh. */
export function TikTokBanner({ lang = "vi" }: { lang?: Lang }) {
  const t = dict[lang].tiktok;
  if (!siteConfig.social.tiktok) return null;

  return (
    <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-primary/15 bg-primary/5 p-6 sm:flex-row sm:items-center sm:p-8">
      <div>
        <h2 className="text-lg font-bold text-ink sm:text-xl">{t.title}</h2>
        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink/60">{t.description}</p>
      </div>
      <Button href={siteConfig.social.tiktok} target="_blank" rel="noopener noreferrer">
        {t.follow}
        <ArrowUpRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
