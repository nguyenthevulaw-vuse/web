import Image from "next/image";
import type { ReactNode } from "react";

// Chuyển nội dung dạng văn bản thành JSX, xử lý theo TỪNG DÒNG nên tiêu đề
// mục và danh sách đứng sát nhau (chỉ cách 1 dòng) vẫn tách đúng:
//   "## Tiêu đề"              -> tiêu đề mục (h2)
//   "- nội dung"              -> mục danh sách (gộp các dòng liền kề thành <ul>)
//   "![alt](/anh.jpg =RộngxCao)" -> ảnh minh hoạ chèn giữa bài
//   dòng trống                -> ngắt đoạn
//   còn lại                   -> đoạn văn (các dòng liền nhau gộp thành 1 đoạn)
// Kiểu chữ (cỡ, độ đậm, canh đều hai bên) do lớp .prose-legal quy định để
// đồng nhất trên toàn site — component này chỉ dựng cấu trúc ngữ nghĩa.
export function RichText({ content }: { content: string }) {
  const lines = content.split("\n");
  const out: ReactNode[] = [];
  let paragraph: string[] = [];
  let listItems: string[] = [];
  let key = 0;

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      out.push(<p key={key++}>{paragraph.join(" ")}</p>);
      paragraph = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      out.push(
        <ul key={key++} className="list-disc space-y-1.5 pl-5 marker:text-primary-dark">
          {listItems.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>,
      );
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (line === "") {
      flushList();
      flushParagraph();
      continue;
    }

    const imageMatch = line.match(/^!\[(.*)\]\((\S+)\s+=(\d+)x(\d+)\)$/);
    if (imageMatch) {
      flushList();
      flushParagraph();
      const [, alt, src, width, height] = imageMatch;
      out.push(
        <Image
          key={key++}
          src={src}
          alt={alt}
          width={Number(width)}
          height={Number(height)}
          sizes="(min-width: 1024px) 768px, 100vw"
          className="my-8 h-auto w-full rounded-2xl"
        />,
      );
      continue;
    }

    if (line.startsWith("## ")) {
      flushList();
      flushParagraph();
      out.push(<h2 key={key++}>{line.slice(3)}</h2>);
      continue;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      listItems.push(line.slice(2));
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushList();
  flushParagraph();

  return <>{out}</>;
}
