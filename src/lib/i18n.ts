/**
 * Hỗ trợ song ngữ (Việt – Anh) cho website.
 *
 * Tiếng Việt là ngôn ngữ mặc định tại các đường dẫn gốc ("/", "/gioi-thieu"...).
 * Bản tiếng Anh nằm dưới tiền tố "/en" ("/en", "/en/gioi-thieu"...). Nhờ vậy
 * các trang tiếng Việt hiện có giữ nguyên, bản tiếng Anh được bổ sung thêm.
 */

export type Lang = "vi" | "en";

/** Xác định ngôn ngữ từ đường dẫn hiện tại. */
export function langFromPathname(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "vi";
}

/** Đường dẫn tiếng Anh tương ứng cho một đường dẫn tiếng Việt. */
export function enHref(path: string): string {
  if (path === "/") return "/en";
  return `/en${path}`;
}

/**
 * Áp tiền tố ngôn ngữ cho một đường dẫn "gốc" (dạng tiếng Việt, không có /en).
 * Bài Kiến thức pháp luật nào chưa có bản tiếng Anh thì trang /en vẫn hiển thị
 * (hiện nội dung tiếng Việt), nên không còn giữ riêng đường dẫn gốc.
 */
export function localizedHref(path: string, lang: Lang): string {
  if (lang === "vi") return path;
  return enHref(path);
}

/** Đường dẫn để nút chuyển ngôn ngữ trỏ tới (đổi sang ngôn ngữ còn lại). */
export function switchLangHref(pathname: string, to: Lang): string {
  if (to === "vi") {
    // Bỏ tiền tố /en để quay về bản tiếng Việt.
    const stripped = pathname.replace(/^\/en(?=\/|$)/, "");
    return stripped === "" ? "/" : stripped;
  }
  return enHref(pathname);
}

type Dict = {
  nav: { href: string; label: string }[];
  siteDescription: string;
  // Tên công ty và cơ quan cấp phép theo ngôn ngữ (bản tiếng Anh dùng tên
  // giao dịch tiếng Anh thay cho tên pháp nhân tiếng Việt).
  company: { full: string; short: string };
  licenseIssuer: string;
  cta: { book: string };
  header: { hours: string; openMenu: string; langVi: string; langEn: string };
  footer: {
    services: string;
    links: string;
    contact: string;
    rights: string;
    license: (num: string, issuer: string) => string;
    legalLinks: { href: string; label: string }[];
  };
  floating: { call: string; zalo: string; book: string; top: string };
  pageHero: { home: string };
  videoRail: { title: string; short: string; open: string; close: string };
  tiktok: { title: string; description: string; follow: string };
};

const navVi = [
  { href: "/", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/dich-vu", label: "Dịch vụ pháp lý" },
  { href: "/doi-ngu", label: "Đội ngũ luật sư" },
  { href: "/kien-thuc-phap-luat", label: "Kiến thức pháp luật" },
  { href: "/video", label: "Video" },
  { href: "/hoi-dap", label: "Hỏi đáp" },
  { href: "/lien-he", label: "Liên hệ" },
];

const navEn = [
  { href: "/", label: "Home" },
  { href: "/gioi-thieu", label: "About Us" },
  { href: "/dich-vu", label: "Legal Services" },
  { href: "/doi-ngu", label: "Our Team" },
  { href: "/kien-thuc-phap-luat", label: "Legal Knowledge" },
  { href: "/video", label: "Videos" },
  { href: "/hoi-dap", label: "FAQ" },
  { href: "/lien-he", label: "Contact" },
];

export const dict: Record<Lang, Dict> = {
  vi: {
    nav: navVi,
    siteDescription:
      "NTVLaw đồng hành cùng doanh nghiệp và cá nhân bằng giải pháp pháp lý hiệu quả, tư vấn, tham gia tố tụng và đại diện ngoài tố tụng theo đúng nhu cầu của từng khách hàng, đồng thời chia sẻ kiến thức pháp luật hữu ích tới cộng đồng.",
    company: {
      full: "Công ty Luật Trách nhiệm hữu hạn Một thành viên Nguyễn Thế Vũ",
      short: "Công ty Luật TNHH MTV Nguyễn Thế Vũ",
    },
    licenseIssuer: "Sở Tư pháp Thành phố Hồ Chí Minh",
    cta: { book: "Đặt lịch tư vấn" },
    header: {
      hours: "Thứ 2 - Thứ 6: 8:00 - 17:30 | Thứ 7: 8:00 - 12:00",
      openMenu: "Mở menu",
      langVi: "Tiếng Việt",
      langEn: "Tiếng Anh",
    },
    footer: {
      services: "Dịch vụ pháp lý",
      links: "Liên kết",
      contact: "Thông tin liên hệ",
      rights: "Bảo lưu mọi quyền.",
      license: (num, issuer) => `GĐKHĐ số ${num} do ${issuer} cấp`,
      legalLinks: [
        { href: "/chinh-sach-bao-mat", label: "Chính sách bảo mật" },
        { href: "/dieu-khoan-su-dung", label: "Điều khoản sử dụng" },
      ],
    },
    floating: { call: "Gọi ngay", zalo: "Chat Zalo", book: "Đặt lịch tư vấn", top: "Lên đầu trang" },
    pageHero: { home: "Trang chủ" },
    videoRail: {
      title: "Video hướng dẫn pháp luật",
      short: "Video pháp luật",
      open: "Mở danh sách video hướng dẫn pháp luật",
      close: "Đóng",
    },
    tiktok: {
      title: "Theo dõi kênh TikTok của NTVLaw",
      description: "Video ngắn về quy định mới và tình huống pháp lý thường gặp.",
      follow: "Theo dõi trên TikTok",
    },
  },
  en: {
    nav: navEn,
    siteDescription:
      "NTVLaw accompanies businesses and individuals with effective legal solutions — advisory services, litigation, and out-of-court representation tailored to each client's needs — while sharing useful legal knowledge with the community.",
    company: {
      full: "Nguyen The Vu Law Firm (NTVLaw)",
      short: "Nguyen The Vu Law Firm (NTVLaw)",
    },
    licenseIssuer: "Department of Justice of Ho Chi Minh City",
    cta: { book: "Book a Consultation" },
    header: {
      hours: "Mon - Fri: 8:00 - 17:30 | Sat: 8:00 - 12:00",
      openMenu: "Open menu",
      langVi: "Vietnamese",
      langEn: "English",
    },
    footer: {
      services: "Legal Services",
      links: "Quick Links",
      contact: "Contact Information",
      rights: "All rights reserved.",
      license: (num, issuer) => `Operating License No. ${num} issued by ${issuer}`,
      legalLinks: [
        { href: "/chinh-sach-bao-mat", label: "Privacy Policy" },
        { href: "/dieu-khoan-su-dung", label: "Terms of Use" },
      ],
    },
    floating: { call: "Call Now", zalo: "Chat on Zalo", book: "Book a Consultation", top: "Back to top" },
    pageHero: { home: "Home" },
    videoRail: {
      title: "Legal Guidance Videos",
      short: "Legal Videos",
      open: "Open the legal guidance video list",
      close: "Close",
    },
    tiktok: {
      title: "Follow NTVLaw on TikTok",
      description: "Short videos on new regulations and common legal issues. In Vietnamese.",
      follow: "Follow on TikTok",
    },
  },
};
