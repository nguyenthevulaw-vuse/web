import type { ReactElement } from "react";

/**
 * Chèn dữ liệu có cấu trúc JSON-LD (schema.org) vào trang để công cụ tìm
 * kiếm hiểu rõ nội dung — hỗ trợ SEO và hiển thị kết quả phong phú (rich
 * results). Dữ liệu được tạo từ nội dung thật của trang, không bịa thêm.
 */
export function JsonLd({ data }: { data: object }): ReactElement {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
