"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { langFromPathname } from "@/lib/i18n";

/**
 * Cập nhật thuộc tính lang của thẻ <html> theo ngôn ngữ của trang đang xem
 * (vi ở đường dẫn gốc, en dưới /en). Layout gốc là server component nên
 * không biết đường dẫn; thành phần nhỏ này đồng bộ lại ở phía client.
 */
export function HtmlLangSync() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = langFromPathname(pathname);
  }, [pathname]);
  return null;
}
