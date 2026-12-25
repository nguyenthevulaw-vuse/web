export type PracticeArea = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  icon: string;
  order: number;
  // Ảnh minh hoạ (đường dẫn trong /public) — không bắt buộc, chỉ hiển thị ở
  // đầu trang chi tiết dịch vụ khi có dữ liệu.
  image?: string;
};

export type TeamHighlight = {
  title: string;
  description: string;
};

export type TeamMember = {
  id: string;
  slug: string;
  name: string;
  title: string;
  summary: string;
  bio: string;
  initials: string;
  order: number;
  // Ảnh chân dung (đường dẫn trong /public) — không bắt buộc, nếu không có
  // thì hiển thị khối màu với chữ viết tắt (initials) như trước.
  image?: string;
  // Ưu điểm nổi bật và lĩnh vực chuyên sâu — không bắt buộc, chỉ hiển thị ở
  // trang chi tiết luật sư khi có dữ liệu.
  highlights?: TeamHighlight[];
  expertise?: string[];
};

export type ArticleCategory =
  | "doanh-nghiep"
  | "dan-su"
  | "lao-dong"
  | "dat-dai"
  | "hon-nhan-gia-dinh"
  | "hinh-su"
  | "thue"
  | "toa-an";

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: ArticleCategory;
  author: string;
  published_at: string;
  // Ảnh minh hoạ bài viết (đường dẫn trong /public) — không bắt buộc, nếu
  // không có thì ArticleCard hiển thị nền màu placeholder như trước.
  image?: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  category: ArticleCategory | "chung";
};

export type ContactSubmission = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export type GuideVideo = {
  id: string;
  title: string;
  // Chủ đề ngắn hiển thị dạng nhãn (ví dụ "Sở hữu trí tuệ") — không bắt buộc.
  topic?: string;
  // Hẹn giờ đăng, dạng "2026-12-30T09:00:00+07:00": trước giờ này video chưa
  // hiện trong khung (bản trên YouTube không bị ảnh hưởng) — không bắt buộc.
  publishAt?: string;
  // Căn cứ pháp lý và lưu ý, hiện dưới trình phát — không bắt buộc.
  note?: string;
  // Bản tiếng Anh của phần chữ, dùng cho các trang /en — không bắt buộc.
  en?: { title: string; topic?: string; note?: string };
} & (
  | {
      // ID video trên YouTube — phần sau "watch?v=" hoặc sau "youtu.be/".
      youtubeId: string;
      src?: undefined;
      poster?: undefined;
    }
  | {
      // Video lưu ngay trên website: file mp4 và ảnh bìa trong public/video/.
      src: string;
      poster: string;
      youtubeId?: undefined;
    }
);

// Thuế đặt đầu tiên vì là chủ đề được khách hàng quan tâm, tìm đọc nhiều
// nhất — thứ tự khai báo ở đây quyết định thứ tự hiển thị của tab lọc danh
// mục và lưới chủ đề ở trang Kiến thức pháp luật.
export const categoryLabels: Record<ArticleCategory | "chung", string> = {
  thue: "Thuế",
  "doanh-nghiep": "Doanh nghiệp",
  "dan-su": "Dân sự",
  "lao-dong": "Lao động",
  "dat-dai": "Đất đai - Bất động sản",
  "hon-nhan-gia-dinh": "Hôn nhân & Gia đình",
  "hinh-su": "Hình sự",
  "toa-an": "Tòa án",
  chung: "Chung",
};
