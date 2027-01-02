import type { Article, FaqItem, GuideVideo, PracticeArea, TeamMember } from "./types";

/**
 * Dữ liệu mẫu (fallback data).
 *
 * Website sẽ ưu tiên lấy dữ liệu từ Supabase. Nếu chưa cấu hình Supabase
 * (chưa có biến môi trường) hoặc truy vấn lỗi, website sẽ tự động dùng dữ
 * liệu mẫu bên dưới để trang vẫn hiển thị đầy đủ nội dung — tiện cho việc
 * phát triển và xem trước (preview) trên Vercel trước khi kết nối Supabase.
 *
 * Dữ liệu này cũng chính là nội dung được nạp vào Supabase thông qua
 * file `supabase/seed.sql`.
 */

export const practiceAreas: PracticeArea[] = [
  {
    id: "1",
    slug: "tu-van-doanh-nghiep",
    title: "Tư vấn Doanh nghiệp",
    summary:
      "Thành lập doanh nghiệp, quản trị nội bộ, mua bán & sáp nhập (M&A), tái cấu trúc.",
    content:
      "NTVLaw đồng hành cùng doanh nghiệp trong suốt vòng đời hoạt động: từ lựa chọn loại hình, thành lập, xây dựng bộ máy quản trị, đến tái cấu trúc, mua bán - sáp nhập (M&A) và tuân thủ pháp luật thường xuyên.\n\n## Phạm vi dịch vụ\n- Tư vấn lựa chọn loại hình doanh nghiệp và thực hiện thủ tục đăng ký thành lập\n- Soạn thảo Điều lệ, quy chế quản trị nội bộ, thỏa thuận cổ đông/thành viên\n- Thay đổi nội dung đăng ký doanh nghiệp: vốn, ngành nghề, người đại diện, chi nhánh\n- Tư vấn mua bán - sáp nhập (M&A), chuyển nhượng vốn, tái cấu trúc doanh nghiệp\n- Tư vấn tuân thủ pháp luật thường xuyên, tổ chức họp Đại hội đồng cổ đông/Hội đồng thành viên\n\n## Căn cứ pháp lý\nDịch vụ dựa trên Luật Doanh nghiệp năm 2020 (Luật số 59/2020/QH14), được sửa đổi, bổ sung bởi Luật số 03/2022/QH15 và Luật số 76/2025/QH15 (có hiệu lực từ ngày 01/7/2025), cùng các nghị định, thông tư hướng dẫn về đăng ký doanh nghiệp. Quy định mới đã bổ sung khái niệm \"chủ sở hữu hưởng lợi\" của doanh nghiệp và việc sử dụng tài khoản định danh điện tử trong thủ tục đăng ký doanh nghiệp trực tuyến.\n\n## Cách NTVLaw hỗ trợ\n- Rà soát nhu cầu, tư vấn phương án pháp lý tối ưu và chi phí dự kiến\n- Soạn thảo, hoàn thiện hồ sơ và đại diện nộp tại cơ quan đăng ký kinh doanh\n- Theo dõi kết quả, bàn giao và hướng dẫn nghĩa vụ tuân thủ sau thành lập\n\n## Vì sao chọn NTVLaw\nĐội ngũ luật sư của chúng tôi kết hợp kiến thức pháp lý cập nhật với kinh nghiệm thực tiễn, giúp doanh nghiệp vận hành đúng luật, hạn chế rủi ro và tối ưu hiệu quả quản trị.",
    icon: "Building2",
    image: "/dich-vu/tu-van-doanh-nghiep.jpg",
    order: 1,
  },
  {
    id: "2",
    slug: "dau-tu-nuoc-ngoai",
    title: "Đầu tư nước ngoài",
    summary: "Tư vấn thủ tục đầu tư, giấy phép đầu tư, hợp tác kinh doanh xuyên biên giới.",
    content:
      "NTVLaw hỗ trợ nhà đầu tư nước ngoài gia nhập và mở rộng hoạt động tại Việt Nam một cách hợp pháp, hiệu quả — từ xin phép đầu tư, thành lập doanh nghiệp đến tuân thủ trong quá trình vận hành.\n\n## Phạm vi dịch vụ\n- Tư vấn điều kiện tiếp cận thị trường và ngành, nghề đầu tư có điều kiện\n- Thủ tục xin cấp Giấy chứng nhận đăng ký đầu tư (IRC) và Giấy chứng nhận đăng ký doanh nghiệp (ERC)\n- Tư vấn cơ cấu đầu tư, góp vốn, mua cổ phần, phần vốn góp của nhà đầu tư nước ngoài\n- Điều chỉnh dự án đầu tư, gia hạn, chuyển nhượng dự án\n- Tư vấn ưu đãi đầu tư và nghĩa vụ tuân thủ sau cấp phép\n\n## Căn cứ pháp lý\nDịch vụ dựa trên Luật Đầu tư năm 2025 (Luật số 143/2025/QH15, có hiệu lực từ ngày 01/3/2026, thay thế Luật Đầu tư năm 2020), Luật Doanh nghiệp năm 2020 (đã được sửa đổi, bổ sung) cùng các văn bản hướng dẫn, và các điều ước quốc tế về đầu tư mà Việt Nam là thành viên (như các hiệp định thương mại tự do - FTA). Danh mục ngành, nghề tiếp cận thị trường có điều kiện đối với nhà đầu tư nước ngoài được áp dụng theo quy định hiện hành.\n\n## Cách NTVLaw hỗ trợ\n- Thẩm định điều kiện đầu tư và khuyến nghị cấu trúc phù hợp mục tiêu kinh doanh\n- Chuẩn bị hồ sơ, đại diện làm việc với cơ quan quản lý đầu tư\n- Hỗ trợ sau cấp phép: lao động nước ngoài, thuế, hợp đồng, sở hữu trí tuệ\n\n## Vì sao chọn NTVLaw\nChúng tôi hiểu rõ quy trình phê duyệt và thực tiễn áp dụng tại địa phương, giúp nhà đầu tư rút ngắn thời gian, dự liệu rủi ro và an tâm triển khai dự án.",
    icon: "Globe2",
    image: "/dich-vu/dau-tu-nuoc-ngoai.jpg",
    order: 2,
  },
  {
    id: "3",
    slug: "so-huu-tri-tue",
    title: "Sở hữu trí tuệ",
    summary: "Đăng ký nhãn hiệu, bản quyền, xử lý xâm phạm quyền sở hữu trí tuệ.",
    content:
      "Tài sản trí tuệ là lợi thế cạnh tranh cốt lõi của doanh nghiệp. NTVLaw hỗ trợ khách hàng xác lập, bảo vệ và khai thác hiệu quả quyền sở hữu trí tuệ tại Việt Nam.\n\n## Phạm vi dịch vụ\n- Tra cứu, đăng ký và quản lý nhãn hiệu, kiểu dáng công nghiệp, sáng chế\n- Đăng ký quyền tác giả, quyền liên quan\n- Tư vấn chiến lược xây dựng và khai thác thương hiệu, chuyển giao quyền (li-xăng)\n- Xử lý hành vi xâm phạm quyền sở hữu trí tuệ, phản đối và khiếu nại đơn\n- Đại diện giải quyết tranh chấp sở hữu trí tuệ tại cơ quan có thẩm quyền\n\n## Căn cứ pháp lý\nDịch vụ dựa trên Luật Sở hữu trí tuệ năm 2005 (Luật số 50/2005/QH11), đã được sửa đổi, bổ sung nhiều lần, gần nhất bởi Luật số 131/2025/QH15, Luật số 11/2026/QH16 và Luật số 61/2026/QH16 (có hiệu lực từ ngày 01/3/2027), cùng các văn bản hợp nhất và nghị định hướng dẫn về xác lập quyền, chuyển nhượng và xử phạt vi phạm hành chính. Theo quy định hiện hành, Bộ Khoa học và Công nghệ quản lý nhà nước về quyền sở hữu công nghiệp và quyền đối với giống cây trồng, còn Bộ Văn hóa, Thể thao và Du lịch quản lý về quyền tác giả và quyền liên quan.\n\n## Cách NTVLaw hỗ trợ\n- Đánh giá khả năng bảo hộ và tra cứu trước khi nộp đơn\n- Soạn, nộp và theo dõi đơn đăng ký đến khi được cấp văn bằng\n- Tư vấn biện pháp bảo vệ, cảnh báo và xử lý khi quyền bị xâm phạm\n\n## Vì sao chọn NTVLaw\nChúng tôi giúp khách hàng chủ động bảo vệ thương hiệu từ sớm, biến tài sản trí tuệ thành công cụ cạnh tranh và phòng ngừa tranh chấp phát sinh.",
    icon: "Lightbulb",
    image: "/dich-vu/so-huu-tri-tue.jpg",
    order: 3,
  },
  {
    id: "4",
    slug: "dat-dai-bat-dong-san",
    title: "Đất đai - Bất động sản",
    summary: "Tư vấn giao dịch, tranh chấp đất đai, pháp lý dự án bất động sản.",
    content:
      "Giao dịch và tranh chấp đất đai luôn tiềm ẩn rủi ro pháp lý lớn. NTVLaw cung cấp dịch vụ pháp lý toàn diện cho cá nhân, hộ gia đình và doanh nghiệp trong lĩnh vực đất đai, bất động sản.\n\n## Phạm vi dịch vụ\n- Thẩm định pháp lý (due diligence) thửa đất, dự án bất động sản\n- Tư vấn giao dịch chuyển nhượng, tặng cho, cho thuê, thế chấp quyền sử dụng đất\n- Thủ tục cấp, cấp đổi Giấy chứng nhận quyền sử dụng đất; chuyển mục đích sử dụng đất\n- Tư vấn pháp lý dự án: giao đất, cho thuê đất, bồi thường, hỗ trợ, tái định cư\n- Đại diện giải quyết tranh chấp đất đai tại UBND và Tòa án\n\n## Căn cứ pháp lý\nDịch vụ dựa trên Luật Đất đai năm 2024 (Luật số 31/2024/QH15, có hiệu lực từ ngày 01/8/2024), Luật Kinh doanh bất động sản và Luật Nhà ở năm 2023 cùng các nghị định hướng dẫn. Từ khi vận hành mô hình chính quyền địa phương hai cấp (bỏ cấp huyện từ ngày 01/7/2025), thẩm quyền về đất đai được điều chỉnh theo Nghị định 151/2025/NĐ-CP về phân định, phân cấp thẩm quyền và Nghị định 226/2025/NĐ-CP sửa đổi các nghị định hướng dẫn Luật Đất đai - nhiều thủ tục trước đây thuộc cấp huyện nay do Ủy ban nhân dân cấp xã thực hiện.\n\n## Cách NTVLaw hỗ trợ\n- Kiểm tra quy hoạch, nguồn gốc và tình trạng pháp lý của bất động sản\n- Soạn thảo, rà soát hợp đồng và hoàn thiện thủ tục đăng ký biến động\n- Xây dựng phương án và đại diện bảo vệ quyền lợi khi có tranh chấp\n\n## Vì sao chọn NTVLaw\nChúng tôi giúp khách hàng giao dịch an toàn, phòng ngừa rủi ro \"sổ đỏ\", quy hoạch và tranh chấp, đồng thời bảo vệ hiệu quả quyền lợi hợp pháp về đất đai.",
    icon: "Landmark",
    image: "/dich-vu/dat-dai-bat-dong-san.jpg",
    order: 4,
  },
  {
    id: "5",
    slug: "hon-nhan-gia-dinh",
    title: "Hôn nhân & Gia đình",
    summary: "Ly hôn, phân chia tài sản, quyền nuôi con, thừa kế.",
    content:
      "Các vấn đề hôn nhân, gia đình luôn nhạy cảm và gắn với quyền lợi lâu dài. NTVLaw tư vấn tận tâm, kín đáo và đại diện bảo vệ quyền lợi chính đáng của khách hàng.\n\n## Phạm vi dịch vụ\n- Tư vấn, hỗ trợ thủ tục ly hôn thuận tình và ly hôn đơn phương\n- Phân chia tài sản chung, xác định tài sản riêng của vợ chồng\n- Tranh chấp quyền nuôi con, thay đổi người trực tiếp nuôi con, cấp dưỡng\n- Tư vấn về quan hệ tài sản theo thỏa thuận, xác định cha, mẹ, con\n- Tư vấn và giải quyết tranh chấp thừa kế, chia di sản\n\n## Căn cứ pháp lý\nDịch vụ dựa trên Luật Hôn nhân và gia đình năm 2014 (Luật số 52/2014/QH13) và Bộ luật Dân sự năm 2015 (Luật số 91/2015/QH13) đối với các vấn đề thừa kế, cùng Bộ luật Tố tụng dân sự năm 2015 (được sửa đổi, bổ sung bởi Luật số 85/2025/QH15) về trình tự, thủ tục giải quyết tại Tòa án. Từ ngày 01/7/2025, các tranh chấp hôn nhân và gia đình được giải quyết sơ thẩm tại Tòa án nhân dân khu vực theo mô hình tổ chức tòa án mới.\n\n## Cách NTVLaw hỗ trợ\n- Lắng nghe, tư vấn phương án phù hợp, ưu tiên giải pháp hòa giải khi có thể\n- Chuẩn bị hồ sơ, chứng cứ và soạn thảo đơn, thỏa thuận\n- Đại diện, bảo vệ quyền lợi khách hàng tại Tòa án có thẩm quyền\n\n## Vì sao chọn NTVLaw\nChúng tôi đặt sự thấu hiểu và bảo mật lên hàng đầu, giúp khách hàng vượt qua giai đoạn khó khăn và bảo vệ tốt nhất quyền lợi của bản thân và con cái.",
    icon: "HeartHandshake",
    image: "/dich-vu/hon-nhan-gia-dinh.jpg",
    order: 5,
  },
  {
    id: "6",
    slug: "lao-dong",
    title: "Lao động",
    summary: "Hợp đồng lao động, kỷ luật lao động, giải quyết tranh chấp lao động.",
    content:
      "Quan hệ lao động đúng luật giúp doanh nghiệp ổn định và bảo vệ quyền lợi người lao động. NTVLaw tư vấn và đại diện cho cả người sử dụng lao động và người lao động.\n\n## Phạm vi dịch vụ\n- Xây dựng, rà soát hợp đồng lao động, nội quy lao động, thỏa ước lao động tập thể\n- Tư vấn thang lương, bảng lương, thời giờ làm việc, bảo hiểm xã hội\n- Tư vấn xử lý kỷ luật lao động và chấm dứt hợp đồng lao động đúng trình tự\n- Tư vấn sử dụng lao động nước ngoài và thủ tục giấy phép lao động\n- Đại diện giải quyết tranh chấp lao động cá nhân và tập thể\n\n## Căn cứ pháp lý\nDịch vụ dựa trên Bộ luật Lao động năm 2019 (Luật số 45/2019/QH14) cùng các nghị định, thông tư hướng dẫn, và Luật Bảo hiểm xã hội năm 2024 (Luật số 41/2024/QH15, có hiệu lực từ ngày 01/7/2025) đối với các vấn đề bảo hiểm xã hội. Đối với lao động nước ngoài, cần lưu ý Nghị định 393/2026/NĐ-CP về người lao động nước ngoài làm việc tại Việt Nam (có hiệu lực từ ngày 05/12/2026).\n\n## Cách NTVLaw hỗ trợ\n- Rà soát hồ sơ, quy trình để bảo đảm tuân thủ, hạn chế rủi ro tranh chấp\n- Tư vấn phương án xử lý tình huống cụ thể và soạn thảo văn bản cần thiết\n- Đại diện thương lượng, hòa giải và tham gia tố tụng khi cần\n\n## Vì sao chọn NTVLaw\nChúng tôi cân bằng giữa tuân thủ pháp luật và lợi ích thực tế, giúp doanh nghiệp quản trị nhân sự an toàn và người lao động bảo vệ được quyền lợi chính đáng.",
    icon: "Briefcase",
    image: "/dich-vu/lao-dong.jpg",
    order: 6,
  },
  {
    id: "7",
    slug: "tranh-tung-giai-quyet-tranh-chap",
    title: "Tranh tụng & Giải quyết tranh chấp",
    summary: "Đại diện tham gia tố tụng tại Tòa án, Trọng tài thương mại.",
    content:
      "Khi tranh chấp phát sinh, việc lựa chọn chiến lược và luật sư phù hợp là yếu tố quyết định. NTVLaw đại diện và bảo vệ quyền lợi của khách hàng tại Tòa án và Trọng tài thương mại.\n\n## Phạm vi dịch vụ\n- Đánh giá vụ việc, tư vấn phương án và khả năng thắng kiện\n- Đại diện trong tranh chấp dân sự, kinh doanh - thương mại, lao động, hành chính\n- Tham gia tố tụng tại Tòa án nhân dân các cấp và Trọng tài thương mại\n- Bào chữa, bảo vệ quyền lợi trong vụ án hình sự\n- Hỗ trợ thi hành án, thu hồi công nợ sau khi có bản án, quyết định\n\n## Căn cứ pháp lý\nDịch vụ dựa trên Bộ luật Tố tụng dân sự năm 2015 (Luật số 92/2015/QH13), được sửa đổi, bổ sung bởi Luật số 85/2025/QH15 (có hiệu lực từ ngày 01/7/2025, hợp nhất tại Văn bản hợp nhất 99/VBHN-VPQH), Luật Trọng tài thương mại năm 2010 (Luật số 54/2010/QH12), Bộ luật Tố tụng hình sự năm 2015 và các luật nội dung liên quan đến từng loại tranh chấp. Theo mô hình tổ chức tòa án mới, phần lớn vụ việc được xét xử sơ thẩm tại Tòa án nhân dân khu vực; yêu cầu liên quan đến phán quyết trọng tài thương mại thuộc thẩm quyền Tòa án nhân dân cấp tỉnh.\n\n## Cách NTVLaw hỗ trợ\n- Thu thập, đánh giá chứng cứ và xây dựng hồ sơ khởi kiện/bảo vệ\n- Soạn thảo đơn, bản luận cứ và trực tiếp tranh tụng tại phiên xử\n- Theo sát vụ việc qua các cấp xét xử và giai đoạn thi hành án\n\n## Vì sao chọn NTVLaw\nVới kinh nghiệm tranh tụng thực chiến, chúng tôi xây dựng chiến lược rõ ràng, lập luận chặt chẽ nhằm bảo vệ tối đa quyền, lợi ích hợp pháp của khách hàng.",
    icon: "Scale",
    image: "/dich-vu/tranh-tung-giai-quyet-tranh-chap.jpg",
    order: 7,
  },
  {
    id: "8",
    slug: "hop-dong",
    title: "Soạn thảo & Rà soát Hợp đồng",
    summary: "Soạn thảo, rà soát, đàm phán hợp đồng thương mại, dân sự.",
    content:
      "Một hợp đồng chặt chẽ là tấm \"lá chắn\" pháp lý cho mọi giao dịch. NTVLaw soạn thảo, rà soát và tư vấn đàm phán hợp đồng nhằm giảm thiểu rủi ro cho khách hàng trước khi ký kết.\n\n## Phạm vi dịch vụ\n- Soạn thảo hợp đồng thương mại, dân sự, hợp đồng lao động, hợp tác kinh doanh\n- Rà soát, đánh giá rủi ro và đề xuất chỉnh sửa điều khoản bất lợi\n- Tư vấn chiến lược và hỗ trợ đàm phán điều khoản then chốt\n- Xây dựng hợp đồng mẫu, bộ điều kiện giao dịch chung cho doanh nghiệp\n- Tư vấn xử lý vi phạm hợp đồng, phạt vi phạm và bồi thường thiệt hại\n\n## Căn cứ pháp lý\nDịch vụ dựa trên Bộ luật Dân sự năm 2015 (Luật số 91/2015/QH13) và Luật Thương mại năm 2005 (Luật số 36/2005/QH11, hiện hợp nhất tại Văn bản hợp nhất 113/VBHN-VPQH) cùng các luật chuyên ngành điều chỉnh từng loại hợp đồng cụ thể. Đây vẫn là các văn bản nền tảng điều chỉnh việc giao kết và thực hiện hợp đồng tại Việt Nam.\n\n## Cách NTVLaw hỗ trợ\n- Tìm hiểu mục tiêu giao dịch và nhận diện rủi ro pháp lý tiềm ẩn\n- Soạn thảo/rà soát hợp đồng với điều khoản rõ ràng, cân bằng quyền lợi\n- Đồng hành đàm phán và tư vấn trong suốt quá trình thực hiện hợp đồng\n\n## Vì sao chọn NTVLaw\nChúng tôi chú trọng sự chặt chẽ và tính thực thi của hợp đồng, giúp khách hàng chủ động phòng ngừa tranh chấp và bảo vệ quyền lợi khi có vi phạm.",
    icon: "FileSignature",
    image: "/dich-vu/hop-dong.jpg",
    order: 8,
  },
];

// Đội ngũ hiện tại theo Giấy đăng ký hoạt động: NTVLaw là công ty luật TNHH
// một thành viên do LS. Nguyễn Thế Vũ làm chủ sở hữu kiêm Giám đốc, đồng thời
// là người đại diện theo pháp luật. Khi công ty có thêm luật sư/chuyên viên,
// thêm hồ sơ mới vào đây (hoặc qua Supabase Table Editor).
export const teamMembers: TeamMember[] = [
  {
    id: "1",
    slug: "nguyen-the-vu",
    name: "LS. Nguyễn Thế Vũ",
    title: "Giám đốc",
    summary: "Người sáng lập và Giám đốc NTVLaw.",
    bio: "Luật sư Nguyễn Thế Vũ là người sáng lập và Giám đốc NTVLaw. Luật sư có nhiều năm kinh nghiệm tư vấn pháp lý doanh nghiệp, tái cấu trúc, quản trị rủi ro và tố tụng tranh chấp. Trải qua các vị trí tư vấn và quản lý pháp chế tại những thương hiệu lớn như Trung Nguyên Coffee, Giấy Sài Gòn, Tập đoàn Xây dựng Hòa Bình và Quỹ ASIF Foundation, ông sở hữu am hiểu sâu sắc về vận hành nội bộ, hoạt động đầu tư, xây dựng dự án cũng như cơ chế quản trị của các tổ chức xã hội phi lợi nhuận.",
    initials: "NTV",
    order: 1,
    image: "/doi-ngu/nguyen-the-vu.jpg",
    highlights: [
      {
        title: "Tận tâm",
        description:
          "Luôn đồng hành, lắng nghe và đặt lợi ích hợp pháp cùng sự an toàn của khách hàng làm trọng tâm trong mọi tư vấn pháp lý.",
      },
      {
        title: "Minh bạch",
        description:
          "Rõ ràng về phương án, quy trình, rủi ro pháp lý và chi phí dịch vụ, mang lại sự tin tưởng tuyệt đối cho đối tác và khách hàng.",
      },
      {
        title: "Thực chiến & Toàn diện",
        description:
          "Kết hợp giữa lý luận pháp lý vững chắc và kinh nghiệm quản trị thực tế từ các tập đoàn đa ngành.",
      },
    ],
    expertise: [
      "Tư vấn Pháp lý Doanh nghiệp, Đầu tư & M&A",
      "Luật Bất động sản, Xây dựng & Dự án",
      "Tố tụng & Giải quyết Tranh chấp Thương mại / Đất đai",
      "Cố vấn Pháp lý & Quản trị cho các Tổ chức Xã hội, Doanh nghiệp Xã hội (DNXH)",
    ],
  },
  {
    id: "2",
    slug: "vo-thi-phuong-vy",
    name: "Võ Thị Phương Vy",
    title: "Chuyên viên Pháp lý",
    summary: "Hơn 5 năm kinh nghiệm pháp chế doanh nghiệp và hành chính nhân sự.",
    bio: "Võ Thị Phương Vy là Cử nhân Luật Kinh tế, đã tốt nghiệp khóa đào tạo nghề Luật sư. Với hơn 5 năm kinh nghiệm ở vị trí pháp chế kiêm hành chính nhân sự tại nhiều doanh nghiệp, chị phụ trách soạn thảo và rà soát hợp đồng, thủ tục đăng ký doanh nghiệp và cấp phép ngành nghề có điều kiện, tư vấn tuân thủ pháp luật lao động - bảo hiểm xã hội, đồng thời hỗ trợ xử lý khiếu nại, tranh chấp và làm việc với các cơ quan nhà nước có thẩm quyền.",
    initials: "VTPV",
    order: 2,
    image: "/doi-ngu/vo-thi-phuong-vy.jpg",
    highlights: [
      {
        title: "Cẩn trọng & Tuân thủ",
        description:
          "Đề cao sự cẩn trọng, trách nhiệm và tính tuân thủ trong từng hồ sơ, văn bản pháp lý được giao xử lý.",
      },
      {
        title: "Chủ động nhận diện rủi ro",
        description:
          "Không chỉ xử lý vấn đề khi phát sinh mà chủ động rà soát, nhận diện và kiểm soát rủi ro pháp lý cho doanh nghiệp.",
      },
      {
        title: "Am hiểu đa lĩnh vực",
        description:
          "Kết hợp kinh nghiệm pháp chế doanh nghiệp với hành chính nhân sự, xử lý công việc toàn diện và hiệu quả.",
      },
    ],
    expertise: [
      "Soạn thảo, rà soát hợp đồng & hồ sơ pháp lý doanh nghiệp",
      "Tư vấn thành lập, thay đổi đăng ký doanh nghiệp & cấp phép ngành nghề có điều kiện",
      "Pháp luật lao động, tiền lương & bảo hiểm xã hội",
      "Quản trị rủi ro pháp lý & tuân thủ nội bộ",
    ],
  },
];

export const articles: Article[] = [
  {
    id: "154",
    slug: "thue-tieu-thu-dac-biet-xe-ban-tai-cabin-kep-2027",
    title:
      "Thuế tiêu thụ đặc biệt với xe bán tải cabin kép tăng theo lộ trình từ năm 2027",
    excerpt:
      "Theo Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15, từ ngày 01/01/2027 xe bán tải (pick-up) chở hàng cabin kép chạy động cơ đốt trong bước vào lộ trình tăng thuế tiêu thụ đặc biệt, mỗi năm tăng 3 điểm phần trăm; xe bán tải chạy điện tiếp tục được ưu đãi.",
    content:
      "Bạn đang cân nhắc mua xe bán tải cabin kép hoặc kinh doanh dòng xe này? Từ ngày 01/01/2027, xe bán tải (pick-up) chở hàng cabin kép chạy động cơ đốt trong bước vào lộ trình tăng thuế tiêu thụ đặc biệt. Quy định nằm trong Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15 (được Quốc hội thông qua ngày 14/6/2025, có hiệu lực thi hành từ ngày 01/01/2026), trong đó thuế suất với nhóm xe này được điều chỉnh tăng dần theo từng năm.\n\nĐây là một phần của lộ trình điều chỉnh thuế tiêu thụ đặc biệt đối với nhiều mặt hàng, trong đó có ô tô. Nội dung cập nhật đến ngày 02/01/2027.\n\n![Một chiếc xe bán tải cabin kép màu trắng đỗ ven đường, minh họa nhóm xe bán tải chở hàng cabin kép bước vào lộ trình tăng thuế tiêu thụ đặc biệt từ năm 2027 theo Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15.](/kien-thuc/thue-tieu-thu-dac-biet-xe-ban-tai-cabin-kep-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Đối tượng điều chỉnh: xe ô tô vừa chở người vừa chở hàng (pick-up) loại cabin kép, có từ hai hàng ghế trở lên và có vách ngăn cố định giữa khoang chở người với khoang chở hàng. Bản cabin đơn không thuộc nhóm này.\n- Lộ trình tăng thuế: từ ngày 01/01/2027, thuế suất thuế tiêu thụ đặc biệt đối với xe bán tải cabin kép chạy động cơ đốt trong tăng 3 điểm phần trăm so với năm 2026 và tiếp tục tăng thêm 3 điểm phần trăm mỗi năm theo lộ trình đến năm 2029.\n- Phân theo dung tích xi-lanh: mức thuế suất được chia theo ba nhóm dung tích gồm loại từ 2.500 cm³ trở xuống, loại trên 2.500 cm³ đến 3.000 cm³ và loại trên 3.000 cm³; dung tích càng lớn, thuế suất càng cao. Theo lộ trình, các mức áp dụng năm 2027 đối với ba nhóm này lần lượt khoảng 18%, 23% và 28% (tăng từ mức 15%, 20% và 25% của năm 2026) và tiếp tục tăng lên khoảng 24%, 29% và 34% vào năm 2029.\n- Xe bán tải chạy điện: xe bán tải cabin kép chạy hoàn toàn bằng pin tiếp tục được áp dụng mức thuế suất ưu đãi trong giai đoạn đầu (theo các văn bản hiện hành là 2% đến hết ngày 31/12/2030, sau đó điều chỉnh theo lộ trình). Chính sách với dòng xe điện gắn với Luật số 09/2026/QH16 sửa đổi, bổ sung Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15.\n- Chuyển tiếp: xe đã hoàn tất thủ tục nhập khẩu và nộp thuế trước ngày 01/01/2027 không bị áp mức thuế mới chỉ vì được bán ra trong năm 2027.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người có nhu cầu mua xe bán tải cabin kép chạy xăng, dầu: nên cân nhắc thời điểm mua và so sánh giữa các dòng xe, vì nghĩa vụ thuế tiêu thụ đặc biệt của xe tăng dần theo từng năm.\n- Doanh nghiệp sản xuất, lắp ráp, nhập khẩu ô tô: là người nộp thuế tiêu thụ đặc biệt, cần cập nhật thuế suất theo năm và theo dung tích để kê khai, tính giá thành và xây dựng chính sách bán hàng phù hợp.\n- Đại lý, người kinh doanh xe: giá bán lẻ có thể thay đổi, nhưng mức tăng thực tế phụ thuộc chính sách giá của từng hãng và từng thời điểm; thuế suất tăng không đồng nghĩa giá xe tăng tương ứng.\n\n## Khuyến nghị từ NTVLaw\n\nNgười tiêu dùng và doanh nghiệp nên tra cứu đúng nhóm dung tích và năm áp dụng để xác định mức thuế tiêu thụ đặc biệt của từng mẫu xe trước khi quyết định mua bán hoặc tính giá thành. Với dòng xe bán tải chạy điện, cần lưu ý thời hạn áp dụng mức thuế suất ưu đãi. Quý khách cần tư vấn pháp lý về thuế và hợp đồng mua bán ô tô, vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-02",
    image: "/kien-thuc/thue-tieu-thu-dac-biet-xe-ban-tai-cabin-kep-2027.jpg",
  },
  {
    id: "153",
    slug: "chuong-trinh-1000-doanh-nghiep-tien-phong-2026-2030",
    title:
      "Chương trình 1.000 doanh nghiệp tiên phong: hướng dẫn hỗ trợ từ năm 2027",
    excerpt:
      "Bộ Tài chính ban hành Thông tư số 179/2026/TT-BTC hướng dẫn Chương trình phát triển 1.000 doanh nghiệp tiên phong giai đoạn 2026-2030; thông tư có hiệu lực từ ngày 26/01/2027, cụ thể hóa các hình thức và nội dung hỗ trợ doanh nghiệp.",
    content:
      "Doanh nghiệp của bạn có thuộc nhóm có thể được Nhà nước hỗ trợ để bứt phá trong giai đoạn tới? Bộ Tài chính đã ban hành Thông tư số 179/2026/TT-BTC ngày 12/12/2026, hướng dẫn thực hiện Chương trình phát triển 1.000 doanh nghiệp tiên phong giai đoạn 2026-2030. Thông tư có hiệu lực thi hành từ ngày 26/01/2027. Chương trình được phê duyệt tại Quyết định số 631/QĐ-TTg ngày 06/4/2026 của Thủ tướng Chính phủ.\n\nĐây là chính sách nhằm hình thành và nâng tầm một lực lượng doanh nghiệp dẫn dắt của nền kinh tế. Nội dung cập nhật đến ngày 02/01/2027.\n\n![Hai người làm việc trao đổi bên chiếc máy tính xách tay hiển thị biểu đồ tại bàn ngoài trời, minh họa các hình thức hỗ trợ doanh nghiệp theo Chương trình 1.000 doanh nghiệp tiên phong giai đoạn 2026-2030 theo Thông tư 179/2026/TT-BTC.](/kien-thuc/chuong-trinh-1000-doanh-nghiep-tien-phong-2026-2030-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Hình thức hỗ trợ: Thông tư cụ thể hóa các hình thức hỗ trợ theo nhu cầu hoạt động của từng doanh nghiệp, gồm hỗ trợ trực tiếp và hỗ trợ thông qua lựa chọn nhà cung cấp dịch vụ. Một công cụ đáng chú ý là 'Thẻ hỗ trợ doanh nghiệp tiên phong' để doanh nghiệp sử dụng dịch vụ theo nội dung và giá trị đã được phê duyệt.\n- Các nhóm nội dung hỗ trợ: hỗ trợ về thủ tục đầu tư, hải quan, niêm yết chứng khoán; thử nghiệm, kiểm định và đặt hàng sản phẩm; hỗ trợ tài chính, tín dụng; khoa học công nghệ, chuyển đổi số và chuyển đổi xanh; tăng cường năng lực quản trị và các nội dung khác.\n- Mức hỗ trợ: ngân sách nhà nước hỗ trợ tối đa 70% chi phí hợp lý đối với một số nội dung; doanh nghiệp phải bố trí nguồn lực đối ứng theo quy định.\n- Đăng ký và xét chọn: việc đăng ký, công nhận doanh nghiệp tiên phong thực hiện qua Cổng thông tin quốc gia về doanh nghiệp; có Hội đồng xét chọn tham gia đánh giá.\n- Mục tiêu: đến năm 2030 hình thành khoảng 1.000 doanh nghiệp tiên phong, trong đó có ít nhất 200 doanh nghiệp tăng trưởng nhanh, khoảng 20 doanh nghiệp tham gia sâu vào chuỗi giá trị toàn cầu và tối thiểu 15% doanh nghiệp do phụ nữ làm chủ.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp có năng lực tăng trưởng, đổi mới sáng tạo: là nhóm hướng tới của chương trình; nên tìm hiểu tiêu chí, hồ sơ và quy trình đăng ký để có cơ hội được lựa chọn, hỗ trợ.\n- Doanh nghiệp nhỏ và vừa, doanh nghiệp khởi nghiệp: có thể nghiên cứu các nội dung hỗ trợ phù hợp về tài chính, công nghệ, chuyển đổi số để nâng cao năng lực cạnh tranh.\n- Cơ quan quản lý, tổ chức cung cấp dịch vụ hỗ trợ: tham gia triển khai các hình thức hỗ trợ theo chương trình.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp quan tâm nên theo dõi hướng dẫn, tiêu chí và thời điểm nhận hồ sơ trên Cổng thông tin quốc gia về doanh nghiệp, đồng thời chuẩn bị hồ sơ chứng minh năng lực để tận dụng cơ hội được hỗ trợ. Việc xác định đúng nội dung hỗ trợ và nghĩa vụ đối ứng sẽ giúp doanh nghiệp sử dụng hiệu quả nguồn lực. Quý khách cần tư vấn pháp lý về đầu tư, doanh nghiệp và các chính sách hỗ trợ, vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-02",
    image: "/kien-thuc/chuong-trinh-1000-doanh-nghiep-tien-phong-2026-2030.jpg",
  },
  {
    id: "152",
    slug: "tieu-chuan-chat-luong-co-ban-phong-kham-ngoai-benh-vien-2027",
    title:
      "Từ 2027: phòng khám, trạm y tế phải đạt tiêu chuẩn chất lượng cơ bản (Thông tư 46/2026/TT-BYT)",
    excerpt:
      "Từ ngày 01/01/2027, các cơ sở khám bệnh, chữa bệnh không phải là bệnh viện như phòng khám, trạm y tế, nhà hộ sinh phải đáp ứng bộ tiêu chuẩn chất lượng cơ bản theo Thông tư số 46/2026/TT-BYT của Bộ Y tế.",
    content:
      "Bạn thường khám, chữa bệnh tại các phòng khám, trạm y tế hay nhà hộ sinh? Từ ngày 01/01/2027, các cơ sở khám bệnh, chữa bệnh không phải là bệnh viện phải đáp ứng bộ tiêu chuẩn chất lượng cơ bản thống nhất. Quy định này thuộc Thông tư số 46/2026/TT-BYT của Bộ Y tế (ban hành ngày 15/11/2026, có hiệu lực từ ngày 01/01/2027), gắn với Luật Khám bệnh, chữa bệnh năm 2023 (Luật số 15/2023/QH15).\n\nĐây là bước nhằm bảo đảm chất lượng và an toàn cho người bệnh tại các cơ sở y tế ngoài bệnh viện. Nội dung cập nhật đến ngày 02/01/2027.\n\n![Cận cảnh một ống nghe y khoa màu xanh trên nền sáng, minh họa tiêu chuẩn chất lượng cơ bản áp dụng cho các cơ sở khám bệnh, chữa bệnh không phải là bệnh viện từ năm 2027 theo Thông tư 46/2026/TT-BYT.](/kien-thuc/tieu-chuan-chat-luong-co-ban-phong-kham-ngoai-benh-vien-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Đối tượng áp dụng: các cơ sở khám bệnh, chữa bệnh có hình thức tổ chức không phải là bệnh viện, như phòng khám đa khoa, phòng khám chuyên khoa, nhà hộ sinh, cơ sở dịch vụ y tế, cơ sở lọc máu, trạm y tế và các hình thức tương tự theo quy định.\n- Bộ tiêu chuẩn cơ bản: tập trung vào các yếu tố nền tảng như cơ sở vật chất, nhân lực và trang thiết bị y tế, cùng các điều kiện bảo đảm an toàn người bệnh. Ví dụ, người hành nghề phải được cập nhật kiến thức y khoa liên tục theo quy định; cơ sở phải có phương tiện, cơ số thuốc phục vụ sơ cứu, cấp cứu ban đầu.\n- Cách đánh giá: cơ sở được coi là 'Đạt' tiêu chuẩn chất lượng cơ bản khi toàn bộ các tiêu chuẩn thuộc phạm vi áp dụng đều được xác định là 'Có'; 'Không đạt' khi có bất kỳ tiêu chuẩn nào thuộc phạm vi áp dụng bị xác định là 'Không'.\n- Theo Bộ Y tế, bộ tiêu chuẩn được thiết kế ngắn gọn, về cơ bản tương đương các điều kiện đã được thẩm định khi cấp giấy phép hoạt động, nên không làm phát sinh thủ tục hành chính mới.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân: được khám, chữa bệnh tại các cơ sở ngoài bệnh viện đáp ứng mức chất lượng cơ bản, qua đó tăng mức độ an toàn khi sử dụng dịch vụ.\n- Chủ cơ sở khám, chữa bệnh ngoài bệnh viện: cần rà soát, đối chiếu cơ sở vật chất, nhân lực, thiết bị của mình với bộ tiêu chuẩn để bảo đảm duy trì điều kiện hoạt động.\n- Người hành nghề: cần hoàn thành việc cập nhật kiến thức y khoa liên tục và tuân thủ các yêu cầu chuyên môn theo quy định.\n\n## Khuyến nghị từ NTVLaw\n\nChủ các phòng khám, trạm y tế, nhà hộ sinh và cơ sở y tế ngoài bệnh viện nên chủ động tự rà soát theo bộ tiêu chuẩn chất lượng cơ bản, lưu giữ đầy đủ hồ sơ, tài liệu chứng minh để sẵn sàng cho việc đánh giá. Việc tuân thủ tốt không chỉ bảo đảm điều kiện hoạt động mà còn tạo niềm tin với người bệnh. Quý khách cần tư vấn pháp lý về điều kiện hoạt động và thủ tục trong lĩnh vực khám, chữa bệnh, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-02",
    image: "/kien-thuc/tieu-chuan-chat-luong-co-ban-phong-kham-ngoai-benh-vien-2027.jpg",
  },
  {
    id: "151",
    slug: "tro-cap-that-nghiep-toi-da-tang-tu-2027",
    title:
      "Trợ cấp thất nghiệp tối đa tăng từ năm 2027 khi lương tối thiểu vùng tăng",
    excerpt:
      "Từ ngày 01/01/2027, mức hưởng trợ cấp thất nghiệp tối đa hằng tháng tăng theo lương tối thiểu vùng mới, cao nhất khoảng 28,5 triệu đồng/tháng ở vùng I, theo Luật Việc làm năm 2025 và Nghị định 399/2026/NĐ-CP.",
    content:
      "Nếu không may mất việc trong năm 2027, bạn được hưởng trợ cấp thất nghiệp tối đa bao nhiêu? Do mức lương tối thiểu vùng tăng từ ngày 01/01/2027, mức hưởng trợ cấp thất nghiệp tối đa hằng tháng cũng được nâng lên. Chính sách trợ cấp thất nghiệp thực hiện theo Luật Việc làm năm 2025 (Luật số 74/2025/QH15, có hiệu lực từ ngày 01/01/2026); mức lương tối thiểu vùng áp dụng từ năm 2027 theo Nghị định số 399/2026/NĐ-CP.\n\nĐây là thông tin quan trọng với người lao động tham gia bảo hiểm thất nghiệp. Nội dung cập nhật đến ngày 02/01/2027.\n\n![Cận cảnh hai người bắt tay bên chiếc bàn làm việc có sổ tay và máy tính xách tay, minh họa việc người lao động tìm được việc làm mới; chính sách trợ cấp thất nghiệp hỗ trợ người lao động trong thời gian mất việc theo Luật Việc làm năm 2025.](/kien-thuc/tro-cap-that-nghiep-toi-da-tang-tu-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Cách tính mức hưởng: mức trợ cấp thất nghiệp hằng tháng bằng 60% mức bình quân tiền lương tháng đóng bảo hiểm thất nghiệp của 06 tháng liền kề trước khi nghỉ việc, nhưng tối đa không quá 05 lần mức lương tối thiểu vùng tại tháng cuối cùng đóng bảo hiểm thất nghiệp.\n- Mức trần từ năm 2027: do lương tối thiểu vùng tăng theo Nghị định 399/2026/NĐ-CP (vùng I 5,7 triệu; vùng II 5,08 triệu; vùng III 4,45 triệu; vùng IV 4,04 triệu đồng/tháng), mức hưởng trợ cấp thất nghiệp tối đa tương ứng khoảng 28,5 triệu đồng/tháng (vùng I), 25,4 triệu (vùng II), 22,25 triệu (vùng III) và 20,2 triệu đồng/tháng (vùng IV).\n- Đây là mức trần tối đa: phần lớn người lao động nhận mức thấp hơn, tùy mức lương đã đóng bảo hiểm thất nghiệp; mức trần chỉ giới hạn phần cao nhất được chi trả.\n- Thời gian hưởng trợ cấp thất nghiệp được xác định theo thời gian đã đóng bảo hiểm thất nghiệp; điều kiện và thủ tục hưởng thực hiện theo Luật Việc làm năm 2025.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người lao động tham gia bảo hiểm thất nghiệp: cần nắm cách tính và mức trần mới để dự liệu quyền lợi nếu mất việc; đồng thời chú ý điều kiện về thời gian đóng và thời hạn nộp hồ sơ.\n- Người đang hưởng hoặc chuẩn bị hưởng trợ cấp: mức hưởng căn cứ mức lương đã đóng và mức lương tối thiểu vùng tại thời điểm, nên hỏi rõ cơ quan bảo hiểm xã hội để được tính đúng.\n- Người sử dụng lao động: có trách nhiệm đóng bảo hiểm thất nghiệp đầy đủ, đúng mức cho người lao động; khi chấm dứt hợp đồng cần hoàn thành thủ tục để người lao động kịp thời làm hồ sơ hưởng.\n\n## Khuyến nghị từ NTVLaw\n\nNgười lao động nên giữ đầy đủ hồ sơ về quá trình đóng bảo hiểm thất nghiệp và nộp hồ sơ hưởng trợ cấp đúng thời hạn để không bị mất quyền lợi. Khi có vướng mắc về mức hưởng hoặc thủ tục, nên liên hệ cơ quan bảo hiểm xã hội hoặc tư vấn pháp lý để được hỗ trợ. Quý khách cần tư vấn về lao động, bảo hiểm và chấm dứt hợp đồng lao động, vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-02",
    image: "/kien-thuc/tro-cap-that-nghiep-toi-da-tang-tu-2027.jpg",
  },
  {
    id: "150",
    slug: "dan-nhan-nang-luong-vat-lieu-xay-dung-thong-tu-81-2026",
    title:
      "Dán nhãn năng lượng vật liệu xây dựng: khung quy định từ 2027, bắt buộc theo lộ trình",
    excerpt:
      "Thông tư số 81/2026/TT-BXD về dán nhãn năng lượng vật liệu xây dựng có hiệu lực từ ngày 01/01/2027; việc dán nhãn bắt buộc áp dụng theo lộ trình, với kính, sơn, tôn lợp từ 2029 và nhóm vật liệu cách nhiệt, xây không nung từ 2031.",
    content:
      "Bạn sản xuất, nhập khẩu hoặc kinh doanh vật liệu xây dựng? Từ ngày 01/01/2027, quy định về dán nhãn năng lượng đối với vật liệu xây dựng bắt đầu có hiệu lực, đặt nền cho lộ trình bắt buộc trong những năm tới. Quy định thuộc Thông tư số 81/2026/TT-BXD của Bộ Xây dựng (ban hành ngày 04/11/2026, có hiệu lực từ ngày 01/01/2027), hướng dẫn thi hành Luật Sử dụng năng lượng tiết kiệm và hiệu quả (đã được sửa đổi, bổ sung, có hiệu lực từ ngày 01/01/2026).\n\nNhãn năng lượng giúp người mua so sánh hiệu quả năng lượng của vật liệu, hướng tới các công trình tiết kiệm năng lượng. Nội dung cập nhật đến ngày 02/01/2027.\n\n![Góc nhìn từ dưới lên những tòa nhà cao tầng ốp kính phản chiếu, minh họa nhóm kính xây dựng thuộc danh mục vật liệu phải dán nhãn năng lượng theo Thông tư 81/2026/TT-BXD.](/kien-thuc/dan-nhan-nang-luong-vat-lieu-xay-dung-thong-tu-81-2026-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Hiệu lực và lộ trình: Thông tư có hiệu lực từ ngày 01/01/2027, thiết lập khung quy định về dán nhãn năng lượng; việc dán nhãn bắt buộc được áp dụng theo lộ trình. Nhóm thứ nhất bắt buộc từ ngày 01/01/2029, gồm kính xây dựng các loại, sơn tường dạng nhũ tương, tôn lợp và tấm ốp kim loại. Nhóm thứ hai bắt buộc từ ngày 01/01/2031, gồm tấm xốp cách nhiệt, tấm trần và vách ngăn, vật liệu xây không nung (như gạch bê tông khí chưng áp, gạch bê tông nhẹ, tấm tường nhẹ).\n- Nội dung nhãn: nhãn năng lượng thể hiện tên cơ sở sản xuất hoặc nhập khẩu, tên và mã kiểu sản phẩm, đặc tính nhiệt và giá trị công bố, tiêu chuẩn áp dụng và mã tra cứu điện tử (nếu có). Nhãn có thể được gộp vào nhãn hàng hóa hoặc in riêng.\n- Trường hợp không áp dụng: vật liệu xây dựng tạm nhập tái xuất, quá cảnh, chuyển khẩu; hàng sản xuất, gia công để xuất khẩu và không tiêu thụ trong nước; hàng phi thương mại, hàng mẫu, hàng phục vụ nghiên cứu không đưa ra thị trường; và vật liệu phục vụ quốc phòng, an ninh.\n- Hồ sơ công bố: thực hiện theo quy định hiện hành, trong đó có các thông số kỹ thuật của vật liệu.\n\n## Đối tượng & phạm vi áp dụng\n\n- Cơ sở sản xuất, doanh nghiệp nhập khẩu vật liệu xây dựng: cần rà soát danh mục sản phẩm, chuẩn bị thử nghiệm, công bố và dán nhãn theo đúng lộ trình, tránh bị động khi đến mốc bắt buộc năm 2029 và 2031.\n- Nhà phân phối, đơn vị kinh doanh vật liệu xây dựng (kể cả trên nền tảng thương mại điện tử): cần nắm quy định để kinh doanh các sản phẩm đã tuân thủ yêu cầu về nhãn.\n- Chủ đầu tư, nhà thầu xây dựng và người tiêu dùng: có thêm thông tin để lựa chọn vật liệu tiết kiệm năng lượng cho công trình.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp sản xuất, nhập khẩu vật liệu xây dựng nên sớm xác định sản phẩm của mình có thuộc danh mục phải dán nhãn hay không, chuẩn bị năng lực thử nghiệm, hồ sơ công bố và quy trình dán nhãn phù hợp với lộ trình. Việc chuẩn bị sớm giúp tránh gián đoạn kinh doanh khi quy định bắt buộc có hiệu lực. Quý khách cần tư vấn pháp lý về điều kiện kinh doanh, tiêu chuẩn và nhãn hàng hóa, vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-02",
    image: "/kien-thuc/dan-nhan-nang-luong-vat-lieu-xay-dung-thong-tu-81-2026.jpg",
  },
  {
    id: "149",
    slug: "xang-dau-gia-han-uu-dai-thue-den-31-3-2027",
    title:
      "Gia hạn ưu đãi thuế với xăng, dầu đến hết ngày 31/3/2027 (Nghị quyết 54/2026/NQ-CP)",
    excerpt:
      "Chính phủ ban hành Nghị quyết số 54/2026/NQ-CP ngày 31/12/2026, tiếp tục kéo dài ưu đãi thuế nhập khẩu, thuế bảo vệ môi trường và thuế tiêu thụ đặc biệt đối với xăng, dầu đến hết ngày 31/3/2027; Nghị quyết có hiệu lực từ ngày 01/01/2027.",
    content:
      "Giá xăng, dầu ảnh hưởng trực tiếp đến chi phí đi lại, vận chuyển và giá nhiều loại hàng hóa, dịch vụ. Để góp phần bình ổn giá và hỗ trợ sản xuất, kinh doanh, Chính phủ đã ban hành Nghị quyết số 54/2026/NQ-CP ngày 31/12/2026, tiếp tục kéo dài thời hạn áp dụng một số chính sách ưu đãi thuế đối với mặt hàng xăng, dầu đến hết ngày 31/3/2027. Nghị quyết có hiệu lực từ ngày 01/01/2027.\n\nĐây là lần tiếp theo các chính sách ưu đãi thuế với xăng, dầu được kéo dài, thay vì để hết hiệu lực từ đầu năm 2027. Nội dung cập nhật đến ngày 02/01/2027.\n\n![Cận cảnh vòi bơm nhiên liệu tại một cây xăng (ảnh đen trắng), minh họa chính sách ưu đãi thuế với mặt hàng xăng, dầu được kéo dài đến hết ngày 31/3/2027 theo Nghị quyết 54/2026/NQ-CP.](/kien-thuc/xang-dau-gia-han-uu-dai-thue-den-31-3-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Thuế nhập khẩu ưu đãi: tiếp tục áp dụng mức thuế suất thuế nhập khẩu ưu đãi đối với xăng, dầu và nguyên liệu sản xuất xăng, dầu theo Nghị định số 72/2026/NĐ-CP và Nghị quyết số 25/2026/NQ-CP đến hết ngày 31/3/2027.\n- Thuế bảo vệ môi trường: tiếp tục áp dụng mức thuế bảo vệ môi trường đối với xăng, dầu và nhiên liệu bay theo Nghị quyết số 19/2026/QH16 ngày 12/4/2026 của Quốc hội đến hết ngày 31/3/2027.\n- Thuế tiêu thụ đặc biệt đối với xăng: thực hiện theo Nghị quyết số 45/2026/NQ-CP ngày 31/10/2026 đến hết ngày 31/3/2027; từ ngày 01/4/2027 áp dụng theo Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15.\n- Thuế giá trị gia tăng: thực hiện theo Luật Thuế giá trị gia tăng số 48/2024/QH15 và các luật sửa đổi, bổ sung có liên quan.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân: việc duy trì ưu đãi thuế góp phần giảm áp lực tăng giá xăng, dầu, qua đó tác động tới chi phí đi lại và giá cả sinh hoạt. Tuy nhiên, giá bán lẻ xăng, dầu còn phụ thuộc giá thế giới và công tác điều hành theo kỳ.\n- Doanh nghiệp vận tải, sản xuất: chi phí nhiên liệu là khoản lớn trong giá thành; ưu đãi thuế trong quý I/2027 giúp doanh nghiệp chủ động hơn khi tính toán chi phí.\n- Doanh nghiệp đầu mối, thương nhân kinh doanh xăng, dầu: cần theo dõi sát thời hạn áp dụng của từng sắc thuế để khai báo, hạch toán đúng quy định.\n\nTheo ước tính của Bộ Tài chính, việc tiếp tục áp dụng các chính sách ưu đãi nêu trên có thể làm giảm thu ngân sách khoảng 12.000 tỷ đồng trong quý I/2027. Cần lưu ý, các ưu đãi này chỉ được áp dụng đến hết ngày 31/3/2027; việc có tiếp tục kéo dài sau thời điểm đó hay không sẽ phụ thuộc vào văn bản của cơ quan có thẩm quyền.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp kinh doanh, vận tải và sử dụng nhiều nhiên liệu nên cập nhật mốc thời gian 31/3/2027 để dự liệu chi phí và rà soát các hợp đồng có điều khoản liên quan đến biến động giá xăng, dầu. Thương nhân đầu mối, phân phối cần theo dõi các văn bản tiếp theo của Chính phủ và Bộ Tài chính để áp dụng đúng từng sắc thuế. Quý khách cần tư vấn pháp lý về thuế và hợp đồng, vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-02",
    image: "/kien-thuc/xang-dau-gia-han-uu-dai-thue-den-31-3-2027.jpg",
  },
  {
    id: "148",
    slug: "nuoc-giai-khat-co-duong-chiu-thue-ttdb-2027",
    title:
      "Nước giải khát có đường chịu thuế tiêu thụ đặc biệt 8% từ năm 2027",
    excerpt:
      "Theo Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15, nước giải khát có hàm lượng đường trên 5g/100ml lần đầu thuộc diện chịu thuế tiêu thụ đặc biệt, với thuế suất 8% từ ngày 01/01/2027 và 10% từ ngày 01/01/2028.",
    content:
      "Bạn kinh doanh đồ uống hoặc thường xuyên sử dụng nước giải khát có đường? Từ năm 2027, loại đồ uống này lần đầu thuộc diện chịu thuế tiêu thụ đặc biệt. Theo Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15 (được Quốc hội thông qua ngày 14/6/2025, có hiệu lực thi hành từ ngày 01/01/2026), nước giải khát có hàm lượng đường trên 5 gram/100 ml được bổ sung vào đối tượng chịu thuế, nhưng thuế suất chỉ bắt đầu áp dụng từ ngày 01/01/2027.\n\nĐây là chính sách nhằm định hướng tiêu dùng, hạn chế lạm dụng đồ uống nhiều đường. Nội dung cập nhật đến ngày 02/01/2027.\n\n![Hũ thủy tinh đựng các viên đường cùng vài viên đường xếp bên cạnh, minh họa chính sách áp thuế tiêu thụ đặc biệt đối với nước giải khát có hàm lượng đường trên 5 gram/100 ml từ năm 2027.](/kien-thuc/nuoc-giai-khat-co-duong-chiu-thue-ttdb-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Đối tượng chịu thuế: nước giải khát theo tiêu chuẩn Việt Nam (TCVN) có hàm lượng đường trên 5 gram/100 ml. Đây là lần đầu tiên nhóm đồ uống này được đưa vào diện chịu thuế tiêu thụ đặc biệt.\n- Lộ trình thuế suất: thuế suất 8% áp dụng từ ngày 01/01/2027 và tăng lên 10% từ ngày 01/01/2028.\n- Các đồ uống không thuộc diện chịu thuế: sữa và sản phẩm từ sữa; nước khoáng thiên nhiên, nước uống đóng chai; nước rau, quả và nectar (mật) rau, quả nguyên chất; sản phẩm từ ca cao; thực phẩm dạng lỏng dùng với mục đích dinh dưỡng theo quy định.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp sản xuất, nhập khẩu nước giải khát có đường: là người nộp thuế tiêu thụ đặc biệt, cần rà soát công thức sản phẩm, xác định hàm lượng đường để biết sản phẩm có thuộc diện chịu thuế hay không và chuẩn bị cho việc kê khai, nộp thuế từ năm 2027.\n- Nhà phân phối, đại lý, cơ sở bán lẻ: có thể chịu tác động gián tiếp khi giá bán thay đổi.\n- Người tiêu dùng: giá một số loại nước ngọt có thể tăng; người dân có thêm căn cứ để cân nhắc lựa chọn đồ uống ít đường, tốt cho sức khỏe hơn.\n\nVới doanh nghiệp, đây là khoản thuế mới phát sinh, cần được tính toán trong giá thành và kế hoạch kinh doanh. Việc xác định đúng hàm lượng đường và phân loại sản phẩm là yếu tố quan trọng để tránh rủi ro khi kê khai thuế.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp ngành đồ uống nên sớm rà soát danh mục sản phẩm, đối chiếu tiêu chuẩn và hàm lượng đường để xác định nghĩa vụ thuế tiêu thụ đặc biệt từ ngày 01/01/2027, đồng thời chuẩn bị hồ sơ, hệ thống kế toán phù hợp. Khi có vướng mắc về phân loại hàng hóa và tính thuế, doanh nghiệp nên tham vấn ý kiến chuyên môn để áp dụng đúng. Quý khách cần tư vấn pháp lý về thuế, vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-02",
    image: "/kien-thuc/nuoc-giai-khat-co-duong-chiu-thue-ttdb-2027.jpg",
  },
  {
    id: "147",
    slug: "thu-tuc-hai-quan-hang-mua-gom-cu-dan-bien-gioi-2027",
    title:
      "Từ 2027: siết thủ tục hải quan với hàng mua gom của cư dân biên giới (Thông tư 154/2026/TT-BTC)",
    excerpt:
      "Từ ngày 01/01/2027, Thông tư số 154/2026/TT-BTC sửa đổi quy định về thủ tục hải quan đối với hàng hóa mua gom của cư dân biên giới: thương nhân mua gom phải làm thủ tục hải quan như hàng nhập khẩu và nộp hồ sơ chậm nhất 30 ngày kể từ ngày mua gom.",
    content:
      "Nếu bạn kinh doanh tại khu vực biên giới và thu mua hàng hóa của cư dân biên giới để bán vào nội địa, từ năm 2027 bạn cần lưu ý quy định mới về thủ tục hải quan. Bộ Tài chính đã ban hành Thông tư số 154/2026/TT-BTC (ban hành ngày 15/10/2026, có hiệu lực từ ngày 01/01/2027) sửa đổi, bổ sung Thông tư số 80/2019/TT-BTC về thủ tục hải quan, quản lý thuế, phí và lệ phí đối với hàng hóa trong hoạt động thương mại biên giới.\n\nQuy định nhằm quản lý chặt hơn hàng hóa mua gom từ định mức miễn thuế của cư dân biên giới, bảo đảm công bằng và chống thất thu. Nội dung cập nhật đến ngày 02/01/2027.\n\n![Hàng hóa đóng trong các thùng carton xếp chồng tại kho, bãi tập kết, minh họa quy định mới về thủ tục hải quan đối với hàng hóa mua gom của cư dân biên giới theo Thông tư 154/2026/TT-BTC.](/kien-thuc/thu-tuc-hai-quan-hang-mua-gom-cu-dan-bien-gioi-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Thương nhân mua gom hàng hóa nhập khẩu đã được hưởng định mức miễn thuế của cư dân biên giới phải làm thủ tục hải quan như đối với hàng hóa nhập khẩu qua cửa khẩu.\n- Thời hạn nộp hồ sơ hải quan chậm nhất là 30 ngày kể từ ngày mua gom hàng hóa; thương nhân khai và đăng ký tờ khai tại hải quan cửa khẩu gần nhất nơi đã mua gom.\n- Chỉ được đưa hàng ra khỏi khu vực cửa khẩu, địa điểm tập kết để bán, vận chuyển vào nội địa sau khi đã hoàn thành thủ tục và nộp đủ thuế, phí, lệ phí và các khoản thu khác theo quy định.\n- Khi đưa hàng vào lưu thông trong nội địa, thương nhân phải lập hóa đơn điện tử theo quy định.\n- Danh mục hàng hóa cư dân biên giới được phép nhập khẩu thực hiện theo quy định của Bộ Công Thương (Thông tư số 34/2025/TT-BCT).\n\n## Đối tượng & phạm vi áp dụng\n\n- Thương nhân mua gom hàng hóa tại chợ, khu vực biên giới: là nhóm chịu tác động trực tiếp, cần nắm rõ quy trình khai báo, thời hạn 30 ngày và nghĩa vụ nộp thuế trước khi đưa hàng vào nội địa.\n- Cư dân biên giới: khi bán lại phần hàng hóa trong định mức miễn thuế cần kèm tờ khai hàng nhập khẩu của cư dân biên giới để thương nhân mua gom thực hiện khai báo.\n- Doanh nghiệp logistics, phân phối hàng hóa biên giới: nên cập nhật quy trình để bảo đảm tuân thủ, tránh bị xử phạt hoặc ách tắc hàng hóa.\n\n## Khuyến nghị từ NTVLaw\n\nThương nhân hoạt động tại khu vực biên giới nên rà soát lại quy trình thu mua và tiêu thụ hàng hóa, bảo đảm thực hiện đúng thủ tục hải quan, lập hóa đơn điện tử và nộp đủ nghĩa vụ tài chính trước khi đưa hàng vào nội địa. Việc lưu giữ đầy đủ tờ khai, chứng từ là cơ sở quan trọng để chứng minh nguồn gốc hợp pháp của hàng hóa. Quý khách cần tư vấn pháp lý về hải quan, thuế và hoạt động thương mại biên giới, vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-02",
    image: "/kien-thuc/thu-tuc-hai-quan-hang-mua-gom-cu-dan-bien-gioi-2027.jpg",
  },
  {
    id: "146",
    slug: "du-thao-tang-muc-huong-bhyt-85-phan-tram",
    title:
      "Dự thảo: đề xuất nâng mức hưởng bảo hiểm y tế lên 85% theo lộ trình",
    excerpt:
      "Dự thảo Nghị định do Bộ Y tế xây dựng đề xuất nâng mức hưởng bảo hiểm y tế từ 80% lên 85% theo lộ trình, mở rộng phạm vi chi trả và điều chỉnh mức đóng; đây mới là dự thảo, chưa phải quy định chính thức.",
    content:
      "Nhiều người tham gia bảo hiểm y tế (BHYT) quan tâm liệu mức hưởng khi khám, chữa bệnh có được nâng lên hay không. Bộ Y tế đang xây dựng và lấy ý kiến cho Dự thảo Nghị định quy định về tăng mức hưởng, phạm vi hưởng bảo hiểm y tế theo lộ trình. Cần nhấn mạnh: đây mới là dự thảo, chưa phải quy định chính thức, nội dung và thời điểm áp dụng có thể còn thay đổi khi được ban hành.\n\nDù vậy, đây là định hướng chính sách đáng chú ý, tác động trực tiếp tới quyền lợi của hàng chục triệu người tham gia BHYT. Nội dung cập nhật đến ngày 02/01/2027.\n\n![Tòa nhà bệnh viện hiện đại vào lúc chạng vạng, minh họa dự thảo chính sách nâng mức hưởng và mở rộng phạm vi hưởng bảo hiểm y tế theo lộ trình.](/kien-thuc/du-thao-tang-muc-huong-bhyt-85-phan-tram-mh.jpg =1200x675)\n\n## Nội dung dự thảo đáng chú ý\n\n- Nâng mức hưởng: dự thảo đề xuất nâng mức hưởng BHYT từ 80% lên 85% theo lộ trình. Nhóm ưu tiên (như người cao tuổi, người dưới 18 tuổi, người khuyết tật nhẹ, người thuộc hộ có mức sống trung bình...) dự kiến được áp dụng trước (từ khoảng giữa năm 2027), sau đó mở rộng cho các nhóm còn lại (dự kiến từ khoảng giữa năm 2028); về lâu dài hướng tới các mức cao hơn.\n- Mở rộng phạm vi hưởng: dự thảo đề xuất bổ sung chi trả cho khám sàng lọc, chẩn đoán sớm một số bệnh và khám sức khỏe định kỳ trong phạm vi được hưởng.\n- Điều chỉnh mức đóng: đi kèm với việc tăng quyền lợi, dự thảo dự kiến điều chỉnh mức đóng BHYT theo lộ trình để bảo đảm khả năng cân đối quỹ.\n- Thời điểm dự kiến: các mốc áp dụng được đề xuất theo lộ trình; riêng nội dung về khám sức khỏe định kỳ dự kiến áp dụng sớm hơn. Các mốc cụ thể sẽ được chốt khi Nghị định được ban hành.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người tham gia BHYT, đặc biệt nhóm ưu tiên: nếu được thông qua, sẽ giảm chi phí đồng chi trả khi khám, chữa bệnh.\n- Người sử dụng lao động và người lao động: cần lưu ý khả năng điều chỉnh mức đóng theo lộ trình.\n- Cơ sở khám, chữa bệnh: chuẩn bị cho việc thay đổi mức thanh toán và mở rộng phạm vi dịch vụ được quỹ chi trả.\n\nVì đây là dự thảo, người dân và doanh nghiệp không nên coi các con số nêu trên là quy định đã có hiệu lực. Mọi quyền lợi, mức đóng cụ thể cần căn cứ vào văn bản chính thức khi được ban hành.\n\n## Khuyến nghị từ NTVLaw\n\nNgười dân nên theo dõi thông tin chính thức từ Bộ Y tế và cơ quan bảo hiểm xã hội để nắm lộ trình khi Nghị định được ban hành, đồng thời duy trì tham gia BHYT liên tục để bảo đảm quyền lợi. Doanh nghiệp nên dự liệu khả năng thay đổi mức đóng trong kế hoạch tài chính. Quý khách cần tư vấn pháp lý về bảo hiểm y tế, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-02",
    image: "/kien-thuc/du-thao-tang-muc-huong-bhyt-85-phan-tram.jpg",
  },
  {
    id: "145",
    slug: "kiem-tra-nang-luc-hanh-nghe-bac-si-2027",
    title:
      "Từ 2027: bác sĩ phải qua kiểm tra đánh giá năng lực trước khi được cấp phép hành nghề",
    excerpt:
      "Từ ngày 01/01/2027, theo Luật Khám bệnh, chữa bệnh năm 2023, bác sĩ phải tham gia kiểm tra đánh giá năng lực hành nghề do Hội đồng Y khoa Quốc gia tổ chức trước khi được cấp giấy phép hành nghề; các chức danh khác áp dụng theo lộ trình đến năm 2029.",
    content:
      "Từ năm 2027, việc cấp giấy phép hành nghề khám bệnh, chữa bệnh cho bác sĩ có thêm một bước quan trọng: phải đạt kỳ kiểm tra đánh giá năng lực hành nghề. Đây là quy định theo Luật Khám bệnh, chữa bệnh năm 2023 (Luật số 15/2023/QH15, có hiệu lực từ ngày 01/01/2024) và các văn bản hướng dẫn như Nghị định số 96/2023/NĐ-CP. Việc kiểm tra do Hội đồng Y khoa Quốc gia tổ chức.\n\nĐây là thay đổi lớn trong cách quản lý hành nghề y, hướng tới nâng cao chất lượng đội ngũ và bảo vệ người bệnh. Nội dung cập nhật đến ngày 02/01/2027.\n\n![Bàn tay cầm bút chì điền vào phiếu bài kiểm tra trắc nghiệm, minh họa quy định bác sĩ phải qua kỳ kiểm tra đánh giá năng lực hành nghề trước khi được cấp giấy phép hành nghề từ năm 2027.](/kien-thuc/kiem-tra-nang-luc-hanh-nghe-bac-si-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Từ ngày 01/01/2027, người có chức danh bác sĩ phải tham gia và đạt kỳ kiểm tra đánh giá năng lực hành nghề trước khi được đề nghị cấp giấy phép hành nghề.\n- Lộ trình mở rộng: việc kiểm tra đánh giá năng lực áp dụng với chức danh y sĩ, điều dưỡng, hộ sinh từ ngày 01/01/2028; với một số chức danh chuyên môn khác (như kỹ thuật y, dinh dưỡng lâm sàng, cấp cứu viên ngoại viện, tâm lý lâm sàng) từ ngày 01/01/2029.\n- Việc kiểm tra đánh giá năng lực do Hội đồng Y khoa Quốc gia chủ trì tổ chức; người dự kiểm tra phải có văn bằng phù hợp và đã hoàn thành thời gian thực hành theo quy định.\n- Theo kế hoạch của Hội đồng Y khoa Quốc gia, kỳ kiểm tra đầu tiên đối với bác sĩ dự kiến được tổ chức trong năm 2027.\n\n## Đối tượng & phạm vi áp dụng\n\n- Sinh viên, bác sĩ mới tốt nghiệp và người chuẩn bị xin cấp giấy phép hành nghề: cần chủ động tìm hiểu điều kiện dự kiểm tra, nội dung và kế hoạch tổ chức để chuẩn bị phù hợp.\n- Cơ sở đào tạo và cơ sở khám, chữa bệnh: cần nắm lộ trình để bố trí thực hành, hỗ trợ người học và nhân viên đáp ứng yêu cầu mới.\n- Người dân: về lâu dài, việc đánh giá năng lực trước khi cấp phép góp phần nâng cao chất lượng khám, chữa bệnh.\n\nĐây là quy định đã được luật hóa và áp dụng theo lộ trình; các chi tiết về hình thức, nội dung và lịch tổ chức từng kỳ kiểm tra sẽ theo thông báo chính thức của Hội đồng Y khoa Quốc gia.\n\n## Khuyến nghị từ NTVLaw\n\nNgười chuẩn bị hành nghề nên theo dõi thông báo chính thức của Hội đồng Y khoa Quốc gia và Sở Y tế về điều kiện, hồ sơ và lịch kiểm tra để không bị động khi làm thủ tục cấp giấy phép hành nghề. Cơ sở y tế nên rà soát quy trình tiếp nhận, bố trí thực hành cho phù hợp với quy định mới. Quý khách cần tư vấn pháp lý liên quan đến hành nghề khám, chữa bệnh và thủ tục hành chính trong lĩnh vực y tế, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-02",
    image: "/kien-thuc/kiem-tra-nang-luc-hanh-nghe-bac-si-2027.jpg",
  },
  {
    id: "144",
    slug: "nguoi-chua-thanh-nien-truong-giao-duong-giam-sat-dien-tu-2027",
    title:
      "Tư pháp người chưa thành niên: giám sát điện tử, tái hòa nhập từ 2027",
    excerpt:
      "Từ đầu năm 2027, ba thông tư của Bộ Công an hướng dẫn xử lý chuyển hướng tại cộng đồng, giám sát điện tử, giáo dục tại trường giáo dưỡng và hỗ trợ tái hòa nhập với người chưa thành niên có hiệu lực.",
    content:
      "Khi một người chưa thành niên vi phạm pháp luật, pháp luật hiện hành ưu tiên giáo dục, giúp đỡ để các em sửa chữa, hơn là trừng phạt. Từ đầu năm 2027, cách xử lý này được cụ thể hóa thêm bằng ba thông tư của Bộ Công an, hướng dẫn biện pháp xử lý chuyển hướng tại cộng đồng, giám sát điện tử, giáo dục tại trường giáo dưỡng và hỗ trợ tái hòa nhập cộng đồng. Các thông tư này hướng dẫn thi hành Luật Tư pháp người chưa thành niên.\n\nĐây là những quy định kỹ thuật, nhưng liên quan trực tiếp tới quyền lợi của trẻ em và gia đình. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt tư pháp người chưa thành niên từ 2027: ưu tiên xử lý chuyển hướng, giáo dục tại cộng đồng; giám sát điện tử khi đủ điều kiện; trường giáo dưỡng và tái hòa nhập theo Thông tư 177, 178, 186/2026/TT-BCA.](/kien-thuc/nguoi-chua-thanh-nien-truong-giao-duong-giam-sat-dien-tu-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Ưu tiên xử lý chuyển hướng: Luật Tư pháp người chưa thành niên đặt nguyên tắc ưu tiên áp dụng các biện pháp xử lý chuyển hướng (giáo dục, giám sát tại cộng đồng) đối với người chưa thành niên trong quá trình điều tra, truy tố, xét xử, thay cho việc xử lý hình sự khi đủ điều kiện.\n- Giám sát điện tử: Thông tư số 186/2026/TT-BCA quy định biểu mẫu, sổ theo dõi việc thi hành biện pháp xử lý chuyển hướng tại cộng đồng, giám sát điện tử và hỗ trợ tái hòa nhập cộng đồng đối với người chưa thành niên. Giám sát điện tử được áp dụng trong những trường hợp đủ điều kiện theo luật.\n- Giáo dục tại trường giáo dưỡng: Thông tư số 177/2026/TT-BCA quy định chương trình giáo dục tại trường giáo dưỡng; Thông tư số 178/2026/TT-BCA quy định việc chấm dứt trước thời hạn biện pháp giáo dục tại trường giáo dưỡng khi người chưa thành niên có tiến bộ.\n- Thời điểm áp dụng: các thông tư có hiệu lực từ đầu năm 2027 (theo thông tin của Bộ Công an là từ ngày 01/01/2027).\n\n## Cách tiếp cận nhân văn với người chưa thành niên\n\nLuật Tư pháp người chưa thành niên hướng tới bảo đảm lợi ích tốt nhất cho người chưa thành niên, tạo điều kiện để các em nhận thức, sửa chữa sai lầm và trở lại cuộc sống bình thường. Giáo dục tại trường giáo dưỡng là biện pháp nghiêm khắc, chỉ áp dụng khi cần thiết; việc chấm dứt trước thời hạn khuyến khích sự tiến bộ. Giám sát điện tử là công cụ để theo dõi, hỗ trợ mà vẫn cho các em được sinh hoạt, học tập trong cộng đồng khi phù hợp.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người chưa thành niên có liên quan đến vụ việc và gia đình: nên hiểu rõ quyền được ưu tiên xử lý chuyển hướng, được trợ giúp pháp lý và các điều kiện áp dụng từng biện pháp.\n- Người giám hộ, cha mẹ: có vai trò trong việc đề nghị, phối hợp thực hiện biện pháp giám sát, giáo dục tại cộng đồng.\n- Cơ quan, nhà trường, chính quyền địa phương: phối hợp trong giám sát, giáo dục và hỗ trợ tái hòa nhập.\n\n## Căn cứ pháp lý\n\nLuật Tư pháp người chưa thành niên số 59/2024/QH15 (được sửa đổi, bổ sung bởi Luật số 85/2025/QH15) và các văn bản hướng dẫn như Nghị định 333/2025/NĐ-CP. Thông tư số 177/2026/TT-BCA, Thông tư số 178/2026/TT-BCA và Thông tư số 186/2026/TT-BCA của Bộ Công an hướng dẫn về giáo dục tại trường giáo dưỡng, chấm dứt trước thời hạn biện pháp này và việc xử lý chuyển hướng, giám sát điện tử, tái hòa nhập cộng đồng, áp dụng từ đầu năm 2027.\n\n## Khuyến nghị từ NTVLaw\n\nKhi con em hoặc người thân là người chưa thành niên có liên quan đến một vụ việc, gia đình nên tìm hiểu sớm về quyền được ưu tiên xử lý chuyển hướng và quyền được trợ giúp pháp lý, đồng thời phối hợp với cơ quan chức năng để chọn biện pháp phù hợp nhất với sự phát triển của các em. Quý khách cần luật sư hỗ trợ trong các vụ việc liên quan đến người chưa thành niên, vui lòng liên hệ hotline 0938 676 864.",
    category: "hinh-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/nguoi-chua-thanh-nien-truong-giao-duong-giam-sat-dien-tu-2027.jpg",
  },
  {
    id: "143",
    slug: "hop-tac-xa-mau-dang-ky-moi-he-thong-thong-tin-quoc-gia-2027",
    title:
      "Đăng ký hợp tác xã, tổ hợp tác từ 2027: biểu mẫu mới và dữ liệu quốc gia",
    excerpt:
      "Từ ngày 01/01/2027, việc đăng ký tổ hợp tác, hợp tác xã, liên hiệp hợp tác xã áp dụng biểu mẫu thống nhất mới và Hệ thống thông tin quốc gia về hợp tác xã, theo Thông tư 162/2026/TT-BTC.",
    content:
      "Bạn đang làm thủ tục thành lập hợp tác xã hoặc tổ hợp tác? Từ ngày 01/01/2027, việc đăng ký sẽ theo bộ biểu mẫu mới, thống nhất trên cả nước, và thông tin được quản lý tập trung qua Hệ thống thông tin quốc gia về hợp tác xã. Các nội dung này được quy định tại Thông tư số 162/2026/TT-BTC của Bộ Tài chính.\n\nĐây là bước chuẩn hóa thủ tục, giúp việc đăng ký và tra cứu thuận tiện, minh bạch hơn. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt đăng ký hợp tác xã, tổ hợp tác từ 2027: biểu mẫu đăng ký mới thống nhất, Hệ thống thông tin quốc gia về hợp tác xã để tra cứu, cập nhật trực tuyến, theo Thông tư 162/2026/TT-BTC.](/kien-thuc/hop-tac-xa-mau-dang-ky-moi-he-thong-thong-tin-quoc-gia-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Biểu mẫu thống nhất: Thông tư ban hành biểu mẫu để thực hiện thủ tục đăng ký tổ hợp tác, hợp tác xã và liên hiệp hợp tác xã, như Giấy đề nghị đăng ký, Giấy chứng nhận đăng ký và các thông báo liên quan. Biểu mẫu của hợp tác xã được dùng chung cho liên hiệp hợp tác xã.\n- Biểu mẫu hỗ trợ: Thông tư cũng ban hành biểu mẫu đăng ký và thông báo về việc hưởng chính sách hỗ trợ đối với tổ hợp tác, hợp tác xã, liên hiệp hợp tác xã.\n- Hệ thống thông tin quốc gia về hợp tác xã: quy định nội dung thông tin, việc cập nhật, khai thác và quản lý dữ liệu đăng ký trên hệ thống điện tử dùng chung toàn quốc.\n- Thời điểm áp dụng: Thông tư áp dụng từ ngày 01/01/2027.\n\n## Ý nghĩa với khu vực kinh tế tập thể\n\nHợp tác xã, tổ hợp tác là mô hình phổ biến trong nông nghiệp, dịch vụ và nhiều lĩnh vực khác. Việc dùng biểu mẫu thống nhất và hệ thống dữ liệu điện tử giúp thành viên, người dân thuận lợi hơn khi đăng ký thành lập, thay đổi nội dung đăng ký hay tra cứu thông tin đối tác là hợp tác xã. Cơ quan quản lý cũng dễ theo dõi, hỗ trợ và bảo đảm công khai, minh bạch.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người sáng lập, thành viên tổ hợp tác, hợp tác xã, liên hiệp hợp tác xã: cần sử dụng đúng biểu mẫu mới khi làm thủ tục từ năm 2027.\n- Hợp tác xã đang hoạt động: khi thay đổi nội dung đăng ký hoặc đăng ký hưởng chính sách hỗ trợ, cần theo biểu mẫu và quy trình mới.\n- Đối tác, khách hàng của hợp tác xã: có thể tra cứu thông tin qua Hệ thống thông tin quốc gia về hợp tác xã.\n\n## Căn cứ pháp lý\n\nThông tư số 162/2026/TT-BTC ngày 30/10/2026 của Bộ Tài chính ban hành biểu mẫu thực hiện thủ tục đăng ký tổ hợp tác, hợp tác xã, liên hiệp hợp tác xã; biểu mẫu đăng ký, thông báo về hỗ trợ; và quy định về Hệ thống thông tin quốc gia về hợp tác xã, áp dụng từ ngày 01/01/2027. Văn bản gắn với Luật Hợp tác xã năm 2023 (Luật số 17/2023/QH15) và các văn bản hướng dẫn.\n\n## Khuyến nghị từ NTVLaw\n\nTổ hợp tác, hợp tác xã và người chuẩn bị thành lập nên cập nhật bộ biểu mẫu mới và làm quen với Hệ thống thông tin quốc gia về hợp tác xã trước khi nộp hồ sơ, tránh dùng mẫu cũ dẫn đến phải bổ sung, sửa đổi. Khi đăng ký hưởng chính sách hỗ trợ, cần chuẩn bị đúng mẫu để được giải quyết nhanh. Quý khách cần tư vấn về thành lập, tổ chức lại hợp tác xã, vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/hop-tac-xa-mau-dang-ky-moi-he-thong-thong-tin-quoc-gia-2027.jpg",
  },
  {
    id: "142",
    slug: "ha-noi-vung-phat-thai-thap-hoan-kiem-cua-nam-2027",
    title:
      "Hà Nội mở rộng vùng phát thải thấp từ 2027: xe xăng dịch vụ bị hạn chế",
    excerpt:
      "Từ ngày 01/01/2027, Hà Nội mở rộng vùng phát thải thấp tại hai phường Hoàn Kiếm và Cửa Nam; xe máy chạy xăng chở khách, giao hàng qua ứng dụng không được vào, ô tô phải đạt khí thải Mức 4 trở lên.",
    content:
      "Bạn chạy xe ôm công nghệ hoặc giao hàng bằng xe máy xăng ở khu vực trung tâm Hà Nội? Từ ngày 01/01/2027, bạn cần lưu ý vùng phát thải thấp được mở rộng tại hai phường Hoàn Kiếm và Cửa Nam. Trong vùng này, xe máy chạy xăng dùng để chở khách, giao hàng qua ứng dụng sẽ không được lưu thông. Đây là giai đoạn 2 của đề án vùng phát thải thấp, áp dụng đến hết ngày 31/12/2027.\n\nQuy định nhằm giảm ô nhiễm không khí ở khu vực lõi đô thị. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt vùng phát thải thấp Hà Nội từ 01/01/2027 tại Hoàn Kiếm và Cửa Nam: xe ôm, shipper chạy xăng không được vào; ô tô phải đạt khí thải Mức 4 trở lên; xe tải nặng bị hạn chế.](/kien-thuc/ha-noi-vung-phat-thai-thap-hoan-kiem-cua-nam-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Phạm vi: giai đoạn 2 áp dụng tại các khu vực thuộc hai phường Hoàn Kiếm và Cửa Nam, từ ngày 01/01/2027 đến hết ngày 31/12/2027.\n- Xe máy dịch vụ: xe máy chạy xăng chở khách và giao hàng qua ứng dụng (xe ôm công nghệ, shipper) không được lưu thông trong vùng phát thải thấp.\n- Xe máy cá nhân: người đi xe máy cá nhân vẫn có thể vào vùng, trừ những tuyến phố và khung giờ có quy định cấm.\n- Ô tô: ô tô chạy xăng, dầu phải đạt quy chuẩn khí thải từ Mức 4 trở lên mới được vào vùng.\n- Xe tải: xe tải trên 3,5 tấn chạy xăng, dầu bị cấm lưu thông trong vùng; xe tải dưới 2 tấn chỉ được đi ngoài giờ cao điểm.\n\n## Vì sao người dân và người kinh doanh cần quan tâm?\n\nVùng phát thải thấp ảnh hưởng trực tiếp tới người sống, làm việc và kinh doanh ở khu vực trung tâm, đặc biệt là tài xế xe ôm công nghệ, nhân viên giao hàng và các đơn vị vận chuyển. Sau khoảng sáu tháng thí điểm tại Hoàn Kiếm từ ngày 01/7/2026, lượng xe khách loại lớn đi vào vùng hạn chế trong giờ cao điểm đã giảm mạnh, cho thấy chính sách có tác động rõ tới lưu lượng phương tiện.\n\nTheo kế hoạch, trong các năm 2028 và 2029, vùng phát thải thấp của Hà Nội sẽ tiếp tục được mở rộng. Vì vậy, người dân và doanh nghiệp nên chuẩn bị sớm, cân nhắc chuyển đổi sang phương tiện sạch hơn.\n\n## Đối tượng & phạm vi áp dụng\n\n- Tài xế xe ôm công nghệ, shipper: cần nắm ranh giới vùng và lựa chọn phương tiện phù hợp để không bị gián đoạn công việc.\n- Chủ ô tô: kiểm tra mức khí thải của xe; xe không đạt Mức 4 có thể không được vào vùng.\n- Doanh nghiệp vận tải, giao nhận: điều chỉnh lộ trình, đầu tư phương tiện đạt chuẩn.\n- Người dân sống trong khu vực: nắm rõ tuyến phố, khung giờ hạn chế.\n\n## Căn cứ pháp lý\n\nĐề án vùng phát thải thấp trên địa bàn được Ủy ban nhân dân thành phố Hà Nội phê duyệt tại Quyết định số 3273/QĐ-UBND ngày 29/6/2026; giai đoạn 2 áp dụng từ 01/01/2027 đến hết 31/12/2027 tại hai phường Hoàn Kiếm và Cửa Nam. Cơ sở pháp lý để Hà Nội quy định vùng phát thải thấp là Luật Thủ đô năm 2024 (Luật số 39/2024/QH15) và pháp luật về bảo vệ môi trường.\n\n## Khuyến nghị từ NTVLaw\n\nTài xế công nghệ, người giao hàng và doanh nghiệp vận chuyển nên xác định rõ ranh giới, khung giờ của vùng phát thải thấp và cân nhắc chuyển sang xe điện hoặc phương tiện đạt chuẩn để duy trì hoạt động. Người dân trong khu vực nên theo dõi thông báo của chính quyền và công an thành phố về tuyến phố, khung giờ cụ thể. Quý khách cần tư vấn pháp lý liên quan, vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/ha-noi-vung-phat-thai-thap-hoan-kiem-cua-nam-2027.jpg",
  },
  {
    id: "141",
    slug: "sat-hach-gplx-giam-sat-truc-tuyen-2027",
    title:
      "Sát hạch, cấp giấy phép lái xe từ 2027: giám sát trực tuyến, xác thực khuôn mặt",
    excerpt:
      "Từ ngày 01/01/2027, kỳ sát hạch lái xe áp dụng định danh, xác thực khuôn mặt thí sinh và giám sát trực tuyến truyền hình ảnh về Cục Cảnh sát giao thông, theo Nghị định 94/2026/NĐ-CP và Thông tư 108/2026/TT-BCA.",
    content:
      "Bạn chuẩn bị thi lấy giấy phép lái xe trong năm 2027? Kỳ sát hạch sẽ chặt chẽ hơn trước. Từ ngày 01/01/2027, thí sinh phải được định danh, xác thực khuôn mặt và toàn bộ kỳ thi được giám sát trực tuyến, truyền hình ảnh trực tiếp về cơ quan cảnh sát giao thông. Quy định này được nêu tại Nghị định số 94/2026/NĐ-CP và Thông tư số 108/2026/TT-BCA của Bộ Công an.\n\nMục tiêu là bảo đảm đúng người, đúng kết quả, ngăn chặn thi hộ và gian lận. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt sát hạch, cấp giấy phép lái xe từ 01/01/2027: xác thực khuôn mặt thí sinh, giám sát trực tuyến truyền về Cục CSGT, áp dụng mọi hạng theo Nghị định 94/2026 và Thông tư 108/2026.](/kien-thuc/sat-hach-gplx-giam-sat-truc-tuyen-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Xác thực thí sinh: thí sinh được định danh, xác thực điện tử và đối chiếu khuôn mặt bằng thiết bị, phần mềm trước khi dự thi, nhằm bảo đảm người dự thi đúng là người đăng ký.\n- Giám sát trực tuyến: camera tại phòng thi lý thuyết, sân sát hạch và các tuyến đường thi được kết nối, truyền hình ảnh, video trực tiếp về trung tâm giám sát và hệ thống của Cục Cảnh sát giao thông, Phòng Cảnh sát giao thông công an các địa phương.\n- Sát hạch đường trường: hình ảnh, video từ xe sát hạch trên đường cũng được truyền trực tiếp về trung tâm giám sát.\n- Phạm vi áp dụng: áp dụng cho các hạng giấy phép lái xe. Thông tư 108/2026/TT-BCA thay thế Thông tư 12/2025/TT-BCA và có một số điều chỉnh về nội dung, cách tổ chức thi.\n\n## Vì sao có thay đổi này?\n\nTừ ngày 01/3/2025, công tác sát hạch, cấp giấy phép lái xe do Bộ Công an đảm nhiệm. Việc ứng dụng định danh, xác thực điện tử và giám sát trực tuyến là bước tiếp theo nhằm minh bạch hóa kỳ thi, hạn chế tiêu cực và nâng chất lượng người được cấp bằng, qua đó góp phần bảo đảm an toàn giao thông.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người chuẩn bị thi giấy phép lái xe: nên mang đúng giấy tờ tùy thân, bảo đảm thông tin định danh chính xác và làm quen với việc xác thực khuôn mặt trước mỗi phần thi.\n- Cơ sở đào tạo, trung tâm sát hạch: phải bảo đảm hạ tầng camera, đường truyền và thiết bị định danh đạt yêu cầu kết nối với hệ thống của cơ quan cảnh sát giao thông.\n- Người dân nói chung: kỳ thi minh bạch hơn giúp nâng chất lượng tài xế trên đường.\n\n## Căn cứ pháp lý\n\nNghị định số 94/2026/NĐ-CP và Thông tư số 108/2026/TT-BCA của Bộ Công an, áp dụng từ ngày 01/01/2027; Thông tư 108/2026/TT-BCA thay thế Thông tư 12/2025/TT-BCA. Công tác đào tạo, sát hạch, cấp giấy phép lái xe gắn với Luật Trật tự, an toàn giao thông đường bộ số 36/2024/QH15.\n\n## Khuyến nghị từ NTVLaw\n\nThí sinh nên kiểm tra kỹ thông tin định danh, căn cước trước khi đăng ký và dự thi để việc xác thực khuôn mặt diễn ra thuận lợi. Cơ sở đào tạo, trung tâm sát hạch nên rà soát hệ thống kỹ thuật để đáp ứng yêu cầu giám sát trực tuyến, tránh gián đoạn tổ chức thi. Quý khách cần tư vấn pháp lý liên quan, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/sat-hach-gplx-giam-sat-truc-tuyen-2027.jpg",
  },
  {
    id: "140",
    slug: "khi-thai-o-to-muc-4-ha-noi-tphcm-2027",
    title:
      "Khí thải ô tô: Hà Nội, TP.HCM siết lên Mức 4 từ năm 2027",
    excerpt:
      "Từ ngày 01/01/2027, ô tô sản xuất trong giai đoạn 2017–2021 lưu thông tại Hà Nội và TP.HCM phải đạt quy chuẩn khí thải Mức 4, cao hơn mức áp dụng chung toàn quốc, theo Quyết định 43/2025/QĐ-TTg.",
    content:
      "Bạn đang dùng một chiếc ô tô đời 2018 tại Hà Nội hoặc TP.HCM và băn khoăn xe có còn được lưu thông bình thường trong năm 2027 không? Từ ngày 01/01/2027, ô tô sản xuất trong giai đoạn từ năm 2017 đến hết năm 2021 khi tham gia giao thông tại Hà Nội và Thành phố Hồ Chí Minh phải đáp ứng quy chuẩn khí thải Mức 4, cao hơn mức áp dụng chung trên toàn quốc. Lộ trình này được quy định tại Quyết định số 43/2025/QĐ-TTg của Thủ tướng Chính phủ.\n\nĐây là bước đi nhằm kiểm soát ô nhiễm không khí tại hai đô thị lớn nhất cả nước. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt: ô tô sản xuất 2017–2021 tại Hà Nội và TP.HCM áp dụng khí thải Mức 4 từ 01/01/2027 theo Quyết định 43/2025/QĐ-TTg; toàn quốc áp dụng Mức 3.](/kien-thuc/khi-thai-o-to-muc-4-ha-noi-tphcm-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Quyết định 43/2025/QĐ-TTg ban hành lộ trình áp dụng quy chuẩn kỹ thuật quốc gia về khí thải đối với ô tô đang lưu hành. Các mức khí thải được đánh số từ Mức 1 đến Mức 5, tương ứng với các tiêu chuẩn Euro 1 đến Euro 5; số càng cao thì yêu cầu càng nghiêm.\n- Từ ngày 01/01/2027, ô tô sản xuất từ năm 2017 đến hết năm 2021 lưu thông tại Hà Nội và TP.HCM phải đạt Mức 4. Cùng nhóm xe này, ở các địa phương khác chỉ phải đạt Mức 3.\n- Từ ngày 01/01/2029, ô tô tham gia giao thông tại Hà Nội và TP.HCM phải đạt từ Mức 2 trở lên.\n- Quyết định có hiệu lực thi hành từ ngày 01/3/2026; các mốc áp dụng cụ thể theo từng năm như trên.\n\n## Mức 4 đòi hỏi điều gì?\n\nMức khí thải được kiểm tra khi xe đi đăng kiểm (kiểm định). So với các mức thấp hơn, Mức 4 đặt giới hạn chặt hơn đối với các chất phát thải như CO (carbon monoxide) và HC (hydrocarbon) trong khí xả. Xe được bảo dưỡng tốt, động cơ và hệ thống xử lý khí thải hoạt động bình thường sẽ thuận lợi hơn khi đạt mức này.\n\nXe không đạt quy chuẩn khí thải áp dụng cho địa bàn sẽ không đủ điều kiện về môi trường để lưu thông tại thành phố đó. Vì vậy, chủ xe tại Hà Nội và TP.HCM nên kiểm tra, bảo dưỡng xe trước kỳ đăng kiểm gần nhất.\n\n## Đối tượng & phạm vi áp dụng\n\n- Chủ xe ô tô cá nhân tại Hà Nội và TP.HCM: cần nắm năm sản xuất xe để biết mốc áp dụng của mình, đặc biệt xe đời 2017–2021.\n- Doanh nghiệp vận tải, đơn vị có đội xe: nên rà soát toàn bộ phương tiện, lên kế hoạch bảo dưỡng hoặc thay thế xe cũ không đạt chuẩn để không gián đoạn hoạt động.\n- Người mua bán xe cũ: nên cân nhắc khả năng đáp ứng quy chuẩn khí thải theo địa bàn trước khi giao dịch.\n\n## Căn cứ pháp lý\n\nQuyết định số 43/2025/QĐ-TTg ngày 28/11/2025 của Thủ tướng Chính phủ quy định lộ trình áp dụng quy chuẩn kỹ thuật quốc gia về khí thải đối với ô tô tham gia giao thông, có hiệu lực thi hành từ ngày 01/3/2026. Việc kiểm soát khí thải phương tiện gắn với Luật Trật tự, an toàn giao thông đường bộ số 36/2024/QH15 và pháp luật về bảo vệ môi trường.\n\n## Khuyến nghị từ NTVLaw\n\nChủ xe tại Hà Nội và TP.HCM, nhất là xe đời 2017–2021, nên chủ động bảo dưỡng và kiểm tra khí thải trước kỳ đăng kiểm để tránh bị từ chối kiểm định hoặc hạn chế lưu thông. Doanh nghiệp vận tải nên xây dựng kế hoạch thay thế, nâng cấp phương tiện theo lộ trình. Quý khách cần tư vấn pháp lý liên quan đến phương tiện, vận tải và môi trường, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/khi-thai-o-to-muc-4-ha-noi-tphcm-2027.jpg",
  },
  {
    id: "135",
    slug: "tieng-anh-mon-hoc-bat-buoc-tu-lop-1-nam-2027",
    title:
      "Tiếng Anh thành môn học bắt buộc từ lớp 1 từ năm 2027",
    excerpt:
      "Từ năm 2027, tiếng Anh là môn bắt buộc ngay từ lớp 1 với lớp chọn tiếng Anh làm Ngoại ngữ 1, theo Thông tư 101/2026/TT-BGDĐT, hiệu lực 15/01/2027.",
    content:
      "Con bạn đang học lớp 1 và bạn băn khoăn khi nào cháu bắt đầu học tiếng Anh ở trường. Từ năm 2027, tiếng Anh trở thành môn học bắt buộc ngay từ lớp 1 đối với những lớp chọn tiếng Anh làm Ngoại ngữ 1. Quy định này nằm trong Thông tư số 101/2026/TT-BGDĐT của Bộ Giáo dục và Đào tạo, có hiệu lực từ ngày 15/01/2027.\n\nTrước đây, ở lớp 1 và lớp 2, tiếng Anh chỉ là môn tự chọn, đến lớp 3 mới bắt buộc. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt: tiếng Anh bắt buộc từ lớp 1 với lớp chọn tiếng Anh là Ngoại ngữ 1; hiệu lực từ 15/01/2027 theo Thông tư 101/2026/TT-BGDĐT; áp dụng theo lộ trình, lớp 1 từ năm học 2028-2029.](/kien-thuc/tieng-anh-mon-hoc-bat-buoc-tu-lop-1-nam-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Tiếng Anh là môn học bắt buộc từ lớp 1 đối với cơ sở giáo dục, lớp học chọn tiếng Anh làm Ngoại ngữ 1. Lớp chọn ngoại ngữ khác (như tiếng Pháp, Trung, Nhật, Hàn...) làm Ngoại ngữ 1 thì vẫn bắt đầu bắt buộc từ lớp 3.\n- Ngoại ngữ 1 là môn bắt buộc; Ngoại ngữ 2 là môn tự chọn, có thể bắt đầu từ lớp 6 và kết thúc ở bất kỳ lớp nào.\n- Chương trình môn Ngoại ngữ phát triển đủ bốn kỹ năng nghe, nói, đọc, viết, tham chiếu khung năng lực ngoại ngữ.\n- Việc tổ chức dạy học 2 buổi/ngày được quy định rõ hơn: ở cấp tiểu học tối đa 7 tiết/ngày, mỗi tiết 35 phút; nơi chưa đủ điều kiện thực hiện theo hướng dẫn của Bộ.\n\n## Lộ trình áp dụng\n\nThông tư có hiệu lực từ ngày 15/01/2027, nhưng việc dạy tiếng Anh bắt buộc từ lớp 1 được triển khai theo lộ trình, không áp dụng đồng loạt ngay: thực hiện với lớp 1 từ năm học 2028-2029 và lớp 2 từ năm học 2029-2030. Như vậy, nhà trường có thời gian chuẩn bị giáo viên, tài liệu và cơ sở vật chất.\n\nChính sách này nằm trong Đề án đưa tiếng Anh thành ngôn ngữ thứ hai trong trường học giai đoạn 2025-2035, tầm nhìn đến năm 2045 (Quyết định số 2371/QĐ-TTg). Theo đề án, ở bậc tiểu học giai đoạn 2025-2030, tiếng Anh được đưa thành môn bắt buộc từ lớp 1.\n\n## Đối tượng & phạm vi áp dụng\n\n- Học sinh tiểu học và phụ huynh: cần nắm lộ trình để chuẩn bị việc học ngoại ngữ cho con, nhất là ở những lớp chọn tiếng Anh làm Ngoại ngữ 1.\n- Nhà trường, giáo viên: chuẩn bị đội ngũ, chương trình và điều kiện dạy học 2 buổi/ngày, bảo đảm chất lượng môn ngoại ngữ.\n- Lưu ý: quy định bắt buộc áp dụng với lớp chọn tiếng Anh là Ngoại ngữ 1; gia đình nên hỏi rõ nhà trường về ngoại ngữ 1 được tổ chức tại lớp của con.\n\n## Căn cứ pháp lý\n\nThông tư số 101/2026/TT-BGDĐT của Bộ Giáo dục và Đào tạo sửa đổi, bổ sung một số nội dung của Chương trình giáo dục phổ thông, có hiệu lực từ ngày 15/01/2027. Quyết định số 2371/QĐ-TTg phê duyệt Đề án đưa tiếng Anh thành ngôn ngữ thứ hai trong trường học giai đoạn 2025-2035, tầm nhìn đến năm 2045.\n\n## Khuyến nghị từ NTVLaw\n\nPhụ huynh nên chủ động hỏi nhà trường về ngoại ngữ 1 được dạy tại lớp của con và lộ trình triển khai tại địa phương để đồng hành cùng con từ sớm. Với nhà trường, việc chuẩn bị giáo viên đạt chuẩn và điều kiện dạy học cần được rà soát sớm để tránh bị động khi đến mốc áp dụng. Quý khách cần tư vấn các vấn đề pháp lý liên quan đến giáo dục, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/tieng-anh-mon-hoc-bat-buoc-tu-lop-1-nam-2027.jpg",
  },
  {
    id: "136",
    slug: "chuan-ngheo-da-chieu-moi-tu-nam-2027",
    title:
      "Chuẩn nghèo đa chiều mới áp dụng từ năm 2027",
    excerpt:
      "Từ năm 2027, chuẩn thu nhập hộ nghèo là 2,2 triệu đồng/người/tháng ở nông thôn và 2,8 triệu ở thành thị, theo Nghị định 351/2025/NĐ-CP. Chuẩn cao hơn, nhiều hộ có thể được xét hỗ trợ.",
    content:
      "Từ năm 2027, chuẩn nghèo để xác định hộ nghèo, hộ cận nghèo được nâng lên. Ở khu vực nông thôn, tiêu chí thu nhập là 2,2 triệu đồng/người/tháng; khu vực thành thị là 2,8 triệu đồng/người/tháng. Khi chuẩn cao hơn, nhiều hộ gia đình có thể thuộc diện được hưởng chính sách hỗ trợ. Quy định thuộc Nghị định số 351/2025/NĐ-CP.\n\nĐây là mốc quan trọng vì việc được công nhận hộ nghèo, hộ cận nghèo gắn với nhiều quyền lợi như bảo hiểm y tế, tín dụng ưu đãi, miễn giảm học phí. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt chuẩn nghèo mới từ 2027: thu nhập khu vực nông thôn 2,2 triệu, thành thị 2,8 triệu đồng/người/tháng; đo lường đa chiều 6 dịch vụ, 12 chỉ số; nhiều hộ có thể được xét hưởng hỗ trợ.](/kien-thuc/chuan-ngheo-da-chieu-moi-tu-nam-2027-mh.jpg =1200x675)\n\n## Chuẩn thu nhập mới từ năm 2027\n\n- Khu vực nông thôn: 2.200.000 đồng/người/tháng.\n- Khu vực thành thị: 2.800.000 đồng/người/tháng.\n\nNăm 2026 vẫn áp dụng chuẩn của giai đoạn trước; chuẩn thu nhập nêu trên áp dụng cho giai đoạn 2027-2030.\n\n## Đo lường 'đa chiều' như thế nào?\n\nBên cạnh thu nhập, chuẩn nghèo còn đo mức độ thiếu hụt các dịch vụ xã hội cơ bản. Có 6 nhóm dịch vụ với 12 chỉ số đo lường, gồm: việc làm; y tế; giáo dục; nhà ở; nước sinh hoạt và vệ sinh; thông tin.\n\nDựa trên thu nhập và số chỉ số thiếu hụt, hộ gia đình được phân loại:\n\n- Hộ nghèo: có thu nhập bình quân đầu người bằng hoặc thấp hơn chuẩn và thiếu hụt từ 3 chỉ số trở lên.\n- Hộ cận nghèo: có thu nhập bình quân đầu người bằng hoặc thấp hơn chuẩn và thiếu hụt dưới 3 chỉ số.\n\n## Vì sao người dân cần quan tâm?\n\nViệc rà soát, công nhận hộ nghèo, hộ cận nghèo do chính quyền cấp xã thực hiện định kỳ. Khi chuẩn mới cao hơn, một số hộ trước đây trên chuẩn nay có thể thuộc diện nghèo hoặc cận nghèo, qua đó được xét hưởng các chính sách hỗ trợ về bảo hiểm y tế, vay vốn ưu đãi, hỗ trợ giáo dục, nhà ở... Quy trình và phương pháp rà soát giai đoạn 2027-2030 được hướng dẫn tại Thông tư số 25/2026/TT-BNNMT, trong đó kết hợp chấm điểm tài sản, điều kiện sống để ước lượng thu nhập.\n\nNếu cho rằng gia đình thuộc diện được công nhận nhưng chưa được rà soát đúng, người dân có quyền đề nghị chính quyền cấp xã xem xét.\n\n## Căn cứ pháp lý\n\nNghị định số 351/2025/NĐ-CP ngày 30/12/2025 của Chính phủ quy định chuẩn nghèo đa chiều giai đoạn 2026-2030. Thông tư số 25/2026/TT-BNNMT hướng dẫn quy trình, phương pháp rà soát, công nhận hộ nghèo, hộ cận nghèo, hộ thoát nghèo theo chuẩn nghèo đa chiều quốc gia giai đoạn 2027-2030.\n\n## Khuyến nghị từ NTVLaw\n\nGia đình có hoàn cảnh khó khăn nên theo dõi đợt rà soát hộ nghèo, hộ cận nghèo tại địa phương và chuẩn bị giấy tờ về thu nhập, điều kiện sống để được xem xét đúng, đầy đủ. Khi được công nhận, hãy tìm hiểu các chính sách hỗ trợ đi kèm để không bỏ lỡ quyền lợi. Quý khách cần tư vấn, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/chuan-ngheo-da-chieu-moi-tu-nam-2027.jpg",
  },
  {
    id: "137",
    slug: "tuoi-nghi-huu-nam-2027-nam-nu-bao-nhieu",
    title:
      "Tuổi nghỉ hưu năm 2027: nam và nữ bao nhiêu tuổi?",
    excerpt:
      "Năm 2027, tuổi nghỉ hưu trong điều kiện bình thường là 61 tuổi 9 tháng với nam và 57 tuổi 4 tháng với nữ, theo lộ trình của Bộ luật Lao động và Nghị định 135/2020/NĐ-CP.",
    content:
      "Năm 2027, bạn bao nhiêu tuổi thì đủ tuổi nghỉ hưu? Với người lao động trong điều kiện bình thường, tuổi nghỉ hưu năm 2027 là 61 tuổi 9 tháng với nam và 57 tuổi 4 tháng với nữ. Đây là bước tiếp theo trong lộ trình tăng tuổi nghỉ hưu đã được quy định từ Bộ luật Lao động năm 2019.\n\nTuổi nghỉ hưu tăng dần mỗi năm, nên con số của năm 2027 khác năm 2026. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt tuổi nghỉ hưu năm 2027: nam 61 tuổi 9 tháng, nữ 57 tuổi 4 tháng trong điều kiện lao động bình thường; có thể nghỉ sớm hoặc muộn tối đa 5 tuổi tùy công việc, sức khỏe, trình độ.](/kien-thuc/tuoi-nghi-huu-nam-2027-nam-nu-bao-nhieu-mh.jpg =1200x675)\n\n## Tuổi nghỉ hưu năm 2027\n\n- Lao động nam: 61 tuổi 9 tháng.\n- Lao động nữ: 57 tuổi 4 tháng.\n\nĐây là tuổi nghỉ hưu trong điều kiện lao động bình thường. Mỗi năm, tuổi nghỉ hưu của nam tăng thêm 3 tháng cho đến khi đủ 62 tuổi vào năm 2028; của nữ tăng thêm 4 tháng cho đến khi đủ 60 tuổi vào năm 2035.\n\n## Ai được nghỉ sớm hơn, ai nghỉ muộn hơn?\n\n- Nghỉ sớm hơn (tối đa 5 tuổi): người làm nghề, công việc nặng nhọc, độc hại, nguy hiểm hoặc đặc biệt nặng nhọc, độc hại, nguy hiểm; người làm việc ở vùng có điều kiện kinh tế - xã hội đặc biệt khó khăn; hoặc người bị suy giảm khả năng lao động theo quy định.\n- Nghỉ muộn hơn (tối đa 5 tuổi): người lao động có trình độ chuyên môn, kỹ thuật cao và một số trường hợp đặc biệt.\n\nNhư vậy, tuổi nghỉ hưu thực tế của từng người có thể dao động quanh mức chung, tùy công việc và sức khỏe.\n\n## Lưu ý về điều kiện hưởng lương hưu\n\nĐủ tuổi nghỉ hưu mới là một điều kiện. Để hưởng lương hưu, người lao động còn cần đủ số năm đóng bảo hiểm xã hội theo quy định của pháp luật về bảo hiểm xã hội. Người chưa đủ tuổi hoặc chưa đủ thời gian đóng nên cân nhắc phương án đóng tiếp, bảo lưu hoặc các lựa chọn khác trước khi quyết định.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người lao động đang làm việc và người sử dụng lao động: cần xác định đúng thời điểm đủ tuổi nghỉ hưu để bố trí nhân sự, giải quyết chế độ.\n- Người sắp đến tuổi: nên đối chiếu tháng, năm sinh với mốc tuổi của năm nghỉ để tính chính xác thời điểm.\n\n## Căn cứ pháp lý\n\nĐiều 169 Bộ luật Lao động số 45/2019/QH14 về tuổi nghỉ hưu. Nghị định số 135/2020/NĐ-CP quy định về tuổi nghỉ hưu theo lộ trình. Điều kiện về thời gian đóng để hưởng lương hưu thực hiện theo pháp luật về bảo hiểm xã hội.\n\n## Khuyến nghị từ NTVLaw\n\nNgười lao động sắp đến tuổi nên kiểm tra quá trình đóng bảo hiểm xã hội và tính trước thời điểm đủ tuổi theo tháng, năm sinh để chủ động làm thủ tục. Doanh nghiệp nên rà soát danh sách lao động đến tuổi nghỉ hưu để thông báo và giải quyết chế độ đúng quy định, tránh tranh chấp khi chấm dứt hợp đồng. Quý khách cần tư vấn cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/tuoi-nghi-huu-nam-2027-nam-nu-bao-nhieu.jpg",
  },
  {
    id: "138",
    slug: "ban-hang-livestream-san-tmdt-nghia-vu-moi-2027",
    title:
      "Bán hàng, livestream trên sàn thương mại điện tử: nghĩa vụ mới từ 2027",
    excerpt:
      "Từ năm 2027, sàn thương mại điện tử phải xác thực danh tính người bán, người livestream, công khai quy chế livestream và lưu video tối thiểu 1 năm, theo Luật 122/2025/QH15 và Nghị định 248/2026/NĐ-CP.",
    content:
      "Bạn bán hàng qua mạng hoặc livestream trên các sàn thương mại điện tử? Từ năm 2027, việc bán hàng online đi kèm nhiều nghĩa vụ mới, trong đó nổi bật là yêu cầu xác thực danh tính người bán, người livestream và công khai quy chế livestream. Các quy định này đến từ Luật Thương mại điện tử số 122/2025/QH15 và Nghị định số 248/2026/NĐ-CP hướng dẫn thi hành.\n\nMục tiêu là để người mua biết rõ mình đang giao dịch với ai, và tăng trách nhiệm của sàn cũng như người bán. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt nghĩa vụ mới khi bán hàng, livestream trên sàn thương mại điện tử: xác thực danh tính người bán và người livestream; công khai quy chế livestream và lưu video tối thiểu 1 năm; xử lý vi phạm trong 24 giờ, theo Luật 122/2025 và Nghị định 248/2026.](/kien-thuc/ban-hang-livestream-san-tmdt-nghia-vu-moi-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Xác thực danh tính: theo Nghị định 248/2026/NĐ-CP, từ ngày 01/01/2027, chủ quản nền tảng thương mại điện tử có trách nhiệm xác thực điện tử danh tính người bán và người livestream bán hàng. Người bán online không còn 'ẩn danh'.\n- Quy chế livestream: nền tảng có tính năng livestream phải công khai quy chế hoạt động, nêu rõ quyền và nghĩa vụ các bên, việc định danh người livestream, đăng ký tài khoản và căn cứ tạm dừng, kết thúc phiên hoặc gỡ bỏ nội dung vi phạm.\n- Lưu trữ dữ liệu: sàn phải lưu trữ và bảo đảm khả năng truy cập dữ liệu hình ảnh, âm thanh của các phiên livestream bán hàng trong thời gian tối thiểu 1 năm.\n- Xử lý vi phạm nhanh: khi có yêu cầu của cơ quan có thẩm quyền, nền tảng phải xử lý trong vòng 24 giờ; phải dừng phiên livestream và gỡ nội dung, đường dẫn vi phạm khi phát hiện.\n\n## Trách nhiệm của người bán, người livestream\n\nTrong quá trình bán hàng, người bán và người livestream không được đưa thông tin sai sự thật hoặc gây nhầm lẫn về công dụng, nguồn gốc, xuất xứ, chất lượng, giá bán, chương trình khuyến mại hay chính sách bảo hành của hàng hóa, dịch vụ. Hàng hóa thuộc ngành, nghề kinh doanh có điều kiện chỉ được bán trên môi trường số khi đáp ứng quy định của pháp luật chuyên ngành.\n\n## Nghĩa vụ đăng ký và cập nhật của nền tảng\n\nNền tảng trung gian, mạng xã hội có hoạt động thương mại điện tử và nền tảng tích hợp chỉ được hoạt động sau khi đáp ứng điều kiện và được Bộ Công Thương cấp giấy xác nhận đăng ký. Khi thay đổi các thông tin quan trọng (tên, tên miền, người chịu trách nhiệm, dịch vụ cung cấp...), phải cập nhật trong vòng 20 ngày làm việc. Nền tảng cũng phải báo cáo định kỳ trực tuyến và cung cấp thông tin khi cơ quan nhà nước yêu cầu.\n\n## Đối tượng & phạm vi áp dụng\n\n- Chủ sàn, nền tảng thương mại điện tử: phải xây dựng quy trình xác thực, lưu trữ dữ liệu, quy chế livestream và cơ chế xử lý khiếu nại.\n- Người bán, người livestream: chuẩn bị giấy tờ định danh, tuân thủ nghĩa vụ về thông tin sản phẩm và điều kiện kinh doanh.\n- Người tiêu dùng: có thêm công cụ để xác định người bán và khiếu nại khi quyền lợi bị ảnh hưởng.\n- Lưu ý: một số yêu cầu về định danh, xác thực điện tử được thực hiện theo pháp luật về định danh và xác thực điện tử và theo lộ trình; doanh nghiệp nên theo dõi văn bản, hướng dẫn cụ thể.\n\n## Căn cứ pháp lý\n\nLuật Thương mại điện tử số 122/2025/QH15. Nghị định số 248/2026/NĐ-CP quy định chi tiết một số điều của Luật Thương mại điện tử. Các nghĩa vụ về bảo vệ quyền lợi người tiêu dùng trên môi trường số thực hiện theo pháp luật về bảo vệ quyền lợi người tiêu dùng.\n\n## Khuyến nghị từ NTVLaw\n\nChủ sàn và người kinh doanh online nên rà soát lại quy trình đăng ký, xác thực người bán, quy chế livestream và việc lưu trữ dữ liệu để đáp ứng quy định mới, tránh bị xử phạt hoặc tạm dừng hoạt động. Người bán nên hoàn thiện hồ sơ định danh và thông tin sản phẩm trung thực ngay từ đầu. Quý khách cần tư vấn pháp lý về thương mại điện tử, hợp đồng và tuân thủ, vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/ban-hang-livestream-san-tmdt-nghia-vu-moi-2027.jpg",
  },
  {
    id: "139",
    slug: "an-le-moi-so-83-90-2026-al-ap-dung",
    title:
      "8 án lệ mới (số 83 - 90/2026/AL): những tình huống Tòa án áp dụng thống nhất",
    excerpt:
      "Chánh án Tòa án nhân dân tối cao đã công bố 8 án lệ số 83 - 90/2026/AL, áp dụng trong xét xử từ 01/7/2026, về đất đai, nuôi con nuôi, giao dịch bảo đảm, bảo hiểm và tố tụng.",
    content:
      "Khi hai vụ việc có tình tiết pháp lý tương tự, Tòa án cần xử lý theo cùng một hướng. Án lệ là công cụ để bảo đảm điều đó. Ngày 29/5/2026, Chánh án Tòa án nhân dân tối cao đã công bố thêm 8 án lệ, đánh số từ 83 đến 90/2026/AL, được áp dụng trong xét xử từ ngày 01/7/2026. Bài viết giới thiệu ngắn gọn nội dung các án lệ này để người dân và doanh nghiệp tham khảo.\n\nÁn lệ là những lập luận, phán quyết trong bản án, quyết định đã có hiệu lực pháp luật, được lựa chọn và công bố để các Tòa án nghiên cứu, áp dụng. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt 8 án lệ mới số 83 đến 90/2026/AL, áp dụng trong xét xử từ 01/7/2026, về đất đai, nuôi con nuôi, giao dịch bảo đảm, bảo hiểm và tố tụng; giúp Tòa án xử lý thống nhất các vụ việc tương tự.](/kien-thuc/an-le-moi-so-83-90-2026-al-ap-dung-mh.jpg =1200x675)\n\n## 8 án lệ mới gồm những gì?\n\n- Án lệ số 83/2026/AL: trách nhiệm bồi thường của doanh nghiệp bảo hiểm khi cơ quan có thẩm quyền chưa xác định được người gây thiệt hại về tài sản.\n- Án lệ số 84/2026/AL: chấm dứt việc nuôi con nuôi là người chưa thành niên khi người nhận nuôi (độc thân) đã chết.\n- Án lệ số 85/2026/AL: sự tham gia tố tụng của doanh nghiệp bảo hiểm thành viên theo hợp đồng nguyên tắc đồng bảo hiểm.\n- Án lệ số 86/2026/AL: sự kiện pháp lý làm phát sinh căn cứ xem xét kháng nghị theo thủ tục tái thẩm.\n- Án lệ số 87/2026/AL: thứ tự ưu tiên thanh toán khi xử lý tài sản bảo đảm.\n- Án lệ số 88/2026/AL: việc ủy quyền tham gia tố tụng trong vụ án tranh chấp về nuôi con nuôi.\n- Án lệ số 89/2026/AL: bồi thường, hỗ trợ khi Nhà nước thu hồi đất đối với nhà mua thanh lý để ở trên đất của cơ quan nhà nước.\n- Án lệ số 90/2026/AL: thẩm quyền của Tòa án trong việc hủy giấy chứng nhận quyền sử dụng đất.\n\n## Những án lệ người dân nên lưu ý\n\n- Về đất đai: Án lệ số 89 và 90 liên quan trực tiếp đến quyền lợi khi Nhà nước thu hồi đất và khi có tranh chấp về giấy chứng nhận quyền sử dụng đất. Đặc biệt, Án lệ số 90 khẳng định thẩm quyền của Tòa án trong việc xem xét hủy giấy chứng nhận quyền sử dụng đất khi giải quyết vụ việc.\n- Về hôn nhân, gia đình: Án lệ số 84 và 88 liên quan đến quan hệ nuôi con nuôi, gồm việc chấm dứt nuôi con nuôi và ủy quyền tham gia tố tụng trong tranh chấp nuôi con nuôi.\n- Về giao dịch bảo đảm: Án lệ số 87 về thứ tự ưu tiên thanh toán khi xử lý tài sản bảo đảm - nội dung quan trọng với người vay, người cho vay và doanh nghiệp.\n- Về bảo hiểm: Án lệ số 83 và 85 liên quan đến trách nhiệm và sự tham gia tố tụng của doanh nghiệp bảo hiểm.\n\n## Án lệ có giá trị thế nào?\n\nKhi xét xử, Thẩm phán, Hội thẩm nghiên cứu, áp dụng án lệ để giải quyết các vụ việc tương tự, bảo đảm những vụ việc có tình tiết, sự kiện pháp lý giống nhau được giải quyết như nhau. Vì vậy, nắm được nội dung án lệ giúp người dân và doanh nghiệp dự liệu tốt hơn khả năng và hướng giải quyết khi có tranh chấp.\n\n## Căn cứ pháp lý\n\nQuyết định số 162/QĐ-CA ngày 29/5/2026 của Chánh án Tòa án nhân dân tối cao về việc công bố 08 án lệ (số 83/2026/AL đến số 90/2026/AL), được Hội đồng Thẩm phán Tòa án nhân dân tối cao thông qua ngày 21/5/2026; các án lệ được áp dụng trong xét xử từ ngày 01/7/2026.\n\n## Khuyến nghị từ NTVLaw\n\nKhi chuẩn bị khởi kiện hoặc tham gia một vụ việc có tình tiết tương tự các án lệ nêu trên, người dân và doanh nghiệp nên tham khảo nội dung án lệ để xây dựng lập luận phù hợp. Án lệ thường gắn với những tình tiết cụ thể, nên cần đối chiếu kỹ với vụ việc của mình. Quý khách cần luật sư phân tích, áp dụng án lệ cho tình huống cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "toa-an",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/an-le-moi-so-83-90-2026-al-ap-dung.jpg",
  },
  {
    id: "134",
    slug: "doi-the-can-cuoc-2027-ai-phai-doi",
    title:
      "Đổi thẻ căn cước năm 2027: ai phải đổi, làm ở đâu, có mất phí không?",
    excerpt:
      "Người sinh năm 2013, 2002, 1987, 1967 đến mốc đổi thẻ căn cước trong năm 2027. Đổi theo mốc tuổi không phải nộp lệ phí.",
    content:
      "Bạn sinh năm 1987, thẻ căn cước vẫn còn mới. Năm 2027 bạn có phải đi đổi không? Phần lớn là có. Luật Căn cước buộc đổi thẻ khi đủ 14, 25, 40 và 60 tuổi. Năm 2027, các mốc này rơi vào người sinh năm 2013, 2002, 1987 và 1967.\n\nCó một ngoại lệ: thẻ được cấp trong vòng 2 năm trước mốc tuổi thì được dùng tiếp đến mốc sau. Đổi thẻ theo mốc tuổi không phải nộp lệ phí. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt đổi thẻ căn cước năm 2027: người sinh 2013, 2002, 1987, 1967 đến mốc đổi thẻ; thẻ cấp trong 2 năm trước mốc được dùng tiếp; đổi theo mốc tuổi miễn lệ phí.](/kien-thuc/doi-the-can-cuoc-2027-ai-phai-doi-mh.jpg =1200x675)\n\n## Ai phải đổi thẻ trong năm 2027?\n\nMốc tính theo ngày sinh, không phải từ ngày 01/01.\n\n- Sinh năm 2013: đủ 14 tuổi. Nếu đã có thẻ thì đổi thẻ. Nếu chưa có thẻ thì phải làm thẻ lần đầu.\n- Sinh năm 2002: đủ 25 tuổi.\n- Sinh năm 1987: đủ 40 tuổi.\n- Sinh năm 1967: đủ 60 tuổi, là mốc đổi cuối cùng mà luật quy định.\n\nCác năm sau, bạn tự tính bằng cách lấy năm sinh cộng 14, 25, 40 hoặc 60.\n\n## Khi nào được dùng tiếp thẻ cũ?\n\nBạn lấy ngày đến mốc tuổi, lùi lại 2 năm. Thẻ được cấp, cấp đổi hoặc cấp lại trong khoảng đó thì còn giá trị đến mốc tuổi tiếp theo.\n\nVí dụ: bạn sinh ngày 10/3/1987, đủ 40 tuổi vào ngày 10/3/2027. Nếu thẻ của bạn được cấp trong khoảng từ 10/3/2025 đến trước 10/3/2027, bạn dùng tiếp đến năm 60 tuổi. Nếu thẻ được cấp năm 2021, bạn phải đổi.\n\nThẻ căn cước công dân cấp trước ngày 01/7/2024 dùng được đến hết thời hạn in trên thẻ. Bạn xem ngày hết hạn ghi trên thẻ.\n\n## Làm ở đâu, cần mang gì?\n\n- Bạn vào VNeID, chọn thủ tục đổi thẻ và kiểm tra thông tin của mình.\n- Thông tin đúng thì chọn ngày hẹn và cơ quan làm thẻ. Nơi làm là cơ quan quản lý căn cước của Công an tỉnh, thành phố, hoặc Công an xã, phường, đặc khu.\n- Đến đúng hẹn, mang theo thẻ đang dùng. Cán bộ chụp ảnh, lấy vân tay, mống mắt và thu lại thẻ cũ.\n- Bạn kiểm tra, ký phiếu thông tin và nhận giấy hẹn. Thời hạn cấp là 07 ngày làm việc kể từ khi nhận đủ hồ sơ.\n\nĐổi theo mốc tuổi vẫn phải đến trực tiếp để lấy ảnh và vân tay. Luật chỉ cho dùng lại dữ liệu cũ, làm trực tuyến, khi thẻ bị mất, bị hỏng hoặc khi địa chỉ thay đổi do sắp xếp đơn vị hành chính.\n\nNếu họ tên, ngày sinh trong dữ liệu dân cư chưa đúng, bạn nên điều chỉnh trước rồi mới đổi thẻ.\n\n## Có mất tiền không, không đổi thì sao?\n\nĐổi thẻ theo mốc tuổi được miễn lệ phí. Làm thẻ lần đầu cũng miễn. Nếu muốn nhận thẻ ở nơi khác với giấy hẹn, bạn trả phí chuyển phát. Đổi vì lý do riêng, hoặc cấp lại vì mất thẻ, có thể phải nộp lệ phí, nên bạn hỏi mức thu khi nộp hồ sơ.\n\nKhông thực hiện đúng quy định về cấp, đổi thẻ căn cước bị phạt cảnh cáo hoặc phạt tiền từ 500.000 đến 1 triệu đồng. Thẻ quá hạn cũng dễ gây trở ngại khi bạn làm thủ tục ở ngân hàng hoặc công chứng.\n\n## Căn cứ pháp lý\n\nĐiều 19, 21, 23, 24, 25, 26, 27, 38 và 46 Luật Căn cước số 26/2023/QH15, được sửa đổi bởi Luật 118/2025/QH15 từ 01/7/2026. Luật 43/2026/QH16 có hiệu lực từ 01/7/2027 cũng sửa Luật Căn cước nhưng không đổi các mốc tuổi. Điều 21 Nghị định 70/2024/NĐ-CP, được sửa bởi Nghị định 58/2026/NĐ-CP từ 15/3/2026. Điểm b khoản 1 Điều 11 Nghị định 282/2025/NĐ-CP, hiệu lực từ 15/12/2025.\n\n## Khuyến nghị từ NTVLaw\n\nBạn hãy xem ngày cấp trên thẻ của cả nhà và ghi lại ai đến mốc trong năm nay. Người có thẻ sắp hết hạn nên đặt lịch sớm, nhất là khi sắp vay vốn, công chứng hoặc đi máy bay. Bạn cần tư vấn cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/doi-the-can-cuoc-2027-ai-phai-doi.jpg",
  },
  {
    id: "133",
    slug: "dot-phao-hoa-loai-nao-duoc-dung",
    title:
      "Đốt pháo ngày Tết: loại nào được dùng, loại nào bị phạt đến 40 triệu đồng?",
    excerpt:
      "Người dân được dùng pháo hoa không gây tiếng nổ, mua tại nơi được phép bán. Dùng trái phép pháo nổ, pháo hoa nổ bị phạt từ 20 đến 40 triệu đồng.",
    content:
      "Tết Đinh Mùi 2027 sắp đến, bạn muốn đốt vài giàn pháo cho cả nhà vui. Có được không? Được, nếu đó là pháo hoa không gây ra tiếng nổ và bạn mua ở nơi được phép bán. Còn pháo nổ, pháo hoa nổ thì người dân không được dùng. Dùng trái phép bị phạt từ 20 đến 40 triệu đồng.\n\nQuy định này áp dụng quanh năm, không riêng dịp Tết. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt quy định đốt pháo: pháo hoa không gây tiếng nổ được dùng dịp lễ, Tết; dùng pháo hoa sai quy định phạt 2 đến 5 triệu đồng; dùng trái phép pháo nổ, pháo hoa nổ phạt 20 đến 40 triệu đồng.](/kien-thuc/dot-phao-hoa-loai-nao-duoc-dung-mh.jpg =1200x675)\n\n## Phân biệt ba loại pháo\n\n- Pháo hoa: tạo âm thanh, ánh sáng, màu sắc và không gây ra tiếng nổ. Đây là loại người dân được dùng.\n- Pháo nổ: gây ra tiếng nổ. Bị cấm.\n- Pháo hoa nổ: vừa có tiếng rít, tiếng nổ, vừa có màu sắc trên không, như trong các màn bắn pháo đêm giao thừa. Chỉ đơn vị được phép mới được bắn.\n\nDấu hiệu dễ nhớ là tiếng nổ. Tên gọi hay bao bì ghi \"pháo hoa\" chưa đủ để kết luận là hợp pháp. Pháo tự chế, pháo không rõ nguồn gốc thì bạn tuyệt đối không dùng.\n\n## Ai được dùng pháo hoa, vào dịp nào?\n\nNgười có năng lực hành vi dân sự đầy đủ được dùng pháo hoa trong lễ, Tết, sinh nhật, cưới hỏi, hội nghị, khai trương, ngày kỷ niệm và hoạt động văn hóa, nghệ thuật. Vì vậy, đừng giao pháo cho trẻ em tự đốt.\n\nBạn chỉ được mua tại tổ chức, doanh nghiệp được phép sản xuất, kinh doanh pháo hoa. Theo quy định sửa đổi từ 15/3/2026, đó là các tổ chức, doanh nghiệp thuộc Bộ Quốc phòng và Bộ Công an, và nơi kinh doanh phải có giấy chứng nhận đủ điều kiện về an ninh, trật tự. Hãy lấy hóa đơn và giữ lại.\n\nCá nhân không được tự mua pháo hoa về bán lại, kể cả bán qua mạng.\n\n## Các mức phạt cần biết\n\nMức dưới đây áp dụng cho cá nhân. Tổ chức bị phạt gấp hai lần.\n\n- Dùng pháo hoa không đúng quy định: từ 2 đến 5 triệu đồng.\n- Dùng trái phép pháo nổ, pháo hoa nổ, thuốc pháo: từ 20 đến 40 triệu đồng.\n- Hướng dẫn trái phép cách chế tạo, sản xuất, sử dụng pháo: từ 20 đến 40 triệu đồng.\n- Mua, bán, tàng trữ, vận chuyển trái phép pháo hoa: từ 2 đến 40 triệu đồng, tùy khối lượng.\n\nNgười vi phạm còn bị tịch thu pháo và phương tiện vi phạm.\n\nVí dụ: bạn gom 3 kg pháo hoa để bán lại kiếm lời. Với khối lượng dưới 5 kg, mức phạt là từ 2 đến 5 triệu đồng. Nếu là 12 kg, mức phạt là từ 10 đến 20 triệu đồng.\n\n## Khi nào bị xử lý hình sự?\n\nVới pháo nổ, theo Bộ luật Hình sự hiện hành, sản xuất, buôn bán, tàng trữ hoặc vận chuyển từ 6 kg trở lên có thể bị truy cứu trách nhiệm hình sự. Dưới 6 kg vẫn có thể bị xử lý hình sự nếu trước đó đã bị xử phạt hoặc kết án về hành vi tương tự mà còn vi phạm.\n\nTừ ngày 01/3/2027, hành vi mới sẽ áp dụng Bộ luật Hình sự số 36/2026/QH16. Bạn cần xem lại số điều và mức xử lý theo bộ luật này.\n\n## Căn cứ pháp lý\n\nĐiều 3, Điều 5, Điều 14, Điều 17 Nghị định 137/2020/NĐ-CP, được sửa đổi bởi Nghị định 56/2023/NĐ-CP, Nghị định 58/2026/NĐ-CP (hiệu lực từ 15/3/2026) và Nghị định 392/2026/NĐ-CP (hiệu lực từ 15/11/2026). Điều 5, Điều 13 Nghị định 282/2025/NĐ-CP, hiệu lực từ 15/12/2025. Điều 190, Điều 191 Bộ luật Hình sự 2015, áp dụng đến hết ngày 28/02/2027.\n\n## Khuyến nghị từ NTVLaw\n\nBạn hãy mua pháo hoa tại cửa hàng được phép, giữ hóa đơn, đốt nơi thoáng và xa vật dễ cháy. Nếu trong nhà đang có pháo nổ, đừng đốt cũng đừng cho ai, hãy liên hệ công an xã, phường để giao nộp. Bạn cần tư vấn cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/dot-phao-hoa-loai-nao-duoc-dung.jpg",
  },
  {
    id: "132",
    slug: "giam-tru-hoc-phi-vien-phi-khi-quyet-toan-thue-tncn-2026",
    title:
      "Trừ học phí, viện phí khi quyết toán thuế TNCN 2026: cần làm gì?",
    excerpt:
      "Người hưởng lương được trừ thêm tối đa 24 triệu đồng học phí và 23 triệu đồng viện phí cho năm 2026, với điều kiện có chứng từ và tự quyết toán thuế. Hạn nộp hồ sơ là ngày 04/5/2027.",
    content:
      "Năm 2026 bạn đóng học phí cho con và tự trả một phần viện phí. Khi quyết toán thuế thu nhập cá nhân (TNCN), các khoản này có giúp giảm thuế không?\n\nCó. Từ kỳ tính thuế năm 2026, cá nhân cư trú có thu nhập từ tiền lương, tiền công được trừ thêm hai khoản này trước khi tính thuế, ngoài giảm trừ gia cảnh. Muốn được trừ, bạn phải có đủ chứng từ và tự quyết toán thuế, không ủy quyền cho công ty. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt: năm 2026 được trừ tối đa 24 triệu đồng học phí và 23 triệu đồng viện phí tự trả; phải tự quyết toán thuế, hạn nộp hồ sơ ngày 04/5/2027.](/kien-thuc/giam-tru-hoc-phi-vien-phi-khi-quyet-toan-thue-tncn-2026-mh.jpg =1200x675)\n\n## Được trừ những khoản nào, tối đa bao nhiêu?\n\n- Giáo dục, đào tạo: học phí mầm non, phổ thông, giáo dục nghề nghiệp, đại học tại cơ sở trong nước, tổng không quá 24 triệu đồng một năm.\n- Khám bệnh, chữa bệnh: chi phí tại cơ sở y tế trong nước, thuộc danh mục do bảo hiểm y tế chi trả, tổng không quá 23 triệu đồng một năm.\n\nCả hai khoản tính cho chi phí của chính bạn và của người phụ thuộc. Nghị định ghi mức trần là \"tổng\", nên bạn đừng tự nhân 24 triệu đồng theo số con. Phần vượt mức không được chuyển sang năm sau.\n\nQuy định này không nhắc đến tiền ăn, xe đưa đón hay đồng phục, nên bạn tách riêng các khoản đó.\n\n## Chứng từ cần có\n\n- Hóa đơn, chứng từ hợp pháp, có thông tin của người nộp thuế hoặc người phụ thuộc.\n- Với chi phí y tế, thêm bảng kê chi phí khám bệnh, chữa bệnh.\n- Khoản chi không do nguồn khác chi trả. Phần bảo hiểm, công ty hoặc ngân sách đã trả thì không được trừ.\n\nNếu thiếu giấy tờ của năm 2026, bạn liên hệ trường học, bệnh viện để xin bổ sung ngay.\n\n## Ví dụ\n\nChị A là người nộp thuế, có hai con là người phụ thuộc. Năm 2026, học phí của hai con là 18 triệu đồng và 10 triệu đồng, tổng cộng 28 triệu đồng. Chị A đi khám bệnh hết 15 triệu đồng thuộc danh mục bảo hiểm y tế, bảo hiểm trả 6 triệu đồng, chị tự trả 9 triệu đồng.\n\nChị A được trừ 24 triệu đồng học phí và 9 triệu đồng viện phí, tổng cộng 33 triệu đồng. Đây là số trừ vào thu nhập tính thuế, không phải số thuế được hoàn. Nếu phần thu nhập này chịu thuế suất 10%, thuế giảm khoảng 3,3 triệu đồng.\n\n## Người phụ thuộc: đầu năm 2027 còn làm được gì?\n\nMức giảm trừ cho mỗi người phụ thuộc là 6,2 triệu đồng một tháng. Từ kỳ tính thuế 2026, bạn phải đăng ký người phụ thuộc kèm hồ sơ chứng minh trước ngày 31/12 của năm tính thuế, không còn chờ đến lúc quyết toán. Có ba tình huống:\n\n- Đã đăng ký đúng hạn nhưng trong năm chưa được giảm trừ: khi quyết toán, bạn được tính từ tháng phát sinh nghĩa vụ nuôi dưỡng.\n- Chưa đăng ký cho năm 2026: nghị định không có quy định riêng cho đăng ký muộn. Thuế TP. Hồ Chí Minh hướng dẫn không còn nộp hồ sơ này khi quyết toán. Bạn hãy hỏi cơ quan thuế trước khi kê khai.\n- Chuẩn bị cho năm 2027: bạn đăng ký sớm, trước ngày 31/12/2027, để được tạm tính giảm trừ trong năm. Nếu không có thay đổi thì các năm sau không phải đăng ký lại.\n\n## Hạn quyết toán là ngày nào?\n\nBạn phải tự quyết toán, kể cả khi chỉ có một nơi trả lương. Hạn nộp hồ sơ năm 2026 của cá nhân là ngày 04/5/2027. Hạn 31/3/2027 là của công ty trả lương.\n\n## Căn cứ pháp lý\n\nĐiều 10, Điều 11 và Điều 29 Luật Thuế thu nhập cá nhân 109/2025/QH15, hiệu lực từ ngày 01/7/2026; quy định về tiền lương, tiền công của cá nhân cư trú áp dụng từ kỳ tính thuế 2026. Các Điều 47, 48, 49 và 51 Nghị định 253/2026/NĐ-CP. Thông tư 87/2026/TT-BTC. Công văn 19121/TPHCM-NVDTPC ngày 25/12/2026 của Thuế TP. Hồ Chí Minh.\n\n## Khuyến nghị từ NTVLaw\n\nBạn nên báo sớm cho công ty rằng mình tự quyết toán và xin chứng từ khấu trừ thuế. Với khoản chi phát sinh trước ngày 01/7/2026, hãy giữ hóa đơn và hỏi cơ quan thuế quản lý trước khi kê khai. Bạn cần tư vấn cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/giam-tru-hoc-phi-vien-phi-khi-quyet-toan-thue-tncn-2026.jpg",
  },
  {
    id: "131",
    slug: "lam-viec-ngay-le-tet-duoc-tra-bao-nhieu-luong",
    title:
      "Làm việc ngày lễ, Tết năm 2027 được trả bao nhiêu lương?",
    excerpt:
      "Làm thêm vào ngày lễ, Tết được trả ít nhất 300% tiền lương; ban đêm ít nhất 390%. Từ ngày 01/3/2027, luật có 13 ngày nghỉ lễ, Tết hưởng nguyên lương.",
    content:
      "Công ty xếp bạn đi làm đúng ngày lễ và chỉ trả lương như ngày thường. Như vậy là sai. Nếu nghỉ ngày lễ, bạn được hưởng nguyên lương. Nếu đi làm, tiền làm thêm ít nhất bằng 300% tiền lương ngày thường. Người hưởng lương ngày còn được nhận thêm tiền lương của chính ngày lễ đó.\n\nNăm 2027 có thêm ngày nghỉ mới, nên bạn cần biết cả lịch nghỉ lẫn cách tính. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt tiền lương khi đi làm ngày lễ, Tết: ban ngày ít nhất 300%, ban đêm ít nhất 390%, và 13 ngày nghỉ mỗi năm, có ngày nghỉ mới 27/7 từ 01/3/2027.](/kien-thuc/lam-viec-ngay-le-tet-duoc-tra-bao-nhieu-luong-mh.jpg =1200x675)\n\n## Năm 2027 nghỉ những ngày nào?\n\n- Tết Dương lịch: thứ Sáu 01/01.\n- Tết Âm lịch: 5 ngày.\n- Giỗ Tổ Hùng Vương (10/3 âm lịch): thứ Sáu 16/4.\n- Ngày Chiến thắng: thứ Sáu 30/4.\n- Quốc tế Lao động: thứ Bảy 01/5.\n- Ngày Tổ quốc tri ân và Ngày Thương binh, liệt sĩ: thứ Ba 27/7. Đây là ngày nghỉ mới.\n- Quốc khánh: 2 ngày, gồm thứ Năm 02/9 và một ngày liền kề.\n- Ngày Văn hóa Việt Nam: thứ Tư 24/11, bắt đầu nghỉ từ năm 2026.\n\nTổng cộng là 13 ngày. Hai ngày 27/7 và 24/11 được ghi vào Bộ luật Lao động từ ngày 01/3/2027. Nếu ngày nghỉ hằng tuần trùng ngày lễ, bạn được nghỉ bù vào ngày làm việc kế tiếp.\n\n## Lịch nghỉ Tết và Quốc khánh 2027\n\nLịch chính thức đã có. Công chức, viên chức nghỉ Tết Đinh Mùi 7 ngày liên tục, từ thứ Năm 04/02 đến hết thứ Tư 10/02/2027, và nghỉ Quốc khánh từ 02/9 đến hết 05/9/2027.\n\nDoanh nghiệp được chọn cách chia 5 ngày Tết: 1 ngày cuối năm và 4 ngày đầu năm, 2 và 3, hoặc 3 và 2. Với Quốc khánh, công ty chọn nghỉ thêm ngày 01/9 hoặc 03/9. Công ty phải báo phương án nghỉ cho người lao động trước ít nhất 30 ngày.\n\n## Cách tính tiền khi đi làm ngày lễ\n\nMức thấp nhất, tính trên tiền lương giờ thực trả của ngày làm việc bình thường:\n\n- Làm thêm ban ngày: 300%.\n- Làm thêm ban đêm, từ 22 giờ đến 6 giờ sáng: 390%. Con số này gồm 300% làm thêm ngày lễ, 30% làm đêm và 20% của mức 300%.\n\nVí dụ, tiền lương giờ của bạn là 50.000 đồng. Làm 8 giờ ban ngày vào ngày lễ được ít nhất 1.200.000 đồng. Làm 8 giờ ban đêm được ít nhất 1.560.000 đồng.\n\nNếu bạn hưởng lương tháng, tiền lương ngày lễ đã nằm trong lương tháng, và khoản trên là phần cộng thêm. Nếu bạn hưởng lương ngày, công ty phải trả thêm tiền lương ngày lễ, ở ví dụ này là 400.000 đồng. Tổng cộng ca ban ngày ít nhất là 1.600.000 đồng.\n\n## Có được từ chối đi làm không?\n\nCó. Công ty chỉ được huy động làm thêm khi bạn đồng ý. Ngoại lệ là trường hợp đặc biệt như nhiệm vụ quốc phòng, an ninh, hoặc bảo vệ tính mạng, tài sản khi có thiên tai, hỏa hoạn, dịch bệnh.\n\nÉp làm thêm khi bạn không đồng ý bị phạt từ 20 đến 25 triệu đồng. Trả thiếu tiền làm thêm giờ, làm đêm bị phạt từ 5 đến 10 triệu đồng nếu vi phạm với 1 đến 10 người, càng nhiều người thì mức phạt càng cao, và phải trả đủ kèm tiền lãi. Đây là mức với cá nhân, công ty bị phạt gấp đôi.\n\n## Căn cứ pháp lý\n\nĐiều 98, 106, 107, 108, 111 và 112 Bộ luật Lao động số 45/2019/QH14, sửa đổi bởi Luật số 52/2026/QH16 (hiệu lực từ ngày 01/3/2027). Nghị quyết số 28/2026/QH16. Điều 55 và 57 Nghị định 145/2020/NĐ-CP. Thông báo số 11483/TB-BNV ngày 09/10/2026. Mức phạt: Điều 7, 23 và 24 Nghị định 283/2026/NĐ-CP.\n\n## Khuyến nghị từ NTVLaw\n\nBạn nên lưu lịch phân ca, tin nhắn điều động và bảng chấm công của ngày lễ. Khi nhận lương, hãy so phiếu lương với mức 300% hoặc 390% và hỏi lại công ty bằng văn bản nếu thiếu. Bạn cần tư vấn cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/lam-viec-ngay-le-tet-duoc-tra-bao-nhieu-luong.jpg",
  },
  {
    id: "130",
    slug: "nong-do-con-lai-xe-muc-phat",
    title:
      "Nồng độ cồn khi lái xe: mức phạt xe máy, ô tô và trừ điểm bằng lái",
    excerpt:
      "Luật cấm lái xe khi có nồng độ cồn, dù ít. Xe máy bị phạt từ 2 đến 10 triệu đồng, ô tô từ 6 đến 40 triệu đồng, kèm trừ điểm hoặc tước giấy phép lái xe.",
    content:
      "Bữa tiệc chỉ uống một lon bia rồi chạy xe về, có bị phạt không?\n\nCó. Luật cấm lái xe trên đường khi trong máu hoặc hơi thở có nồng độ cồn, không có mức nào được bỏ qua. Người lái xe máy bị phạt từ 2 đến 10 triệu đồng, người lái ô tô từ 6 đến 40 triệu đồng, kèm trừ điểm hoặc tước giấy phép lái xe. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt ba mức nồng độ cồn theo khí thở: mức 1 trừ 4 điểm, mức 2 trừ 10 điểm, mức 3 hoặc từ chối đo thì tước giấy phép 22 đến 24 tháng; xe máy phạt từ 2 đến 10 triệu đồng, ô tô từ 6 đến 40 triệu đồng.](/kien-thuc/nong-do-con-lai-xe-muc-phat-mh.jpg =1200x675)\n\n## Ba mức nồng độ cồn\n\n- Mức 1: chưa vượt quá 50 miligam trong 100 mililít máu, hoặc chưa vượt quá 0,25 miligam trong 1 lít khí thở.\n- Mức 2: trên 50 đến 80 miligam trong 100 mililít máu, hoặc trên 0,25 đến 0,4 miligam trong 1 lít khí thở.\n- Mức 3: trên 80 miligam trong 100 mililít máu, hoặc trên 0,4 miligam trong 1 lít khí thở.\n\n## Mức phạt với xe máy\n\n- Mức 1: phạt từ 2 đến 3 triệu đồng, trừ 4 điểm giấy phép lái xe.\n- Mức 2: phạt từ 6 đến 8 triệu đồng, trừ 10 điểm.\n- Mức 3: phạt từ 8 đến 10 triệu đồng, tước giấy phép lái xe từ 22 đến 24 tháng.\n\n## Mức phạt với ô tô\n\n- Mức 1: phạt từ 6 đến 8 triệu đồng, trừ 4 điểm giấy phép lái xe.\n- Mức 2: phạt từ 18 đến 20 triệu đồng, trừ 10 điểm.\n- Mức 3: phạt từ 30 đến 40 triệu đồng, tước giấy phép lái xe từ 22 đến 24 tháng.\n\nVí dụ: bạn chạy xe máy, đo khí thở được 0,3 miligam trong 1 lít. Đây là mức 2, bạn bị phạt từ 6 đến 8 triệu đồng và trừ 10 điểm. Nếu giấy phép đang đủ 12 điểm, bạn còn 2 điểm. Người lái ô tô có cùng kết quả đo bị phạt từ 18 đến 20 triệu đồng và cũng bị trừ 10 điểm.\n\nNgoài ra, người có thẩm quyền có thể tạm giữ xe để ngăn chặn ngay vi phạm trước khi ra quyết định xử phạt.\n\n## Từ chối thổi nồng độ cồn\n\nKhông chấp hành yêu cầu kiểm tra nồng độ cồn của người thi hành công vụ bị phạt bằng mức cao nhất, dù thực tế bạn có uống hay không:\n\n- Xe máy: từ 8 đến 10 triệu đồng, tước giấy phép lái xe từ 22 đến 24 tháng.\n- Ô tô: từ 30 đến 40 triệu đồng, tước giấy phép lái xe từ 22 đến 24 tháng.\n\n## Mức phạt có sắp thay đổi không\n\nNgày 18/12/2026, Văn phòng Chính phủ có công văn truyền đạt yêu cầu Bộ Công an trình nghị định sửa đổi Nghị định 168/2024/NĐ-CP trong quý I năm 2027. Đây mới là kế hoạch, chưa phải quy định. Thông tin đã công bố không nêu riêng về nồng độ cồn. Cho đến khi văn bản mới có hiệu lực, các mức phạt trong bài này vẫn áp dụng.\n\n## Căn cứ pháp lý\n\nKhoản 2 Điều 9 Luật Trật tự, an toàn giao thông đường bộ số 36/2024/QH15; Điều 6 (điểm c khoản 6, điểm a khoản 9, điểm a và b khoản 11, khoản 15, khoản 16), Điều 7 (điểm a khoản 6, điểm b khoản 8, điểm d và đ khoản 9, khoản 12, khoản 13) và Điều 48 Nghị định 168/2024/NĐ-CP (hiệu lực từ 01/01/2025). Nghị định 238/2026/NĐ-CP (hiệu lực từ 15/8/2026) sửa Nghị định 168 nhưng không đổi các mức phạt nồng độ cồn này.\n\n## Khuyến nghị từ NTVLaw\n\nĐã uống rượu bia thì đừng lái xe, hãy gọi xe hoặc nhờ người không uống chở về. Uống nhiều vào buổi tối thì sáng hôm sau trong người vẫn có thể còn cồn, nên đừng vội cầm lái. Khi được yêu cầu kiểm tra, bạn nên chấp hành, xem kết quả trên máy và đọc kỹ biên bản trước khi ký. Bạn cần tư vấn cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/nong-do-con-lai-xe-muc-phat.jpg",
  },
  {
    id: "129",
    slug: "lo-chuyen-tien-cho-ke-lua-dao-can-lam-gi",
    title:
      "Lỡ chuyển tiền cho kẻ lừa đảo: 5 việc cần làm ngay",
    excerpt:
      "Dừng chuyển tiền, báo ngân hàng, khóa tài khoản nếu lộ thông tin, giữ chứng cứ và trình báo công an sớm. Đừng tin dịch vụ hứa lấy lại tiền.",
    content:
      "Một người xưng là công an gọi điện, nói bạn liên quan đến một vụ án và yêu cầu chuyển tiền \"để kiểm tra\". Bạn chuyển rồi mới thấy có gì đó sai. Lúc này cần làm gì? Dừng mọi giao dịch, gọi ngay cho ngân hàng, giữ lại toàn bộ chứng cứ và trình báo công an xã, phường nơi gần nhất.\n\nBộ Công an đã khuyến cáo: cơ quan công an không làm việc qua điện thoại và không yêu cầu chuyển tiền để phục vụ điều tra. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt ba nhóm việc khi lỡ chuyển tiền cho kẻ lừa đảo: dừng lại và gọi ngân hàng, giữ chứng cứ, trình báo công an xã, phường hoặc qua VNeID.](/kien-thuc/lo-chuyen-tien-cho-ke-lua-dao-can-lam-gi-mh.jpg =1200x675)\n\n## 5 việc cần làm ngay\n\n- Dừng lại. Không chuyển thêm đồng nào, dù bên kia nói đó là phí, thuế, tiền xác minh hay \"bước cuối cùng\".\n- Gọi ngân hàng qua số trên ứng dụng chính thức hoặc mặt sau thẻ, không dùng số do người lạ gửi. Nói rõ giao dịch có dấu hiệu lừa đảo và đề nghị tra soát.\n- Khóa ngân hàng điện tử, thẻ, tài khoản nếu bạn đã đưa mật khẩu, mã OTP hoặc cài ứng dụng lạ. Hãy dùng một thiết bị khác an toàn.\n- Giữ chứng cứ. Không xóa tin nhắn, không gỡ ứng dụng, không tự khôi phục cài đặt gốc khi chưa được hướng dẫn.\n- Trình báo công an. Không chờ ngân hàng tra soát xong mới đi.\n\nBáo ngân hàng không có nghĩa là tiền chắc chắn quay lại. Nhưng báo càng sớm thì cơ quan chức năng càng có thêm thời gian lần theo dòng tiền.\n\n## Vì sao phải trình báo công an, không chỉ gọi ngân hàng?\n\nNgân hàng không thể tự ý lấy tiền trong tài khoản người khác trả cho bạn. Theo quy định về thanh toán không dùng tiền mặt, một trong các trường hợp tài khoản bị phong tỏa là khi có quyết định hoặc yêu cầu bằng văn bản của cơ quan có thẩm quyền. Vì vậy hai việc nên làm song song.\n\nBạn có thể trình báo theo hai cách:\n\n- Đến công an xã, phường nơi gần nhất.\n- Gửi qua ứng dụng VNeID, mục \"Kiến nghị, phản ánh về ANTT\" trong phần \"Dịch vụ khác\". Thông tin được chuyển đến Công an cấp xã. Chỉ dùng ứng dụng tải từ kho chính thức, không mở đường dẫn do người lạ gửi.\n\nCơ quan có trách nhiệm tiếp nhận không được từ chối tố giác về tội phạm. Bạn cần khai đúng sự thật, vì cố ý báo tin giả cũng bị xử lý.\n\n## Cần chuẩn bị những gì?\n\n- Giấy tờ tùy thân và bản kể lại sự việc theo thứ tự thời gian.\n- Tin nhắn, số điện thoại, đường dẫn trang cá nhân, tên ứng dụng hoặc trang web.\n- Số tài khoản, tên người nhận, mã giao dịch, biên lai, sao kê.\n\nVí dụ: bạn chuyển ba lần, lần lượt 20 triệu, 50 triệu và 30 triệu đồng. Hãy ghi thành ba dòng, mỗi dòng có ngày giờ, số tiền, tài khoản nhận và mã giao dịch. Tổng thiệt hại là 100 triệu đồng.\n\n## Cẩn thận bị lừa lần hai\n\nSau khi mất tiền, bạn có thể được người lạ liên hệ, tự xưng là luật sư, nhân viên ngân hàng hoặc chuyên gia an ninh mạng và hứa thu hồi tiền. Công an đã cảnh báo không chuyển tiền cho các tài khoản quảng cáo dịch vụ này. Hãy làm việc trực tiếp với ngân hàng và cơ quan công an.\n\n## Căn cứ pháp lý\n\nĐiều 174 Bộ luật Hình sự 2015 về tội lừa đảo chiếm đoạt tài sản. Từ ngày 01/3/2027, Bộ luật Hình sự số 36/2026/QH16 áp dụng cho hành vi thực hiện từ ngày đó. Điều 145 Bộ luật Tố tụng hình sự 2015 về tiếp nhận tố giác; Bộ luật Tố tụng hình sự mới cũng có hiệu lực từ 01/3/2027. Điều 11 Nghị định 52/2024/NĐ-CP về phong tỏa tài khoản thanh toán. Các bước xử lý theo hướng dẫn của Bộ Công an và công an các tỉnh.\n\n## Khuyến nghị từ NTVLaw\n\nHãy báo ngân hàng và trình báo công an ngay trong ngày bạn phát hiện, và xin giấy tờ xác nhận đã tiếp nhận. Phát hiện muộn vẫn nên trình báo. Không trả tiền trước cho bất kỳ ai hứa chắc chắn lấy lại được tiền. Bạn cần tư vấn cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "hinh-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/lo-chuyen-tien-cho-ke-lua-dao-can-lam-gi.jpg",
  },
  {
    id: "128",
    slug: "cho-muon-tai-khoan-ngan-hang-bi-phat",
    title:
      "Cho mượn, cho thuê tài khoản ngân hàng bị phạt bao nhiêu tiền?",
    excerpt:
      "Chỉ một tài khoản cũng có thể bị phạt từ 100 đến 150 triệu đồng theo Nghị định 340/2025. Nghị định 330/2026 cũng có mức phạt riêng, kèm tịch thu tiền trong tài khoản.",
    content:
      "Người quen nhờ bạn mở giùm một tài khoản ngân hàng, dùng vài ngày rồi trả, kèm ít tiền cà phê. Nghe vô hại, nhưng pháp luật cấm. Chỉ cho mượn hoặc cho thuê một tài khoản, bạn đã có thể bị phạt từ 100 đến 150 triệu đồng. Nếu tài khoản bị dùng để nhận tiền lừa đảo, bạn còn có thể bị xem xét trách nhiệm hình sự.\n\nHiện có hai nghị định cùng nói về việc này với mức phạt khác nhau, nên bạn cần biết cả hai. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt mức phạt cho mượn, cho thuê tài khoản ngân hàng: từ 1 đến dưới 10 tài khoản phạt 100 đến 150 triệu đồng; từ 10 tài khoản phạt 150 đến 200 triệu đồng theo Nghị định 340/2025; Nghị định 330/2026 phạt 5 đến 10 triệu đồng và có thể tịch thu tiền trong tài khoản.](/kien-thuc/cho-muon-tai-khoan-ngan-hang-bi-phat-mh.jpg =1200x675)\n\n## Những việc nào bị cấm?\n\nNghị định 52/2024 cấm mua, bán, thuê, cho thuê, mượn, cho mượn tài khoản thanh toán và ví điện tử. Mua bán thông tin tài khoản cũng bị cấm. Không quan trọng là bạn có nhận tiền hay không: cho mượn vì nể vẫn là cho mượn.\n\nMuốn người khác giao dịch hộ một cách hợp pháp, bạn làm văn bản ủy quyền sử dụng tài khoản theo hướng dẫn của ngân hàng. Đưa thẻ, mật khẩu, mã OTP cho người khác không phải là ủy quyền.\n\n## Mức phạt theo hai nghị định\n\nTheo Nghị định 340/2025, về tiền tệ và ngân hàng, áp dụng từ 09/02/2026, cá nhân mua, bán, thuê, cho thuê, mượn, cho mượn tài khoản thanh toán bị phạt:\n\n- Từ 1 đến dưới 10 tài khoản: từ 100 đến 150 triệu đồng.\n- Từ 10 tài khoản trở lên: từ 150 đến 200 triệu đồng.\n- Bị buộc nộp lại số lợi bất hợp pháp.\n\nTheo Nghị định 330/2026, về an ninh mạng, áp dụng từ 19/8/2026, người bán, cho thuê, cho mượn, tặng cho thông tin tài khoản số của mình, trong đó có tài khoản ngân hàng, thẻ và ví điện tử, bị phạt từ 5 đến 10 triệu đồng. Tiền trong tài khoản đó có thể bị tịch thu.\n\nHai mức trên dành cho hành vi chưa đến mức truy cứu trách nhiệm hình sự. Tổ chức vi phạm bị phạt gấp hai lần.\n\n## Vậy bạn sẽ bị phạt theo mức nào?\n\nChúng tôi chưa tìm thấy văn bản hướng dẫn cách áp dụng khi một hành vi thuộc cả hai nghị định. Cơ quan xử phạt sẽ căn cứ vào hành vi cụ thể và hồ sơ vụ việc. Bạn không nên yên tâm rằng mình chỉ chịu mức thấp.\n\nVí dụ: bạn cho thuê 2 tài khoản, nhận 1 triệu đồng. Nếu bị xử phạt theo Nghị định 340/2025, bạn chịu mức từ 100 đến 150 triệu đồng và phải nộp lại 1 triệu đồng đã nhận.\n\nKhi nhận quyết định xử phạt, bạn hãy xem quyết định ghi hành vi gì, điều khoản nào. Nếu thấy không đúng, bạn có quyền khiếu nại hoặc khởi kiện.\n\n## Lỡ đưa tài khoản cho người khác thì làm gì?\n\n- Báo ngân hàng khóa tài khoản, thẻ và ngân hàng điện tử ngay.\n- Không rút, không chuyển khoản tiền lạ theo yêu cầu của người đã mượn.\n- Giữ tin nhắn, thông tin người mượn và sao kê.\n- Trình báo công an xã, phường nơi gần nhất, kể lại đúng sự thật.\n\n## Căn cứ pháp lý\n\nKhoản 5 Điều 8 và khoản 2 Điều 10 Nghị định 52/2024/NĐ-CP. Điểm a khoản 5, điểm b khoản 6, điểm a khoản 10 Điều 30 và khoản 3 Điều 5 Nghị định 340/2025/NĐ-CP, hiệu lực từ 09/02/2026. Khoản 1, khoản 7 Điều 14 và khoản 1 Điều 7 Nghị định 330/2026/NĐ-CP, hiệu lực từ 19/8/2026. Điều 291 Bộ luật Hình sự 2015 về thông tin tài khoản ngân hàng; Bộ luật Hình sự số 36/2026/QH16 thay thế từ 01/3/2027.\n\n## Khuyến nghị từ NTVLaw\n\nBạn không nên mở giùm, cho mượn hay cho thuê tài khoản, kể cả với người thân quen. Hãy đóng những tài khoản không còn dùng. Nếu công an hoặc ngân hàng đã liên hệ về tài khoản của bạn, hãy chuẩn bị sao kê và tin nhắn trước khi làm việc. Bạn cần tư vấn cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/cho-muon-tai-khoan-ngan-hang-bi-phat.jpg",
  },
  {
    id: "127",
    slug: "dang-anh-can-cuoc-nguoi-khac-len-mang",
    title:
      "Đăng ảnh căn cước của người khác lên mạng: bị phạt đến 25 triệu đồng",
    excerpt:
      "Công khai dữ liệu cá nhân của người khác khi chưa được đồng ý, cá nhân bị phạt từ 15 đến 25 triệu đồng. Đăng để đòi nợ hay tìm người cũng không phải ngoại lệ.",
    content:
      "Một người vay tiền rồi mất liên lạc. Bạn đăng ảnh căn cước và số điện thoại của họ lên mạng xã hội để nhờ mọi người tìm giúp. Chính bạn lại có thể bị phạt. Công khai dữ liệu cá nhân của người khác khi chưa được họ đồng ý là vi phạm, và cá nhân có thể bị phạt từ 15 đến 25 triệu đồng.\n\nĐã có người bị xử phạt. Theo Bộ Công an, tháng 9/2026, một người bị phạt 20 triệu đồng vì đăng lên trang cá nhân ảnh căn cước điện tử của người khác để nhờ tìm giúp. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt mức phạt khi đăng ảnh căn cước của người khác chưa được đồng ý: cá nhân 15 đến 25 triệu đồng, tổ chức 30 đến 50 triệu đồng; bị nợ thì giữ chứng từ, yêu cầu bằng văn bản và khởi kiện.](/kien-thuc/dang-anh-can-cuoc-nguoi-khac-len-mang-mh.jpg =1200x675)\n\n## Vì sao đăng ảnh căn cước là vi phạm?\n\nẢnh căn cước cho thấy họ tên, ngày sinh, số định danh và nhiều thông tin khác. Đó là dữ liệu cá nhân. Luật Bảo vệ dữ liệu cá nhân chỉ cho công khai dữ liệu cá nhân với mục đích cụ thể và trong một số trường hợp, chủ yếu là:\n\n- Người có dữ liệu đồng ý.\n- Pháp luật quy định phải công khai.\n- Thực hiện nghĩa vụ theo hợp đồng.\n\nLuật cũng cấm chiếm đoạt, cố ý làm lộ dữ liệu cá nhân. Lý do \"họ nợ tôi\" hoặc \"tôi chỉ nhờ tìm người\" không nằm trong các trường hợp trên. Họ từng gửi ảnh căn cước cho bạn khi vay tiền cũng không có nghĩa là đồng ý cho đăng lên mạng.\n\n## Mức phạt là bao nhiêu?\n\nNghị định 330/2026 quy định mức phạt từ 30 đến 50 triệu đồng cho hành vi công khai dữ liệu cá nhân khi chưa được đồng ý, trừ trường hợp pháp luật cho phép. Đây là mức dành cho tổ chức. Cá nhân bị phạt bằng một nửa, tức từ 15 đến 25 triệu đồng. Người vi phạm còn có thể bị buộc gỡ bỏ, thu hồi dữ liệu đã đăng.\n\nVí dụ: một cửa hàng do công ty quản lý đăng giấy tờ của khách chưa trả tiền lên trang bán hàng. Nếu công ty bị xử phạt, mức phạt là từ 30 đến 50 triệu đồng. Nếu một cá nhân tự đăng, mức phạt là từ 15 đến 25 triệu đồng.\n\nTừ ngày 01/3/2027, Bộ luật Hình sự mới có thêm tội xâm phạm dữ liệu cá nhân, tại Điều 280. Người vi phạm có thể bị xử lý hình sự nếu đủ dấu hiệu.\n\n## Những tình huống hay gặp\n\n- Đăng căn cước, số điện thoại của người nợ tiền.\n- Đăng giấy tờ của khách chưa thanh toán, của người thuê nhà bỏ đi.\n- Gửi ảnh giấy tờ của người khác vào nhóm chat đông người.\n- Chia sẻ lại bài viết đang để lộ giấy tờ. Việc chia sẻ khiến dữ liệu lan rộng thêm, nên bạn cũng có thể gặp rủi ro.\n\nNếu lỡ đăng, bạn gỡ bài ngay, đề nghị người đã chia sẻ gỡ theo và liên hệ xin lỗi người bị lộ thông tin.\n\n## Đòi nợ thế nào cho đúng luật?\n\n- Giữ giấy vay, tin nhắn xác nhận nợ và chứng từ chuyển khoản.\n- Gửi yêu cầu trả nợ bằng văn bản, ghi rõ số tiền và hạn trả.\n- Hết hạn vẫn không trả thì khởi kiện tại Tòa án nhân dân khu vực.\n- Nếu có dấu hiệu lừa đảo, trình báo công an xã, phường.\n\n## Nếu giấy tờ của chính bạn bị đăng?\n\nBạn chụp lại bài đăng, đường dẫn và thời gian. Sau đó yêu cầu người đăng xóa, báo cáo bài viết với nền tảng và trình báo công an. Luật cho bạn quyền yêu cầu xóa dữ liệu, khiếu nại, tố cáo, khởi kiện và đòi bồi thường thiệt hại.\n\n## Căn cứ pháp lý\n\nĐiều 4, Điều 7, Điều 16 Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, hiệu lực từ 01/01/2026. Khoản 1 Điều 7, điểm b khoản 2 và khoản 3 Điều 50 Nghị định 330/2026/NĐ-CP, hiệu lực từ 19/8/2026. Điều 280 Bộ luật Hình sự số 36/2026/QH16, hiệu lực từ 01/3/2027.\n\n## Khuyến nghị từ NTVLaw\n\nTrước khi đăng bất kỳ ảnh nào có giấy tờ, số điện thoại hay địa chỉ của người khác, bạn hãy dừng lại và hỏi ý kiến họ. Nếu đang bị nợ, hãy giữ chứng cứ và đi theo đường văn bản, tòa án. Bạn cần tư vấn cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/dang-anh-can-cuoc-nguoi-khac-len-mang.jpg",
  },
  {
    id: "126",
    slug: "cong-ty-giu-bang-goc-cua-nguoi-lao-dong",
    title:
      "Công ty giữ bằng gốc, căn cước của người lao động có đúng luật không?",
    excerpt:
      "Luật cấm người sử dụng lao động giữ bản chính giấy tờ tùy thân, văn bằng, chứng chỉ và cấm bắt đặt cọc. Công ty vi phạm có thể bị phạt từ 40 đến 50 triệu đồng.",
    content:
      "Ngày nhận việc, phòng nhân sự yêu cầu bạn nộp bằng đại học bản gốc để “giữ hộ”, hoặc đặt cọc vài triệu đồng. Công ty không được làm vậy. Luật cấm người sử dụng lao động giữ bản chính giấy tờ tùy thân, văn bằng, chứng chỉ của bạn, và cấm buộc bạn đặt cọc bằng tiền hoặc tài sản để được làm việc.\n\nNếu giấy tờ đang bị giữ, bạn có quyền đòi lại ngay, kể cả khi đã ký biên bản đồng ý. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt: công ty không được giữ bản chính căn cước, bằng cấp, chứng chỉ, không được bắt đặt cọc; công ty vi phạm bị phạt 40 đến 50 triệu đồng và phải trả lại giấy tờ, tiền kèm lãi.](/kien-thuc/cong-ty-giu-bang-goc-cua-nguoi-lao-dong-mh.jpg =1200x675)\n\n## Công ty không được làm gì?\n\nKhi ký và thực hiện hợp đồng lao động, người sử dụng lao động không được:\n\n- Giữ bản chính giấy tờ tùy thân, văn bằng, chứng chỉ của người lao động.\n- Yêu cầu người lao động bảo đảm việc thực hiện hợp đồng bằng tiền hoặc tài sản khác.\n- Buộc người lao động làm việc để trả nợ cho người sử dụng lao động.\n\nVì vậy, các khoản như “tiền cọc giữ chỗ”, “tiền bảo đảm làm đủ một năm” cũng không đúng luật, dù công ty gọi bằng tên gì.\n\nCông ty vẫn được kiểm tra bằng cấp. Cách làm đúng là nhận bản sao, xem bản gốc để đối chiếu rồi trả lại ngay cho bạn.\n\n## Mức phạt\n\nMức phạt áp dụng từ ngày 10/9/2026:\n\n- Cá nhân, hộ kinh doanh: từ 20 đến 25 triệu đồng.\n- Công ty, tổ chức: gấp đôi, tức từ 40 đến 50 triệu đồng.\n\nNgoài tiền phạt, người vi phạm bị buộc trả lại bản chính giấy tờ. Nếu đã thu tiền hoặc tài sản, họ phải hoàn trả, cộng tiền lãi của số tiền đã giữ. Lãi tính theo mức lãi suất tiền gửi không kỳ hạn cao nhất của các ngân hàng thương mại nhà nước tại thời điểm xử phạt.\n\n## Đang bị giữ giấy tờ thì làm gì?\n\n- Bước 1: gửi yêu cầu trả lại bằng văn bản hoặc email. Bạn ghi rõ loại giấy tờ, ngày đã nộp, người nhận và ngày hẹn trả.\n- Bước 2: thu thập bằng chứng, như biên nhận hồ sơ, tin nhắn với nhân sự, nội quy hoặc hợp đồng có ghi việc giữ bằng, chứng từ chuyển tiền cọc.\n- Bước 3: nhờ công đoàn tại nơi làm việc can thiệp, hoặc gửi đơn đến Sở Nội vụ là cơ quan quản lý lao động ở tỉnh, thành phố.\n- Bước 4: nếu vẫn không được trả, bạn yêu cầu hòa giải viên lao động hòa giải, sau đó có thể khởi kiện tại Tòa án nhân dân khu vực.\n\nThời hiệu yêu cầu hòa giải là 6 tháng, thời hiệu khởi kiện ra tòa là 1 năm, tính từ ngày bạn phát hiện quyền lợi của mình bị vi phạm. Bạn đừng để quá lâu.\n\n## Đã nghỉ việc mà chưa được trả bằng\n\nNhiều công ty chỉ hẹn trả bằng khi bạn làm đủ thời hạn cam kết, hoặc giữ lại để ép bồi thường. Đây không phải lý do hợp pháp. Khi hợp đồng chấm dứt, công ty phải trả lại bản chính giấy tờ đã giữ của bạn.\n\nNếu công ty cho rằng bạn còn nợ chi phí đào tạo hoặc nghỉ trái luật, họ phải giải quyết như một tranh chấp riêng. Họ không được dùng tấm bằng để gây sức ép.\n\n## Căn cứ pháp lý\n\nĐiều 17 và Điều 48 Bộ luật Lao động số 45/2019/QH14; Điều 188 và Điều 190 về hòa giải, thời hiệu. Luật số 52/2026/QH16, hiệu lực từ ngày 01/3/2027, không thay đổi Điều 17 và Điều 48. Mức phạt: Điều 7 và Điều 15 Nghị định 283/2026/NĐ-CP, hiệu lực từ ngày 10/9/2026.\n\n## Khuyến nghị từ NTVLaw\n\nKhi nộp hồ sơ, bạn chỉ nộp bản sao và mang bản gốc theo để đối chiếu. Nếu buộc phải để lại giấy tờ trong chốc lát, hãy xin biên nhận có tên người nhận và giờ trả. Đừng ký giấy tự nguyện gửi bằng gốc cho công ty. Bạn cần tư vấn cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/cong-ty-giu-bang-goc-cua-nguoi-lao-dong.jpg",
  },
  {
    id: "125",
    slug: "thue-nguoi-giup-viec-nha-can-lam-gi",
    title:
      "Thuê người giúp việc nhà: hợp đồng, bảo hiểm và thông báo cho xã, phường",
    excerpt:
      "Chủ nhà phải ký hợp đồng bằng văn bản, báo UBND cấp xã trong 10 ngày và trả thêm khoản tiền bảo hiểm cùng kỳ lương. Không báo bị phạt từ 1 đến 3 triệu đồng.",
    content:
      "Bạn thuê một người giúp việc ở lại nhà và chỉ thỏa thuận miệng về tiền lương. Nhiều gia đình vẫn làm vậy, nhưng chưa đúng luật. Chủ nhà có ba việc bắt buộc: ký hợp đồng bằng văn bản, thông báo cho Ủy ban nhân dân (UBND) xã, phường, đặc khu trong 10 ngày, và trả thêm một khoản tiền bảo hiểm cùng kỳ lương.\n\nQuy định áp dụng cho người làm thường xuyên việc nhà như nội trợ, chăm trẻ, chăm người già, lái xe, làm vườn. Thỉnh thoảng gọi người dọn nhà theo buổi thì không thuộc trường hợp này. Nội dung cập nhật đến ngày 01/01/2027.\n\n![Hình tóm tắt ba việc khi thuê người giúp việc: ký hợp đồng bằng văn bản, báo UBND cấp xã trong 10 ngày, trả thêm tiền bảo hiểm cùng kỳ lương, kèm mức phạt khi không làm.](/kien-thuc/thue-nguoi-giup-viec-nha-can-lam-gi-mh.jpg =1200x675)\n\n## Ký hợp đồng và báo UBND cấp xã\n\nHợp đồng phải bằng văn bản, thời hạn do hai bên thỏa thuận. Nội dung nên có công việc, tiền lương, kỳ trả lương, giờ làm việc hằng ngày và chỗ ở.\n\nTrong 10 ngày kể từ ngày ký hợp đồng, bạn thông báo cho UBND cấp xã theo Mẫu số 02/PLV. Khi chấm dứt hợp đồng, bạn cũng báo trong 10 ngày theo Mẫu số 03/PLV. Hai mẫu này thuộc Phụ lục V Nghị định 145/2020/NĐ-CP. Nghị định này dự kiến được sửa trong năm 2027, nên trước khi nộp bạn hỏi lại UBND về mẫu đang dùng.\n\n## Tiền lương và ngày nghỉ\n\nLương theo công việc, gồm cả chi phí ăn ở nếu có, không được thấp hơn lương tối thiểu vùng. Từ ngày 01/01/2027, mức này là 5.700.000 đồng một tháng ở vùng I, 5.080.000 đồng ở vùng II, 4.450.000 đồng ở vùng III và 4.040.000 đồng ở vùng IV. Hai bên có thể thỏa thuận chi phí ăn ở, nhưng tối đa 50% mức lương trong hợp đồng.\n\nVề nghỉ ngơi:\n\n- Mỗi ngày nghỉ ít nhất 8 giờ, trong đó có 6 giờ liên tục.\n- Mỗi tuần nghỉ ít nhất 24 giờ liên tục. Nếu không bố trí được thì bình quân ít nhất 4 ngày một tháng.\n- Ngày lễ, Tết được nghỉ hưởng nguyên lương.\n\n## Bảo hiểm: không bắt buộc đóng, nhưng phải trả tiền\n\nNgười giúp việc gia đình không thuộc diện tham gia bảo hiểm xã hội bắt buộc, cũng không tham gia bảo hiểm thất nghiệp. Tuy vậy, cùng kỳ trả lương, bạn phải trả thêm khoản tiền tương ứng với mức đóng bảo hiểm xã hội bắt buộc và bảo hiểm y tế thuộc trách nhiệm của người sử dụng lao động. Họ dùng khoản này để tự tham gia bảo hiểm.\n\nTheo Luật Bảo hiểm xã hội, phần của người sử dụng lao động là 17% tiền lương. Ví dụ, lương 6 triệu đồng thì riêng phần này là 1.020.000 đồng một tháng, chưa kể bảo hiểm y tế. Bạn nên ghi thành khoản riêng trong hợp đồng và phiếu trả lương.\n\n## Chấm dứt hợp đồng và mức phạt\n\nMỗi bên có thể chấm dứt hợp đồng bất cứ lúc nào nhưng phải báo trước ít nhất 15 ngày. Người giúp việc được nghỉ ngay nếu bị nợ lương, ngược đãi, quấy rối tình dục. Khi họ thôi việc, bạn trả tiền tàu xe về nơi cư trú, trừ khi họ nghỉ trước hạn hợp đồng.\n\nTừ ngày 10/9/2026, chủ nhà vi phạm bị xử lý như sau:\n\n- Không ký hợp đồng bằng văn bản: cảnh cáo, tái phạm bị phạt từ 1 đến 3 triệu đồng.\n- Không thông báo cho UBND cấp xã: phạt từ 1 đến 3 triệu đồng.\n- Giữ giấy tờ tùy thân, hoặc không trả khoản tiền bảo hiểm: phạt từ 10 đến 15 triệu đồng.\n- Ngược đãi, quấy rối, cưỡng bức lao động, dùng vũ lực chưa đến mức hình sự: phạt từ 50 đến 75 triệu đồng.\n\n## Căn cứ pháp lý\n\nĐiều 161 đến Điều 165 Bộ luật Lao động số 45/2019/QH14; Điều 88 đến Điều 91 Nghị định 145/2020/NĐ-CP; Điều 2 và Điều 34 Luật Bảo hiểm xã hội số 41/2024/QH15; Điều 31 Luật Việc làm số 74/2025/QH15; Nghị định 399/2026/NĐ-CP; Điều 7 và Điều 28 Nghị định 283/2026/NĐ-CP.\n\n## Khuyến nghị từ NTVLaw\n\nBạn nên lập hợp đồng hai bản, nộp thông báo đúng hạn và giữ bản có xác nhận đã nhận. Hãy trả lương qua tài khoản, ghi riêng tiền lương và tiền bảo hiểm. Đừng giữ căn cước của người giúp việc, chỉ cần bản sao. Bạn cần tư vấn cụ thể, vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2027-01-01",
    image: "/kien-thuc/thue-nguoi-giup-viec-nha-can-lam-gi.jpg",
  },
  {
    id: "124",
    slug: "nghi-quyet-64-2026-qh16-giay-to-cu-van-co-gia-tri",
    title:
      "Nghị quyết 64/2026/QH16 (Kỳ họp thứ 2, Quốc hội khóa XVI): Giấy tờ đã cấp trước khi sắp xếp bộ máy vẫn còn giá trị, không bắt buộc đổi; áp dụng từ 05/01/2027",
    excerpt:
      "Quốc hội khóa XVI thông qua Nghị quyết 64/2026/QH16 ngày 21/11/2026 tại Kỳ họp thứ 2. Nghị quyết khẳng định giấy tờ, văn bản đã được cấp hoặc ban hành trước khi sắp xếp tổ chức bộ máy nhà nước, nếu còn hiệu lực hoặc thời hạn sử dụng, tiếp tục được áp dụng; cơ quan nhà nước không được yêu cầu người dân, doanh nghiệp làm thủ tục cấp đổi giấy tờ còn hạn, trừ trường hợp pháp luật có quy định khác.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Nghị quyết số 64/2026/QH16 (Nghị quyết Kỳ họp thứ 2). Trong nhiều nội dung quan trọng, Nghị quyết tiếp tục khẳng định nguyên tắc bảo đảm quyền lợi của người dân và doanh nghiệp sau quá trình sắp xếp, tinh gọn tổ chức bộ máy nhà nước: giấy tờ, văn bản đã được cấp hoặc ban hành trước đó, nếu còn hiệu lực hoặc còn thời hạn sử dụng, vẫn tiếp tục có giá trị. Theo thông tin công bố, nội dung này được áp dụng từ ngày 05/01/2027.\n\n![Những chồng hồ sơ, giấy tờ được xếp cao trong văn phòng](/kien-thuc/nghi-quyet-64-2026-qh16-giay-to-cu-van-co-gia-tri-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Giấy tờ, văn bản đã cấp vẫn còn giá trị: các loại giấy tờ, văn bản do cơ quan, người có thẩm quyền cấp hoặc ban hành trước thời điểm sắp xếp tổ chức bộ máy, nếu chưa hết hiệu lực hoặc còn thời hạn sử dụng, tiếp tục được áp dụng cho đến khi hết thời hạn hoặc đến khi được cơ quan kế nhiệm, cơ quan có thẩm quyền sửa đổi, thay thế, bãi bỏ, hủy bỏ hoặc thu hồi theo quy định.\n- Không bắt buộc cấp đổi: cơ quan nhà nước không được yêu cầu tổ chức, cá nhân thực hiện thủ tục cấp đổi giấy tờ còn giá trị chỉ vì lý do thay đổi tên gọi, con dấu, địa giới hành chính hoặc tổ chức lại cơ quan, trừ trường hợp pháp luật có quy định khác. Việc cấp đổi (nếu có) được thực hiện theo nhu cầu của người dân, doanh nghiệp.\n- Kế thừa tinh thần của Nghị quyết 190/2025/QH15: quy định này tiếp nối nguyên tắc đã được đặt ra khi xử lý các vấn đề phát sinh trong quá trình sắp xếp bộ máy, như không yêu cầu nộp lại hồ sơ đã nộp, không buộc làm lại các bước thủ tục đã hoàn thành.\n- Bên cạnh nội dung về giấy tờ, Nghị quyết Kỳ họp thứ 2 còn đề cập nhiều định hướng liên quan trực tiếp tới người dân như an sinh xã hội, lộ trình điều chỉnh chính sách bảo hiểm y tế, kết nối cơ sở dữ liệu quốc gia về dân cư và phòng, chống lừa đảo trên không gian mạng.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân: không phải lo lắng việc các loại giấy tờ tùy thân, giấy chứng nhận, giấy phép, văn bằng... bị mất giá trị chỉ vì tên cơ quan cấp hoặc địa danh hành chính đã thay đổi; có thể tiếp tục sử dụng đến khi hết hạn và chỉ cấp đổi khi có nhu cầu.\n- Doanh nghiệp: các giấy phép, giấy chứng nhận đăng ký, văn bản chấp thuận đã được cấp trước khi sắp xếp bộ máy vẫn có hiệu lực, giúp hoạt động sản xuất, kinh doanh không bị gián đoạn; tránh phát sinh chi phí và thời gian cho thủ tục cấp đổi không cần thiết.\n- Cơ quan nhà nước: thực hiện thống nhất nguyên tắc không yêu cầu cấp đổi giấy tờ còn hạn, tạo thuận lợi cho người dân, doanh nghiệp trong giai đoạn chuyển tiếp.\n- Lưu ý: phạm vi, thời điểm và các trường hợp ngoại lệ cụ thể được thực hiện theo Nghị quyết 64/2026/QH16 và quy định pháp luật có liên quan; đối với một số loại giấy tờ, pháp luật chuyên ngành có thể có quy định riêng về việc cấp đổi, cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nNgười dân và doanh nghiệp nên giữ nguyên các giấy tờ còn thời hạn sử dụng và chỉ thực hiện cấp đổi khi thật sự có nhu cầu hoặc khi pháp luật chuyên ngành yêu cầu; trường hợp bị cơ quan, tổ chức yêu cầu cấp đổi giấy tờ còn hạn một cách không đúng quy định, có thể viện dẫn Nghị quyết 64/2026/QH16 để bảo vệ quyền lợi. Đối với các giao dịch quan trọng như đất đai, đăng ký doanh nghiệp, hợp đồng, nên rà soát để bảo đảm thông tin trên giấy tờ phù hợp với tên gọi, địa giới hành chính mới. NTVLaw hỗ trợ tư vấn thủ tục hành chính, rà soát pháp lý giấy tờ, hồ sơ và bảo vệ quyền lợi của người dân, doanh nghiệp trong quá trình chuyển tiếp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-31",
    image: "/kien-thuc/nghi-quyet-64-2026-qh16-giay-to-cu-van-co-gia-tri.jpg",
  },
  {
    id: "123",
    slug: "du-thao-nghi-dinh-xu-phat-tieu-chuan-do-luong-chat-luong",
    title:
      "Dự thảo Nghị định mới về xử phạt vi phạm hành chính trong lĩnh vực tiêu chuẩn, đo lường, chất lượng sản phẩm, hàng hóa (thay thế Nghị định 119/2017/NĐ-CP)",
    excerpt:
      "Bộ Khoa học và Công nghệ đang lấy ý kiến dự thảo Nghị định quy định xử phạt vi phạm hành chính về tiêu chuẩn, quy chuẩn kỹ thuật, đo lường và chất lượng sản phẩm, hàng hóa, nhằm thay thế Nghị định 119/2017/NĐ-CP. Dự thảo cập nhật theo các luật chuyên ngành mới, chuyển mạnh sang hậu kiểm, quản lý theo mức độ rủi ro và truy xuất nguồn gốc. Đây là dự thảo đang trong quá trình lấy ý kiến, chưa có hiệu lực.",
    content:
      "Bộ Khoa học và Công nghệ đang tổ chức lấy ý kiến nhân dân đối với dự thảo Nghị định quy định xử phạt vi phạm hành chính về lĩnh vực tiêu chuẩn, quy chuẩn kỹ thuật, đo lường và chất lượng sản phẩm, hàng hóa. Dự thảo nhằm thay thế Nghị định số 119/2017/NĐ-CP, cập nhật những thay đổi từ hệ thống pháp luật chuyên ngành giai đoạn 2025 - 2026 và chuyển mạnh phương thức quản lý sang hậu kiểm, quản lý theo mức độ rủi ro, dữ liệu điện tử và truy xuất nguồn gốc. Đây là dự thảo đang trong quá trình lấy ý kiến, chưa được ban hành và chưa có hiệu lực thi hành.\n\n![Nhân viên kiểm tra, kiểm soát chất lượng sản phẩm điện tử trong nhà máy](/kien-thuc/du-thao-nghi-dinh-xu-phat-tieu-chuan-do-luong-chat-luong-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Thay thế Nghị định 119/2017/NĐ-CP: dự thảo xây dựng lại khung xử phạt vi phạm hành chính trong lĩnh vực tiêu chuẩn, quy chuẩn kỹ thuật, đo lường và chất lượng sản phẩm, hàng hóa cho đồng bộ với các luật, nghị định chuyên ngành mới được sửa đổi, bổ sung.\n- Quy định đầy đủ các nhóm nội dung: hành vi vi phạm, hình thức xử phạt, mức phạt tiền, hình thức xử phạt bổ sung, biện pháp khắc phục hậu quả và thẩm quyền xử phạt.\n- Nguyên tắc tránh chồng chéo: đối với các hành vi đã được quy định tại nghị định xử phạt chuyên ngành (như hàng giả, hàng cấm, bảo vệ quyền lợi người tiêu dùng, thương mại điện tử, quảng cáo, sở hữu trí tuệ, an toàn thực phẩm, hải quan...), thì áp dụng theo nghị định chuyên ngành tương ứng, tránh xử phạt trùng lặp.\n- Cách xác định mức phạt về đo lường: theo thông tin công bố, dự thảo sử dụng khung tiền phạt cố định, không lấy số tiền thu lợi bất chính do sai lệch kết quả đo làm hệ số nhân để xác định khung phạt, nhằm bảo đảm tính minh bạch, dễ áp dụng.\n- Định hướng quản lý hiện đại: gắn việc xử phạt với hậu kiểm, đánh giá rủi ro, ứng dụng dữ liệu điện tử và truy xuất nguồn gốc, phù hợp với xu hướng cải cách quản lý chất lượng sản phẩm, hàng hóa.\n- Lưu ý: mức phạt cụ thể cho từng hành vi vẫn đang được dự thảo và có thể thay đổi cho đến khi Nghị định được ban hành chính thức.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp sản xuất, nhập khẩu, kinh doanh hàng hóa: cần theo dõi dự thảo để chuẩn bị tuân thủ các quy định mới về ghi nhãn, công bố tiêu chuẩn, hợp quy, đo lường và chất lượng; chủ động rà soát quy trình kiểm soát chất lượng và hồ sơ truy xuất nguồn gốc.\n- Cơ sở sử dụng phương tiện đo, kinh doanh dịch vụ kiểm định, hiệu chuẩn: lưu ý các quy định về đo lường, đặc biệt là cách xác định khung tiền phạt.\n- Người tiêu dùng: được bảo vệ tốt hơn trước hàng hóa kém chất lượng, gian lận về đo lường, nhờ chế tài rõ ràng và cơ chế hậu kiểm.\n- Lưu ý: đây là dự thảo đang lấy ý kiến; nội dung, mức phạt và thời điểm có hiệu lực sẽ được xác định khi Nghị định chính thức được ban hành. Tổ chức, cá nhân quan tâm có thể gửi góp ý theo hướng dẫn trên Cổng thông tin của Bộ Khoa học và Công nghệ và Cổng thông tin điện tử Chính phủ.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên chủ động nghiên cứu dự thảo, đánh giá tác động đối với hoạt động của mình và tham gia góp ý khi còn trong thời gian lấy ý kiến, đồng thời sớm rà soát hệ thống quản lý chất lượng, hồ sơ công bố tiêu chuẩn, hợp chuẩn, hợp quy và phương tiện đo để sẵn sàng tuân thủ khi Nghị định có hiệu lực. Việc chuẩn bị từ sớm giúp hạn chế rủi ro bị xử phạt và gián đoạn kinh doanh. NTVLaw hỗ trợ tư vấn pháp lý về điều kiện kinh doanh, tiêu chuẩn - chất lượng sản phẩm, xử lý vi phạm hành chính và góp ý xây dựng chính sách cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-31",
    image: "/kien-thuc/du-thao-nghi-dinh-xu-phat-tieu-chuan-do-luong-chat-luong.jpg",
  },
  {
    id: "122",
    slug: "luat-46-2026-qh16-sua-doi-luat-bao-ve-moi-truong",
    title:
      "Luật số 46/2026/QH16 sửa đổi Luật Bảo vệ môi trường: Cắt giảm thủ tục, phân loại dự án và cấp phép theo mức độ rủi ro, nhiều nghĩa vụ mới của doanh nghiệp; hiệu lực 01/3/2027",
    excerpt:
      "Quốc hội khóa XVI thông qua Luật số 46/2026/QH16 sửa đổi, bổ sung một số điều của Luật Bảo vệ môi trường ngày 21/11/2026, có hiệu lực từ 01/3/2027. Luật cắt giảm thủ tục hành chính, chuyển mạnh từ tiền kiểm sang hậu kiểm, phân loại dự án và cấp phép môi trường theo mức độ rủi ro, đồng thời đặt ra nhiều nghĩa vụ mới cho doanh nghiệp về quan trắc, dữ liệu và trách nhiệm tái chế (EPR).",
    content:
      "Ngày 21/11/2026, Quốc hội khóa XVI đã thông qua Luật số 46/2026/QH16 sửa đổi, bổ sung một số điều của Luật Bảo vệ môi trường (Luật Bảo vệ môi trường năm 2020), với tỷ lệ tán thành cao. Luật có hiệu lực thi hành từ ngày 01/3/2027. Ngày 17/12/2026, Văn phòng Quốc hội đã công bố Văn bản hợp nhất số 181/2026/VBHN-LQ-VPQH hợp nhất Luật Bảo vệ môi trường với các nội dung sửa đổi. Lần sửa đổi này hướng tới đổi mới phương thức quản lý môi trường, cắt giảm thủ tục hành chính và tăng cường hậu kiểm.\n\n![Ba ống khói công nghiệp vươn cao trên nền trời](/kien-thuc/luat-46-2026-qh16-sua-doi-luat-bao-ve-moi-truong-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Cắt giảm thủ tục, tăng hậu kiểm: Luật cắt giảm, đơn giản hóa một số thủ tục hành chính về môi trường, chuyển mạnh từ cơ chế tiền kiểm sang hậu kiểm, giảm gánh nặng tuân thủ cho doanh nghiệp.\n- Phân loại dự án và cấp phép theo mức độ rủi ro: dự án đầu tư được phân loại và thực hiện đánh giá tác động môi trường, giấy phép môi trường hoặc đăng ký môi trường theo mức độ rủi ro đối với môi trường, thay cho cách quản lý đồng loạt trước đây.\n- Nghĩa vụ về dữ liệu quan trắc: doanh nghiệp phải tạo lập, lưu trữ và cung cấp đầy đủ, chính xác, kịp thời dữ liệu môi trường; với dự án thuộc diện cấp phép, chủ dự án thực hiện quan trắc khi công trình xử lý chất thải vận hành và lưu kết quả để cung cấp khi cơ quan nhà nước yêu cầu.\n- Trách nhiệm mở rộng của nhà sản xuất (EPR): doanh nghiệp có thể chuyển phần nghĩa vụ tái chế chưa hoàn thành sang năm tiếp theo và thực hiện đóng góp tài chính hỗ trợ xử lý chất thải theo quy định.\n- Bổ sung tiêu chí về địa bàn hoạt động để phân định trách nhiệm của cơ quan trung ương và trách nhiệm phối hợp giữa các địa phương trong xử lý ô nhiễm liên tỉnh.\n- Một số nội dung áp dụng theo lộ trình: ví dụ, từ ngày 01/01/2028, doanh nghiệp có thể lựa chọn tổ chức tư vấn môi trường đủ năng lực và thực hiện nghĩa vụ tài chính tại tổ chức tiếp nhận khi Quỹ Bảo vệ môi trường được sắp xếp lại; Luật cũng điều chỉnh quy định về quản lý phát thải khí nhà kính.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, chủ dự án đầu tư: là đối tượng chịu tác động trực tiếp, vừa được hưởng lợi từ việc cắt giảm thủ tục, vừa phải thực hiện các nghĩa vụ mới về phân loại dự án, quan trắc, dữ liệu môi trường và trách nhiệm tái chế; cần rà soát hồ sơ môi trường hiện có để bảo đảm phù hợp với quy định mới.\n- Cơ quan quản lý nhà nước về môi trường ở trung ương và địa phương: thực hiện phân cấp, phối hợp xử lý ô nhiễm liên tỉnh theo tiêu chí địa bàn hoạt động.\n- Người dân, cộng đồng dân cư: được hưởng lợi từ việc tăng cường hậu kiểm, minh bạch dữ liệu môi trường và nâng cao trách nhiệm của doanh nghiệp.\n- Lưu ý: Luật giao Chính phủ, Bộ trưởng quy định chi tiết và hướng dẫn nhiều nội dung; các nghị định, thông tư hướng dẫn dự kiến có hiệu lực đồng thời với Luật từ ngày 01/3/2027, do đó một số nội dung cụ thể sẽ được làm rõ trong văn bản hướng dẫn. Doanh nghiệp cần đối chiếu Văn bản hợp nhất và văn bản hướng dẫn khi áp dụng.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp, nhất là các cơ sở có phát sinh chất thải, khí thải hoặc thuộc diện phải lập đánh giá tác động môi trường, giấy phép môi trường, nên sớm rà soát hồ sơ pháp lý môi trường, hệ thống quan trắc và việc thực hiện trách nhiệm tái chế (EPR) để chuẩn bị tuân thủ từ ngày 01/3/2027, tránh rủi ro bị xử phạt. Việc chủ động phân loại dự án theo mức độ rủi ro và chuẩn hóa dữ liệu quan trắc sẽ giúp doanh nghiệp thuận lợi hơn khi làm việc với cơ quan quản lý. NTVLaw hỗ trợ tư vấn pháp lý về tuân thủ môi trường, điều kiện đầu tư - kinh doanh và thủ tục hành chính cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-31",
    image: "/kien-thuc/luat-46-2026-qh16-sua-doi-luat-bao-ve-moi-truong.jpg",
  },
  {
    id: "121",
    slug: "muc-dong-bhxh-bhyt-bhtn-tu-01-01-2027",
    title:
      "Từ 01/01/2027, lương tối thiểu vùng tăng theo Nghị định 399/2026/NĐ-CP: Mức đóng BHXH, BHYT, BHTN thay đổi thế nào?",
    excerpt:
      "Từ ngày 01/01/2027, lương tối thiểu vùng tăng theo Nghị định 399/2026/NĐ-CP kéo theo điều chỉnh mức đóng bảo hiểm xã hội bắt buộc, bảo hiểm y tế và bảo hiểm thất nghiệp. Tiền lương làm căn cứ đóng không được thấp hơn mức lương tối thiểu vùng mới; trần đóng bảo hiểm thất nghiệp (bằng 20 lần lương tối thiểu vùng) cũng tăng. Người sử dụng lao động cần rà soát, điều chỉnh ngay từ kỳ đóng đầu năm 2027.",
    content:
      "Từ ngày 01/01/2027, mức lương tối thiểu vùng được điều chỉnh tăng theo Nghị định số 399/2026/NĐ-CP ngày 02/11/2026: Vùng I là 5.700.000 đồng/tháng, Vùng II 5.080.000 đồng/tháng, Vùng III 4.450.000 đồng/tháng và Vùng IV 4.040.000 đồng/tháng. Vì nhiều mức đóng bảo hiểm bắt buộc được tính dựa trên tiền lương và gắn với lương tối thiểu vùng, việc tăng lương tối thiểu kéo theo thay đổi về mức đóng bảo hiểm xã hội bắt buộc, bảo hiểm y tế và bảo hiểm thất nghiệp từ đầu năm 2027.\n\n![Những tờ tiền đồng Việt Nam mệnh giá 50.000 được xếp lại](/kien-thuc/muc-dong-bhxh-bhyt-bhtn-tu-01-01-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Tiền lương làm căn cứ đóng không được thấp hơn lương tối thiểu vùng: đối với bảo hiểm xã hội bắt buộc và bảo hiểm y tế, tiền lương làm căn cứ đóng không được thấp hơn mức lương tối thiểu vùng. Khi lương tối thiểu vùng tăng, mức đóng tối thiểu (mức sàn) cũng tăng tương ứng.\n- Tỷ lệ trích đóng (theo quy định hiện hành): người lao động đóng tổng cộng 10,5% tiền lương làm căn cứ đóng, gồm 8% vào quỹ bảo hiểm xã hội, 1,5% bảo hiểm y tế và 1% bảo hiểm thất nghiệp; người sử dụng lao động đóng khoảng 21,5% (gồm 17% bảo hiểm xã hội, 3% bảo hiểm y tế, 1% bảo hiểm thất nghiệp) và 0,5% vào quỹ bảo hiểm tai nạn lao động, bệnh nghề nghiệp.\n- Trần đóng bảo hiểm xã hội, bảo hiểm y tế: bằng 20 lần mức tham chiếu; theo thông tin công bố, mức trần hiện là 50.600.000 đồng/tháng và không thay đổi theo lương tối thiểu vùng.\n- Trần đóng bảo hiểm thất nghiệp tăng: tiền lương tháng tối đa làm căn cứ đóng bảo hiểm thất nghiệp bằng 20 lần mức lương tối thiểu vùng, nên từ 01/01/2027 tăng lên: Vùng I 114.000.000 đồng/tháng, Vùng II 101.600.000 đồng/tháng, Vùng III 89.000.000 đồng/tháng, Vùng IV 80.800.000 đồng/tháng.\n- Mức hưởng trợ cấp thất nghiệp tối đa (bằng 5 lần lương tối thiểu vùng) cũng thay đổi theo vùng: Vùng I 28.500.000 đồng/tháng, Vùng II 25.400.000 đồng/tháng, Vùng III 22.250.000 đồng/tháng, Vùng IV 20.200.000 đồng/tháng.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người sử dụng lao động: cần rà soát danh sách người lao động đang đóng bảo hiểm ở mức sàn cũ hoặc có tiền lương trong hợp đồng thấp hơn mức lương tối thiểu vùng mới để điều chỉnh mức đóng từ kỳ đóng tháng 01/2027; đồng thời rà soát thang lương, bảng lương, hợp đồng lao động và thỏa ước lao động tập thể, bảo đảm không trả lương thấp hơn mức tối thiểu vùng.\n- Người lao động: được bảo đảm quyền lợi khi mức tiền lương làm căn cứ đóng và hưởng các chế độ bảo hiểm được nâng theo mức lương tối thiểu vùng; người có mức lương cao cần lưu ý giới hạn trần đóng.\n- Căn cứ pháp lý: Nghị định 399/2026/NĐ-CP về lương tối thiểu vùng; Luật Bảo hiểm xã hội năm 2024 (được sửa đổi, bổ sung) về bảo hiểm xã hội bắt buộc; pháp luật về bảo hiểm y tế và bảo hiểm thất nghiệp.\n- Lưu ý: các con số nêu trên theo thông tin công bố và quy định hiện hành; tỷ lệ đóng, mức trần và danh mục địa bàn từng vùng cần đối chiếu với văn bản gốc và hướng dẫn của cơ quan bảo hiểm xã hội trước khi áp dụng.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên chủ động rà soát, lập hồ sơ điều chỉnh mức đóng bảo hiểm xã hội, bảo hiểm y tế, bảo hiểm thất nghiệp và bảo hiểm tai nạn lao động, bệnh nghề nghiệp ngay từ kỳ đóng đầu năm 2027, tránh tình trạng đóng thiếu dẫn đến bị truy thu, tính lãi hoặc xử phạt. Việc cập nhật kịp thời thang bảng lương và hợp đồng lao động theo mức lương tối thiểu vùng mới cũng giúp hạn chế rủi ro tranh chấp lao động. NTVLaw hỗ trợ doanh nghiệp rà soát hệ thống tiền lương, nghĩa vụ bảo hiểm bắt buộc và tư vấn tuân thủ pháp luật lao động. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-31",
    image: "/kien-thuc/muc-dong-bhxh-bhyt-bhtn-tu-01-01-2027.jpg",
  },
  {
    id: "120",
    slug: "thong-tu-92-2026-cong-nhan-chung-chi-giao-duc-quoc-dan",
    title:
      "Thông tư 92/2026/TT-BGDĐT: Quy định mới về công nhận chứng chỉ sử dụng trong hệ thống giáo dục quốc dân; áp dụng từ 15/12/2026",
    excerpt:
      "Bộ Giáo dục và Đào tạo ban hành Thông tư 92/2026/TT-BGDĐT quy định việc công nhận chứng chỉ để sử dụng trong hệ thống giáo dục quốc dân, áp dụng từ 15/12/2026. Thông tư đưa ra bộ tiêu chuẩn, tiêu chí công nhận chứng chỉ ngoại ngữ của nước ngoài và chứng chỉ theo khung năng lực, chương trình đào tạo, bồi dưỡng hoặc kỳ thi — nội dung mà thí sinh, phụ huynh và các cơ sở giáo dục cần lưu ý trước mùa tuyển sinh 2027.",
    content:
      "Bộ Giáo dục và Đào tạo đã ban hành Thông tư số 92/2026/TT-BGDĐT quy định việc công nhận chứng chỉ để sử dụng trong hệ thống giáo dục quốc dân. Theo thông tin công bố, Thông tư được áp dụng từ ngày 15/12/2026. Văn bản đưa ra bộ tiêu chuẩn, tiêu chí thống nhất để công nhận các loại chứng chỉ, bảo đảm việc sử dụng chứng chỉ trong tuyển sinh, đào tạo, miễn thi, quy đổi điểm... được minh bạch và có cơ sở.\n\n![Học sinh làm bài kiểm tra tại lớp học](/kien-thuc/thong-tu-92-2026-cong-nhan-chung-chi-giao-duc-quoc-dan-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Phạm vi chứng chỉ được điều chỉnh: gồm chứng chỉ ngoại ngữ của nước ngoài và chứng chỉ được cấp theo khung năng lực hoặc theo chương trình đào tạo, bồi dưỡng hoặc theo kỳ thi, khi được sử dụng trong hệ thống giáo dục quốc dân.\n- Bộ tiêu chuẩn, tiêu chí công nhận: Thông tư ban hành kèm theo bộ tiêu chuẩn, tiêu chí (tại Phụ lục) làm căn cứ để công nhận chứng chỉ, bảo đảm độ tin cậy, phù hợp với mục đích sử dụng.\n- Đối tượng áp dụng: các sở giáo dục và đào tạo, cơ sở giáo dục đại học, cơ sở giáo dục nghề nghiệp và các đơn vị có liên quan đến việc cấp, công nhận, sử dụng chứng chỉ.\n- Các trường hợp loại trừ: việc công nhận, sử dụng một số loại chứng chỉ khác được thực hiện theo các quy định pháp luật liên quan, như quy chế đào tạo trình độ đại học và quy định về giáo dục phổ thông.\n- Chuyển tiếp: chứng chỉ thuộc phạm vi điều chỉnh đã được sử dụng hợp pháp trước ngày 15/12/2026 tiếp tục được sử dụng theo quy định tương ứng.\n\n## Đối tượng & phạm vi áp dụng\n\n- Thí sinh, học sinh, sinh viên: cần nắm quy định mới để biết chứng chỉ (nhất là chứng chỉ ngoại ngữ) của mình có được công nhận để miễn thi, quy đổi điểm hoặc đáp ứng điều kiện đầu vào, đầu ra hay không, nhất là trước mùa tuyển sinh năm 2027.\n- Phụ huynh: lưu ý lựa chọn các chứng chỉ, kỳ thi phù hợp, tránh phát sinh chi phí cho những chứng chỉ không được công nhận theo tiêu chuẩn, tiêu chí mới.\n- Cơ sở giáo dục và đơn vị cấp chứng chỉ: rà soát, áp dụng thống nhất bộ tiêu chuẩn, tiêu chí khi công nhận, sử dụng chứng chỉ.\n- Lưu ý: danh mục, tiêu chuẩn, tiêu chí và thời điểm áp dụng cụ thể được thực hiện theo Thông tư 92/2026/TT-BGDĐT và các quy định có liên quan; cần đối chiếu văn bản gốc và hướng dẫn của Bộ Giáo dục và Đào tạo, cơ sở giáo dục trước khi áp dụng.\n\n## Khuyến nghị từ NTVLaw\n\nThí sinh và phụ huynh nên tìm hiểu kỹ danh mục và tiêu chí công nhận chứng chỉ trước khi đăng ký dự thi, lựa chọn chương trình học hoặc nộp hồ sơ tuyển sinh, đồng thời theo dõi hướng dẫn của Bộ Giáo dục và Đào tạo và từng cơ sở giáo dục để sử dụng chứng chỉ đúng mục đích. Các cơ sở giáo dục cần cập nhật quy trình công nhận, sử dụng chứng chỉ cho phù hợp. NTVLaw hỗ trợ tư vấn pháp lý về giáo dục, thủ tục hành chính và các vấn đề liên quan đến quyền lợi của người học và gia đình. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-31",
    image: "/kien-thuc/thong-tu-92-2026-cong-nhan-chung-chi-giao-duc-quoc-dan.jpg",
  },
  {
    id: "119",
    slug: "quyet-dinh-537-qd-ca-3-an-le-so-huu-tri-tue-2026",
    title:
      "Quyết định 537/QĐ-CA: Công bố 03 án lệ mới về sở hữu trí tuệ (án lệ số 91, 92, 93/2026/AL); áp dụng sau 30 ngày kể từ ngày công bố",
    excerpt:
      "Chánh án Tòa án nhân dân tối cao ban hành Quyết định 537/QĐ-CA ngày 18/12/2026 công bố 03 án lệ về sở hữu trí tuệ (án lệ số 91, 92, 93/2026/AL), do Hội đồng Thẩm phán thông qua ngày 24/9/2026. Ba án lệ làm rõ cách xác định mức bồi thường khi xâm phạm quyền tác giả phần mềm, nghĩa vụ chứng minh quyền tác giả khi có chứng cứ ngược lại và việc định tội danh xâm phạm quyền sở hữu công nghiệp.",
    content:
      "Ngày 18/12/2026, Chánh án Tòa án nhân dân tối cao đã ban hành Quyết định số 537/QĐ-CA về việc công bố án lệ, với 03 án lệ được Hội đồng Thẩm phán Tòa án nhân dân tối cao thông qua ngày 24/9/2026. Cả ba án lệ đều thuộc lĩnh vực sở hữu trí tuệ, gồm án lệ số 91/2026/AL, 92/2026/AL và 93/2026/AL. Theo quy định, các Tòa án có trách nhiệm nghiên cứu, áp dụng án lệ trong xét xử sau 30 ngày kể từ ngày công bố án lệ.\n\n![Chiếc búa gỗ của thẩm phán đặt trên bàn, phía sau là người đang viết vào tập hồ sơ](/kien-thuc/quyet-dinh-537-qd-ca-3-an-le-so-huu-tri-tue-2026-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Án lệ số 91/2026/AL — về mức bồi thường thiệt hại do xâm phạm quyền tác giả đối với phần mềm máy tính: giá chuyển giao quyền sử dụng phần mềm do chủ sở hữu thực hiện gần nhất trước thời điểm xảy ra hành vi xâm phạm, phù hợp với giá thị trường, có thể được dùng làm căn cứ để xác định mức bồi thường thiệt hại.\n- Án lệ số 92/2026/AL — về nghĩa vụ chứng minh quyền tác giả khi có chứng cứ ngược lại: khi nguyên đơn chứng minh được đã đăng tải, công bố tác phẩm (ví dụ một bài thơ có nội dung trùng với phần lời của bài hát) trước thời điểm bị đơn đăng ký quyền tác giả, thì bị đơn có nghĩa vụ chứng minh quyền tác giả của mình đối với phần lời đó.\n- Án lệ số 93/2026/AL — về định tội danh đối với hành vi xâm phạm quyền sở hữu công nghiệp: hành vi mua hàng hóa gắn dấu hiệu trùng hoặc tương tự gây nhầm lẫn với nhãn hiệu đang được bảo hộ, nhằm bán lại kiếm lời mà không được chủ nhãn hiệu cho phép, nếu đủ yếu tố cấu thành tội phạm thì bị định tội xâm phạm quyền sở hữu công nghiệp.\n- Giá trị của án lệ: án lệ là những lập luận, phán quyết trong bản án, quyết định đã có hiệu lực pháp luật được Hội đồng Thẩm phán lựa chọn và Chánh án công bố để các Tòa án nghiên cứu, áp dụng, bảo đảm việc xét xử thống nhất đối với các vụ việc có tình huống pháp lý tương tự.\n\n## Đối tượng & phạm vi áp dụng\n\n- Tác giả, chủ sở hữu quyền tác giả, chủ sở hữu nhãn hiệu, doanh nghiệp phần mềm và doanh nghiệp có thương hiệu — được bảo vệ tốt hơn nhờ đường lối xét xử rõ ràng hơn về căn cứ bồi thường, nghĩa vụ chứng minh và việc xử lý hình sự hành vi xâm phạm.\n- Tổ chức, cá nhân kinh doanh hàng hóa — cần lưu ý rủi ro bị xử lý hình sự khi mua, bán hàng hóa gắn dấu hiệu gây nhầm lẫn với nhãn hiệu đã được bảo hộ.\n- Tòa án các cấp — nghiên cứu, viện dẫn án lệ khi giải quyết vụ việc có tình huống pháp lý tương tự; theo mô hình tổ chức tòa án mới, phần lớn tranh chấp dân sự về sở hữu trí tuệ được giải quyết sơ thẩm tại Tòa án nhân dân khu vực.\n- Lưu ý: tình huống và giải pháp pháp lý cụ thể của từng án lệ được thực hiện theo Quyết định 537/QĐ-CA và toàn văn án lệ được công bố; cần đối chiếu văn bản gốc trước khi viện dẫn.\n\n## Khuyến nghị từ NTVLaw\n\nTổ chức, cá nhân nên chủ động đăng ký bảo hộ quyền sở hữu trí tuệ từ sớm và lưu giữ đầy đủ chứng cứ về thời điểm sáng tạo, công bố, chuyển giao tác phẩm, sản phẩm để bảo vệ quyền lợi khi phát sinh tranh chấp. Doanh nghiệp kinh doanh hàng hóa cần kiểm soát nguồn gốc, tránh mua bán hàng gắn dấu hiệu gây nhầm lẫn với nhãn hiệu đã được bảo hộ. NTVLaw hỗ trợ tư vấn đăng ký, bảo vệ quyền sở hữu trí tuệ, xử lý hành vi xâm phạm và đại diện giải quyết tranh chấp tại Tòa án. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "toa-an",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-31",
    image: "/kien-thuc/quyet-dinh-537-qd-ca-3-an-le-so-huu-tri-tue-2026.jpg",
  },
  {
    id: "118",
    slug: "nghi-dinh-427-2026-chu-so-huu-huong-loi-phong-chong-rua-tien",
    title:
      "Nghị định 427/2026/NĐ-CP: Sửa đổi quy định nhận biết khách hàng và chủ sở hữu hưởng lợi trong phòng, chống rửa tiền; hiệu lực 01/12/2026",
    excerpt:
      "Chính phủ ban hành Nghị định 427/2026/NĐ-CP ngày 30/11/2026 sửa đổi, bổ sung Nghị định 19/2023/NĐ-CP hướng dẫn Luật Phòng, chống rửa tiền, hiệu lực từ 01/12/2026. Nghị định làm rõ tiêu chí xác định chủ sở hữu hưởng lợi (ngưỡng 25% vốn điều lệ hoặc cổ phần có quyền biểu quyết), cách tính sở hữu gián tiếp và nghĩa vụ nhận biết khách hàng của đối tượng báo cáo.",
    content:
      "Ngày 30/11/2026, Chính phủ đã ban hành Nghị định số 427/2026/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 19/2023/NĐ-CP quy định chi tiết một số điều của Luật Phòng, chống rửa tiền. Nghị định có hiệu lực thi hành từ ngày 01/12/2026, tập trung sửa đổi quy định về nhận biết khách hàng và tiêu chí xác định chủ sở hữu hưởng lợi — những nội dung mà ngân hàng, tổ chức tài chính và nhiều tổ chức, cá nhân kinh doanh (gọi chung là đối tượng báo cáo) phải thực hiện.\n\n![Những người tham dự cuộc họp bắt tay nhau bên bàn làm việc có sổ tay và ly cà phê](/kien-thuc/nghi-dinh-427-2026-chu-so-huu-huong-loi-phong-chong-rua-tien-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Tiêu chí chủ sở hữu hưởng lợi: chủ sở hữu hưởng lợi của khách hàng là tổ chức được xác định là cá nhân trực tiếp hoặc gián tiếp sở hữu từ 25% vốn điều lệ hoặc từ 25% tổng số cổ phần có quyền biểu quyết trở lên của tổ chức đó.\n- Sở hữu gián tiếp và nhóm có liên quan: Nghị định hướng dẫn cách xác định phần sở hữu thông qua một tổ chức khác hoặc qua thỏa thuận pháp lý; nhóm cá nhân có quan hệ gia đình hoặc theo thỏa thuận mà tổng phần sở hữu đạt ngưỡng cũng được xác định là chủ sở hữu hưởng lợi.\n- Trường hợp không xác định được theo tiêu chí sở hữu: nếu không xác định được chủ sở hữu hưởng lợi theo tiêu chí sở hữu, hoặc có cơ sở nghi ngờ cá nhân đã xác định không phải là chủ sở hữu hưởng lợi thực sự, đối tượng báo cáo phải xác định cá nhân thực hiện quyền kiểm soát khách hàng bằng các hình thức khác.\n- Tổ chức đã niêm yết: trường hợp khách hàng là tổ chức đã niêm yết và thông tin về chủ sở hữu hưởng lợi đã được công bố, đối tượng báo cáo có thể căn cứ vào thông tin đã công bố đó.\n- Thỏa thuận pháp lý, bảo hiểm nhân thọ: bổ sung cách xác định chủ sở hữu hưởng lợi đối với thỏa thuận pháp lý (như ủy thác) và đối với hợp đồng bảo hiểm nhân thọ (cá nhân thực tế thụ hưởng quyền lợi của người được bảo hiểm).\n- Hoàn thiện nghĩa vụ nhận biết, cập nhật thông tin khách hàng và việc chuyển giao thông tin, hồ sơ vụ việc có dấu hiệu rửa tiền.\n\n## Đối tượng & phạm vi áp dụng\n\n- Đối tượng báo cáo theo Luật Phòng, chống rửa tiền: ngân hàng, tổ chức tín dụng, công ty chứng khoán, doanh nghiệp bảo hiểm nhân thọ, doanh nghiệp kinh doanh bất động sản và một số tổ chức, cá nhân cung cấp dịch vụ liên quan — cần cập nhật quy trình nhận biết khách hàng và thông tin chủ sở hữu hưởng lợi theo tiêu chí mới.\n- Doanh nghiệp là khách hàng — cần chuẩn bị, cung cấp thông tin về cơ cấu sở hữu và chủ sở hữu hưởng lợi khi giao dịch với ngân hàng, tổ chức tài chính; lưu ý khái niệm \"chủ sở hữu hưởng lợi\" cũng gắn với nghĩa vụ kê khai khi đăng ký doanh nghiệp theo pháp luật doanh nghiệp.\n- Lưu ý: tiêu chí, ngưỡng và trình tự cụ thể được thực hiện theo Nghị định 19/2023/NĐ-CP (đã được sửa đổi, bổ sung) và Nghị định 427/2026/NĐ-CP; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nNgân hàng, tổ chức tài chính và các đối tượng báo cáo nên rà soát, cập nhật quy trình nhận biết khách hàng và hồ sơ chủ sở hữu hưởng lợi cho phù hợp với tiêu chí mới, tránh rủi ro bị xử phạt về phòng, chống rửa tiền. Doanh nghiệp nên chủ động xác định, cập nhật thông tin chủ sở hữu hưởng lợi để thuận lợi trong giao dịch và tuân thủ nghĩa vụ kê khai. NTVLaw hỗ trợ tư vấn pháp lý về tuân thủ phòng, chống rửa tiền, cơ cấu sở hữu doanh nghiệp và nghĩa vụ công bố, kê khai thông tin. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-31",
    image: "/kien-thuc/nghi-dinh-427-2026-chu-so-huu-huong-loi-phong-chong-rua-tien.jpg",
  },
  {
    id: "117",
    slug: "nghi-dinh-453-2026-xu-phat-vi-pham-hanh-chinh-hang-khong-dan-dung",
    title:
      "Nghị định 453/2026/NĐ-CP: Xử phạt vi phạm hành chính trong lĩnh vực hàng không dân dụng; hiệu lực 15/02/2027, thay thế Nghị định 162/2018",
    excerpt:
      "Chính phủ ban hành Nghị định 453/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực hàng không dân dụng, hiệu lực từ 15/02/2027, thay thế Nghị định 162/2018/NĐ-CP. Nghị định quy định cụ thể hành vi vi phạm và mức phạt đối với hãng bay, doanh nghiệp cảng hàng không và cả hành khách; thời hiệu xử phạt là 01 năm.",
    content:
      "Chính phủ đã ban hành Nghị định số 453/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực hàng không dân dụng. Nghị định có hiệu lực thi hành từ ngày 15/02/2027 và thay thế Nghị định số 162/2018/NĐ-CP. Văn bản quy định hành vi vi phạm, hình thức xử phạt, mức phạt, biện pháp khắc phục hậu quả và thẩm quyền xử phạt đối với tổ chức, cá nhân có hoạt động liên quan đến hàng không dân dụng, bao gồm cả hành khách.\n\n![Một chiếc máy bay cánh quạt đỗ trong nhà chứa máy bay (hangar), một người đứng phía trước](/kien-thuc/nghi-dinh-453-2026-xu-phat-vi-pham-hanh-chinh-hang-khong-dan-dung-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Thời hiệu xử phạt: thời hiệu xử phạt vi phạm hành chính trong lĩnh vực hàng không dân dụng là 01 năm.\n- Nguyên tắc mức phạt: với cùng một hành vi vi phạm, mức phạt tiền đối với cá nhân bằng một nửa mức phạt tiền đối với tổ chức.\n- Vi phạm về an toàn khai thác tàu bay: theo thông tin công bố, các hành vi như đưa tàu bay vào khai thác khi không có hoặc không duy trì giấy chứng nhận đủ điều kiện bay còn hiệu lực, thực hiện chuyến bay không có phép bay có thể bị xử phạt ở mức cao (các nguồn nêu mức cao nhất khoảng 120–200 triệu đồng tùy hành vi và nhóm chủ thể).\n- Bảo vệ thông tin hành khách: hành vi tiết lộ trái phép thông tin của hành khách, người sử dụng dịch vụ vận chuyển hàng không bị phạt tiền (theo thông tin công bố khoảng 40–60 triệu đồng).\n- Vi phạm của hành khách và người tại cảng: các hành vi như hút thuốc (kể cả thuốc lá điện tử) trên tàu bay, sử dụng trái phép trang bị, thiết bị trên tàu bay, tung tin hoặc gây rối trật tự... đều có thể bị xử phạt.\n- Mục tiêu: siết chặt kỷ luật, bảo đảm an ninh, an toàn hàng không và trật tự tại cảng hàng không, sân bay, phù hợp với pháp luật về xử lý vi phạm hành chính.\n\n## Đối tượng & phạm vi áp dụng\n\n- Hãng hàng không, doanh nghiệp cảng hàng không và cơ sở cung cấp dịch vụ hàng không — cần rà soát quy trình khai thác, giấy phép, giấy chứng nhận và nghĩa vụ bảo mật thông tin hành khách để tránh bị xử phạt từ ngày 15/02/2027.\n- Hành khách và người sử dụng dịch vụ hàng không — cần tuân thủ quy định về an ninh, an toàn trên tàu bay và tại sân bay; nhiều hành vi tưởng chừng nhỏ như hút thuốc, tung tin thất thiệt, gây rối cũng có thể bị xử phạt tiền.\n- Lưu ý: hành vi vi phạm và mức phạt cụ thể được thực hiện theo Nghị định 453/2026/NĐ-CP và pháp luật về xử lý vi phạm hành chính; các con số nêu trên theo thông tin công bố, cần đối chiếu văn bản gốc để áp dụng chính xác.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp hoạt động trong lĩnh vực hàng không nên chủ động rà soát giấy phép, giấy chứng nhận, quy trình khai thác và chính sách bảo mật thông tin hành khách để kịp thời tuân thủ quy định mới, hạn chế rủi ro bị xử phạt với mức tiền lớn. Hành khách cần nắm rõ các hành vi bị cấm trên tàu bay và tại cảng hàng không để tránh vi phạm. NTVLaw hỗ trợ tư vấn pháp lý về điều kiện kinh doanh, tuân thủ và xử lý vi phạm hành chính cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-31",
    image: "/kien-thuc/nghi-dinh-453-2026-xu-phat-vi-pham-hanh-chinh-hang-khong-dan-dung.jpg",
  },
  {
    id: "116",
    slug: "thong-tu-89-2026-kiem-tra-de-chung-lop-5-9-12",
    title:
      "Thông tư 89/2026/TT-BGDĐT: Kiểm tra định kỳ cuối kỳ theo đề chung của Sở cho học sinh lớp 5, lớp 9 và lớp 12; hiệu lực 01/12/2026",
    excerpt:
      "Bộ Giáo dục và Đào tạo ban hành Thông tư 89/2026/TT-BGDĐT ngày 16/10/2026, hiệu lực từ 01/12/2026, sửa đổi quy định đánh giá học sinh. Theo đó, Sở Giáo dục và Đào tạo xây dựng và cung cấp đề kiểm tra định kỳ chung cho một số môn ở lớp 5, lớp 9 và lớp 12. Bộ nhấn mạnh đây là bài kiểm tra định kỳ, không phải một kỳ thi và không dùng để xếp hạng.",
    content:
      "Bộ Giáo dục và Đào tạo đã ban hành Thông tư số 89/2026/TT-BGDĐT ngày 16/10/2026 sửa đổi, bổ sung một số quy định về đánh giá học sinh tiểu học, trung học cơ sở và trung học phổ thông. Thông tư có hiệu lực thi hành từ ngày 01/12/2026. Điểm được phụ huynh quan tâm là việc áp dụng hình thức kiểm tra định kỳ cuối học kỳ theo đề chung do Sở Giáo dục và Đào tạo cung cấp đối với học sinh lớp 5, lớp 9 và lớp 12.\n\n![Hai học sinh ngồi học cùng nhau bên bàn với sách vở, bút dạ quang và ghi chép](/kien-thuc/thong-tu-89-2026-kiem-tra-de-chung-lop-5-9-12-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Lớp 5: Sở Giáo dục và Đào tạo chủ trì xây dựng, thẩm định và cung cấp đề kiểm tra định kỳ chung vào cuối học kỳ I và cuối năm học.\n- Lớp 9 và lớp 12: Sở Giáo dục và Đào tạo cung cấp đề chung cho bài kiểm tra cuối học kỳ I và cuối học kỳ II.\n- Không phải là kỳ thi: Bộ Giáo dục và Đào tạo nhấn mạnh kiểm tra theo đề chung là cách thức tổ chức bài kiểm tra định kỳ cuối kỳ, không phải một kỳ thi và không dùng để xếp hạng học sinh, nhà trường.\n- Chọn môn kiểm tra: Thông tư không ấn định danh mục môn cố định; Sở Giáo dục và Đào tạo quyết định môn được đánh giá bằng điểm số theo yêu cầu quản lý và điều kiện địa phương. Riêng năm học 2026-2027, Bộ khuyến khích tổ chức đề chung với môn Toán, Tiếng Việt (lớp 5) và Toán, Ngữ văn, Ngoại ngữ 1 (lớp 9, lớp 12).\n- Phạm vi đề: đề chỉ bao gồm kiến thức và yêu cầu cần đạt mà học sinh đã được học tính đến thời điểm kiểm tra.\n- Hình thức làm bài: học sinh lớp 5 làm bài trên giấy; học sinh lớp 9 và lớp 12 có thể làm bài trên máy tính nếu nhà trường đủ điều kiện và đã thông báo trước cho học sinh, phụ huynh.\n- Thông báo trước: riêng kỳ kiểm tra cuối học kỳ I năm học 2026-2027, việc kiểm tra theo đề chung phải được thông báo chậm nhất 2 tuần trước khi kiểm tra.\n\n## Đối tượng & phạm vi áp dụng\n\n- Học sinh lớp 5, lớp 9, lớp 12 và phụ huynh — cần nắm hình thức kiểm tra mới để chuẩn bị phù hợp; việc dùng đề chung nhằm đánh giá khách quan hơn nhưng không nhằm tạo áp lực thi cử.\n- Nhà trường, giáo viên và Sở Giáo dục và Đào tạo — tổ chức xây dựng đề, coi, chấm và thông báo theo đúng quy định mới.\n- Lưu ý: số môn, lịch kiểm tra và hình thức cụ thể do Sở Giáo dục và Đào tạo quyết định; nội dung chi tiết được thực hiện theo Thông tư 89/2026/TT-BGDĐT và các quy định về đánh giá học sinh hiện hành, cần đối chiếu văn bản gốc và hướng dẫn của địa phương.\n\n## Khuyến nghị từ NTVLaw\n\nPhụ huynh nên theo dõi sát thông báo của nhà trường và Sở Giáo dục và Đào tạo về môn kiểm tra, lịch và hình thức làm bài để đồng hành cùng con, tránh tâm lý căng thẳng không cần thiết vì đây là bài kiểm tra định kỳ, không phải kỳ thi. NTVLaw hỗ trợ tư vấn pháp lý về giáo dục, thủ tục hành chính, hộ tịch và các vấn đề liên quan đến quyền lợi của trẻ em và gia đình. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-31",
    image: "/kien-thuc/thong-tu-89-2026-kiem-tra-de-chung-lop-5-9-12.jpg",
  },
  {
    id: "115",
    slug: "thong-tu-192-2026-thu-tuc-thu-nop-thue-xuat-nhap-khau",
    title:
      "Thông tư 192/2026/TT-BTC: Quy định mới về thủ tục thu, nộp thuế đối với hàng hóa xuất khẩu, nhập khẩu; hiệu lực 07/02/2027",
    excerpt:
      "Bộ Tài chính ban hành Thông tư 192/2026/TT-BTC ngày 25/12/2026 về thu, nộp, bảo lãnh tiền thuế và các khoản thu khác đối với hàng hóa xuất khẩu, nhập khẩu, quá cảnh, hiệu lực từ 07/02/2027, thay thế Thông tư 184/2015/TT-BTC và Thông tư 51/2025/TT-BTC. Thông tư đẩy mạnh nộp thuế điện tử qua Cổng thanh toán điện tử hải quan.",
    content:
      "Bộ Tài chính đã ban hành Thông tư số 192/2026/TT-BTC ngày 25/12/2026 quy định về thu, nộp, bảo lãnh tiền thuế, tiền chậm nộp, tiền phạt và các khoản thu khác đối với hàng hóa xuất khẩu, nhập khẩu, quá cảnh và phương tiện vận tải xuất cảnh, nhập cảnh, quá cảnh. Thông tư có hiệu lực thi hành từ ngày 07/02/2027, thay thế Thông tư số 184/2015/TT-BTC và Thông tư số 51/2025/TT-BTC về giao dịch điện tử trong lĩnh vực thuế xuất nhập khẩu.\n\n![Hình bóng các cần cẩu cảng và một con tàu chở hàng in trên nền trời hoàng hôn](/kien-thuc/thong-tu-192-2026-thu-tuc-thu-nop-thue-xuat-nhap-khau-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Các hình thức nộp tiền thuế: (1) nộp thuế điện tử qua Cổng thanh toán điện tử hải quan hoặc phần mềm, công cụ hỗ trợ do cơ quan hải quan cung cấp; (2) nộp qua dịch vụ thanh toán điện tử của tổ chức phối hợp thu hoặc tổ chức chưa phối hợp thu; (3) nộp trực tiếp tại Kho bạc Nhà nước; (4) nộp trực tiếp tại cơ quan hải quan theo quy định.\n- Điều kiện nộp thuế điện tử: người nộp thuế cần có kết nối Internet, địa chỉ thư điện tử và chữ ký số còn hiệu lực; một số trường hợp (như cá nhân chưa được cấp chữ ký số) được áp dụng hình thức nộp phù hợp theo quy định.\n- Quy trình qua Cổng thanh toán điện tử hải quan: người nộp thuế tra cứu, lựa chọn khoản phải nộp, lập chứng từ nộp ngân sách, chọn tổ chức phối hợp thu hoặc Kho bạc Nhà nước và ký số để yêu cầu trích nộp; hệ thống tạo số hoặc mã vạch trên chứng từ, truyền thông tin và nhận phản hồi để cơ quan hải quan hạch toán, xác nhận hoàn thành nghĩa vụ thuế.\n- Xử lý sai lệch thông tin: trường hợp thông tin trên chứng từ không khớp với dữ liệu tra cứu, hệ thống hoặc tổ chức thanh toán phản hồi để người nộp kiểm tra, chỉnh sửa, bổ sung trước khi thực hiện giao dịch.\n- Mục tiêu: đồng bộ với pháp luật về quản lý thuế và hải quan điện tử, tạo thuận lợi và minh bạch trong việc thu, nộp thuế đối với hàng hóa xuất khẩu, nhập khẩu.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp xuất khẩu, nhập khẩu, đại lý làm thủ tục hải quan và tổ chức, cá nhân có nghĩa vụ nộp thuế, các khoản thu khác đối với hàng hóa xuất khẩu, nhập khẩu, quá cảnh — cần cập nhật quy trình kê khai, nộp thuế điện tử theo quy định mới áp dụng từ ngày 07/02/2027.\n- Tổ chức tín dụng, tổ chức cung ứng dịch vụ thanh toán phối hợp thu và Kho bạc Nhà nước — thực hiện thu, nộp, đối chiếu theo quy trình mới.\n- Lưu ý: trình tự, thủ tục và biểu mẫu cụ thể được thực hiện theo Thông tư 192/2026/TT-BTC và pháp luật về quản lý thuế, hải quan; doanh nghiệp cần đối chiếu văn bản gốc và các quy định chuyển tiếp.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp xuất nhập khẩu nên sớm chuẩn bị chữ ký số, tài khoản giao dịch và rà soát quy trình nộp thuế điện tử để áp dụng thông suốt từ ngày 07/02/2027, tránh gián đoạn thông quan do chậm nộp hoặc sai sót chứng từ. Việc nắm rõ các hình thức nộp và cách xử lý sai lệch thông tin cũng giúp hạn chế phát sinh tiền chậm nộp. NTVLaw hỗ trợ tư vấn pháp luật về thuế, hải quan, hợp đồng thương mại quốc tế và tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-31",
    image: "/kien-thuc/thong-tu-192-2026-thu-tuc-thu-nop-thue-xuat-nhap-khau.jpg",
  },
  {
    id: "114",
    slug: "nghi-quyet-03-2026-nq-hdtp-tranh-chap-dat-coc",
    title:
      "Nghị quyết 03/2026/NQ-HĐTP: Hướng dẫn giải quyết tranh chấp về đặt cọc; làm rõ mức phạt cọc, thời hiệu khởi kiện và thẩm quyền của Tòa án; hiệu lực 15/10/2026",
    excerpt:
      "Hội đồng Thẩm phán Tòa án nhân dân tối cao ban hành Nghị quyết 03/2026/NQ-HĐTP ngày 18/8/2026 (gồm 9 điều), hiệu lực từ 15/10/2026, hướng dẫn áp dụng pháp luật trong giải quyết tranh chấp về đặt cọc. Nghị quyết làm rõ hiệu lực của thỏa thuận đặt cọc, tài sản đặt cọc, cách xử lý và mức phạt cọc, thời hiệu khởi kiện và thẩm quyền của Tòa án — những vấn đề thường gặp khi mua bán nhà, đất.",
    content:
      "Hội đồng Thẩm phán Tòa án nhân dân tối cao đã ban hành Nghị quyết số 03/2026/NQ-HĐTP ngày 18/8/2026 hướng dẫn áp dụng một số quy định của pháp luật trong giải quyết tranh chấp về đặt cọc. Nghị quyết gồm 9 điều, có hiệu lực thi hành từ ngày 15/10/2026. Đặt cọc là biện pháp bảo đảm phổ biến trong giao dịch mua bán nhà, đất và tài sản có giá trị lớn, nhưng thực tiễn xét xử còn nhiều cách hiểu khác nhau; Nghị quyết nhằm thống nhất đường lối giải quyết, bảo vệ quyền lợi hợp pháp của các bên.\n\n![Mô hình ngôi nhà gỗ đặt cạnh chùm chìa khóa và một văn bản trên mặt bàn](/kien-thuc/nghi-quyet-03-2026-nq-hdtp-tranh-chap-dat-coc-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Hiệu lực của thỏa thuận đặt cọc: thỏa thuận đặt cọc là giao dịch dân sự, có thể lập thành hợp đồng riêng hoặc là một điều khoản trong hợp đồng có nghĩa vụ được bảo đảm; hiệu lực được xác định theo quy định của Bộ luật Dân sự. Thỏa thuận đặt cọc có tính độc lập tương đối: vẫn có thể có hiệu lực ngay cả khi hợp đồng dự kiến giao kết chưa rõ nội dung hoặc sẽ vô hiệu nếu được giao kết.\n- Tài sản đặt cọc: có thể là tiền, kim khí quý, đá quý hoặc vật có giá trị khác (ví dụ cổ phiếu, trái phiếu, tài sản số), với điều kiện không bị cấm hoặc hạn chế giao dịch và xác định được giá trị bằng tiền tại thời điểm đặt cọc. Giá trị tài sản đặt cọc có thể lớn hơn, bằng hoặc nhỏ hơn nghĩa vụ được bảo đảm; nếu các bên không thỏa thuận giá trị thì Tòa án xác định tại thời điểm xét xử sơ thẩm.\n- Xử lý vi phạm và phạt cọc: nếu không có thỏa thuận khác, bên nhận đặt cọc từ chối giao kết, thực hiện hợp đồng phải trả lại tài sản đặt cọc và một khoản tiền tương đương; bên đặt cọc từ chối thì tài sản đặt cọc thuộc về bên nhận. Trường hợp mức phạt cọc do các bên thỏa thuận vượt quá giá trị hợp đồng được bảo đảm, Tòa án quyết định mức phạt nhưng không vượt quá giá trị hợp đồng tại thời điểm xét xử sơ thẩm.\n- Các trường hợp không phạt cọc: lỗi thuộc về cả hai bên, hoặc do trở ngại khách quan, sự kiện bất khả kháng thì không áp dụng phạt cọc; vi phạm phát sinh sau khi hợp đồng đã được giao kết cũng không áp dụng phạt cọc mà giải quyết theo quy định về vi phạm hợp đồng.\n- Quan hệ với bồi thường, phạt vi phạm: nếu các bên không có thỏa thuận thì Tòa án có thể chấp nhận cả yêu cầu phạt cọc và yêu cầu bồi thường thiệt hại; nếu các bên đã thỏa thuận cả phạt cọc và phạt vi phạm thì Tòa án chỉ chấp nhận phạt cọc.\n- Thời hiệu khởi kiện: với yêu cầu phạt cọc, bồi thường thiệt hại áp dụng thời hiệu theo Bộ luật Dân sự; riêng yêu cầu đòi lại tài sản đặt cọc thì không áp dụng thời hiệu khởi kiện.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân mua bán, chuyển nhượng nhà, đất — là nhóm hưởng lợi trực tiếp vì tranh chấp đặt cọc trong giao dịch bất động sản rất phổ biến; Nghị quyết giúp dự liệu rõ hơn rủi ro mất cọc, phạt cọc trước khi đặt bút ký.\n- Các bên trong giao dịch dân sự, thương mại có sử dụng biện pháp đặt cọc — cần soạn thảo thỏa thuận đặt cọc rõ ràng về số tiền, điều kiện, mức phạt và hậu quả khi một bên vi phạm.\n- Thẩm quyền giải quyết: tranh chấp hợp đồng đặt cọc có đối tượng là bất động sản được xác định theo Bộ luật Tố tụng dân sự; theo mô hình tổ chức tòa án mới, phần lớn tranh chấp được giải quyết sơ thẩm tại Tòa án nhân dân khu vực.\n- Lưu ý: bản án, quyết định đã có hiệu lực pháp luật trước ngày 15/10/2026 không bị kháng nghị theo thủ tục giám đốc thẩm, tái thẩm chỉ vì căn cứ vào Nghị quyết này. Nội dung, số điều cụ thể thực hiện theo Nghị quyết 03/2026/NQ-HĐTP và Bộ luật Dân sự; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nTrước khi đặt cọc mua bán nhà, đất, các bên nên lập văn bản thỏa thuận đặt cọc chặt chẽ, ghi rõ số tiền cọc, thời hạn, điều kiện giao kết hợp đồng chính, mức phạt cọc và cách xử lý khi phát sinh trở ngại khách quan; đồng thời kiểm tra tình trạng pháp lý của tài sản để tránh rủi ro. Khi xảy ra tranh chấp, cần lưu giữ đầy đủ chứng cứ về việc giao, nhận tiền cọc và quá trình thương lượng. NTVLaw hỗ trợ tư vấn, soạn thảo thỏa thuận đặt cọc, hợp đồng và đại diện giải quyết tranh chấp tại Tòa án. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "toa-an",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-30",
    image: "/kien-thuc/nghi-quyet-03-2026-nq-hdtp-tranh-chap-dat-coc.jpg",
  },
  {
    id: "113",
    slug: "luat-24-2026-qh16-cam-kinh-doanh-khi-n2o-bong-cuoi",
    title:
      "Luật số 24/2026/QH16 sửa đổi Luật Đầu tư: Cấm kinh doanh khí N2O (\"bóng cười\") dùng cho người hít qua đường hô hấp; áp dụng từ 01/01/2027",
    excerpt:
      "Quốc hội thông qua Luật số 24/2026/QH16 sửa đổi, bổ sung một số điều của Luật Đầu tư năm 2025, bổ sung việc kinh doanh khí N2O để con người hít qua đường hô hấp (\"bóng cười\") vào danh mục ngành, nghề cấm đầu tư kinh doanh. Phần lớn luật có hiệu lực từ 01/3/2027, riêng quy định cấm khí N2O áp dụng sớm từ 01/01/2027, trừ các mục đích y tế, thực phẩm, kiểm nghiệm, nghiên cứu khoa học.",
    content:
      "Quốc hội khóa XVI đã thông qua Luật số 24/2026/QH16 sửa đổi, bổ sung một số điều của Luật Đầu tư năm 2025 (Luật số 143/2025/QH15). Điểm được dư luận quan tâm nhất là việc bổ sung khí N2O (đinitơ oxit, thường gọi là \"khí cười\", dùng để bơm \"bóng cười\") để con người hít qua đường hô hấp vào danh mục ngành, nghề cấm đầu tư kinh doanh. Theo thông tin công bố, phần lớn nội dung của Luật có hiệu lực thi hành từ ngày 01/3/2027, riêng quy định cấm kinh doanh khí N2O và quy định chuyển tiếp liên quan được áp dụng sớm từ ngày 01/01/2027.\n\n![Van điều áp và đồng hồ đo áp suất gắn trên một bình khí nén](/kien-thuc/luat-24-2026-qh16-cam-kinh-doanh-khi-n2o-bong-cuoi-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Bổ sung ngành, nghề cấm đầu tư kinh doanh: Luật bổ sung điểm m vào khoản 1 Điều 6 của Luật Đầu tư năm 2025, theo đó kinh doanh khí N2O để con người hít qua đường hô hấp thuộc nhóm ngành, nghề cấm đầu tư kinh doanh.\n- Không cấm tuyệt đối: lệnh cấm không áp dụng cho mọi hoạt động liên quan đến khí N2O. Phạm vi cấm được xác định theo mục đích kinh doanh và phương thức sử dụng; các mục đích hợp pháp như y tế, công nghệ thực phẩm, kiểm nghiệm, nghiên cứu khoa học và mục đích khác theo quy định của Chính phủ không thuộc diện cấm.\n- Giao Chính phủ quy định chi tiết: Luật giao Chính phủ hướng dẫn cụ thể phạm vi, điều kiện để phân định rõ trường hợp bị cấm với trường hợp được phép kinh doanh, sử dụng khí N2O.\n- Hiệu lực và chuyển tiếp: quy định cấm khí N2O áp dụng từ ngày 01/01/2027, sớm hơn thời điểm có hiệu lực chung của Luật (01/3/2027); Luật có điều khoản chuyển tiếp để xử lý các hợp đồng, giấy phép, hồ sơ đã phát sinh trước ngày có hiệu lực.\n- Mục tiêu: quy định nhằm siết chặt quản lý, ngăn chặn tình trạng lạm dụng khí N2O để giải trí (\"bóng cười\") gây ảnh hưởng nghiêm trọng đến sức khỏe, nhất là của giới trẻ.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, hộ kinh doanh đang kinh doanh khí N2O, bóng cười phục vụ giải trí — thuộc diện bị cấm và cần dừng hoạt động, chuyển đổi ngành nghề hoặc hoàn tất thủ tục theo quy định chuyển tiếp trước thời điểm áp dụng.\n- Doanh nghiệp sản xuất, nhập khẩu, kinh doanh khí N2O phục vụ mục đích hợp pháp (y tế, thực phẩm, kiểm nghiệm, nghiên cứu khoa học) — tiếp tục được hoạt động nhưng phải tuân thủ điều kiện và sử dụng đúng mục đích theo hướng dẫn của Chính phủ.\n- Người dân, nhất là giới trẻ — được bảo vệ tốt hơn trước nguy cơ sức khỏe từ việc lạm dụng \"bóng cười\"; cơ sở kinh doanh dịch vụ ăn uống, giải trí cần lưu ý không được cung cấp khí N2O để khách hít qua đường hô hấp.\n- Lưu ý: thời điểm áp dụng cụ thể, phạm vi và điều kiện chi tiết thực hiện theo Luật số 24/2026/QH16 và nghị định hướng dẫn của Chính phủ; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp, hộ kinh doanh có liên quan đến khí N2O nên rà soát lại ngành nghề, hợp đồng và kế hoạch kinh doanh để xác định hoạt động của mình có thuộc diện bị cấm hay không, từ đó chủ động chuyển đổi hoặc hoàn tất thủ tục trước ngày áp dụng, tránh rủi ro bị xử phạt. Cơ sở kinh doanh dịch vụ ăn uống, giải trí cần tuyệt đối không cung cấp \"bóng cười\" cho khách. NTVLaw hỗ trợ tư vấn pháp lý về ngành, nghề đầu tư kinh doanh có điều kiện và bị cấm, điều kiện kinh doanh và tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-30",
    image: "/kien-thuc/luat-24-2026-qh16-cam-kinh-doanh-khi-n2o-bong-cuoi.jpg",
  },
  {
    id: "112",
    slug: "nghi-dinh-420-2026-huong-uoc-quy-uoc-cong-dong-dan-cu",
    title:
      "Nghị định 420/2026/NĐ-CP: Sửa đổi quy định về hương ước, quy ước của cộng đồng dân cư; bổ sung ứng xử văn minh trên không gian mạng; hiệu lực 10/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 420/2026/NĐ-CP sửa đổi, bổ sung Nghị định 61/2023/NĐ-CP về xây dựng và thực hiện hương ước, quy ước của cộng đồng dân cư, hiệu lực từ 10/01/2027. Nghị định bổ sung nội dung về ứng xử văn minh trên không gian mạng, phòng chống thông tin sai sự thật, hệ giá trị gia đình và phòng, chống bạo lực gia đình; cho phép công khai hương ước dưới dạng bản điện tử.",
    content:
      "Chính phủ đã ban hành Nghị định số 420/2026/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 61/2023/NĐ-CP ngày 16/8/2023 về xây dựng và thực hiện hương ước, quy ước của cộng đồng dân cư. Nghị định có hiệu lực thi hành từ ngày 10/01/2027. Hương ước, quy ước là văn bản do cộng đồng dân cư thôn, tổ dân phố tự nguyện thỏa thuận nhằm điều chỉnh các quan hệ xã hội mang tính tự quản; việc sửa đổi lần này gắn với yêu cầu chuyển đổi số và mô hình chính quyền địa phương hai cấp.\n\n![Người dân đội nón lá cấy lúa trên thửa ruộng ở vùng nông thôn](/kien-thuc/nghi-dinh-420-2026-huong-uoc-quy-uoc-cong-dong-dan-cu-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Bổ sung nội dung ứng xử trên không gian mạng: hương ước, quy ước được bổ sung nội dung về ứng xử văn minh trên môi trường số và phòng, chống thông tin sai sự thật, phù hợp với thực tiễn người dân sử dụng mạng xã hội ngày càng phổ biến.\n- Đề cao giá trị gia đình: bổ sung nội dung về giáo dục đạo đức, lối sống, hệ giá trị gia đình Việt Nam và phòng, chống bạo lực gia đình vào phạm vi điều chỉnh của hương ước, quy ước.\n- Hình thức thể hiện linh hoạt: ngoài hình thức truyền thống, hương ước, quy ước có thể được thể hiện dưới hình thức khác phù hợp với mức độ ứng dụng công nghệ thông tin của địa phương.\n- Công khai bản điện tử: Nghị định yêu cầu công khai hương ước, quy ước, trong đó có việc đăng tải bản điện tử trên trang thông tin điện tử của Ủy ban nhân dân cấp xã; đồng thời duy trì việc niêm yết công khai tại nhà văn hóa, khu thể thao của cộng đồng dân cư.\n- Giới hạn biện pháp thưởng, phạt: các biện pháp thưởng, phạt trong hương ước, quy ước không được đặt ra các khoản phí, lệ phí hoặc hình thức phạt tiền, bảo đảm không trái quy định pháp luật.\n- Điều chỉnh thẩm quyền, thủ tục theo mô hình hai cấp: Nghị định sửa đổi trình tự công nhận và chế độ báo cáo cho phù hợp với chính quyền địa phương hai cấp; trong trường hợp cần thiết, Trưởng thôn, Tổ trưởng tổ dân phố có thể tham dự cuộc họp do Chủ tịch Ủy ban nhân dân cấp xã chủ trì để xem xét công nhận hương ước, quy ước.\n\n## Đối tượng & phạm vi áp dụng\n\n- Cộng đồng dân cư thôn, tổ dân phố — là chủ thể xây dựng và thực hiện hương ước, quy ước; cần cập nhật nội dung mới về ứng xử trên không gian mạng, giá trị gia đình khi sửa đổi, bổ sung hương ước.\n- Người dân sinh sống tại cộng đồng — vừa là người tham gia thỏa thuận, vừa là đối tượng thực hiện; được tiếp cận hương ước thuận tiện hơn nhờ bản điện tử công khai trên trang thông tin điện tử cấp xã.\n- Ủy ban nhân dân cấp xã, Trưởng thôn, Tổ trưởng tổ dân phố — thực hiện trình tự công nhận, công khai và báo cáo theo quy định mới.\n- Lưu ý: hương ước, quy ước không được đặt ra quy định trái pháp luật, xâm phạm quyền con người, quyền công dân; nội dung, trình tự cụ thể thực hiện theo Nghị định 61/2023/NĐ-CP (đã được sửa đổi, bổ sung) và Nghị định 420/2026/NĐ-CP, cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nChính quyền cấp xã và cộng đồng dân cư nên rà soát, sửa đổi hương ước, quy ước hiện có để bổ sung các nội dung mới về ứng xử văn minh trên không gian mạng, phòng chống thông tin sai sự thật và phòng, chống bạo lực gia đình, đồng thời loại bỏ các quy định đặt ra phí, lệ phí hoặc phạt tiền trái pháp luật. Việc công khai bản điện tử giúp người dân dễ tiếp cận và giám sát. NTVLaw hỗ trợ tư vấn pháp lý về thủ tục hành chính, quy chế nội bộ của cộng đồng, tổ chức và các vấn đề pháp lý liên quan đến người dân. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-30",
    image: "/kien-thuc/nghi-dinh-420-2026-huong-uoc-quy-uoc-cong-dong-dan-cu.jpg",
  },
  {
    id: "111",
    slug: "nghi-dinh-419-2026-xu-phat-vi-pham-hanh-chinh-khoang-san",
    title:
      "Nghị định 419/2026/NĐ-CP: Xử phạt vi phạm hành chính trong lĩnh vực khoáng sản; mức phạt tối đa với tổ chức tới 2 tỷ đồng; hiệu lực 15/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 419/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực khoáng sản, hiệu lực từ 15/01/2027. Theo thông tin công bố, mức phạt tiền tối đa đối với tổ chức lên tới 2 tỷ đồng; nghị định siết chặt việc đăng ký bến bãi, phương tiện khai thác, vận chuyển cát, sỏi và chế độ báo cáo định kỳ của doanh nghiệp khai thác khoáng sản.",
    content:
      "Chính phủ đã ban hành Nghị định số 419/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực khoáng sản. Nghị định có hiệu lực thi hành từ ngày 15/01/2027. Văn bản quy định cụ thể hành vi vi phạm, hình thức xử phạt, mức phạt, biện pháp khắc phục hậu quả và thẩm quyền xử phạt trong lĩnh vực khoáng sản, phù hợp với pháp luật về địa chất và khoáng sản hiện hành và mô hình chính quyền địa phương hai cấp.\n\n![Vách đá lớn tại một mỏ khai thác đá nhìn từ trên cao](/kien-thuc/nghi-dinh-419-2026-xu-phat-vi-pham-hanh-chinh-khoang-san-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Mức phạt tiền tối đa: theo thông tin công bố, mức phạt tiền tối đa trong lĩnh vực khoáng sản đối với tổ chức lên tới 2 tỷ đồng; cá nhân thực hiện cùng hành vi bị phạt bằng một nửa mức phạt của tổ chức.\n- Siết quản lý khai thác cát, sỏi: hành vi không đăng ký bến bãi, phương tiện khai thác, vận chuyển cát, sỏi bị xử phạt nặng; theo thông tin công bố, mức phạt với cá nhân khoảng 80–150 triệu đồng và với tổ chức khoảng 100–200 triệu đồng tùy hành vi.\n- Vi phạm về chế độ báo cáo: hành vi chậm nộp hoặc không nộp báo cáo định kỳ hoạt động khai thác khoáng sản bị xử phạt, với mức tiền tăng dần theo thời gian chậm nộp.\n- Thời hiệu xử phạt: thời hiệu xử phạt vi phạm hành chính trong lĩnh vực khoáng sản là 2 năm.\n- Thay thế quy định cũ: Nghị định bãi bỏ các quy định về khoáng sản tại một số chương của Nghị định số 36/2020/NĐ-CP (đã được sửa đổi, bổ sung), thống nhất quy định xử phạt trong một văn bản.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, tổ chức khai thác, chế biến, kinh doanh khoáng sản — cần rà soát giấy phép, nghĩa vụ đăng ký bến bãi, phương tiện, chế độ báo cáo và quy trình khai thác để tránh bị xử phạt từ ngày 15/01/2027.\n- Tổ chức, cá nhân khai thác, kinh doanh, vận chuyển cát, sỏi lòng sông — chịu sự điều chỉnh chặt chẽ hơn về đăng ký bến bãi, phương tiện và nguồn gốc khoáng sản, nhằm hạn chế khai thác trái phép.\n- Hộ gia đình, cá nhân có hoạt động liên quan đến khoáng sản — cần nắm rõ các hành vi bị cấm và mức xử phạt để tuân thủ.\n- Lưu ý: hành vi vi phạm, mức phạt và biện pháp khắc phục hậu quả cụ thể thực hiện theo Nghị định 419/2026/NĐ-CP và pháp luật về xử lý vi phạm hành chính; các con số nêu trên theo thông tin công bố, cần đối chiếu văn bản gốc để áp dụng chính xác.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp hoạt động trong lĩnh vực khoáng sản, đặc biệt là khai thác, kinh doanh cát, sỏi, nên chủ động rà soát giấy phép, hồ sơ đăng ký bến bãi, phương tiện và thực hiện đầy đủ chế độ báo cáo định kỳ để hạn chế rủi ro bị xử phạt với mức tiền lớn. Việc minh bạch nguồn gốc khoáng sản và tuân thủ quy trình khai thác cũng giúp doanh nghiệp tránh bị đình chỉ hoạt động, tịch thu tang vật. NTVLaw hỗ trợ tư vấn pháp lý về giấy phép khai thác khoáng sản, điều kiện kinh doanh, xử lý vi phạm hành chính và tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-30",
    image: "/kien-thuc/nghi-dinh-419-2026-xu-phat-vi-pham-hanh-chinh-khoang-san.jpg",
  },
  {
    id: "110",
    slug: "thong-tu-27-2026-tt-bnv-cong-viec-nghiem-ngat-an-toan-ve-sinh-lao-dong",
    title:
      "Thông tư 27/2026/TT-BNV: Danh mục công việc có yêu cầu nghiêm ngặt về an toàn, vệ sinh lao động; hiệu lực 01/01/2027, thay thế Thông tư 06/2020",
    excerpt:
      "Bộ Nội vụ ban hành Thông tư 27/2026/TT-BNV ban hành Danh mục công việc có yêu cầu nghiêm ngặt về an toàn, vệ sinh lao động, hiệu lực từ 01/01/2027, thay thế Thông tư 06/2020/TT-BLĐTBXH. Theo thông tin công bố, danh mục gồm 31 nhóm công việc; người sử dụng lao động phải xác định các công việc thuộc danh mục tại đơn vị mình để tổ chức huấn luyện an toàn, vệ sinh lao động.",
    content:
      "Bộ Nội vụ đã ban hành Thông tư số 27/2026/TT-BNV ban hành Danh mục công việc có yêu cầu nghiêm ngặt về an toàn, vệ sinh lao động. Thông tư có hiệu lực thi hành từ ngày 01/01/2027 và thay thế Thông tư số 06/2020/TT-BLĐTBXH. Danh mục được ban hành trên cơ sở khoản 6 Điều 14 Luật An toàn, vệ sinh lao động năm 2015 (Luật số 84/2015/QH13) và văn bản hướng dẫn, nhằm xác định rõ những công việc có nguy cơ cao xảy ra tai nạn lao động, bệnh nghề nghiệp để tăng cường huấn luyện, phòng ngừa.\n\n![Hai người lao động đội mũ bảo hộ và mặc áo phản quang tại nơi làm việc](/kien-thuc/thong-tu-27-2026-tt-bnv-cong-viec-nghiem-ngat-an-toan-ve-sinh-lao-dong-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Danh mục 31 nhóm công việc: theo thông tin công bố, danh mục gồm 31 nhóm công việc có yêu cầu nghiêm ngặt về an toàn, vệ sinh lao động, giảm 1 nhóm so với danh mục tại Thông tư 06/2020/TT-BLĐTBXH; đây là các lĩnh vực sản xuất, kinh doanh, dịch vụ có nguy cơ cao xảy ra tai nạn lao động.\n- Cập nhật, rà soát nhóm công việc: danh mục được rà soát, cập nhật cho phù hợp với thực tiễn; một số nhóm công việc đặc thù (như công việc của diễn viên xiếc, vận động viên chuyên nghiệp ở một số môn thể thao) cũng được xác định trong danh mục.\n- Gắn với nghĩa vụ huấn luyện an toàn, vệ sinh lao động: người làm công việc thuộc danh mục thuộc nhóm đối tượng phải được huấn luyện an toàn, vệ sinh lao động theo quy định; đây là căn cứ để doanh nghiệp xác định đúng đối tượng và nội dung huấn luyện.\n- Chuyển đổi cơ quan ban hành: từ khi hợp nhất, lĩnh vực lao động do Bộ Nội vụ quản lý, nên danh mục được ban hành dưới hình thức Thông tư của Bộ Nội vụ thay cho Bộ Lao động - Thương binh và Xã hội trước đây.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, cơ sở sản xuất, kinh doanh, dịch vụ — phải rà soát, xác định các công việc tại đơn vị mình thuộc Danh mục để tổ chức huấn luyện an toàn, vệ sinh lao động đúng đối tượng, tránh bị xử phạt khi thanh tra, kiểm tra.\n- Người lao động làm các công việc có yêu cầu nghiêm ngặt về an toàn, vệ sinh lao động — được bảo đảm quyền được huấn luyện, trang bị kiến thức, kỹ năng phòng ngừa tai nạn lao động, bệnh nghề nghiệp.\n- Người làm công tác an toàn, vệ sinh lao động và tổ chức huấn luyện — căn cứ danh mục mới để xây dựng kế hoạch, chương trình huấn luyện phù hợp từ ngày 01/01/2027.\n- Lưu ý: danh mục chi tiết các nhóm công việc thực hiện theo Thông tư 27/2026/TT-BNV; số lượng và nội dung từng nhóm cần đối chiếu văn bản gốc để áp dụng chính xác.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên sớm đối chiếu danh mục mới với thực tế công việc tại đơn vị để cập nhật danh sách người lao động phải huấn luyện an toàn, vệ sinh lao động, bố trí kinh phí và tổ chức huấn luyện đúng hạn trước ngày 01/01/2027. Việc tuân thủ đầy đủ giúp hạn chế tai nạn lao động và rủi ro bị xử phạt hành chính. NTVLaw hỗ trợ tư vấn pháp lý về an toàn, vệ sinh lao động, hợp đồng lao động, bảo hiểm xã hội và giải quyết tranh chấp lao động cho doanh nghiệp và người lao động. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-30",
    image: "/kien-thuc/thong-tu-27-2026-tt-bnv-cong-viec-nghiem-ngat-an-toan-ve-sinh-lao-dong.jpg",
  },
  {
    id: "109",
    slug: "thong-tu-113-2026-tiep-nhan-hoc-sinh-dau-cap",
    title:
      "Thông tư 113/2026/TT-BGDĐT: Quy chế tiếp nhận học sinh đầu cấp; cấm kiểm tra, tuyển chọn trẻ vào lớp 1; lớp 6 xét tuyển; hiệu lực 06/02/2027",
    excerpt:
      "Bộ Giáo dục và Đào tạo ban hành Thông tư 113/2026/TT-BGDĐT ngày 22/12/2026 về Quy chế tiếp nhận học sinh đầu cấp giáo dục phổ thông, hiệu lực từ 06/02/2027, thay thế Thông tư 30/2024/TT-BGDĐT. Cơ sở giáo dục không được kiểm tra, đánh giá, phân loại hay tuyển chọn trẻ dưới mọi hình thức để tiếp nhận vào lớp 1; lớp 6 thực hiện bằng xét tuyển.",
    content:
      "Bộ Giáo dục và Đào tạo đã ban hành Thông tư số 113/2026/TT-BGDĐT ngày 22/12/2026 ban hành Quy chế tiếp nhận học sinh đầu cấp giáo dục phổ thông. Thông tư có hiệu lực thi hành từ ngày 06/02/2027 và thay thế Thông tư số 30/2024/TT-BGDĐT. Điểm nổi bật là việc chuyển cách tiếp cận từ \"tuyển sinh\" sang \"tiếp nhận học sinh đầu cấp\", lấy quyền được học tập của trẻ em làm trung tâm và giảm áp lực thi cử ở các lớp đầu cấp.\n\n![Học sinh tiểu học ngồi học và vẽ trong lớp học](/kien-thuc/thong-tu-113-2026-tiep-nhan-hoc-sinh-dau-cap-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Tiếp nhận vào lớp 1: cơ sở giáo dục không được kiểm tra, đánh giá, phân loại hoặc tuyển chọn trẻ em dưới bất kỳ hình thức nào để làm căn cứ tiếp nhận vào lớp 1.\n- Tiếp nhận vào lớp 6: thực hiện bằng phương thức xét tuyển, không phân loại hoặc tuyển chọn học sinh; việc tổ chức xét tuyển theo hướng dẫn của Sở Giáo dục và Đào tạo và kế hoạch tiếp nhận đã được cấp có thẩm quyền phê duyệt.\n- Tuyển thẳng vào lớp 10: thu gọn còn 3 nhóm đối tượng, gồm học sinh trường phổ thông dân tộc nội trú cấp trung học cơ sở, học sinh dân tộc thiểu số rất ít người và học sinh khuyết tật.\n- Ưu tiên, khuyến khích: theo thông tin công bố, nhóm đối tượng được cộng điểm ưu tiên và mức điểm cộng được thu gọn (mức cộng ưu tiên cao nhất 1 điểm, tổng điểm khuyến khích không quá 1 điểm); các con số cụ thể cần đối chiếu văn bản gốc.\n- Thi vào lớp 10: năm 2027 vẫn giữ ổn định số môn thi; theo định hướng, từ năm học 2028-2029 kỳ thi được tổ chức với 2 môn Toán và Ngữ văn.\n- Điều khoản chuyển tiếp: trong năm học 2027-2028, việc tuyển thẳng, chế độ ưu tiên và khuyến khích tiếp tục thực hiện theo quy định tại Điều 14 Quy chế ban hành kèm theo Thông tư 30/2024/TT-BGDĐT.\n\n## Đối tượng & phạm vi áp dụng\n\n- Phụ huynh có con chuẩn bị vào lớp 1, lớp 6 — giảm áp lực \"chạy trường\", luyện thi đầu vào; trẻ được tiếp nhận mà không bị kiểm tra, phân loại dưới mọi hình thức.\n- Học sinh cuối cấp trung học cơ sở và gia đình — cần nắm phương thức tuyển thẳng, chế độ ưu tiên và số môn thi vào lớp 10 để chuẩn bị phù hợp.\n- Cơ sở giáo dục phổ thông, Sở Giáo dục và Đào tạo — xây dựng, công bố kế hoạch tiếp nhận học sinh đầu cấp và tổ chức xét tuyển đúng quy chế mới.\n- Lưu ý: các mốc thời gian, tiêu chí và con số cụ thể thực hiện theo Thông tư 113/2026/TT-BGDĐT; cần đối chiếu văn bản gốc trước khi áp dụng.\n\n## Khuyến nghị từ NTVLaw\n\nPhụ huynh nên theo dõi sát kế hoạch tiếp nhận học sinh đầu cấp do Sở Giáo dục và Đào tạo và nhà trường công bố, chuẩn bị hồ sơ theo đúng tuyến, địa bàn cư trú và lưu giữ các giấy tờ về nơi cư trú của trẻ. Với học sinh thuộc diện tuyển thẳng, ưu tiên, cần chuẩn bị đầy đủ giấy tờ chứng minh để được xem xét. NTVLaw hỗ trợ tư vấn pháp lý về thủ tục hành chính, hộ tịch, cư trú và các vấn đề pháp lý liên quan đến quyền lợi của trẻ em và gia đình. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-30",
    image: "/kien-thuc/thong-tu-113-2026-tiep-nhan-hoc-sinh-dau-cap.jpg",
  },
  {
    id: "108",
    slug: "nghi-dinh-168-2026-ho-tro-tai-chinh-khi-sinh-con",
    title:
      "Nghị định 168/2026/NĐ-CP: Hỗ trợ tài chính tối thiểu 2 triệu đồng khi sinh con; miễn phí sàng lọc trước sinh, sơ sinh; chính sách hỗ trợ từ 01/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 168/2026/NĐ-CP ngày 15/5/2026 hướng dẫn Luật Dân số năm 2025 (Luật số 113/2025/QH15). Phụ nữ sinh đủ 2 con trước 35 tuổi, phụ nữ ở địa phương có mức sinh thấp và phụ nữ dân tộc thiểu số rất ít người được hỗ trợ tài chính tối thiểu 2 triệu đồng; sàng lọc bệnh bẩm sinh trước sinh, sơ sinh được hỗ trợ từ ngân sách.",
    content:
      "Chính phủ đã ban hành Nghị định số 168/2026/NĐ-CP ngày 15/5/2026 quy định chi tiết và hướng dẫn thi hành một số điều của Luật Dân số năm 2025 (Luật số 113/2025/QH15). Nghị định có hiệu lực thi hành từ ngày 01/7/2026; riêng chính sách hỗ trợ tài chính khi sinh con đối với một số nhóm đối tượng được áp dụng từ ngày 01/01/2027, phù hợp với lộ trình của Luật Dân số. Đây là bước cụ thể hóa chính sách khuyến khích mỗi cặp vợ chồng sinh đủ hai con và nâng cao chất lượng dân số.\n\n![Bàn tay người phụ nữ mang thai đặt trên bụng bầu](/kien-thuc/nghi-dinh-168-2026-ho-tro-tai-chinh-khi-sinh-con-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Hỗ trợ tài chính tối thiểu 2.000.000 đồng/phụ nữ khi sinh con, áp dụng cho ba nhóm: phụ nữ sinh đủ hai con trước 35 tuổi; phụ nữ cư trú tại tỉnh, thành phố thuộc vùng có mức sinh thấp (dưới mức sinh thay thế); và phụ nữ dân tộc thiểu số rất ít người. Trường hợp một phụ nữ đồng thời thuộc nhiều nhóm thì chỉ được hưởng một mức hỗ trợ.\n- Cơ quan chi trả và thời điểm: Chủ tịch Ủy ban nhân dân cấp xã quyết định việc hỗ trợ dựa trên dữ liệu liên thông từ đăng ký khai sinh, Cơ sở dữ liệu quốc gia về dân cư và ứng dụng VNeID; khoản tiền được chi trả cùng thời điểm đăng ký khai sinh cho con, từ nguồn ngân sách địa phương.\n- Sàng lọc trước sinh: hỗ trợ tầm soát 4 bệnh, tật bẩm sinh gồm hội chứng Down, hội chứng Edwards, hội chứng Patau và bệnh Thalassemia (tan máu bẩm sinh), mức thanh toán tối đa 900.000 đồng/trường hợp.\n- Sàng lọc sơ sinh: hỗ trợ tầm soát 5 bệnh gồm suy giáp trạng bẩm sinh, thiếu men G6PD, tăng sản thượng thận bẩm sinh, khiếm thính bẩm sinh và bệnh tim bẩm sinh nặng, mức thanh toán tối đa 600.000 đồng/trường hợp.\n- Lộ trình gói dịch vụ: từ ngày 01/7/2026 đến 31/12/2026 ưu tiên phụ nữ mang thai, trẻ sơ sinh thuộc hộ nghèo, hộ cận nghèo, đối tượng bảo trợ xã hội, người dân vùng đặc biệt khó khăn, miền núi, biên giới, hải đảo; từ ngày 01/01/2027 áp dụng cho tất cả phụ nữ mang thai và trẻ sơ sinh từ ngân sách nhà nước (cho đến khi các bệnh này được đưa vào danh mục được hưởng bảo hiểm y tế).\n- Nghị định cũng quy định các nội dung được Luật Dân số giao hướng dẫn chi tiết, trong đó có chế độ liên quan đến việc sinh con và thù lao cho cộng tác viên dân số.\n\n## Đối tượng & phạm vi áp dụng\n\n- Phụ nữ trong độ tuổi sinh đẻ và các gia đình chuẩn bị sinh con — người thụ hưởng trực tiếp chính sách hỗ trợ tài chính và các gói dịch vụ sàng lọc, chăm sóc sức khỏe sinh sản.\n- Phụ nữ dân tộc thiểu số rất ít người và phụ nữ ở địa phương có mức sinh thấp — được quan tâm, hỗ trợ theo đặc thù nhằm cải thiện mức sinh và chất lượng dân số.\n- Chính quyền cấp xã, ngành y tế - dân số — tổ chức xác định đối tượng, chi trả hỗ trợ và triển khai các gói dịch vụ sàng lọc trước sinh, sơ sinh.\n- Lưu ý: điều kiện, mức hỗ trợ và trình tự cụ thể thực hiện theo Nghị định 168/2026/NĐ-CP và Luật Dân số năm 2025; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nCác gia đình chuẩn bị sinh con nên tìm hiểu trước điều kiện, hồ sơ và đầu mối tiếp nhận tại Ủy ban nhân dân cấp xã và cơ sở y tế để được hỗ trợ tài chính và tham gia các gói dịch vụ sàng lọc đúng quy định; đồng thời cập nhật, chuẩn hóa thông tin trên Cơ sở dữ liệu quốc gia về dân cư và ứng dụng VNeID để thuận lợi khi xét hỗ trợ. NTVLaw hỗ trợ tư vấn pháp lý về hộ tịch, khai sinh, chính sách dân số, an sinh xã hội và các quyền lợi của phụ nữ, trẻ em. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-30",
    image: "/kien-thuc/nghi-dinh-168-2026-ho-tro-tai-chinh-khi-sinh-con.jpg",
  },
  {
    id: "107",
    slug: "nghi-dinh-252-2026-quan-ly-thue-khai-thue",
    title:
      "Nghị định 252/2026/NĐ-CP: Hướng dẫn Luật Quản lý thuế; làm rõ các trường hợp không phải nộp hồ sơ khai thuế, thời hạn khai bổ sung; hiệu lực 01/07/2026",
    excerpt:
      "Nghị định 252/2026/NĐ-CP ngày 30/6/2026 quy định chi tiết thi hành Luật Quản lý thuế số 108/2025/QH15, hiệu lực từ 01/7/2026, thay thế Nghị định 126/2020/NĐ-CP. Nghị định làm rõ các trường hợp không phải nộp hồ sơ khai thuế, thời hạn khai bổ sung, đẩy mạnh đăng ký và khai thuế điện tử, cùng trách nhiệm kê khai, nộp thuế thay của sàn thương mại điện tử.",
    content:
      "Chính phủ đã ban hành Nghị định số 252/2026/NĐ-CP ngày 30/6/2026 quy định chi tiết thi hành một số điều của Luật Quản lý thuế số 108/2025/QH15. Nghị định gồm 7 chương, 76 điều, có hiệu lực thi hành từ ngày 01/7/2026 và thay thế Nghị định số 126/2020/NĐ-CP cùng các nghị định sửa đổi, bổ sung trước đây. Đây là văn bản nền tảng về quản lý thuế mà doanh nghiệp, hộ kinh doanh và cá nhân cần nắm khi thực hiện nghĩa vụ đăng ký, khai, nộp và hoàn thuế.\n\n![Người làm kế toán sử dụng máy tính cầm tay và laptop để tính toán sổ sách](/kien-thuc/nghi-dinh-252-2026-quan-ly-thue-khai-thue-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Các trường hợp không phải nộp hồ sơ khai thuế (Điều 11): Nghị định liệt kê cụ thể nhiều trường hợp người nộp thuế không phải nộp hồ sơ khai thuế, ví dụ người nộp thuế chỉ có hoạt động, kinh doanh thuộc đối tượng không chịu thuế; người nộp thuế tạm ngừng hoạt động, kinh doanh; hoặc trường hợp cơ quan thuế đã có đủ dữ liệu từ các hệ thống được kết nối để xác định nghĩa vụ thuế.\n- Lưu ý quan trọng: việc không phát sinh số thuế phải nộp trong kỳ không đương nhiên đồng nghĩa với việc được miễn nộp hồ sơ khai thuế; người nộp thuế vẫn phải nộp hồ sơ nếu thuộc diện phải khai theo quy định.\n- Thời hạn khai bổ sung (Điều 12): người nộp thuế được khai bổ sung hồ sơ khai thuế trong thời hạn 5 năm kể từ ngày hết thời hạn nộp hồ sơ của kỳ tính thuế có sai, sót; không được khai bổ sung đối với nội dung đang thuộc phạm vi thanh tra, kiểm tra thuế.\n- Đẩy mạnh giao dịch điện tử: việc đăng ký thuế được thực hiện bằng phương thức điện tử và liên thông với đăng ký kinh doanh; trường hợp tạm ngừng kinh doanh phải thông báo trước ít nhất 1 ngày làm việc.\n- Trách nhiệm của sàn thương mại điện tử: sàn giao dịch thương mại điện tử, nền tảng số có chức năng thanh toán thực hiện khấu trừ, khai và nộp thuế thay cho hộ kinh doanh, cá nhân kinh doanh và cung cấp dữ liệu liên quan cho cơ quan thuế.\n- Công khai thông tin người nộp thuế (Điều 4): quy định rõ hơn các trường hợp bị công khai thông tin như trốn thuế, nợ thuế quá hạn, không chấp hành yêu cầu của cơ quan thuế hoặc không hoạt động tại địa chỉ đã đăng ký.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, tổ chức — cần rà soát quy trình đăng ký, khai, nộp thuế và thời hạn khai bổ sung để tuân thủ đúng quy định, hạn chế rủi ro bị xử phạt.\n- Hộ kinh doanh, cá nhân kinh doanh — lưu ý nghĩa vụ khai thuế, các trường hợp được hoặc không được miễn nộp hồ sơ, và việc sàn thương mại điện tử khấu trừ, nộp thuế thay.\n- Cá nhân có phát sinh nghĩa vụ thuế — nắm rõ thời hạn, phương thức khai, nộp thuế điện tử để thực hiện thuận lợi.\n- Lưu ý: nội dung, số điều và trình tự cụ thể thực hiện theo Nghị định 252/2026/NĐ-CP và Luật Quản lý thuế số 108/2025/QH15; cần đối chiếu văn bản gốc để áp dụng chính xác cho từng trường hợp.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp và hộ kinh doanh nên rà soát lại nghĩa vụ khai thuế theo từng sắc thuế, xác định đúng các kỳ phải nộp hoặc được miễn nộp hồ sơ khai thuế, đồng thời lưu ý thời hạn khai bổ sung 5 năm và việc không được khai bổ sung khi đang bị thanh tra, kiểm tra. Việc chủ động chuẩn hóa dữ liệu và sử dụng giao dịch thuế điện tử sẽ giúp giảm sai sót và rủi ro pháp lý. NTVLaw hỗ trợ tư vấn pháp lý về thuế, quản lý thuế, hóa đơn và tuân thủ cho doanh nghiệp, hộ kinh doanh. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-30",
    image: "/kien-thuc/nghi-dinh-252-2026-quan-ly-thue-khai-thue.jpg",
  },
  {
    id: "106",
    slug: "thong-tu-99-2025-che-do-ke-toan-doanh-nghiep",
    title:
      "Thông tư 99/2025/TT-BTC: Chế độ kế toán doanh nghiệp mới thay Thông tư 200/2014; \"Bảng cân đối kế toán\" đổi thành \"Báo cáo tình hình tài chính\"; áp dụng từ năm tài chính 2026",
    excerpt:
      "Bộ Tài chính ban hành Thông tư 99/2025/TT-BTC ngày 27/10/2025 về chế độ kế toán doanh nghiệp, hiệu lực từ 01/01/2026, áp dụng cho năm tài chính bắt đầu từ hoặc sau ngày 01/01/2026, thay thế Thông tư 200/2014/TT-BTC. \"Bảng cân đối kế toán\" được đổi thành \"Báo cáo tình hình tài chính\"; doanh nghiệp tự xây dựng quy chế quản trị, kiểm soát nội bộ.",
    content:
      "Bộ Tài chính đã ban hành Thông tư số 99/2025/TT-BTC ngày 27/10/2025 hướng dẫn chế độ kế toán doanh nghiệp. Thông tư có hiệu lực thi hành từ ngày 01/01/2026 và áp dụng cho năm tài chính bắt đầu từ hoặc sau ngày 01/01/2026, thay thế Thông tư số 200/2014/TT-BTC (trừ một số nội dung chuyển tiếp) cùng các thông tư sửa đổi, bổ sung liên quan. Khi khóa sổ, lập báo cáo tài chính cho năm 2026 - thực hiện vào đầu năm 2027 - doanh nghiệp cần áp dụng chế độ kế toán mới này.\n\n![Sổ kế toán ghi tay với các cột số liệu tài chính](/kien-thuc/thong-tu-99-2025-che-do-ke-toan-doanh-nghiep-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Đổi tên báo cáo: \"Bảng cân đối kế toán\" được đổi thành \"Báo cáo tình hình tài chính\", cùng với việc điều chỉnh, sắp xếp lại một số chỉ tiêu trên báo cáo.\n- Tăng tính tự chủ, trách nhiệm của doanh nghiệp: doanh nghiệp có trách nhiệm tự xây dựng quy chế quản trị nội bộ và tổ chức kiểm soát nội bộ - nội dung mà Thông tư 200/2014 chưa quy định.\n- Quy chế hạch toán nội bộ thay cho việc xin ý kiến: trước đây, việc sửa đổi, bổ sung chứng từ, tài khoản, sổ kế toán hoặc chỉ tiêu báo cáo tài chính phải được Bộ Tài chính chấp thuận bằng văn bản; nay doanh nghiệp ban hành quy chế hạch toán trong các trường hợp theo quy định.\n- Cập nhật hệ thống tài khoản: bổ sung Tài khoản 215 \"Tài sản sinh học\" (với các tiểu khoản 2151, 2152, 2153); bổ sung tiểu khoản 82112 phản ánh chi phí thuế thu nhập doanh nghiệp bổ sung theo quy định về thuế tối thiểu toàn cầu; đổi tên một số tài khoản (ví dụ Tài khoản 155 từ \"Thành phẩm\" thành \"Sản phẩm\").\n- Hướng dẫn quy đổi báo cáo tài chính bằng ngoại tệ: quy định tỷ giá áp dụng riêng cho từng nhóm khoản mục khi chuyển đổi báo cáo tài chính lập bằng ngoại tệ sang Đồng Việt Nam.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp thuộc mọi lĩnh vực, mọi thành phần kinh tế áp dụng chế độ kế toán doanh nghiệp — cần cập nhật hệ thống tài khoản, biểu mẫu và quy trình lập báo cáo tài chính theo quy định mới.\n- Kế toán trưởng, người làm công tác kế toán, bộ phận tài chính - kế toán — cần nắm các thay đổi để lập, trình bày báo cáo tài chính năm 2026 đúng chuẩn.\n- Chủ doanh nghiệp, ban quản trị — lưu ý trách nhiệm xây dựng quy chế quản trị, kiểm soát nội bộ và quy chế hạch toán.\n- Lưu ý: danh mục tài khoản, biểu mẫu và nội dung chi tiết thực hiện theo Thông tư 99/2025/TT-BTC; một số nội dung của Thông tư 200/2014/TT-BTC vẫn tiếp tục được áp dụng cho đến khi có văn bản thay thế.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên sớm rà soát và cập nhật phần mềm kế toán, hệ thống tài khoản, mẫu báo cáo tài chính, đồng thời xây dựng quy chế quản trị nội bộ, kiểm soát nội bộ và quy chế hạch toán phù hợp với Thông tư 99/2025/TT-BTC trước khi khóa sổ, lập báo cáo tài chính năm 2026. Việc chuẩn bị kỹ giúp hạn chế sai sót và rủi ro khi quyết toán, kiểm toán. NTVLaw hỗ trợ tư vấn pháp lý về kế toán, thuế, quản trị doanh nghiệp và tuân thủ. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-30",
    image: "/kien-thuc/thong-tu-99-2025-che-do-ke-toan-doanh-nghiep.jpg",
  },
  {
    id: "105",
    slug: "du-thao-nghi-dinh-lao-dong-di-lam-viec-nuoc-ngoai",
    title:
      "Dự thảo Nghị định về người lao động Việt Nam đi làm việc ở nước ngoài: số hóa thủ tục, giảm từ 9 còn 7 thủ tục hành chính; dự kiến hiệu lực 01/3/2027",
    excerpt:
      "Dự thảo Nghị định hướng dẫn Luật sửa đổi, bổ sung một số điều của Luật Người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng (Luật số 22/2026/QH16) đang được lấy ý kiến. Dự thảo đề xuất chuyển thủ tục lên môi trường số, giảm điều kiện cơ sở vật chất, cắt giảm thủ tục hành chính từ 9 xuống 7, dự kiến hiệu lực 01/3/2027, thay thế Nghị định 112/2021/NĐ-CP và 372/2025/NĐ-CP.",
    content:
      "Dự thảo Nghị định quy định chi tiết và hướng dẫn thi hành Luật số 22/2026/QH16 sửa đổi, bổ sung một số điều của Luật Người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng hiện đang được lấy ý kiến. Đây mới là dự thảo, chưa phải văn bản có hiệu lực pháp luật. Theo dự thảo, Nghị định dự kiến có hiệu lực từ ngày 01/3/2027 - cùng thời điểm Luật sửa đổi có hiệu lực - và thay thế Nghị định số 112/2021/NĐ-CP, Nghị định số 372/2025/NĐ-CP.\n\n![Người lao động trẻ học nghề sửa chữa thiết bị điện tử trong lớp đào tạo](/kien-thuc/du-thao-nghi-dinh-lao-dong-di-lam-viec-nuoc-ngoai-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Số hóa thủ tục: các thủ tục, thông báo, báo cáo được thực hiện trực tuyến trên Cổng Dịch vụ công quốc gia; Giấy phép hoạt động dịch vụ có bản điện tử được ký số.\n- Điều kiện cơ sở vật chất: đề xuất giảm 50% quy mô tối thiểu của cơ sở vật chất phục vụ giáo dục định hướng, đồng thời quy định rõ tiêu chí về số nhân viên nghiệp vụ và nâng tiêu chuẩn cơ sở vật chất tính trên mỗi học viên.\n- Thời gian và chi phí: rút ngắn thời hạn giải quyết thủ tục; không thu lệ phí khi điều chỉnh, cấp lại hoặc cấp đổi Giấy phép.\n- Xử lý doanh nghiệp chưa đủ điều kiện: cho phép doanh nghiệp có thời hạn hoàn thiện điều kiện trong 10 ngày làm việc; thu hồi Giấy phép khi phát hiện vi phạm qua thanh tra, kiểm tra.\n- Phối hợp kiểm tra: thiết lập cơ chế phối hợp kiểm tra, xác minh điều kiện thực tế giữa Bộ Nội vụ và Sở Nội vụ.\n- Điều kiện theo thị trường, ngành nghề: áp dụng thống nhất cơ chế thông báo đáp ứng điều kiện cho mọi thị trường, ngành, nghề, công việc có điều kiện; Bộ Nội vụ công bố và cập nhật.\n- Tiền ký quỹ và trách nhiệm: quy định đầy đủ việc xử lý tiền ký quỹ khi doanh nghiệp giải thể, phá sản, bị thu hồi hoặc nộp lại Giấy phép; cụ thể hóa trách nhiệm của các bộ, ngành và Ủy ban nhân dân các cấp theo mô hình chính quyền địa phương hai cấp. Dự thảo cũng đề xuất giảm số thủ tục hành chính từ 9 xuống còn 7.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp dịch vụ đưa người lao động Việt Nam đi làm việc ở nước ngoài — cần theo dõi điều kiện hoạt động, thủ tục cấp phép và nghĩa vụ ký quỹ dự kiến thay đổi để chuẩn bị tuân thủ.\n- Người lao động có nguyện vọng đi làm việc ở nước ngoài — được hưởng thủ tục thuận tiện hơn, chi phí hợp lý hơn và sự bảo vệ rõ ràng hơn về quyền lợi.\n- Cơ quan quản lý nhà nước (Bộ Nội vụ, Sở Nội vụ) — thực hiện cấp phép, kiểm tra, giám sát theo cơ chế mới.\n- Lưu ý: đây là dự thảo, nội dung có thể được chỉnh sửa trước khi ban hành; tổ chức, cá nhân quan tâm có thể nghiên cứu và góp ý theo quy định.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp dịch vụ đưa lao động đi làm việc ở nước ngoài nên chủ động rà soát điều kiện hoạt động, cơ sở vật chất giáo dục định hướng và phương án ký quỹ để sẵn sàng đáp ứng khi Nghị định được ban hành; đồng thời theo dõi dự thảo và tham gia góp ý nếu có vướng mắc. Người lao động cần tìm hiểu kỹ và chỉ giao dịch với doanh nghiệp có Giấy phép hợp lệ để tránh rủi ro. NTVLaw hỗ trợ tư vấn pháp lý về lao động, giấy phép, hợp đồng và tuân thủ cho doanh nghiệp và người lao động. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-30",
    image: "/kien-thuc/du-thao-nghi-dinh-lao-dong-di-lam-viec-nuoc-ngoai.jpg",
  },
  {
    id: "104",
    slug: "nghi-dinh-430-2026-co-so-du-lieu-quoc-gia-an-sinh-xa-hoi",
    title:
      "Nghị định 430/2026/NĐ-CP: Cơ sở dữ liệu quốc gia về an sinh xã hội; hình thành hồ sơ an sinh số, người dân không phải cung cấp lại thông tin đã có; hiệu lực 20/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 430/2026/NĐ-CP về Cơ sở dữ liệu quốc gia về an sinh xã hội, hiệu lực từ 20/01/2027, do Bộ Nội vụ quản lý. Cơ sở dữ liệu bao quát việc làm, bảo hiểm xã hội, bảo hiểm y tế, trợ giúp xã hội, ưu đãi người có công...; dữ liệu được thu thập, khai báo một lần và cơ quan nhà nước không yêu cầu người dân cung cấp lại thông tin đã có.",
    content:
      "Chính phủ đã ban hành Nghị định số 430/2026/NĐ-CP quy định về Cơ sở dữ liệu quốc gia về an sinh xã hội. Nghị định có hiệu lực thi hành từ ngày 20/01/2027. Bộ Nội vụ là cơ quan chịu trách nhiệm trước Chính phủ về việc xây dựng, cập nhật, quản lý, duy trì và bảo đảm khai thác, sử dụng cơ sở dữ liệu. Đây là bước đi quan trọng nhằm hình thành hồ sơ an sinh xã hội số cho mỗi người dân, cắt giảm giấy tờ và minh bạch hóa việc thực hiện các chính sách an sinh.\n\n![Hệ thống máy chủ lưu trữ dữ liệu trong một trung tâm dữ liệu](/kien-thuc/nghi-dinh-430-2026-co-so-du-lieu-quoc-gia-an-sinh-xa-hoi-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Phạm vi lĩnh vực an sinh được số hóa: cơ sở dữ liệu tập hợp thông tin về việc làm, thu nhập và giảm nghèo; bảo hiểm xã hội, bảo hiểm y tế, bảo hiểm thất nghiệp; trợ giúp xã hội; ưu đãi người có công với cách mạng; bảo đảm mức tối thiểu các dịch vụ xã hội cơ bản (giáo dục, y tế, nhà ở, nước sạch, thông tin) và các chế độ, chính sách hỗ trợ khác theo quy định.\n- Nguyên tắc thu thập, khai báo một lần (khoản 5 Điều 4): thông tin phải được thu thập, khai báo một lần và được cập nhật kịp thời; cơ quan nhà nước sử dụng dữ liệu sẵn có đủ điều kiện chia sẻ và không yêu cầu tổ chức, cá nhân cung cấp lại thông tin đã có, trừ trường hợp thông tin thay đổi, chưa đầy đủ, chưa chính xác hoặc trường hợp khác theo pháp luật.\n- Hồ sơ an sinh xã hội số (khoản 4 Điều 4): dữ liệu định danh được dùng để xác định đối tượng hưởng chính sách và liên kết thông tin của từng đối tượng trong hồ sơ an sinh xã hội số.\n- Ba nhóm dữ liệu: dữ liệu chủ (thông tin về quan hệ hưởng chính sách của cá nhân, hộ gia đình gồm đối tượng, chính sách, căn cứ, mức hưởng, thời gian và tình trạng hưởng); dữ liệu tham chiếu (bản sao dữ liệu chủ từ cơ sở dữ liệu khác được khai thác theo pháp luật); và dữ liệu khác (nghiệp vụ thực hiện, chi trả, hỗ trợ; tài liệu xác minh; dữ liệu đặc tả, lịch sử xử lý và kết quả tổng hợp, phân tích).\n- Kết nối, chia sẻ dữ liệu: cơ sở dữ liệu được kết nối, chia sẻ với Cơ sở dữ liệu quốc gia về dân cư, Hệ thống định danh và xác thực điện tử cùng các nguồn hợp pháp khác; người dân, tổ chức có thể cung cấp thông tin, tài liệu qua Cổng thông tin về an sinh xã hội và ứng dụng VNeID.\n- Khai thác không phụ thuộc địa giới hành chính: việc khai thác được thực hiện trực tuyến, đúng mục đích, thẩm quyền, phạm vi và đối tượng; công dân Việt Nam ở nước ngoài được khai thác thông tin về chính mình theo pháp luật; cách tiếp cận dữ liệu phải thuận tiện cho người cao tuổi, người khuyết tật và người yếu thế.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân thuộc diện hưởng chính sách an sinh xã hội — được giảm giấy tờ phải nộp nhờ nguyên tắc khai báo một lần, đồng thời có thể tra cứu, đối chiếu thông tin của mình và kiến nghị điều chỉnh khi phát hiện sai lệch.\n- Người thuộc hộ nghèo, hộ cận nghèo, người có công, người hưởng chế độ bảo hiểm và trợ giúp xã hội — việc liên thông dữ liệu giúp xác định đúng đối tượng, hạn chế trùng lắp hoặc bỏ sót khi thụ hưởng chính sách.\n- Bộ Nội vụ, các bộ, cơ quan ngang bộ và Ủy ban nhân dân cấp tỉnh — chịu trách nhiệm về tính hợp pháp, chính xác, đầy đủ, kịp thời của dữ liệu do mình tạo lập, cập nhật, cung cấp và tổ chức kết nối dữ liệu thuộc phạm vi quản lý.\n- Lưu ý: việc khai thác, sử dụng dữ liệu phải tuân thủ quy định về an ninh mạng, an ninh dữ liệu, bảo vệ dữ liệu cá nhân và bí mật nhà nước; nội dung, trình tự cụ thể thực hiện theo Nghị định 430/2026/NĐ-CP, cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nNgười dân nên cập nhật, chuẩn hóa thông tin cá nhân trên Cơ sở dữ liệu quốc gia về dân cư và ứng dụng VNeID để được liên kết chính xác vào hồ sơ an sinh xã hội số, qua đó thuận lợi khi hưởng các chính sách bảo hiểm, trợ giúp xã hội. Khi phát hiện thông tin sai lệch, cần kịp thời kiến nghị điều chỉnh tại nguồn dữ liệu để bảo đảm quyền lợi. NTVLaw hỗ trợ tư vấn pháp lý về bảo hiểm xã hội, chính sách an sinh xã hội, bảo vệ dữ liệu cá nhân và thủ tục hành chính cho người dân, doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-29",
    image: "/kien-thuc/nghi-dinh-430-2026-co-so-du-lieu-quoc-gia-an-sinh-xa-hoi.jpg",
  },
  {
    id: "103",
    slug: "thong-tu-63-2026-cam-nhap-khau-san-pham-cong-nghe-so-da-qua-su-dung",
    title:
      "Thông tư 63/2026/TT-BKHCN: Danh mục sản phẩm công nghệ số đã qua sử dụng cấm nhập khẩu từ 01/01/2027; điện thoại, máy tính, máy ảnh cũ bị cấm nhập",
    excerpt:
      "Bộ Khoa học và Công nghệ ban hành Thông tư 63/2026/TT-BKHCN kèm Danh mục sản phẩm công nghệ số đã qua sử dụng cấm nhập khẩu (có mã HS), hiệu lực từ 01/01/2027, thay thế Thông tư 11/2018/TT-BTTTT. Thông tư chỉ điều chỉnh hoạt động nhập khẩu, không cấm mua bán, sử dụng thiết bị cũ đang lưu hành hợp pháp trong nước.",
    content:
      "Bộ Khoa học và Công nghệ đã ban hành Thông tư số 63/2026/TT-BKHCN ngày 27/10/2026, ban hành Danh mục sản phẩm công nghệ số đã qua sử dụng cấm nhập khẩu kèm mã số HS. Thông tư có hiệu lực thi hành từ ngày 01/01/2027 và thay thế Thông tư số 11/2018/TT-BTTTT. Một điểm cần nhấn mạnh: Thông tư chỉ điều chỉnh hoạt động nhập khẩu; việc mua bán, sử dụng thiết bị đã qua sử dụng đang lưu hành hợp pháp trong nước không thuộc phạm vi điều chỉnh.\n\n![Bảng mạch điện tử của các thiết bị cũ đã qua sử dụng chờ xử lý](/kien-thuc/thong-tu-63-2026-cam-nhap-khau-san-pham-cong-nghe-so-da-qua-su-dung-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Các nhóm sản phẩm bị cấm nhập khẩu (đã qua sử dụng): máy tính và thiết bị xử lý dữ liệu tự động (nhóm HS 8470, 8471) cùng các bộ phận chức năng; điện thoại và thiết bị truyền, nhận dữ liệu (nhóm HS 8517), gồm điện thoại thông minh, điện thoại di động hoặc không dây khác; thiết bị âm thanh như micro, loa, tai nghe, thiết bị khuếch đại âm thanh; máy ảnh kỹ thuật số, máy quay phim, camera; thiết bị thu phát sóng vô tuyến, ra đa, dẫn đường, điều khiển từ xa; màn hình, máy chiếu, thiết bị thu hình và một số thiết bị điện tử khác theo mã HS tương ứng.\n- Linh kiện và hàng tân trang cũng bị cấm: bộ phận, phụ kiện, cụm linh kiện và linh kiện điện tử đã qua sử dụng của sản phẩm thuộc danh mục, cũng như sản phẩm công nghệ số tân trang có mã HS thuộc danh mục, đều thuộc diện cấm nhập khẩu.\n- Quy tắc áp dụng mã HS: nếu danh mục quy định ở cấp nhóm 4 chữ số hoặc phân nhóm 6 chữ số thì quy định áp dụng cho mọi mã HS 8 chữ số thuộc nhóm đó; nếu chỉ ghi mã 8 chữ số thì chỉ áp dụng cho đúng mã đó. Mã HS được xác định theo Danh mục hàng hóa xuất khẩu, nhập khẩu Việt Nam; khi mã HS không thống nhất thì xử lý theo pháp luật hải quan.\n- Các trường hợp loại trừ: máy in và máy photocopy kỹ thuật số đa màu đã qua sử dụng được loại trừ khỏi danh mục; dây chuyền, máy móc, thiết bị, công cụ đã qua sử dụng được nhập khẩu nếu đáp ứng tiêu chí theo pháp luật về công nghiệp công nghệ số và phục vụ trực tiếp dự án sản xuất, đóng gói, kiểm thử vi mạch bán dẫn, hoặc đào tạo, nghiên cứu, phát triển sản phẩm, dịch vụ công nghệ số.\n- Chuyển tiếp: hàng hóa đã được cơ quan có thẩm quyền cho phép nhập khẩu trước ngày 01/01/2027 tiếp tục được nhập khẩu theo nội dung và trong thời hạn hiệu lực của văn bản cho phép.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp nhập khẩu, phân phối thiết bị điện tử, công nghệ thông tin — cần rà soát danh mục và mã HS hàng hóa, điều chỉnh kế hoạch nhập khẩu để tránh vi phạm quy định cấm nhập khẩu hàng đã qua sử dụng từ ngày 01/01/2027.\n- Hộ kinh doanh, cửa hàng kinh doanh điện thoại, máy tính cũ — việc mua bán, sử dụng thiết bị cũ trong nước không bị cấm, nhưng không được nhập khẩu các sản phẩm thuộc danh mục; cần lưu ý nguồn gốc hàng hóa để bảo đảm hợp pháp.\n- Doanh nghiệp sản xuất, nghiên cứu công nghệ số, vi mạch bán dẫn — có thể nhập khẩu dây chuyền, máy móc, thiết bị đã qua sử dụng phục vụ dự án nếu đáp ứng điều kiện theo pháp luật về công nghiệp công nghệ số.\n- Lưu ý: danh mục chi tiết các nhóm sản phẩm và mã HS kèm theo Thông tư 63/2026/TT-BKHCN; doanh nghiệp cần đối chiếu văn bản gốc và pháp luật hải quan trước khi thực hiện.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp có hoạt động nhập khẩu thiết bị công nghệ nên sớm đối chiếu mã HS của từng mặt hàng với danh mục cấm, rà soát các hợp đồng và đơn hàng dự kiến thông quan sau ngày 01/01/2027, đồng thời chuẩn bị hồ sơ chứng minh điều kiện nếu thuộc trường hợp được nhập khẩu dây chuyền, máy móc đã qua sử dụng. Việc xác định sai mã HS hoặc nhập khẩu hàng thuộc danh mục cấm có thể dẫn đến bị xử phạt, buộc tái xuất hoặc tiêu hủy. NTVLaw hỗ trợ tư vấn pháp lý về xuất nhập khẩu, hải quan, điều kiện kinh doanh và tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-29",
    image: "/kien-thuc/thong-tu-63-2026-cam-nhap-khau-san-pham-cong-nghe-so-da-qua-su-dung.jpg",
  },
  {
    id: "102",
    slug: "nghi-dinh-415-2026-xu-phat-vi-pham-hanh-chinh-khoa-hoc-cong-nghe",
    title:
      "Nghị định 415/2026/NĐ-CP: Xử phạt vi phạm hành chính trong lĩnh vực khoa học, công nghệ và chuyển giao công nghệ; phạt đến 100 triệu đồng với tổ chức; hiệu lực 05/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 415/2026/NĐ-CP ngày 19/11/2026 (5 chương, 60 điều) quy định xử phạt vi phạm hành chính trong lĩnh vực khoa học, công nghệ, đổi mới sáng tạo và chuyển giao công nghệ, hiệu lực từ 05/01/2027. Mức phạt tiền tối đa là 50 triệu đồng với cá nhân và 100 triệu đồng với tổ chức; thay thế Nghị định 51/2019/NĐ-CP.",
    content:
      "Chính phủ đã ban hành Nghị định số 415/2026/NĐ-CP ngày 19/11/2026 quy định xử phạt vi phạm hành chính trong lĩnh vực khoa học, công nghệ và chuyển giao công nghệ. Nghị định gồm 5 chương, 60 điều, có hiệu lực thi hành từ ngày 05/01/2027. Từ thời điểm này, Nghị định số 51/2019/NĐ-CP và Điều 3 Nghị định số 126/2021/NĐ-CP hết hiệu lực thi hành.\n\n![Bảng mạch điện tử và linh kiện công nghệ trên bàn làm việc](/kien-thuc/nghi-dinh-415-2026-xu-phat-vi-pham-hanh-chinh-khoa-hoc-cong-nghe-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Mức phạt tiền tối đa: đối với cá nhân là 50 triệu đồng, đối với tổ chức là 100 triệu đồng. Các mức phạt quy định tại Chương II và Chương III được áp dụng cho tổ chức; cá nhân thực hiện cùng hành vi bị phạt bằng một nửa mức phạt của tổ chức. Hình thức xử phạt chính gồm cảnh cáo và phạt tiền; hình thức bổ sung gồm tịch thu tang vật, phương tiện vi phạm.\n- Vi phạm trong hoạt động khoa học, công nghệ, đổi mới sáng tạo (Điều 10, mức phạt với tổ chức): cản trở, gây khó khăn cho hoạt động khoa học, công nghệ, đổi mới sáng tạo hoặc không giải trình kết quả nghiên cứu khi có yêu cầu bị phạt 5–10 triệu đồng; áp dụng trái quy định làm hạn chế quyền tự chủ hoặc can thiệp trái pháp luật vào kiểm tra, giám sát, thẩm định bị phạt 30–40 triệu đồng; chiếm đoạt hoặc sử dụng trái pháp luật kết quả nghiên cứu của người khác (chưa đến mức truy cứu trách nhiệm hình sự) bị phạt 50–70 triệu đồng.\n- Vi phạm về chuyển giao công nghệ (Chương III): nộp hồ sơ đăng ký chuyển giao công nghệ quá hạn hoặc không lưu hồ sơ liên quan bị phạt 5–10 triệu đồng (Điều 44); chuyển giao không đúng nội dung giấy chứng nhận đăng ký, tẩy xóa, sửa chữa làm sai lệch giấy chứng nhận, khai báo sai sự thật hoặc dùng hồ sơ giả để được cấp giấy chứng nhận bị phạt 50–70 triệu đồng.\n- Vi phạm liên quan đến công nghệ hạn chế, công nghệ cấm chuyển giao: chuyển giao công nghệ hạn chế khi chưa có Giấy phép hoặc giấy phép đã bị hủy hiệu lực bị phạt 70–100 triệu đồng (Điều 45); môi giới, tư vấn, xúc tiến, quảng cáo, chào bán công nghệ thuộc danh mục cấm chuyển giao nhằm chuyển giao bị phạt 50–70 triệu đồng (Điều 46); tổ chức, điều hành hoặc thực hiện chuyển giao công nghệ cấm bị phạt 70–100 triệu đồng.\n- Biện pháp khắc phục hậu quả: buộc ngừng sử dụng công nghệ, dây chuyền, máy móc, thiết bị, hồ sơ, tài liệu, dữ liệu không đáp ứng điều kiện hoặc sử dụng trái quy định; buộc cải chính thông tin sai sự thật; buộc nộp lại số lợi bất hợp pháp thu được.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, tổ chức khoa học và công nghệ, tổ chức có hoạt động chuyển giao công nghệ — cần rà soát quy trình đăng ký, hợp đồng chuyển giao công nghệ, việc lưu trữ hồ sơ và điều kiện giấy phép để tránh bị xử phạt từ ngày 05/01/2027.\n- Doanh nghiệp nhập khẩu, tiếp nhận, ứng dụng công nghệ — cần kiểm tra công nghệ có thuộc danh mục hạn chế, cấm chuyển giao hay không và bảo đảm thực hiện đúng nội dung đã được cấp phép, đăng ký.\n- Tổ chức, cá nhân sử dụng kinh phí thực hiện nhiệm vụ khoa học, công nghệ — chịu sự điều chỉnh về trách nhiệm giải trình kết quả nghiên cứu và tuân thủ quy định quản lý.\n- Lưu ý: hành vi vi phạm, mức phạt và biện pháp khắc phục cụ thể thực hiện theo Nghị định 415/2026/NĐ-CP; cần đối chiếu văn bản gốc để áp dụng chính xác cho từng trường hợp.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp và tổ chức khoa học, công nghệ nên chủ động rà soát hồ sơ, hợp đồng chuyển giao công nghệ và tình trạng giấy phép, bảo đảm đăng ký đúng hạn và thực hiện đúng nội dung được cấp phép để hạn chế rủi ro bị xử phạt, tịch thu hoặc buộc nộp lại lợi bất hợp pháp. Khi tiếp nhận công nghệ, cần thẩm định kỹ công nghệ có thuộc danh mục hạn chế, cấm chuyển giao hay không. NTVLaw hỗ trợ tư vấn pháp lý về sở hữu trí tuệ, chuyển giao công nghệ, hợp đồng và tuân thủ pháp luật cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-29",
    image: "/kien-thuc/nghi-dinh-415-2026-xu-phat-vi-pham-hanh-chinh-khoa-hoc-cong-nghe.jpg",
  },
  {
    id: "101",
    slug: "luat-ngan-sach-nha-nuoc-2026-59-2026-qh16",
    title:
      "Luật Ngân sách nhà nước năm 2026 (Luật số 59/2026/QH16): Hợp nhất ngân sách và đầu tư công, tăng phân cấp cho địa phương; hiệu lực 01/01/2027",
    excerpt:
      "Quốc hội thông qua Luật Ngân sách nhà nước số 59/2026/QH16 ngày 21/11/2026 (11 chương, 103 điều), hiệu lực từ 01/01/2027 và áp dụng từ năm ngân sách 2027. Luật hợp nhất Luật Ngân sách nhà nước và Luật Đầu tư công, cắt giảm 79 điều, tăng phân cấp cho địa phương và đẩy mạnh công khai, giám sát.",
    content:
      "Quốc hội đã thông qua Luật Ngân sách nhà nước số 59/2026/QH16 ngày 21/11/2026. Luật gồm 11 chương, 103 điều, có hiệu lực thi hành từ ngày 01/01/2027 và áp dụng từ năm ngân sách 2027. Một số quy định về giao, phân bổ dự toán năm 2027 và dự án đầu tư công khẩn cấp được áp dụng từ ngày 21/11/2026. Luật hợp nhất Luật Ngân sách nhà nước và Luật Đầu tư công, cắt giảm 79 điều so với hai luật hiện hành, hướng tới quản lý tài chính công thống nhất, minh bạch hơn.\n\n![Các đồng xu xếp theo chiều tăng dần tượng trưng cho tăng trưởng tài chính](/kien-thuc/luat-ngan-sach-nha-nuoc-2026-59-2026-qh16-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Hợp nhất ngân sách và đầu tư công: lần đầu quy định chung về ngân sách nhà nước và đầu tư công trong một đạo luật. Kế hoạch tài chính 5 năm thay thế kế hoạch đầu tư công trung hạn; dự toán chi đầu tư công hằng năm được quyết định trong dự toán ngân sách nhà nước.\n- Tăng phân cấp cho chính quyền địa phương: Hội đồng nhân dân cấp tỉnh quyết định việc phân cấp nguồn thu, nhiệm vụ chi giữa cấp tỉnh và cấp xã. Chủ tịch Ủy ban nhân dân cấp xã được quyết định chủ trương đầu tư đối với dự án nhóm B thuộc thẩm quyền, phù hợp với mô hình chính quyền địa phương hai cấp.\n- Phân chia nguồn thu: thuế giá trị gia tăng thuộc diện phân chia (sau khi hoàn thuế) theo tỷ lệ ngân sách trung ương 70%, ngân sách địa phương 30%. Tiền sử dụng đất, tiền thuê đất có tỷ lệ phân chia riêng tùy theo địa phương có nhận bổ sung cân đối hay không.\n- Siết thời gian bố trí vốn và chuyển nguồn: thời gian bố trí vốn thực hiện dự án tối đa là 6 năm đối với dự án nhóm A, 4 năm với dự án nhóm B và 3 năm với dự án nhóm C. Luật thu hẹp các trường hợp chuyển nguồn ngân sách, tăng yêu cầu công khai và giám sát.\n- Hướng tới chủ động và kỷ luật tài khóa: việc hợp nhất quy định và tăng phân cấp đi kèm trách nhiệm giải trình, công khai minh bạch nhằm nâng cao hiệu quả sử dụng ngân sách và vốn đầu tư công.\n\n## Đối tượng & phạm vi áp dụng\n\n- Chính quyền địa phương các cấp, đặc biệt cấp xã — được giao thêm thẩm quyền về phân cấp nguồn thu, nhiệm vụ chi và quyết định chủ trương đầu tư dự án nhóm B, đồng thời phải chuẩn bị năng lực quản lý ngân sách, đầu tư công theo quy định mới.\n- Doanh nghiệp tham gia dự án đầu tư công, nhà thầu, đơn vị sử dụng ngân sách — cần nắm rõ quy định về kế hoạch tài chính 5 năm, thời gian bố trí vốn và kỷ luật giải ngân để chủ động trong hợp đồng và tiến độ.\n- Người dân — thụ hưởng gián tiếp qua việc phân bổ, sử dụng ngân sách minh bạch, hiệu quả hơn và qua các dịch vụ công, dự án hạ tầng tại địa phương.\n- Lưu ý: nội dung, trình tự, thẩm quyền cụ thể thực hiện theo Luật Ngân sách nhà nước số 59/2026/QH16 và các văn bản hướng dẫn; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp hoạt động trong lĩnh vực đầu tư công, xây dựng, cung cấp hàng hóa, dịch vụ cho khu vực công nên cập nhật quy định mới về kế hoạch tài chính, phân cấp thẩm quyền và thời gian bố trí vốn để chuẩn bị hồ sơ, hợp đồng và kế hoạch dòng tiền phù hợp. Các đơn vị sử dụng ngân sách cần rà soát quy trình nội bộ nhằm bảo đảm kỷ luật tài khóa, giải ngân đúng hạn và công khai, minh bạch. NTVLaw hỗ trợ tư vấn pháp lý về đầu tư, đấu thầu, hợp đồng với khu vực công và tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-29",
    image: "/kien-thuc/luat-ngan-sach-nha-nuoc-2026-59-2026-qh16.jpg",
  },
  {
    id: "100",
    slug: "nghi-dinh-414-2026-tin-nguong-ton-giao",
    title:
      "Nghị định 414/2026/NĐ-CP: Quy định chi tiết Luật Tín ngưỡng, tôn giáo; lần đầu quản lý hoạt động tín ngưỡng, tôn giáo trên không gian mạng; hiệu lực 01/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 414/2026/NĐ-CP quy định chi tiết và biện pháp thi hành Luật Tín ngưỡng, tôn giáo, hiệu lực từ 01/01/2027. Nghị định lần đầu quy định điều kiện, trách nhiệm khi thực hiện hoạt động tín ngưỡng, tôn giáo trên không gian mạng, cùng thủ tục đăng ký sinh hoạt tôn giáo tập trung, công nhận tổ chức tôn giáo và hoạt động có yếu tố nước ngoài.",
    content:
      "Chính phủ đã ban hành Nghị định số 414/2026/NĐ-CP quy định chi tiết một số điều và biện pháp thi hành Luật Tín ngưỡng, tôn giáo. Nghị định có hiệu lực thi hành từ ngày 01/01/2027, cùng thời điểm với Luật Tín ngưỡng, tôn giáo năm 2026 (được Quốc hội thông qua ngày 23/4/2026) và thay thế các nghị định hướng dẫn trước đây. Văn bản bổ sung nhiều quy định mới, trong đó đáng chú ý là lần đầu tiên quản lý hoạt động tín ngưỡng, tôn giáo trên không gian mạng.\n\n![Những nén hương đang cháy trong lư hương tại một ngôi chùa](/kien-thuc/nghi-dinh-414-2026-tin-nguong-ton-giao-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Hoạt động tín ngưỡng, tôn giáo trên không gian mạng: Nghị định quy định điều kiện và trách nhiệm của tổ chức, cá nhân khi thực hiện hoạt động tín ngưỡng, tôn giáo trên không gian mạng, trong đó có yêu cầu thông báo hoặc đăng ký với cơ quan nhà nước có thẩm quyền theo quy định.\n- Trách nhiệm của tổ chức, doanh nghiệp cung cấp dịch vụ trên không gian mạng (Điều 8): các tổ chức, doanh nghiệp cung cấp dịch vụ phải thực hiện một số trách nhiệm, trong đó có việc ngăn chặn, gỡ bỏ hoặc không cho truy cập nội dung vi phạm khi có yêu cầu của cơ quan có thẩm quyền.\n- Đăng ký sinh hoạt tôn giáo tập trung: Nghị định hướng dẫn trình tự, thủ tục, hồ sơ đăng ký sinh hoạt tôn giáo tập trung của nhóm người có cùng niềm tin tôn giáo.\n- Công nhận, đăng ký thay đổi và giải thể tổ chức tôn giáo: Nghị định quy định cụ thể việc công nhận tổ chức tôn giáo, đăng ký sửa đổi hiến chương và giải thể tổ chức tôn giáo. Đối với chương trình đào tạo tôn giáo, Điều 49 yêu cầu xác định rõ trình độ đào tạo, mục tiêu, yêu cầu đầu vào và chuẩn đầu ra.\n- Hoạt động tôn giáo có yếu tố nước ngoài: Nghị định hướng dẫn trình tự, thủ tục đối với các hoạt động tôn giáo có yếu tố nước ngoài, phù hợp với nguyên tắc tôn trọng quyền tự do tín ngưỡng, tôn giáo và bảo đảm quản lý nhà nước.\n\n## Đối tượng & phạm vi áp dụng\n\n- Tổ chức tôn giáo, tổ chức tôn giáo trực thuộc, cơ sở đào tạo tôn giáo — cần nắm rõ quy định mới về công nhận, đăng ký thay đổi, chương trình đào tạo và các thủ tục hành chính để thực hiện đúng từ ngày 01/01/2027.\n- Người dân, chức sắc, chức việc, nhà tu hành và nhóm sinh hoạt tôn giáo tập trung — được bảo đảm quyền tự do tín ngưỡng, tôn giáo, đồng thời lưu ý các điều kiện khi thực hiện hoạt động trên không gian mạng.\n- Tổ chức, doanh nghiệp cung cấp dịch vụ trên không gian mạng — chịu trách nhiệm phối hợp ngăn chặn, xử lý nội dung vi phạm theo yêu cầu của cơ quan có thẩm quyền.\n- Lưu ý: điều kiện, hồ sơ, trình tự, thủ tục cụ thể thực hiện theo Luật Tín ngưỡng, tôn giáo năm 2026 và Nghị định 414/2026/NĐ-CP; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nTổ chức tôn giáo và cơ sở đào tạo tôn giáo nên rà soát hiến chương, chương trình đào tạo và các thủ tục đã thực hiện để bảo đảm phù hợp với quy định mới, đồng thời lưu ý các điều kiện khi tổ chức hoạt động, sinh hoạt tôn giáo trên không gian mạng. Người dân khi tham gia sinh hoạt tôn giáo tập trung hoặc hoạt động có yếu tố nước ngoài nên tìm hiểu kỹ trình tự, thủ tục để thực hiện đúng pháp luật. NTVLaw hỗ trợ tư vấn pháp lý về thủ tục hành chính, hoạt động của tổ chức và các vấn đề pháp lý liên quan. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-29",
    image: "/kien-thuc/nghi-dinh-414-2026-tin-nguong-ton-giao.jpg",
  },
  {
    id: "99",
    slug: "nghi-dinh-448-2026-uu-dai-thue-nhap-khau-linh-kien-xe-may-dien",
    title:
      "Nghị định 448/2026/NĐ-CP: Ưu đãi thuế nhập khẩu 0% với linh kiện sản xuất, lắp ráp xe máy điện xuất khẩu; hiệu lực 01/02/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 448/2026/NĐ-CP bổ sung Điều 8a Nghị định 26/2023/NĐ-CP, áp dụng thuế nhập khẩu ưu đãi 0% đối với linh kiện nhập khẩu để sản xuất, lắp ráp xe mô tô, xe gắn máy điện chạy pin xuất khẩu, hiệu lực từ 01/02/2027 và áp dụng đến hết 31/12/2029. Ưu đãi được thực hiện sau khi xe xuất khẩu, hoàn thuế trong 40 ngày.",
    content:
      "Chính phủ đã ban hành Nghị định số 448/2026/NĐ-CP bổ sung Điều 8a vào Nghị định số 26/2023/NĐ-CP về Biểu thuế xuất khẩu, Biểu thuế nhập khẩu ưu đãi, danh mục hàng hóa và mức thuế, quy định thuế suất thuế nhập khẩu ưu đãi đối với linh kiện nhập khẩu để sản xuất, lắp ráp xe mô tô, xe gắn máy điện chạy pin xuất khẩu. Nghị định có hiệu lực thi hành từ ngày 01/02/2027; chương trình ưu đãi thuế đối với xe mô tô, xe gắn máy điện chạy pin xuất khẩu được áp dụng đến hết ngày 31/12/2029.\n\n![Công nhân làm việc trên dây chuyền sản xuất, lắp ráp trong nhà máy](/kien-thuc/nghi-dinh-448-2026-uu-dai-thue-nhap-khau-linh-kien-xe-may-dien-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Thuế suất nhập khẩu 0%: linh kiện nhập khẩu để sản xuất, lắp ráp xe mô tô, xe gắn máy điện chạy pin xuất khẩu được áp dụng mức thuế suất thuế nhập khẩu ưu đãi 0%. Theo thông tin công bố, chính sách áp dụng cho 38 nhóm linh kiện; trước đây các nhóm này chịu thuế nhập khẩu từ 0% đến 35%.\n- Phân loại, quản lý theo Nhóm 98.53: linh kiện được hưởng ưu đãi phải thuộc Nhóm 98.53, phù hợp với hồ sơ kiểu loại xe và định mức sử dụng linh kiện cho một xe, do doanh nghiệp trực tiếp nhập khẩu hoặc ủy thác, ủy quyền nhập khẩu.\n- Ưu đãi áp dụng sau khi xe được xuất khẩu: doanh nghiệp nộp hồ sơ đề nghị áp dụng thuế suất 0% cho cơ quan hải quan sau khi xe hoàn thành sản xuất, lắp ráp và được xuất khẩu; khoản thuế đã nộp thừa được hoàn trong thời hạn 40 ngày kể từ khi cơ quan hải quan nhận đủ hồ sơ hợp lệ.\n- Điều kiện về thời gian: xe phải được hoàn thành sản xuất, lắp ráp và xuất khẩu trong vòng một năm kể từ ngày đăng ký tờ khai hải quan nhập khẩu linh kiện tương ứng.\n- Thời hạn chương trình: chính sách ưu đãi được áp dụng có thời hạn, đến hết ngày 31/12/2029.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp sản xuất, lắp ráp xe mô tô, xe gắn máy điện chạy pin để xuất khẩu — là đối tượng trực tiếp được hưởng ưu đãi; cần rà soát hồ sơ kiểu loại xe, định mức linh kiện và quy trình truy xuất để đáp ứng điều kiện.\n- Doanh nghiệp nhập khẩu, đơn vị được ủy thác, ủy quyền nhập khẩu linh kiện — cần bảo đảm linh kiện thuộc Nhóm 98.53 và chứng từ phù hợp để được áp dụng thuế suất 0%.\n- Ngành công nghiệp xe điện và chuỗi cung ứng trong nước — chính sách nhằm khuyến khích sản xuất, lắp ráp phục vụ xuất khẩu, nâng cao sức cạnh tranh của sản phẩm xe điện Việt Nam.\n- Lưu ý: danh mục linh kiện, điều kiện, hồ sơ và trình tự cụ thể thực hiện theo Nghị định 448/2026/NĐ-CP, Nghị định 26/2023/NĐ-CP và pháp luật hải quan; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp dự kiến tham gia chương trình nên chuẩn bị sớm hồ sơ kiểu loại xe, xây dựng định mức tiêu hao linh kiện và hệ thống truy xuất, lưu trữ chứng từ để chứng minh linh kiện nhập khẩu được sử dụng đúng mục đích sản xuất xe xuất khẩu. Việc tính toán dòng tiền cũng cần lưu ý vì ưu đãi được thực hiện theo cơ chế hoàn thuế sau khi xuất khẩu. NTVLaw hỗ trợ tư vấn pháp lý về thuế xuất nhập khẩu, hải quan, điều kiện kinh doanh và đầu tư cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-29",
    image: "/kien-thuc/nghi-dinh-448-2026-uu-dai-thue-nhap-khau-linh-kien-xe-may-dien.jpg",
  },
  {
    id: "98",
    slug: "nghi-dinh-418-2026-bao-hiem-tai-nan-lao-dong-tu-nguyen",
    title:
      "Nghị định 418/2026/NĐ-CP: Sửa đổi quy định về bảo hiểm tai nạn lao động tự nguyện cho lao động tự do; hiệu lực 05/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 418/2026/NĐ-CP sửa đổi Nghị định 143/2024/NĐ-CP về bảo hiểm tai nạn lao động tự nguyện cho người lao động không có hợp đồng, hiệu lực từ 05/01/2027. Nghị định giao Ủy ban nhân dân cấp xã khai báo, điều tra tai nạn lao động và phối hợp dữ liệu hộ nghèo, hộ cận nghèo; chính sách hỗ trợ tiền đóng 30%, 25%, 10% được giữ nguyên.",
    content:
      "Chính phủ đã ban hành Nghị định số 418/2026/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 143/2024/NĐ-CP về bảo hiểm tai nạn lao động theo hình thức tự nguyện đối với người lao động làm việc không theo hợp đồng lao động. Nghị định có hiệu lực thi hành từ ngày 05/01/2027. Văn bản được ban hành nhằm phù hợp với mô hình chính quyền địa phương hai cấp và đẩy mạnh khai thác dữ liệu điện tử, giảm giấy tờ cho người tham gia.\n\n![Nhóm lao động tự do làm việc tại một công trường sản xuất gạch ngoài trời](/kien-thuc/nghi-dinh-418-2026-bao-hiem-tai-nan-lao-dong-tu-nguyen-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Giảm giấy tờ nhờ khai thác dữ liệu điện tử (khoản 3 Điều 15): khi cơ quan có thẩm quyền khai thác được thông tin từ Cơ sở dữ liệu hộ tịch điện tử, cơ sở dữ liệu quốc gia hoặc cơ sở dữ liệu chuyên ngành thì người tham gia không phải nộp lại giấy tờ tương ứng.\n- Khai báo nhanh tai nạn lao động nghiêm trọng (điểm b khoản 2 Điều 18): đối với vụ tai nạn lao động chết người hoặc làm từ hai người lao động bị thương nặng trở lên, Ủy ban nhân dân cấp xã nơi xảy ra tai nạn phải khai báo trong vòng 24 giờ tới cơ quan chuyên môn về an toàn, vệ sinh lao động cấp tỉnh và Công an cấp xã.\n- Giao Ủy ban nhân dân cấp xã điều tra tai nạn lao động (khoản 4 Điều 18): Ủy ban nhân dân cấp xã thành lập Đoàn điều tra tai nạn lao động cấp cơ sở đối với vụ tai nạn làm một người bị thương nặng hoặc tai nạn nhẹ; trong 03 ngày làm việc kể từ ngày công bố, biên bản điều tra được gửi cho người bị nạn hoặc thân nhân, cơ quan chuyên môn cấp tỉnh và cơ quan bảo hiểm xã hội.\n- Phối hợp dữ liệu hộ nghèo, hộ cận nghèo (khoản 3 Điều 30): Ủy ban nhân dân cấp xã cung cấp dữ liệu hộ nghèo, hộ cận nghèo hằng năm cho cơ quan bảo hiểm xã hội để đối chiếu đối tượng và mức hỗ trợ tiền đóng.\n- Chính sách nền giữ nguyên theo Nghị định 143/2024/NĐ-CP: người lao động từ đủ 15 tuổi làm việc không theo hợp đồng lao động, không thuộc diện tham gia bảo hiểm xã hội bắt buộc về tai nạn lao động, được tham gia tự nguyện; có thể đóng theo phương thức 6 tháng hoặc 12 tháng một lần. Nhà nước hỗ trợ tiền đóng bằng 30% đối với người thuộc hộ nghèo, 25% đối với người thuộc hộ cận nghèo và 10% đối với các đối tượng khác, tính theo chuẩn hộ nghèo khu vực nông thôn.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người lao động tự do, lao động phi chính thức như thợ xây, phụ hồ, lao động thời vụ, người làm nghề tự do — được tạo thuận lợi hơn khi tham gia và hưởng chế độ bảo hiểm tai nạn lao động tự nguyện, giảm giấy tờ phải nộp.\n- Người thuộc hộ nghèo, hộ cận nghèo — tiếp tục được ngân sách hỗ trợ một phần tiền đóng; việc đối chiếu dữ liệu giúp xác định đúng đối tượng được hỗ trợ.\n- Ủy ban nhân dân cấp xã và cơ quan bảo hiểm xã hội — thực hiện trách nhiệm khai báo, điều tra tai nạn lao động và phối hợp dữ liệu theo mô hình hai cấp.\n- Lưu ý: điều kiện hưởng, mức đóng, mức hỗ trợ và trình tự, thủ tục cụ thể thực hiện theo Nghị định 143/2024/NĐ-CP (đã được sửa đổi, bổ sung) và Nghị định 418/2026/NĐ-CP; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nNgười lao động tự do nên cân nhắc tham gia bảo hiểm tai nạn lao động tự nguyện để được bảo vệ khi rủi ro xảy ra, nhất là lao động trong các nghề có nguy cơ cao như xây dựng, cơ khí, vận chuyển. Khi xảy ra tai nạn, cần kịp thời khai báo với Ủy ban nhân dân cấp xã để được điều tra, lập hồ sơ đúng quy định và bảo đảm quyền lợi. NTVLaw hỗ trợ tư vấn pháp lý về bảo hiểm xã hội, an toàn - vệ sinh lao động, tai nạn lao động và giải quyết tranh chấp liên quan. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-29",
    image: "/kien-thuc/nghi-dinh-418-2026-bao-hiem-tai-nan-lao-dong-tu-nguyen.jpg",
  },
  {
    id: "97",
    slug: "nghi-dinh-413-2026-sua-doi-quy-dinh-cong-chung",
    title:
      "Nghị định 413/2026/NĐ-CP: Sửa đổi quy định về công chứng; lộ trình công chứng bất động sản toàn quốc từ 31/12/2028; hiệu lực 01/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 413/2026/NĐ-CP sửa đổi Nghị định 104/2025/NĐ-CP hướng dẫn Luật Công chứng, hiệu lực từ 01/01/2027 (các Điều 4, 5, 6, 7 có hiệu lực từ 16/11/2026). Nghị định rút ngắn thủ tục bổ nhiệm công chứng viên, bổ sung Điều 42a về công chứng giao dịch bất động sản trên toàn quốc từ 31/12/2028 và sửa quy định công chứng ngoài trụ sở, công chứng điện tử.",
    content:
      "Chính phủ đã ban hành Nghị định số 413/2026/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 104/2025/NĐ-CP quy định chi tiết và biện pháp thi hành Luật Công chứng. Nghị định có hiệu lực thi hành từ ngày 01/01/2027; riêng các Điều 4, 5, 6 và 7 có hiệu lực từ ngày 16/11/2026. Căn cứ nền tảng là Luật Công chứng số 46/2024/QH15, đã được sửa đổi, bổ sung bởi Luật số 04/2026/QH16.\n\n![Một người ký tên vào bộ hồ sơ, giấy tờ đặt trên bàn làm việc](/kien-thuc/nghi-dinh-413-2026-sua-doi-quy-dinh-cong-chung-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Lộ trình công chứng giao dịch bất động sản trên phạm vi toàn quốc (bổ sung Điều 42a): từ ngày 31/12/2028, công chứng viên của tổ chức hành nghề công chứng được công chứng mọi giao dịch có đối tượng là bất động sản trong phạm vi toàn quốc. Nếu đến thời điểm này các cơ sở dữ liệu về công chứng, đất đai, nhà ở, kinh doanh bất động sản chưa được vận hành, công bố thì việc công chứng được thực hiện sau khi các cơ sở dữ liệu này được công bố, vận hành.\n- Bổ sung lý do chính đáng để công chứng ngoài trụ sở (sửa Điều 43): bổ sung trường hợp giao dịch được ký đồng thời với việc bàn giao tài sản, giấy tờ liên quan hoặc thanh toán tiền và các bên thống nhất yêu cầu công chứng ngoài trụ sở; nếu một bên thuộc trường hợp được công chứng ngoài trụ sở thì các bên còn lại có thể đến cùng địa điểm để thực hiện.\n- Rút ngắn thủ tục bổ nhiệm công chứng viên: hồ sơ được nộp tại Sở Tư pháp theo hình thức trực tiếp, qua bưu chính hoặc trực tuyến trên Cổng Dịch vụ công quốc gia; Sở Tư pháp kiểm tra, đề nghị trong 10 ngày làm việc và Chủ tịch Ủy ban nhân dân cấp tỉnh quyết định trong 07 ngày làm việc.\n- Chuyển đổi Phòng công chứng thành Văn phòng công chứng: Sở Tư pháp chủ trì xây dựng Đề án trình Ủy ban nhân dân cấp tỉnh; quyền nhận chuyển đổi thuộc về công chứng viên đang làm việc tại Phòng công chứng, kèm phương án xử lý chế độ cho người lao động, tài sản và công nợ.\n- Công chứng điện tử: văn bản công chứng điện tử gồm văn bản được tạo lập trực tiếp trên môi trường điện tử và văn bản giấy được chuyển đổi sang điện tử; văn bản đã chuyển đổi đáp ứng yêu cầu có giá trị như bản gốc. Các nền tảng công chứng điện tử đang hoạt động được tiếp tục đến hết ngày 30/6/2027 và phải đáp ứng điều kiện mới từ ngày 01/7/2027.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân và doanh nghiệp thực hiện giao dịch cần công chứng — được tạo thuận lợi hơn về địa điểm công chứng và, theo lộ trình, về công chứng giao dịch bất động sản trên phạm vi toàn quốc.\n- Công chứng viên, tổ chức hành nghề công chứng, Phòng công chứng — thực hiện theo quy định mới về bổ nhiệm, chuyển đổi và công chứng điện tử.\n- Sở Tư pháp, Ủy ban nhân dân cấp tỉnh — thực hiện thẩm quyền bổ nhiệm công chứng viên và phê duyệt đề án chuyển đổi Phòng công chứng.\n- Lưu ý: điều kiện, hồ sơ, trình tự, thủ tục cụ thể thực hiện theo Luật Công chứng năm 2024 (đã được sửa đổi, bổ sung), Nghị định 104/2025/NĐ-CP và Nghị định 413/2026/NĐ-CP; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nNgười dân và doanh nghiệp nên lưu ý mốc hiệu lực ngày 01/01/2027 và lộ trình công chứng giao dịch bất động sản trên toàn quốc từ ngày 31/12/2028 để chủ động trong các giao dịch nhà đất. Khi công chứng ngoài trụ sở, cần nắm rõ các trường hợp được pháp luật cho phép để tránh rủi ro về hiệu lực của văn bản. NTVLaw hỗ trợ tư vấn pháp lý về hợp đồng, giao dịch bất động sản, thừa kế và các thủ tục công chứng, chứng thực. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-29",
    image: "/kien-thuc/nghi-dinh-413-2026-sua-doi-quy-dinh-cong-chung.jpg",
  },
  {
    id: "96",
    slug: "quyet-dinh-57-2026-ho-nong-lam-ngu-diem-nghiep-muc-song-trung-binh",
    title:
      "Quyết định 57/2026/QĐ-TTg: Tiêu chí mới xác định hộ nông, lâm, ngư, diêm nghiệp có mức sống trung bình để hỗ trợ bảo hiểm y tế; hiệu lực 03/02/2027",
    excerpt:
      "Thủ tướng Chính phủ ban hành Quyết định 57/2026/QĐ-TTg ngày 19/12/2026, hiệu lực từ 03/02/2027, thay thế Quyết định 24/2021/QĐ-TTg. Văn bản áp dụng ba tiêu chí (sản xuất, thu nhập, thiếu hụt dịch vụ xã hội cơ bản) cho giai đoạn 2027-2030; kết quả xác định là căn cứ để ngân sách nhà nước hỗ trợ mức đóng bảo hiểm y tế cho người dân.",
    content:
      "Ngày 19/12/2026, Thủ tướng Chính phủ ban hành Quyết định số 57/2026/QĐ-TTg quy định tiêu chí, quy trình xác định hộ gia đình làm nông nghiệp, lâm nghiệp, ngư nghiệp và diêm nghiệp có mức sống trung bình giai đoạn 2027-2030. Quyết định có hiệu lực thi hành từ ngày 03/02/2027 và thay thế Quyết định số 24/2021/QĐ-TTg. Kết quả xác định là một trong những căn cứ để ngân sách nhà nước hỗ trợ mức đóng bảo hiểm y tế cho người dân.\n\n![Hai nông dân đội nón lá cấy lúa trên cánh đồng ngập nước](/kien-thuc/quyet-dinh-57-2026-ho-nong-lam-ngu-diem-nghiep-muc-song-trung-binh-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Ba tiêu chí xác định (Điều 2), phải đáp ứng đồng thời.\n- Tiêu chí về sản xuất: hộ có ít nhất một thành viên trực tiếp tham gia và có thu nhập từ sản xuất nông, lâm, ngư hoặc diêm nghiệp, gồm cả xã viên hợp tác xã, thành viên tổ hợp tác hoặc tham gia liên kết sản xuất theo quy định.\n- Tiêu chí về thu nhập: thu nhập bình quân đầu người một tháng được ước tính qua phương pháp chấm điểm. Ở khu vực nông thôn, hộ đạt tiêu chí khi thu nhập trên 2.200.000 đồng đến 3.900.000 đồng/người/tháng; ở khu vực đô thị là trên 2.800.000 đồng đến 4.700.000 đồng/người/tháng.\n- Tiêu chí về thiếu hụt dịch vụ xã hội cơ bản: xác định theo chuẩn nghèo đa chiều quốc gia, hộ đạt tiêu chí khi thiếu hụt từ 01 chỉ số trở lên.\n- Quy trình rà soát: rà soát định kỳ hằng năm từ ngày 01/9 đến hết ngày 14/12; Chủ tịch Ủy ban nhân dân cấp xã niêm yết công khai danh sách dự kiến và ban hành quyết định công nhận trước ngày 31/12. Trong năm, hộ có thể nộp Giấy đề nghị tại Trung tâm Phục vụ hành chính công cấp xã, qua bưu chính công ích hoặc trực tuyến để được rà soát, xác định.\n- Ưu tiên dùng dữ liệu sẵn có: việc rà soát được lồng ghép với rà soát hộ nghèo, hộ cận nghèo và ưu tiên khai thác Cơ sở dữ liệu quốc gia về dân cư cùng các cơ sở dữ liệu chuyên ngành, chỉ thu thập thông tin phát sinh, biến động.\n\n## Đối tượng & phạm vi áp dụng\n\n- Hộ gia đình làm nông, lâm, ngư, diêm nghiệp có mức sống trung bình — là nhóm được ngân sách nhà nước hỗ trợ mức đóng bảo hiểm y tế; theo pháp luật về bảo hiểm y tế, mức hỗ trợ tối thiểu là 30% mức đóng.\n- Người dân tham gia bảo hiểm y tế hộ gia đình — nên nắm rõ tiêu chí và thủ tục để được xác định đúng đối tượng, hưởng chính sách hỗ trợ.\n- Ủy ban nhân dân cấp xã — là cơ quan tổ chức rà soát và công nhận; cần chuẩn bị nhân lực, dữ liệu để thực hiện từ kỳ rà soát năm 2027.\n- Lưu ý: kết quả xác định hộ có mức sống trung bình theo Quyết định này chủ yếu phục vụ chính sách bảo hiểm y tế; việc áp dụng cho các chính sách khác thực hiện theo quy định riêng của từng chính sách. Tiêu chí, biểu mẫu, quy trình cụ thể thực hiện theo Quyết định 57/2026/QĐ-TTg; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nHộ gia đình làm nông, lâm, ngư, diêm nghiệp có hoàn cảnh khó khăn nên chủ động liên hệ Ủy ban nhân dân cấp xã để được hướng dẫn rà soát, xác định mức sống trung bình, qua đó hưởng hỗ trợ đóng bảo hiểm y tế kịp thời. Việc duy trì tham gia bảo hiểm y tế giúp người dân giảm gánh nặng chi phí khi khám, chữa bệnh. NTVLaw hỗ trợ tư vấn pháp lý về chính sách an sinh xã hội, bảo hiểm y tế, thủ tục hành chính và bảo vệ quyền lợi hợp pháp của người dân. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-29",
    image: "/kien-thuc/quyet-dinh-57-2026-ho-nong-lam-ngu-diem-nghiep-muc-song-trung-binh.jpg",
  },
  {
    id: "95",
    slug: "nghi-dinh-411-2026-nguoi-nuoc-ngoai-lam-viec-co-so-giao-duc",
    title:
      "Nghị định 411/2026/NĐ-CP: Điều kiện với người nước ngoài làm quản lý, giảng dạy, nghiên cứu tại cơ sở giáo dục Việt Nam; hiệu lực 15/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 411/2026/NĐ-CP (gồm 5 chương, 23 điều), hiệu lực từ 15/01/2027, quy định điều kiện, tiêu chuẩn với người nước ngoài làm quản lý, giảng dạy, nghiên cứu khoa học và trao đổi học thuật tại cơ sở giáo dục Việt Nam, gồm cả cơ sở có vốn đầu tư nước ngoài. Người giảng dạy bằng ngoại ngữ phải đạt năng lực tối thiểu bậc 4/6.",
    content:
      "Chính phủ đã ban hành Nghị định số 411/2026/NĐ-CP quy định về người nước ngoài vào làm quản lý, giảng dạy, nghiên cứu khoa học và trao đổi học thuật tại các cơ sở giáo dục tại Việt Nam. Nghị định gồm 5 chương, 23 điều, có hiệu lực thi hành từ ngày 15/01/2027. Văn bản áp dụng đối với cả cơ sở giáo dục có vốn đầu tư nước ngoài, góp phần chuẩn hóa điều kiện sử dụng nhân sự nước ngoài trong lĩnh vực giáo dục.\n\n![Giảng viên trao đổi với sinh viên trong giảng đường đại học](/kien-thuc/nghi-dinh-411-2026-nguoi-nuoc-ngoai-lam-viec-co-so-giao-duc-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Điều kiện chung: người nước ngoài làm việc tại cơ sở giáo dục phải đáp ứng các điều kiện, tiêu chuẩn quy định tại các Điều 6, 7, 8, 9, 10 và Điều 11 của Nghị định, đồng thời đáp ứng điều kiện đối với vị trí việc làm cụ thể theo quy định của pháp luật về lao động.\n- Yêu cầu về năng lực ngoại ngữ: người nước ngoài làm quản lý, giảng dạy, tổ chức hoạt động giáo dục bằng một ngoại ngữ phải có năng lực ngoại ngữ đó tối thiểu bậc 4 theo Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam (tương đương bậc B2). Trường hợp là người bản ngữ hoặc đã hoàn thành chương trình đại học, thạc sĩ, tiến sĩ học toàn thời gian bằng ngôn ngữ đó ở nước ngoài có thể được xem xét miễn.\n- Phân nhóm theo vị trí và cấp học: Nghị định quy định tiêu chuẩn riêng đối với người nước ngoài làm quản lý, làm giáo viên, giảng viên và giáo viên dạy ngoại ngữ là người bản ngữ ở từng cấp học, bậc học.\n- Cơ sở giáo dục trong Quân đội: việc người nước ngoài tham gia giảng dạy, nghiên cứu khoa học và trao đổi học thuật tại cơ sở giáo dục trong Quân đội thực hiện theo quy định riêng của Bộ Quốc phòng, không thuộc phạm vi điều chỉnh chung của Nghị định.\n\n## Đối tượng & phạm vi áp dụng\n\n- Cơ sở giáo dục mầm non, phổ thông, giáo dục nghề nghiệp, đại học và cơ sở giáo dục có vốn đầu tư nước ngoài — cần rà soát điều kiện, tiêu chuẩn và hồ sơ của nhân sự nước ngoài để tuyển dụng, sử dụng đúng quy định từ ngày 15/01/2027.\n- Người nước ngoài làm quản lý, giáo viên, giảng viên, nghiên cứu viên tại Việt Nam — cần chuẩn bị minh chứng về trình độ chuyên môn và năng lực ngoại ngữ theo yêu cầu.\n- Trung tâm ngoại ngữ, cơ sở giáo dục quốc tế, tổ chức có nhu cầu mời chuyên gia nước ngoài — chịu tác động trực tiếp về điều kiện sử dụng lao động nước ngoài trong lĩnh vực giáo dục.\n- Lưu ý: điều kiện, tiêu chuẩn, hồ sơ và thủ tục cụ thể thực hiện theo Nghị định 411/2026/NĐ-CP và pháp luật về người lao động nước ngoài làm việc tại Việt Nam; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nCác cơ sở giáo dục và trung tâm ngoại ngữ nên sớm rà soát hợp đồng, hồ sơ và điều kiện của giáo viên, chuyên gia nước ngoài, đồng thời chuẩn bị minh chứng về bằng cấp và năng lực ngoại ngữ để đáp ứng quy định mới, tránh rủi ro bị xử phạt khi sử dụng lao động nước ngoài không đủ điều kiện. NTVLaw hỗ trợ tư vấn pháp lý về lao động nước ngoài, giấy phép lao động, đầu tư trong lĩnh vực giáo dục và tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-29",
    image: "/kien-thuc/nghi-dinh-411-2026-nguoi-nuoc-ngoai-lam-viec-co-so-giao-duc.jpg",
  },
  {
    id: "94",
    slug: "ho-kinh-doanh-moi-mo-thu-tuc-thue-nam-dau",
    title:
      "Hộ kinh doanh mới mở: việc thuế cần làm từ ngày nhận giấy phép đến hết năm đầu tiên",
    excerpt:
      "Nhận giấy chứng nhận xong, hộ kinh doanh phải báo tài khoản, ghi sổ, gửi thông báo doanh thu hoặc khai thuế theo quý. Bài viết đi theo từng mốc thời gian, có cách tính và ví dụ bằng số.",
    content:
      "Vừa nhận giấy chứng nhận đăng ký hộ kinh doanh, bạn cần nhớ ba việc: báo tài khoản nhận tiền cho cơ quan thuế, ghi sổ doanh thu từ ngày bán hàng đầu tiên, và gửi thông báo doanh thu hoặc tờ khai thuế đúng hạn.\n\nMốc quyết định là 1 tỷ đồng doanh thu trong năm. Từ 1 tỷ đồng trở xuống, bạn không phải nộp thuế giá trị gia tăng (GTGT) và thuế thu nhập cá nhân (TNCN), nhưng vẫn phải thông báo doanh thu. Khi doanh thu cộng dồn vượt 1 tỷ đồng, bạn khai và nộp thuế theo quý, bắt đầu từ quý vượt.\n\nBài viết dành cho hộ bán hàng, làm dịch vụ, sản xuất mới mở, lấy số liệu của năm 2026 làm ví dụ. Hộ mở trong năm 2027 xem thêm mục riêng ở gần cuối bài. Cá nhân cho thuê nhà, đất có quy định riêng, không thuộc phạm vi bài này. Nội dung cập nhật đến ngày 28/12/2026.\n\n![Các mốc việc thuế trong năm đầu của hộ kinh doanh mới mở](/kien-thuc/ho-kinh-doanh-moi-mo-thu-tuc-thue-nam-dau-mh.jpg =1200x675)\n\n## Tóm tắt các mốc trong năm đầu\n\n- Ngay khi nhận giấy: kiểm tra thông tin, kích hoạt tài khoản thuế điện tử, mở sổ doanh thu.\n- Lần đầu gửi hồ sơ thuế: gửi kèm thông báo tài khoản ngân hàng, ví điện tử dùng cho kinh doanh.\n- Chậm nhất ngày 31/7: hộ mở trong 6 tháng đầu năm thông báo doanh thu tính đến hết ngày 30/6.\n- Khi doanh thu cộng dồn vượt 1 tỷ đồng: khai và nộp thuế của quý đó, đăng ký hóa đơn điện tử.\n- Ngày 31/12: chốt doanh thu cả năm.\n- Chậm nhất ngày 31/01 năm sau: thông báo doanh thu còn lại, hoặc nộp tờ khai quý IV nếu đã vượt 1 tỷ đồng.\n\nHạn rơi vào ngày nghỉ thì lùi sang ngày làm việc liền sau. Ngày 31/01/2027 là Chủ nhật, nên hạn cho kỳ cuối năm 2026 là thứ Hai, ngày 01/02/2027.\n\n## Việc 1: Kiểm tra giấy chứng nhận, không cần đăng ký thuế thêm\n\nGiấy chứng nhận đăng ký hộ kinh doanh do cơ quan đăng ký kinh doanh cấp xã cấp đồng thời là giấy chứng nhận đăng ký thuế. Bạn không phải làm thêm một hồ sơ xin mã số thuế. Mã số thuế của hộ là số định danh cá nhân của chủ hộ.\n\nHãy kiểm tra họ tên, số định danh, địa chỉ và ngành nghề trên giấy. Lệ phí môn bài đã chấm dứt từ ngày 01/01/2026, nên hộ mới mở không phải nộp khoản này.\n\nNếu có thêm cửa hàng ngoài trụ sở, bạn báo cho cơ quan thuế trong 10 ngày làm việc kể từ ngày cửa hàng đó hoạt động (Mẫu số 01/TB-ĐĐKD).\n\n## Việc 2: Kích hoạt tài khoản thuế điện tử\n\nHộ kinh doanh nộp hồ sơ thuế bằng phương thức điện tử. Cơ quan thuế địa phương hướng dẫn cài ứng dụng eTax Mobile, sau đó đăng nhập bằng tài khoản thuế điện tử hoặc tài khoản định danh VNeID.\n\nNgười cao tuổi, người khuyết tật, người thuộc diện bảo trợ xã hội, người ở địa bàn đặc biệt khó khăn hoặc gặp trường hợp bất khả kháng mà không làm được trên mạng thì nộp trực tiếp hoặc gửi bưu chính đến Trung tâm Phục vụ hành chính công cấp xã.\n\n## Việc 3: Báo tài khoản ngân hàng và ví điện tử\n\nBạn thông báo tất cả tài khoản ngân hàng và ví điện tử có dùng cho việc kinh doanh, theo Mẫu số 01/BK-STK. Hộ mới gửi mẫu này cùng với thông báo doanh thu hoặc tờ khai thuế đầu tiên.\n\nBạn nên dành riêng một tài khoản để nhận tiền bán hàng. Khi cần giải trình, bạn sẽ dễ tách tiền kinh doanh với tiền gia đình.\n\n## Việc 4: Ghi sổ từ ngày bán hàng đầu tiên\n\n- Doanh thu từ 1 tỷ đồng trở xuống: chỉ cần một sổ doanh thu (Mẫu số S1a-HKD), ghi ngày, nội dung và số tiền.\n- Vượt 1 tỷ đồng, nộp thuế TNCN theo doanh thu: dùng sổ Mẫu số S2a-HKD.\n- Vượt 1 tỷ đồng, nộp thuế TNCN theo thu nhập: dùng bốn sổ, từ S2b-HKD đến S2e-HKD, theo dõi doanh thu, chi phí, hàng hóa và tiền.\n\nDoanh thu gồm cả tiền khách còn nợ. Hàng bị trả lại, giảm giá hàng bán và chiết khấu thương mại không tính vào. Sổ ghi trên giấy hay trên máy đều được, và phải lưu ít nhất 5 năm.\n\nHãy giữ hóa đơn mua hàng ngay từ đầu. Nếu sau này chọn tính thuế theo thu nhập, chi phí chỉ được trừ khi có đủ hóa đơn, chứng từ. Khoản thanh toán từ 5 triệu đồng mỗi lần phải chuyển khoản hoặc dùng hình thức khác không dùng tiền mặt.\n\n## Việc 5: Hóa đơn điện tử, khi nào bắt buộc\n\nHộ có doanh thu năm từ 1 tỷ đồng trở xuống không bắt buộc dùng hóa đơn điện tử, nhưng được đăng ký nếu có nhu cầu. Hộ bán tài sản phải đăng ký quyền sở hữu, quyền sử dụng thì phải dùng hóa đơn điện tử, không phụ thuộc mức doanh thu.\n\nKhi doanh thu cộng dồn trong năm vượt 1 tỷ đồng, bạn phải đăng ký hóa đơn điện tử trong 30 ngày kể từ ngày cuối cùng của quý vượt. Ví dụ, vượt trong quý III thì đăng ký chậm nhất ngày 30/10.\n\n## Trường hợp A: Doanh thu cả năm từ 1 tỷ đồng trở xuống\n\nBạn gửi thông báo doanh thu theo Mẫu số 01/TKN-CNKD. Đây là thông báo doanh thu, không phải tính số thuế.\n\n- Bắt đầu kinh doanh từ ngày 01/01 đến ngày 30/6: gửi hai lần. Lần một báo doanh thu đến hết ngày 30/6, hạn 31/7. Lần hai báo doanh thu 6 tháng cuối năm, hạn 31/01 năm sau.\n- Bắt đầu kinh doanh từ ngày 01/7 đến ngày 31/12: gửi một lần, hạn 31/01 năm sau.\n\nMức 1 tỷ đồng không chia theo số tháng. Mở cửa hàng vào tháng 10, bạn vẫn so doanh thu thực tế từ ngày mở đến ngày 31/12 với đủ 1 tỷ đồng.\n\nĐã mở cửa mà chưa bán được hàng, bạn vẫn nên gửi thông báo với doanh thu bằng 0. Quy định yêu cầu hộ từ 1 tỷ đồng trở xuống thông báo doanh thu và không có ngoại lệ cho hộ chưa phát sinh doanh thu. Nếu nghỉ một thời gian, hãy làm thủ tục tạm ngừng kinh doanh tại cơ quan đăng ký kinh doanh cấp xã.\n\n## Trường hợp B: Doanh thu cộng dồn vượt 1 tỷ đồng\n\nBạn nộp Tờ khai thuế Mẫu số 01/CNKD kể từ quý vượt, rồi khai tiếp các quý sau. Hạn nộp tờ khai cũng là hạn nộp tiền thuế:\n\n- Quý I: ngày 30/4.\n- Quý II: ngày 31/7.\n- Quý III: ngày 31/10.\n- Quý IV: ngày 31/01 năm sau.\n\nTờ khai đầu tiên phải ghi doanh thu cộng dồn từ ngày mở đến hết quý vượt, không chỉ doanh thu của riêng quý đó. Đây là hướng dẫn của Cục Thuế. Kỳ nào đã nộp tờ khai thuế thì không phải gửi thêm thông báo doanh thu của kỳ đó. Hộ có doanh thu trên 50 tỷ đồng một năm khai theo tháng, hạn là ngày 20 của tháng sau.\n\n## Cách tính thuế\n\nThuế GTGT tính trên toàn bộ doanh thu, không trừ 1 tỷ đồng. Thuế TNCN theo doanh thu chỉ tính trên phần vượt 1 tỷ đồng. Tỷ lệ theo ngành:\n\n- Bán buôn, bán lẻ hàng hóa: GTGT 1%, TNCN 0,5%.\n- Sản xuất, vận tải, ăn uống, xây dựng có bao thầu vật liệu: GTGT 3%, TNCN 1,5%.\n- Dịch vụ, xây dựng không bao thầu vật liệu: GTGT 5%, TNCN 2%.\n- Hoạt động kinh doanh khác: GTGT 2%, TNCN 1%.\n\nMột số hoạt động như cho thuê tài sản, đại lý bảo hiểm, đại lý xổ số, nội dung số có thuế suất TNCN 5%. Bán nhiều nhóm hàng thì ghi doanh thu riêng từng nhóm. Nếu không tách được, thuế GTGT tính theo tỷ lệ cao nhất trên toàn bộ doanh thu.\n\nVới thuế TNCN, hộ có doanh thu trên 1 tỷ đến 3 tỷ đồng trong năm 2026 được chọn một trong hai cách, đánh dấu ngay trên Tờ khai Mẫu số 01/CNKD:\n\n- Theo doanh thu: (doanh thu trừ 1 tỷ đồng) nhân tỷ lệ của ngành. Không phải chứng minh chi phí.\n- Theo thu nhập: (doanh thu trừ chi phí hợp lệ) nhân 15%. Cách này không được trừ thêm 1 tỷ đồng, phải giữ ổn định 2 năm liên tục, tạm nộp theo quý và quyết toán chậm nhất ngày 31/3 năm sau.\n\nHộ có doanh thu trên 3 tỷ đồng áp dụng cách theo thu nhập, với thuế suất 17%, hoặc 20% nếu trên 50 tỷ đồng. Theo Công văn số 9929/CT-QLNT ngày 24/12/2026 của Cục Thuế, hộ đã chọn cách theo doanh thu từ đầu năm 2026 mà cuối năm vượt 3 tỷ đồng vẫn giữ cách đó cho hết năm 2026.\n\nHai khoản giảm trong năm 2026:\n\n- Thuế TNCN giảm 30% nếu doanh thu năm không quá 10 tỷ đồng. Bạn tự khai theo Mẫu số 01 của Nghị định số 398/2026/NĐ-CP, nộp cùng tờ khai thuế.\n- Tỷ lệ thuế GTGT giảm 20% khi xuất hóa đơn cho hàng hóa, dịch vụ thuộc diện được giảm, áp dụng đến hết ngày 31/12/2026.\n\n## Ví dụ 1: Cửa hàng tạp hóa, cả năm 780 triệu đồng\n\nChị Lan mở cửa ngày 10/4/2026. Đến hết ngày 30/6 bán được 250 triệu đồng, 6 tháng cuối năm bán được 530 triệu đồng.\n\n- Chậm nhất ngày 31/7/2026: thông báo doanh thu 250 triệu đồng, gửi kèm thông báo tài khoản.\n- Chậm nhất ngày 01/02/2027: thông báo doanh thu 530 triệu đồng của 6 tháng cuối năm.\n- Thuế GTGT và thuế TNCN phải nộp: 0 đồng.\n\n## Ví dụ 2: Quán ăn vượt 1 tỷ đồng trong quý III\n\nAnh Minh mở quán ngày 05/5/2026 và chọn nộp thuế TNCN theo doanh thu. Doanh thu đến hết ngày 30/6 là 400 triệu đồng, quý III là 700 triệu đồng, quý IV là 600 triệu đồng. Ví dụ chưa tính khoản giảm 20% thuế GTGT.\n\nChậm nhất ngày 31/7/2026, anh Minh thông báo doanh thu 400 triệu đồng. Hết quý III, doanh thu cộng dồn là 1,1 tỷ đồng, nên anh bắt đầu khai thuế.\n\n- Tờ khai quý III, hạn 02/11/2026 vì ngày 31/10 là thứ Bảy. Thuế GTGT: 1,1 tỷ đồng x 3% = 33 triệu đồng. Thuế TNCN: 100 triệu đồng x 1,5% = 1,5 triệu đồng, giảm 30% còn 1,05 triệu đồng.\n- Đăng ký hóa đơn điện tử: chậm nhất ngày 30/10/2026.\n- Tờ khai quý IV, hạn 01/02/2027. Thuế GTGT: 600 triệu đồng x 3% = 18 triệu đồng. Thuế TNCN: 600 triệu đồng x 1,5% = 9 triệu đồng, giảm 30% còn 6,3 triệu đồng.\n\nTổng cộng cho năm 2026 là 58,35 triệu đồng, gồm 51 triệu đồng thuế GTGT và 7,35 triệu đồng thuế TNCN.\n\nNếu chọn cách theo thu nhập và có 1,5 tỷ đồng chi phí hợp lệ, thuế TNCN là 200 triệu đồng x 15% = 30 triệu đồng, giảm 30% còn 21 triệu đồng. Với quán này, cách theo thu nhập chỉ có lợi hơn khi phần lãi còn lại sau chi phí hợp lệ dưới 70 triệu đồng.\n\n## Bán hàng trên mạng thì khai thế nào\n\nSàn có cả chức năng đặt hàng và thanh toán sẽ khấu trừ, khai và nộp thuế thay cho từng đơn hàng. Bán qua kênh không có đủ hai chức năng này, chẳng hạn nhận đơn qua tin nhắn rồi khách chuyển khoản thẳng cho bạn, thì bạn tự khai.\n\nDoanh thu trên sàn vẫn cộng vào doanh thu cả năm để so với mức 1 tỷ đồng. Nếu cả năm không quá 1 tỷ đồng mà sàn đã khấu trừ thuế, bạn được đề nghị bù trừ hoặc hoàn lại số đã nộp.\n\n## Cuối năm và đầu năm sau\n\n- Ngày 31/12: cộng sổ doanh thu cả năm, đối chiếu với sao kê và hóa đơn. Hộ tính thuế theo thu nhập nên kiểm kê thêm hàng tồn kho.\n- Chậm nhất ngày 01/02/2027: gửi thông báo doanh thu 6 tháng cuối năm 2026, hoặc nộp tờ khai và tiền thuế quý IV/2026.\n- Chậm nhất ngày 31/3/2027: hộ tính thuế theo thu nhập nộp quyết toán thuế TNCN theo Mẫu số 02/CNKD-TNCN-QTT.\n- Từ năm thứ hai: hộ từ 1 tỷ đồng trở xuống chỉ còn thông báo doanh thu một lần cho cả năm, hạn 31/01 năm sau.\n\n## Nộp trễ thì bị xử lý ra sao\n\nMức phạt chậm nộp tờ khai thuế áp dụng cho hộ kinh doanh, bằng một nửa mức của tổ chức:\n\n- Trễ từ 1 đến 30 ngày: 1 đến 2,5 triệu đồng. Trễ từ 1 đến 5 ngày và có tình tiết giảm nhẹ thì phạt cảnh cáo.\n- Trễ từ 31 đến 60 ngày: 2,5 đến 4 triệu đồng.\n- Trễ từ 61 đến 90 ngày, hoặc trễ lâu hơn nhưng không phát sinh thuế: 4 đến 7,5 triệu đồng.\n- Trễ trên 90 ngày và có phát sinh thuế: 7,5 đến 12,5 triệu đồng, nếu đã nộp đủ thuế trước khi cơ quan thuế kiểm tra hoặc lập biên bản. Nếu chưa, hành vi có thể bị xử lý theo quy định về trốn thuế.\n\nTiền thuế nộp chậm bị tính thêm 0,03% mỗi ngày. Chậm 10 triệu đồng trong 30 ngày thì trả thêm 90.000 đồng.\n\nRiêng thông báo doanh thu của hộ từ 1 tỷ đồng trở xuống, báo chí dẫn Công văn số 7404 ngày 06/10/2026 của Cục Thuế cho biết chưa có mức phạt riêng khi gửi chậm. Nghĩa vụ thông báo vẫn còn, nên bạn đừng bỏ qua.\n\n## Nếu bạn mở hộ kinh doanh trong năm 2027\n\nCác mốc thông báo và khai theo quý ở trên vẫn theo quy định đang có hiệu lực. Có ba điểm khác so với năm 2026:\n\n- Tỷ lệ thuế GTGT không còn được giảm 20% từ ngày 01/01/2027.\n- Luật số 33/2026/QH16 cho hộ có doanh thu trên 1 tỷ đến 10 tỷ đồng được chọn nộp thuế TNCN theo doanh thu, thay cho mức 3 tỷ đồng.\n- Khoản giảm 30% thuế TNCN tiếp tục áp dụng cho kỳ tính thuế năm 2027 nếu doanh thu không quá 10 tỷ đồng.\n\nĐến ngày 28/12/2026, NTVLaw chưa tìm thấy nghị định hướng dẫn Luật số 33/2026/QH16 đã được ban hành. Bạn nên kiểm tra lại trước kỳ khai thuế đầu tiên của năm 2027.\n\n## Khuyến nghị từ NTVLaw\n\n- Hộ mở trong năm 2026: dành buổi cuối năm để cộng doanh thu, rồi gửi thông báo hoặc tờ khai trước ngày 01/02/2027.\n- Theo dõi doanh thu cộng dồn mỗi tháng. Khi gần 1 tỷ đồng, chuẩn bị sẵn hóa đơn điện tử và chọn cách tính thuế TNCN.\n- Lưu thông báo tiếp nhận hồ sơ sau mỗi lần nộp để chứng minh bạn đã gửi đúng hạn.\n\nNTVLaw hỗ trợ rà soát doanh thu, chọn cách tính thuế và chuẩn bị hồ sơ khai thuế cho hộ kinh doanh. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864. Bài viết cung cấp thông tin chung, không thay cho tư vấn từng trường hợp cụ thể.\n\n## Căn cứ pháp lý\n\n- Nghị định số 68/2026/NĐ-CP, được sửa đổi bởi Nghị định số 141/2026/NĐ-CP.\n- Luật Quản lý thuế số 108/2025/QH15; Nghị định số 252/2026/NĐ-CP.\n- Luật Thuế giá trị gia tăng số 48/2024/QH15; Luật Thuế thu nhập cá nhân số 109/2025/QH15; Luật số 33/2026/QH16.\n- Thông tư số 18/2026/TT-BTC, Thông tư số 50/2026/TT-BTC, Thông tư số 89/2026/TT-BTC về mẫu hồ sơ; Thông tư số 152/2025/TT-BTC về sổ kế toán; Thông tư số 69/2025/TT-BTC về nhóm ngành.\n- Nghị định số 398/2026/NĐ-CP về giảm thuế; Nghị định số 254/2026/NĐ-CP về hóa đơn; Nghị định số 125/2020/NĐ-CP và các nghị định sửa đổi về xử phạt.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-28",
    image: "/kien-thuc/ho-kinh-doanh-moi-mo-thu-tuc-thue-nam-dau.jpg",
  },
  {
    id: "93",
    slug: "quyet-toan-thue-tndn-tncn-2026-han-31-3-2027",
    title:
      "Quyết toán thuế TNDN và TNCN kỳ tính thuế năm 2026: hạn nộp hồ sơ 31/3/2027 và những điểm doanh nghiệp, cá nhân cần lưu ý",
    excerpt:
      "Mùa quyết toán thuế thu nhập doanh nghiệp (TNDN) và thu nhập cá nhân (TNCN) cho kỳ tính thuế năm 2026 được thực hiện theo khung pháp lý mới: Luật Quản lý thuế số 108/2025/QH15, Nghị định 252/2026/NĐ-CP và Thông tư 89/2026/TT-BTC. Doanh nghiệp có năm tài chính trùng năm dương lịch phải nộp hồ sơ quyết toán chậm nhất ngày 31/3/2027; cần lưu ý ngưỡng chứng từ thanh toán không dùng tiền mặt 5 triệu đồng và mức thuế suất 15%, 17% theo quy mô doanh thu.",
    content:
      "Kỳ quyết toán thuế thu nhập doanh nghiệp (TNDN) và thu nhập cá nhân (TNCN) cho năm 2026 là kỳ quyết toán đầu tiên được thực hiện đầy đủ theo khung pháp lý mới về quản lý thuế, gồm Luật Quản lý thuế số 108/2025/QH15, Nghị định số 252/2026/NĐ-CP hướng dẫn Luật Quản lý thuế (có hiệu lực từ ngày 01/7/2026) và Thông tư số 89/2026/TT-BTC quy định hồ sơ, biểu mẫu khai, quyết toán thuế. Về chính sách thuế TNDN, doanh nghiệp áp dụng Nghị định số 320/2025/NĐ-CP (được sửa đổi, bổ sung bởi Nghị định số 141/2026/NĐ-CP). Việc nắm vững thời hạn và các điểm mới giúp người nộp thuế tránh bị phạt chậm nộp và loại trừ chi phí khi quyết toán.\n\n![Máy tính cầm tay đặt cạnh bảng biểu số liệu tài chính và cây bút](/kien-thuc/quyet-toan-thue-tndn-tncn-2026-han-31-3-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Thời hạn nộp hồ sơ quyết toán: đối với doanh nghiệp, tổ chức có năm tài chính trùng năm dương lịch, hồ sơ quyết toán thuế TNDN và hồ sơ quyết toán thuế TNCN do tổ chức chi trả thu nhập quyết toán thay phải nộp chậm nhất là ngày cuối cùng của tháng thứ ba kể từ ngày kết thúc năm dương lịch, tức ngày 31/3/2027.\n- Cá nhân trực tiếp quyết toán thuế TNCN: thời hạn chậm nhất là ngày cuối cùng của tháng thứ tư kể từ ngày kết thúc năm dương lịch; nếu hạn nộp trùng ngày nghỉ thì được chuyển sang ngày làm việc liền kề theo quy định. Cá nhân chỉ có số thuế nộp thừa hoặc đủ điều kiện ủy quyền cho tổ chức chi trả quyết toán thay có thể không phải tự quyết toán.\n- Ngưỡng chứng từ thanh toán không dùng tiền mặt: khoản chi mua hàng hóa, dịch vụ từng lần có giá trị từ 5 triệu đồng trở lên phải có chứng từ thanh toán không dùng tiền mặt mới được tính vào chi phí được trừ khi tính thuế TNDN. Quy định cũng áp dụng khi mua của cùng một người bán nhiều lần trong ngày mà tổng giá trị từ 5 triệu đồng trở lên.\n- Thuế suất TNDN theo quy mô doanh thu: theo Điều 11 Nghị định 320/2025/NĐ-CP, mức 15% áp dụng cho doanh nghiệp có tổng doanh thu năm không quá 3 tỷ đồng; mức 17% áp dụng cho doanh nghiệp có tổng doanh thu năm trên 3 tỷ đồng đến không quá 50 tỷ đồng, nếu đáp ứng đủ điều kiện. Doanh thu để xác định mức thuế suất được lấy theo kỳ tính thuế năm trước liền kề và quy đổi về 12 tháng nếu hoạt động dưới 12 tháng.\n- Miễn thuế và giảm thuế: doanh nghiệp có tổng doanh thu năm từ 1 tỷ đồng trở xuống được miễn thuế TNDN nếu đáp ứng điều kiện (không áp dụng cho công ty con, công ty liên kết không đủ điều kiện). Ngoài ra, doanh nghiệp có tổng doanh thu năm không quá 10 tỷ đồng, nếu đáp ứng điều kiện, được giảm 30% số thuế TNDN phải nộp của kỳ tính thuế năm 2026 theo Nghị quyết số 43/2026/QH16 và Nghị định số 398/2026/NĐ-CP.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, tổ chức kinh tế — cần rà soát sổ sách, hoàn thiện chứng từ (đặc biệt là chứng từ thanh toán không dùng tiền mặt cho các khoản chi từ 5 triệu đồng), xác định đúng mức thuế suất và điều kiện miễn, giảm thuế trước khi lập tờ khai quyết toán.\n- Tổ chức chi trả thu nhập từ tiền lương, tiền công — có trách nhiệm khấu trừ, kê khai và quyết toán thuế TNCN thay cho người lao động đủ điều kiện ủy quyền, bảo đảm đúng thời hạn 31/3/2027.\n- Cá nhân có thu nhập từ nhiều nơi hoặc có số thuế phải nộp thêm — cần chủ động quyết toán TNCN đúng thời hạn để tránh bị tính tiền chậm nộp; cá nhân được hoàn thuế nên quyết toán để nhận lại số nộp thừa.\n- Lưu ý: hồ sơ, biểu mẫu và trình tự cụ thể thực hiện theo Luật Quản lý thuế số 108/2025/QH15, Nghị định 252/2026/NĐ-CP, Thông tư 89/2026/TT-BTC và các văn bản về chính sách thuế TNDN, TNCN; cần đối chiếu văn bản gốc và hướng dẫn của cơ quan thuế.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên bắt đầu công tác quyết toán sớm, kiểm tra tính hợp lệ của chứng từ và điều kiện áp dụng mức thuế suất, miễn, giảm thuế để tối ưu nghĩa vụ thuế trong khuôn khổ pháp luật và tránh rủi ro bị loại chi phí, truy thu, xử phạt. Cá nhân có thu nhập từ nhiều nguồn nên rà soát lại các khoản thu nhập, giảm trừ gia cảnh và chứng từ khấu trừ thuế trước khi quyết toán. NTVLaw hỗ trợ tư vấn pháp lý về thuế, rà soát hồ sơ quyết toán, xử lý vướng mắc với cơ quan thuế và quản trị tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-28",
    image: "/kien-thuc/quyet-toan-thue-tndn-tncn-2026-han-31-3-2027.jpg",
  },
  {
    id: "92",
    slug: "nghi-dinh-428-2026-kinh-doanh-casino",
    title:
      "Nghị định 428/2026/NĐ-CP về kinh doanh casino: siết điều kiện kinh doanh, kiểm soát người chơi và dòng tiền; hiệu lực 15/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 428/2026/NĐ-CP ngày 30/11/2026 về kinh doanh casino, có hiệu lực từ 15/01/2027 và thay thế Nghị định 03/2017/NĐ-CP. Nghị định gồm 8 chương, 50 điều; yêu cầu dự án có tổng vốn đầu tư tối thiểu 2 tỷ USD, kiểm soát chặt người Việt Nam vào chơi và tăng cường phòng, chống rửa tiền.",
    content:
      "Ngày 30/11/2026, Chính phủ ban hành Nghị định số 428/2026/NĐ-CP về kinh doanh casino. Nghị định gồm 8 chương, 50 điều, có hiệu lực thi hành từ ngày 15/01/2027, thay thế Nghị định số 03/2017/NĐ-CP (đã được sửa đổi, bổ sung bởi Nghị định số 145/2024/NĐ-CP) và bãi bỏ Điều 8 Nghị định số 151/2018/NĐ-CP. Văn bản hoàn thiện khung pháp lý về điều kiện kinh doanh, quản lý hoạt động casino, gắn kinh doanh casino với phát triển du lịch, thương mại, đồng thời tăng cường kiểm soát người chơi và dòng tiền.\n\n![Bàn chơi bài blackjack trải nỉ xanh với các chồng phỉnh và lá bài](/kien-thuc/nghi-dinh-428-2026-kinh-doanh-casino-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Điều kiện kinh doanh và vốn đầu tư: doanh nghiệp chỉ được tổ chức kinh doanh casino khi có Giấy chứng nhận đủ điều kiện kinh doanh casino; hoạt động casino phải gắn với hoạt động kinh doanh chính. Dự án phải có tổng vốn đầu tư tối thiểu 2 tỷ USD và doanh nghiệp phải giải ngân tối thiểu 50% tổng vốn đầu tư để được xem xét cấp Giấy chứng nhận.\n- Điều kiện với người Việt Nam vào chơi: người Việt Nam vào chơi phải đủ 21 tuổi trở lên và có đầy đủ năng lực hành vi dân sự; chỉ được chơi tại các điểm kinh doanh casino được phép thí điểm hoặc được chính thức cho phép. Vé vào chơi là 2,5 triệu đồng/24 giờ liên tục/người hoặc 50 triệu đồng/tháng/người.\n- Kiểm soát dòng tiền: người chơi chỉ được dùng đồng Việt Nam để đổi lấy đồng tiền quy ước (phỉnh) tại điểm kinh doanh; hoạt động thu, chi ngoại tệ phải được Ngân hàng Nhà nước cấp phép. Doanh nghiệp phải kiểm toán hằng năm và thực hiện công khai báo cáo tài chính theo quy định.\n- Giám sát điểm kinh doanh: điểm kinh doanh casino phải được cách ly với khu vực kinh doanh khác, có cửa ra vào riêng; lắp đặt hệ thống camera giám sát hoạt động 24/24 giờ và lưu trữ hình ảnh tối thiểu 180 ngày kể từ ngày ghi hình.\n- Các hành vi bị nghiêm cấm: Nghị định quy định 18 nhóm hành vi bị nghiêm cấm, trong đó có kinh doanh casino khi chưa có Giấy chứng nhận; chuyển nhượng, cho thuê, cho mượn điểm kinh doanh, máy, bàn trò chơi; cho người không thuộc đối tượng được phép vào chơi; gian lận; tổ chức trò chơi có thưởng trái phép qua internet; buôn lậu, vận chuyển trái phép ngoại tệ, rửa tiền, tài trợ khủng bố và mại dâm.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp đầu tư, kinh doanh casino và nhà đầu tư các dự án khu phức hợp nghỉ dưỡng có casino — cần rà soát năng lực tài chính, tiến độ giải ngân và hệ thống quản trị, kiểm soát nội bộ để đáp ứng điều kiện cấp Giấy chứng nhận và duy trì hoạt động hợp pháp.\n- Người chơi là người Việt Nam và người nước ngoài — cần nắm rõ điều kiện về độ tuổi, địa điểm được phép chơi và mức vé vào chơi áp dụng cho người Việt Nam.\n- Tổ chức tín dụng, cơ quan quản lý ngoại hối và phòng, chống rửa tiền — tham gia kiểm soát dòng tiền, hoạt động thu chi ngoại tệ liên quan đến kinh doanh casino.\n- Lưu ý: điều kiện, trình tự, thủ tục cấp phép và quản lý cụ thể thực hiện theo Nghị định 428/2026/NĐ-CP và các văn bản liên quan; doanh nghiệp đang hoạt động cần lưu ý quy định chuyển tiếp trong Nghị định.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp kinh doanh casino và nhà đầu tư dự án có cấu phần casino nên sớm đánh giá mức độ đáp ứng các điều kiện mới về vốn, giải ngân, quản trị và kiểm soát dòng tiền, đồng thời xây dựng quy trình tuân thủ về phòng, chống rửa tiền để hạn chế rủi ro pháp lý. Việc chuẩn bị hồ sơ và hệ thống kiểm soát nội bộ bài bản ngay từ đầu sẽ giúp doanh nghiệp thuận lợi khi xin cấp Giấy chứng nhận. NTVLaw hỗ trợ tư vấn pháp lý về đầu tư có điều kiện, giấy phép kinh doanh, tuân thủ phòng chống rửa tiền và quản trị doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-28",
    image: "/kien-thuc/nghi-dinh-428-2026-kinh-doanh-casino.jpg",
  },
  {
    id: "91",
    slug: "nghi-dinh-452-2026-sua-doi-linh-vuc-duong-bo",
    title:
      "Nghị định 452/2026/NĐ-CP: sửa đổi 5 nghị định lĩnh vực đường bộ, phân cấp cấp phép vận chuyển hàng nguy hiểm về cấp tỉnh; hiệu lực 15/02/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 452/2026/NĐ-CP ngày 23/12/2026 sửa đổi, bổ sung một số điều của 5 nghị định trong lĩnh vực đường bộ, có hiệu lực từ 15/02/2027. Thẩm quyền cấp Giấy phép vận chuyển hàng hóa nguy hiểm được chuyển từ Bộ Công Thương về Ủy ban nhân dân cấp tỉnh; đồng thời bổ sung 5 trường hợp được miễn cấp giấy phép và đơn giản hóa thủ tục đào tạo, sát hạch lái xe.",
    content:
      "Ngày 23/12/2026, Chính phủ ban hành Nghị định số 452/2026/NĐ-CP sửa đổi, bổ sung một số điều của các nghị định trong lĩnh vực đường bộ (sửa đổi, bổ sung 5 nghị định). Nghị định có hiệu lực thi hành từ ngày 15/02/2027, riêng quy định tại Điều 30 của Nghị định có hiệu lực thi hành từ ngày 01/7/2026. Văn bản tiếp tục đẩy mạnh phân cấp, phân quyền cho chính quyền địa phương và cải cách thủ tục hành chính trong quản lý vận tải đường bộ, vận chuyển hàng hóa nguy hiểm và đào tạo, sát hạch lái xe.\n\n![Nút giao thông đường bộ nhiều tầng nhìn từ trên cao](/kien-thuc/nghi-dinh-452-2026-sua-doi-linh-vuc-duong-bo-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Phân cấp thẩm quyền cấp phép vận chuyển hàng hóa nguy hiểm: thẩm quyền cấp Giấy phép vận chuyển hàng hóa nguy hiểm được chuyển từ Bộ Công Thương về Ủy ban nhân dân cấp tỉnh (sửa đổi quy định tại Nghị định số 161/2024/NĐ-CP). Ủy ban nhân dân cấp tỉnh cấp phép cho tổ chức có trụ sở hoặc chi nhánh và cá nhân đăng ký thường trú trên địa bàn, trừ các trường hợp thuộc thẩm quyền của Bộ Quốc phòng; hàng nguy hiểm loại 7 thực hiện theo pháp luật về năng lượng nguyên tử.\n- Bổ sung trường hợp thu hồi giấy phép: Nghị định bổ sung quy định thu hồi Giấy phép vận chuyển hàng hóa nguy hiểm trong trường hợp giấy phép được cấp không đúng thẩm quyền hoặc không đúng quy định của pháp luật.\n- Năm trường hợp được miễn cấp giấy phép vận chuyển hàng hóa nguy hiểm: khí thiên nhiên hóa lỏng (LNG) và khí thiên nhiên nén (CNG) có tổng khối lượng dưới 1.080 kg; khí dầu mỏ hóa lỏng (LPG) có tổng khối lượng dưới 2.250 kg; nhiên liệu lỏng có tổng dung tích dưới 1.500 lít; hóa chất bảo vệ thực vật có tổng khối lượng dưới 1.000 kg; và các hóa chất nguy hiểm độc hại còn lại thuộc hàng loại 6.\n- Đơn giản hóa thủ tục đào tạo, sát hạch lái xe: Nghị định sửa đổi, bổ sung Nghị định số 94/2026/NĐ-CP về hoạt động đào tạo và sát hạch lái xe theo hướng giảm thời gian giải quyết thủ tục và tăng cường sử dụng dữ liệu điện tử, trong đó thời gian cấp lại giấy chứng nhận giáo viên dạy thực hành lái xe được rút từ 2 ngày làm việc xuống còn 1 ngày làm việc.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, hợp tác xã, hộ kinh doanh vận tải và cá nhân vận chuyển hàng hóa nguy hiểm — nộp hồ sơ xin cấp giấy phép tại Ủy ban nhân dân cấp tỉnh nơi có trụ sở, chi nhánh hoặc nơi thường trú; cần lưu ý các trường hợp được miễn cấp phép để thực hiện đúng quy định.\n- Cơ sở đào tạo lái xe, trung tâm sát hạch và giáo viên dạy thực hành lái xe — được hưởng thủ tục đơn giản hơn, thời gian giải quyết ngắn hơn và quy trình điện tử hóa.\n- Người dân học và thi lấy giấy phép lái xe — hưởng lợi từ việc cải cách, số hóa thủ tục trong hoạt động đào tạo, sát hạch.\n- Lưu ý: danh mục hàng hóa nguy hiểm, điều kiện, trình tự, thủ tục cụ thể thực hiện theo Nghị định 452/2026/NĐ-CP và các nghị định được sửa đổi, bổ sung (trong đó có Nghị định 161/2024/NĐ-CP và Nghị định 94/2026/NĐ-CP); cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nCác đơn vị vận tải hàng hóa nguy hiểm nên rà soát lại hồ sơ, xác định đúng cơ quan có thẩm quyền cấp phép theo quy định mới và đánh giá xem hoạt động của mình có thuộc trường hợp được miễn cấp phép hay không để tránh vi phạm. Cơ sở đào tạo, sát hạch lái xe nên cập nhật quy trình điện tử để tận dụng việc rút ngắn thời gian giải quyết thủ tục. NTVLaw hỗ trợ tư vấn pháp lý về vận tải, giấy phép, xử phạt vi phạm hành chính trong lĩnh vực giao thông và thủ tục hành chính cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-28",
    image: "/kien-thuc/nghi-dinh-452-2026-sua-doi-linh-vuc-duong-bo.jpg",
  },
  {
    id: "90",
    slug: "nghi-dinh-423-2026-ho-tro-hoc-tap-dan-toc-thieu-so-rat-it-nguoi",
    title:
      "Nghị định 423/2026/NĐ-CP: ưu tiên tuyển sinh và hỗ trợ học tập cho người dân tộc thiểu số rất ít người; áp dụng từ 12/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 423/2026/NĐ-CP ngày 26/11/2026 quy định chính sách ưu tiên tuyển sinh và hỗ trợ học tập đối với người học thuộc các dân tộc thiểu số rất ít người, áp dụng từ 12/01/2027 và thay thế Nghị định 57/2017/NĐ-CP. Mức hỗ trợ học tập hằng tháng từ 759.000 đồng đến 3.630.000 đồng/người tùy cấp học.",
    content:
      "Ngày 26/11/2026, Chính phủ ban hành Nghị định số 423/2026/NĐ-CP quy định chính sách ưu tiên tuyển sinh và hỗ trợ học tập đối với người học thuộc các dân tộc thiểu số rất ít người. Nghị định được áp dụng từ ngày 12/01/2027 và thay thế Nghị định số 57/2017/NĐ-CP. Chính sách hướng đến bảo đảm bình đẳng về cơ hội học tập, nâng cao chất lượng nguồn nhân lực cho các dân tộc thiểu số rất ít người theo pháp luật về công tác dân tộc.\n\n![Ba học sinh mặc đồng phục ngồi đọc sách trong thư viện](/kien-thuc/nghi-dinh-423-2026-ho-tro-hoc-tap-dan-toc-thieu-so-rat-it-nguoi-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Đối tượng áp dụng: người học thuộc các dân tộc thiểu số rất ít người theo quy định của pháp luật về công tác dân tộc; danh sách các dân tộc này do cơ quan quản lý nhà nước về công tác dân tộc phê duyệt.\n- Ưu tiên tuyển sinh: người học được tiếp nhận vào cơ sở giáo dục phù hợp với độ tuổi và chương trình đã hoàn thành; được tuyển thẳng vào trường dự bị đại học và cơ sở giáo dục nghề nghiệp. Khi dự tuyển đại học, thạc sĩ, tiến sĩ, người học được ưu tiên ở mức cao nhất trong nhóm đối tượng chính sách, nhưng vẫn phải đáp ứng điều kiện tuyển sinh của cơ sở đào tạo; mức ưu tiên cụ thể do Bộ Giáo dục và Đào tạo quy định.\n- Mức hỗ trợ học tập hằng tháng theo cấp học: trẻ em tại cơ sở giáo dục mầm non 759.000 đồng/người/tháng; học sinh phổ thông, trường trung học nghề, học viên giáo dục thường xuyên cấp trung học cơ sở, trung học phổ thông 1.012.000 đồng/người/tháng; học sinh, học viên bán trú 1.518.000 đồng/người/tháng; học sinh học tại trường phổ thông dân tộc nội trú, trường dự bị đại học, trường trung cấp, trường cao đẳng 2.530.000 đồng/người/tháng; sinh viên, học viên cao học, nghiên cứu sinh tại cơ sở giáo dục đại học 3.630.000 đồng/người/tháng.\n- Cách tính thời gian hưởng hỗ trợ: người học học đủ từ 9 tháng trở lên trong năm học theo kế hoạch đào tạo được hưởng hỗ trợ 12 tháng; học dưới 9 tháng được hưởng theo số tháng thực học; năm đầu và năm cuối của khóa học được tính theo số tháng học thực tế.\n- Không hưởng trùng chính sách: trong cùng một thời gian, người học đã hưởng sinh hoạt phí theo Nghị định số 176/2026/NĐ-CP hoặc học bổng theo Nghị định số 179/2026/NĐ-CP thì không được đồng thời hưởng hỗ trợ học tập theo Nghị định này.\n\n## Đối tượng & phạm vi áp dụng\n\n- Học sinh, sinh viên, học viên cao học và nghiên cứu sinh là người dân tộc thiểu số rất ít người — được ưu tiên tuyển sinh và hỗ trợ kinh phí học tập hằng tháng, giảm gánh nặng tài chính cho gia đình.\n- Phụ huynh, gia đình người học thuộc nhóm đối tượng — cần nắm rõ mức hỗ trợ, điều kiện và thủ tục để bảo đảm quyền lợi học tập cho con em.\n- Cơ sở giáo dục, cơ quan quản lý giáo dục và cơ quan công tác dân tộc tại địa phương — thực hiện việc xác định đối tượng, chi trả hỗ trợ và tổ chức tuyển sinh ưu tiên theo quy định mới.\n- Lưu ý: điều kiện, hồ sơ và thủ tục cụ thể thực hiện theo Nghị định 423/2026/NĐ-CP và hướng dẫn của Bộ Giáo dục và Đào tạo; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nGia đình và người học thuộc các dân tộc thiểu số rất ít người nên chủ động liên hệ cơ sở giáo dục và cơ quan công tác dân tộc tại địa phương để được hướng dẫn xác định đối tượng, chuẩn bị hồ sơ và thụ hưởng kịp thời chính sách hỗ trợ từ ngày 12/01/2027, đồng thời lưu ý nguyên tắc không hưởng trùng chính sách. NTVLaw hỗ trợ tư vấn pháp lý về chính sách an sinh xã hội, giáo dục, thủ tục hành chính và bảo vệ quyền lợi hợp pháp của người dân. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-28",
    image: "/kien-thuc/nghi-dinh-423-2026-ho-tro-hoc-tap-dan-toc-thieu-so-rat-it-nguoi.jpg",
  },
  {
    id: "89",
    slug: "nghi-dinh-409-2026-huong-dan-luat-tro-giup-phap-ly",
    title:
      "Nghị định 409/2026/NĐ-CP hướng dẫn Luật Trợ giúp pháp lý (sửa đổi): mở rộng đối tượng được trợ giúp pháp lý miễn phí từ 01/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 409/2026/NĐ-CP hướng dẫn Luật Trợ giúp pháp lý (sửa đổi) số 05/2026/QH16, cùng Thông tư 18/2026/TT-BTP, có hiệu lực từ 01/01/2027 và thay thế Nghị định 144/2017/NĐ-CP. Từ thời điểm này, đối tượng được trợ giúp pháp lý miễn phí được mở rộng, trong đó bổ sung người thuộc hộ cận nghèo và nhiều nhóm yếu thế khác.",
    content:
      "Chính phủ ban hành Nghị định số 409/2026/NĐ-CP quy định chi tiết và hướng dẫn thi hành một số điều của Luật Trợ giúp pháp lý (sửa đổi) — Luật số 05/2026/QH16 được Quốc hội thông qua ngày 23/4/2026. Nghị định số 409/2026/NĐ-CP và Thông tư số 18/2026/TT-BTP của Bộ Tư pháp cùng có hiệu lực thi hành từ ngày 01/01/2027, thay thế Nghị định số 144/2017/NĐ-CP. Văn bản hoàn thiện cơ chế bảo đảm quyền được trợ giúp pháp lý miễn phí của người dân, nhất là các nhóm yếu thế, phù hợp với mô hình tổ chức bộ máy và hệ thống pháp luật mới.\n\n![Búa gỗ của thẩm phán đặt cạnh một cuốn sách luật trên bàn làm việc](/kien-thuc/nghi-dinh-409-2026-huong-dan-luat-tro-giup-phap-ly-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Mở rộng đối tượng được trợ giúp pháp lý miễn phí: Luật Trợ giúp pháp lý (sửa đổi) mà Nghị định 409/2026/NĐ-CP hướng dẫn thi hành đã bổ sung người thuộc hộ cận nghèo vào nhóm được trợ giúp pháp lý miễn phí đối với các vụ việc liên quan đến quyền và lợi ích hợp pháp của họ, bên cạnh nhiều nhóm yếu thế được bổ sung khác.\n- Các nhóm được bổ sung: người dân tộc thiểu số rất ít người, không phụ thuộc nơi cư trú; người lao động có thu nhập thấp là người bị buộc tội hoặc bị hại; người gặp khó khăn đột xuất do thiên tai, hỏa hoạn khi vụ việc liên quan trực tiếp đến việc khắc phục hậu quả; cá nhân bị thiệt hại không thuê người bảo vệ quyền, lợi ích hợp pháp theo Luật Trách nhiệm bồi thường của Nhà nước; người nước ngoài thuộc diện được trợ giúp theo điều ước quốc tế mà Việt Nam là thành viên.\n- Bỏ điều kiện khó khăn về tài chính với một số nhóm: thân nhân liệt sĩ, người có công nuôi liệt sĩ, người nhiễm chất độc hóa học (chất độc da cam) và người khuyết tật được trợ giúp pháp lý mà không phải chứng minh điều kiện khó khăn về tài chính như trước.\n- Đơn giản hóa thủ tục tiếp cận: người dân được nộp hồ sơ yêu cầu trợ giúp pháp lý trực tiếp, qua dịch vụ bưu chính hoặc trực tuyến qua Cổng Dịch vụ công quốc gia và ứng dụng định danh điện tử VNeID; không phải nộp lại giấy tờ đã có dữ liệu điện tử có giá trị pháp lý; trường hợp cấp bách có thể được thụ lý ngay và bổ sung giấy tờ sau.\n- Tổ chức thực hiện và đội ngũ: Nghị định quy định về tổ chức, hoạt động của Trung tâm trợ giúp pháp lý nhà nước, tiêu chuẩn bổ nhiệm Giám đốc, Phó Giám đốc Trung tâm, cùng chế độ đối với trợ giúp viên pháp lý và cộng tác viên, trong đó có chế độ bồi dưỡng khi tham gia tố tụng theo quy định.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân thuộc diện được trợ giúp pháp lý, đặc biệt là người thuộc hộ nghèo, hộ cận nghèo, người có công, người khuyết tật, người dân tộc thiểu số và các nhóm yếu thế — được tiếp cận dịch vụ pháp lý miễn phí thuận lợi hơn trong các vụ việc dân sự, hình sự, hành chính liên quan đến quyền, lợi ích hợp pháp của mình.\n- Trung tâm trợ giúp pháp lý nhà nước, trợ giúp viên pháp lý, luật sư và tổ chức ký hợp đồng thực hiện trợ giúp pháp lý — thực hiện theo quy định mới về tổ chức, tiêu chuẩn nhân sự, trình tự thủ tục và chế độ bồi dưỡng.\n- Cơ quan tiến hành tố tụng và cơ quan, tổ chức có liên quan — phối hợp bảo đảm quyền được trợ giúp pháp lý của người dân, nhất là trong các vụ án hình sự có người thuộc diện được trợ giúp.\n- Lưu ý: điều kiện, hồ sơ, trình tự, thủ tục cụ thể thực hiện theo Luật Trợ giúp pháp lý (sửa đổi), Nghị định 409/2026/NĐ-CP và Thông tư 18/2026/TT-BTP; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nNgười dân thuộc diện được trợ giúp pháp lý nên chủ động liên hệ Trung tâm trợ giúp pháp lý nhà nước tại địa phương để được hỗ trợ miễn phí khi có vướng mắc pháp lý, nhất là trong các vụ việc liên quan trực tiếp đến quyền lợi của mình. Việc nắm rõ các nhóm đối tượng được mở rộng từ ngày 01/01/2027 giúp người dân kịp thời thực hiện quyền của mình. Bên cạnh dịch vụ trợ giúp pháp lý miễn phí của Nhà nước, NTVLaw hỗ trợ tư vấn pháp lý, đại diện và bảo vệ quyền lợi khách hàng trong các lĩnh vực dân sự, hình sự, hành chính và tố tụng. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "toa-an",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-28",
    image: "/kien-thuc/nghi-dinh-409-2026-huong-dan-luat-tro-giup-phap-ly.jpg",
  },
  {
    id: "88",
    slug: "nghi-dinh-451-2026-khieu-nai-giai-quyet-khieu-nai-lao-dong",
    title:
      "Nghị định 451/2026/NĐ-CP: Rút ngắn thời hiệu khiếu nại về lao động xuống còn 90 ngày; hiệu lực từ 22/12/2026",
    excerpt:
      "Chính phủ ban hành Nghị định 451/2026/NĐ-CP ngày 22/12/2026 về khiếu nại và giải quyết khiếu nại trong lĩnh vực lao động, an toàn, vệ sinh lao động và người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng, hiệu lực ngay từ ngày ký và thay thế Nghị định 24/2018/NĐ-CP. Thời hiệu khiếu nại lần đầu được rút ngắn từ 180 ngày xuống còn 90 ngày.",
    content:
      "Ngày 22/12/2026, Chính phủ ban hành Nghị định số 451/2026/NĐ-CP quy định về khiếu nại và giải quyết khiếu nại trong lĩnh vực lao động, an toàn, vệ sinh lao động và người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng. Nghị định gồm 3 chương, 38 điều, có hiệu lực thi hành kể từ ngày ký ban hành (22/12/2026) và thay thế Nghị định số 24/2018/NĐ-CP. Văn bản được ban hành nhằm bảo đảm quyền khiếu nại của người lao động phù hợp với hệ thống pháp luật mới và mô hình chính quyền địa phương hai cấp.\n\n![Công nhân làm việc trên dây chuyền sản xuất trong nhà máy](/kien-thuc/nghi-dinh-451-2026-khieu-nai-giai-quyet-khieu-nai-lao-dong-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Rút ngắn thời hiệu khiếu nại lần đầu: thời hiệu khiếu nại lần đầu được rút từ 180 ngày xuống còn 90 ngày, kể từ ngày người khiếu nại nhận được hoặc biết được quyết định, hành vi bị khiếu nại. Trường hợp vì ốm đau, thiên tai, đi công tác, học tập ở nơi xa hoặc trở ngại khách quan khác mà không thực hiện được quyền khiếu nại đúng thời hiệu thì thời gian đó không tính vào thời hiệu; hết thời hiệu mà không có lý do chính đáng thì khiếu nại không được thụ lý.\n- Phạm vi điều chỉnh thống nhất: Nghị định điều chỉnh chung cả ba nhóm quan hệ gồm lao động, an toàn - vệ sinh lao động và người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng, thay cho việc áp dụng rải rác trước đây.\n- Thẩm quyền giải quyết khiếu nại lần đầu: người sử dụng lao động có trách nhiệm giải quyết khiếu nại lần đầu đối với quyết định, hành vi về lao động, an toàn - vệ sinh lao động của mình hoặc của người được giao phụ trách. Đối với người lao động đi làm việc ở nước ngoài, người đại diện theo pháp luật của doanh nghiệp, tổ chức đưa người lao động đi làm việc ở nước ngoài giải quyết khiếu nại lần đầu.\n- Thẩm quyền giải quyết khiếu nại lần hai: khi không đồng ý với kết quả giải quyết lần đầu hoặc quá thời hạn mà khiếu nại không được giải quyết, người khiếu nại có quyền khiếu nại lần hai đến người đứng đầu cơ quan chuyên môn thuộc Ủy ban nhân dân cấp tỉnh hoặc khởi kiện tại Tòa án theo quy định.\n- Hình thức và điều kiện thụ lý: đơn khiếu nại có thể gửi trực tiếp hoặc qua dịch vụ bưu chính; trường hợp nhiều người cùng khiếu nại về một nội dung thì phải cử người đại diện để trình bày. Người khiếu nại thực hiện quyền thông qua người đại diện phải có văn bản ủy quyền hợp lệ.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người lao động, người học nghề, tập nghề và người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng — cần nắm rõ thời hiệu 90 ngày để thực hiện quyền khiếu nại kịp thời, tránh bị từ chối thụ lý vì quá thời hiệu.\n- Người sử dụng lao động, doanh nghiệp, tổ chức đưa người lao động đi làm việc ở nước ngoài — là chủ thể có trách nhiệm tiếp nhận, giải quyết khiếu nại lần đầu; cần rà soát quy trình nội bộ để giải quyết đúng trình tự, thời hạn.\n- Cơ quan chuyên môn thuộc Ủy ban nhân dân cấp tỉnh — thực hiện thẩm quyền giải quyết khiếu nại lần hai theo mô hình tổ chức bộ máy mới.\n- Lưu ý: khiếu nại đã được thụ lý trước ngày 22/12/2026 tiếp tục được giải quyết theo Nghị định số 24/2018/NĐ-CP; trình tự, thủ tục, thời hạn cụ thể thực hiện theo Nghị định 451/2026/NĐ-CP, cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nNgười lao động khi cho rằng quyết định hoặc hành vi của người sử dụng lao động xâm phạm quyền, lợi ích hợp pháp của mình nên thực hiện quyền khiếu nại sớm, trong thời hiệu 90 ngày, đồng thời lưu giữ đầy đủ chứng cứ. Doanh nghiệp nên cập nhật quy trình tiếp nhận, giải quyết khiếu nại và phân công đầu mối phụ trách để tuân thủ đúng Nghị định mới. NTVLaw hỗ trợ tư vấn pháp lý về lao động, an toàn - vệ sinh lao động, đưa người lao động đi làm việc ở nước ngoài, khiếu nại và giải quyết tranh chấp lao động. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-28",
    image: "/kien-thuc/nghi-dinh-451-2026-khieu-nai-giai-quyet-khieu-nai-lao-dong.jpg",
  },
  {
    id: "87",
    slug: "nghi-dinh-450-2026-cat-giam-thu-tuc-khoa-hoc-cong-nghe",
    title:
      "Nghị định 450/2026/NĐ-CP: Cắt giảm điều kiện, phân cấp thủ tục trong lĩnh vực khoa học, công nghệ; hiệu lực 01/3/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 450/2026/NĐ-CP ngày 22/12/2026 sửa đổi, bổ sung các Nghị định 23/2025, 332/2025 và 101/2026 nhằm phân cấp, cắt giảm thủ tục hành chính thuộc lĩnh vực của Bộ Khoa học và Công nghệ, hiệu lực từ 01/3/2027. Nghị định bãi bỏ điều kiện thành lập, đăng ký hoạt động đối với dịch vụ đánh giá, giám định công nghệ và giảm yêu cầu kinh nghiệm chuyên gia từ 2 năm xuống 1 năm.",
    content:
      "Ngày 22/12/2026, Chính phủ ban hành Nghị định số 450/2026/NĐ-CP sửa đổi, bổ sung một số điều của các nghị định trong lĩnh vực khoa học và công nghệ, nhằm đẩy mạnh phân cấp, phân quyền và cắt giảm thủ tục hành chính, điều kiện kinh doanh. Nghị định có hiệu lực thi hành từ ngày 01/3/2027, sửa đổi, bổ sung Nghị định số 23/2025/NĐ-CP về chữ ký điện tử và dịch vụ tin cậy, Nghị định số 332/2025/NĐ-CP về an toàn bức xạ và hạt nhân, và Nghị định số 101/2026/NĐ-CP hướng dẫn Luật Chuyển giao công nghệ.\n\n![Thiết bị kính hiển vi và máy móc phân tích trong phòng thí nghiệm](/kien-thuc/nghi-dinh-450-2026-cat-giam-thu-tuc-khoa-hoc-cong-nghe-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Cắt giảm điều kiện đối với dịch vụ đánh giá, giám định công nghệ: bãi bỏ điều kiện về thành lập và đăng ký hoạt động đối với tổ chức cung cấp dịch vụ đánh giá, giám định công nghệ, giảm rào cản gia nhập thị trường cho doanh nghiệp.\n- Giảm yêu cầu về kinh nghiệm: yêu cầu về thời gian kinh nghiệm đối với chuyên gia đánh giá, giám định viên công nghệ được giảm từ 2 năm xuống còn 1 năm.\n- Phân cấp thẩm quyền: chuyển thẩm quyền phê duyệt Chương trình quốc gia phát triển thị trường khoa học và công nghệ từ Thủ tướng Chính phủ cho Bộ trưởng Bộ Khoa học và Công nghệ, rút ngắn quy trình quyết định.\n- Đơn giản hóa thủ tục liên quan: bãi bỏ Điều 43 của Nghị định số 15/2026/NĐ-CP; đồng thời điều chỉnh một số quy định về chữ ký điện tử, dịch vụ tin cậy và an toàn bức xạ, hạt nhân theo hướng phân cấp cho cơ quan chuyên môn.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, tổ chức hoạt động trong lĩnh vực đánh giá, giám định, chuyển giao công nghệ — được giảm điều kiện gia nhập và yêu cầu kinh nghiệm, thuận lợi hơn khi tham gia thị trường khoa học và công nghệ.\n- Doanh nghiệp cung cấp dịch vụ chữ ký điện tử, dịch vụ tin cậy và tổ chức, cá nhân hoạt động trong lĩnh vực năng lượng nguyên tử, an toàn bức xạ — cần cập nhật các thủ tục được sửa đổi, phân cấp.\n- Người dân, doanh nghiệp thực hiện thủ tục hành chính thuộc lĩnh vực khoa học và công nghệ — hưởng lợi từ việc rút ngắn quy trình, giảm giấy tờ, phân cấp về cơ quan gần dân hơn.\n- Lưu ý: nội dung, trình tự, thủ tục cụ thể thực hiện theo Nghị định 450/2026/NĐ-CP và các nghị định được sửa đổi, bổ sung; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp trong lĩnh vực công nghệ, đánh giá - giám định công nghệ nên rà soát lại điều kiện hoạt động và hồ sơ nhân sự để tận dụng các quy định mới có hiệu lực từ ngày 01/3/2027, đồng thời lưu ý các thủ tục đã được phân cấp để nộp hồ sơ đúng cơ quan có thẩm quyền. NTVLaw hỗ trợ tư vấn pháp lý về chuyển giao công nghệ, điều kiện kinh doanh, sở hữu trí tuệ và thủ tục hành chính cho doanh nghiệp khoa học - công nghệ. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-28",
    image: "/kien-thuc/nghi-dinh-450-2026-cat-giam-thu-tuc-khoa-hoc-cong-nghe.jpg",
  },
  {
    id: "86",
    slug: "nghi-dinh-449-2026-xuat-xu-hang-hoa-giay-chung-nhan-xuat-xu",
    title:
      "Nghị định 449/2026/NĐ-CP: Quy định chi tiết về xuất xứ hàng hóa và cấp Giấy chứng nhận xuất xứ (C/O); hiệu lực 01/7/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 449/2026/NĐ-CP ngày 22/12/2026 quy định chi tiết Luật Quản lý ngoại thương về xuất xứ hàng hóa, hiệu lực từ 01/7/2027. Giấy chứng nhận xuất xứ hàng hóa (C/O) có thể được cấp trước hoặc tại thời điểm xuất khẩu; Nghị định nêu rõ các trường hợp cấp lại, từ chối cấp và thu hồi C/O.",
    content:
      "Ngày 22/12/2026, Chính phủ ban hành Nghị định số 449/2026/NĐ-CP quy định chi tiết một số điều của Luật Quản lý ngoại thương về xuất xứ hàng hóa. Nghị định có hiệu lực thi hành từ ngày 01/7/2027; riêng khoản 3 và khoản 4 Điều 26 có hiệu lực từ ngày 22/12/2026. Văn bản hoàn thiện khung pháp lý về xác định, chứng nhận và kiểm tra xuất xứ hàng hóa xuất khẩu, nhập khẩu trong bối cảnh Việt Nam tham gia nhiều hiệp định thương mại tự do.\n\n![Cần cẩu bốc dỡ container tại cảng hàng hóa lúc hoàng hôn](/kien-thuc/nghi-dinh-449-2026-xuat-xu-hang-hoa-giay-chung-nhan-xuat-xu-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Thời điểm cấp Giấy chứng nhận xuất xứ hàng hóa (C/O): C/O có thể được cấp trước hoặc tại thời điểm hàng hóa được xuất khẩu, tạo thuận lợi về thời gian cho doanh nghiệp.\n- Các trường hợp cấp lại C/O: Nghị định quy định cụ thể 5 trường hợp được cấp lại Giấy chứng nhận xuất xứ hàng hóa, chẳng hạn khi C/O bị mất, thất lạc, hư hỏng hoặc có sai sót cần điều chỉnh.\n- Các trường hợp từ chối cấp C/O: quy định 7 trường hợp cơ quan, tổ chức có thẩm quyền từ chối cấp C/O, trong đó có trường hợp hồ sơ không hợp lệ, không chứng minh được xuất xứ hoặc có dấu hiệu gian lận.\n- Các trường hợp thu hồi C/O: nêu 4 trường hợp thu hồi Giấy chứng nhận xuất xứ đã cấp, như C/O được cấp không đúng quy định hoặc dựa trên thông tin không chính xác.\n- Chống gian lận xuất xứ: Nghị định tăng cường cơ sở pháp lý để kiểm tra, xác minh và xử lý hành vi gian lận, giả mạo xuất xứ, bảo vệ uy tín hàng hóa Việt Nam và quyền lợi doanh nghiệp làm ăn chân chính.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp xuất khẩu, nhập khẩu hàng hóa — cần nắm rõ quy trình, hồ sơ đề nghị cấp C/O, các trường hợp bị từ chối hoặc thu hồi để được hưởng ưu đãi thuế quan theo các hiệp định thương mại và tránh rủi ro pháp lý.\n- Thương nhân, tổ chức sản xuất hàng xuất khẩu — cần lưu giữ đầy đủ chứng từ chứng minh nguồn gốc nguyên liệu và quá trình sản xuất để đáp ứng tiêu chí xuất xứ.\n- Cơ quan, tổ chức được ủy quyền cấp C/O — thực hiện việc cấp, cấp lại, từ chối, thu hồi C/O theo quy định mới.\n- Lưu ý: tiêu chí xuất xứ, hồ sơ, quy trình cụ thể thực hiện theo Nghị định 449/2026/NĐ-CP, Luật Quản lý ngoại thương và điều ước quốc tế liên quan; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp xuất khẩu nên chuẩn hóa hệ thống lưu trữ chứng từ về nguyên liệu, quy trình sản xuất và chuẩn bị hồ sơ C/O đầy đủ để tận dụng ưu đãi thuế quan, đồng thời phòng ngừa rủi ro bị từ chối hoặc thu hồi C/O do gian lận xuất xứ. Việc tuân thủ đúng quy tắc xuất xứ còn giúp doanh nghiệp tránh các biện pháp phòng vệ thương mại từ nước nhập khẩu. NTVLaw hỗ trợ tư vấn pháp lý về thương mại quốc tế, quy tắc xuất xứ, hải quan và phòng vệ thương mại cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-28",
    image: "/kien-thuc/nghi-dinh-449-2026-xuat-xu-hang-hoa-giay-chung-nhan-xuat-xu.jpg",
  },
  {
    id: "85",
    slug: "thong-tu-165-2026-cong-bo-thong-tin-thi-truong-tai-san-ma-hoa",
    title:
      "Thông tư 165/2026/TT-BTC: Chế độ báo cáo, công bố thông tin trên thị trường tài sản mã hóa; hiệu lực 18/12/2026",
    excerpt:
      "Bộ Tài chính ban hành Thông tư 165/2026/TT-BTC hướng dẫn chế độ báo cáo và công bố thông tin trong giai đoạn thí điểm thị trường tài sản mã hóa theo Nghị quyết 05/2025/NQ-CP, hiệu lực từ 18/12/2026. Sàn giao dịch phải báo cáo Ủy ban Chứng khoán Nhà nước chậm nhất 15 giờ hằng ngày và công bố công khai thông tin giao dịch; sự cố công nghệ phải báo cáo trong vòng 24 giờ.",
    content:
      "Bộ Tài chính đã ban hành Thông tư số 165/2026/TT-BTC quy định chế độ báo cáo và công bố thông tin trên thị trường tài sản mã hóa. Thông tư có hiệu lực thi hành từ ngày 18/12/2026, hướng dẫn triển khai trong giai đoạn thí điểm thị trường tài sản mã hóa theo Nghị quyết số 05/2025/NQ-CP của Chính phủ. Ủy ban Chứng khoán Nhà nước là đầu mối tiếp nhận báo cáo. Đây là lần đầu Việt Nam có khung pháp lý về minh bạch thông tin cho thị trường tài sản mã hóa.\n\n![Màn hình hiển thị biểu đồ giao dịch cặp Bitcoin trên Đô la Mỹ](/kien-thuc/thong-tu-165-2026-cong-bo-thong-tin-thi-truong-tai-san-ma-hoa-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Công bố thông tin trong giờ giao dịch: tổ chức cung ứng dịch vụ tài sản mã hóa (sàn giao dịch) phải công bố công khai trên trang thông tin điện tử các nhóm thông tin như tổng số loại tài sản mã hóa được phép giao dịch và tình trạng từng loại; giá và khối lượng giao dịch gần nhất, giá cao nhất, thấp nhất và mức biến động trong ngày; tối thiểu ba mức giá chào mua, chào bán tốt nhất kèm khối lượng; giá trị giao dịch mua, bán của nhà đầu tư nước ngoài theo từng loại tài sản.\n- Báo cáo định kỳ: sàn phải báo cáo Ủy ban Chứng khoán Nhà nước kết quả hoạt động giao dịch của ngày liền trước, chậm nhất vào 15 giờ hằng ngày; báo cáo tình hình thị trường hằng tháng (trước ngày 10) và các báo cáo theo tuần, theo kỳ 6 tháng.\n- Báo cáo bất thường: khi xảy ra sự cố công nghệ ảnh hưởng đến việc thực hiện giao dịch cho khách hàng, sàn phải báo cáo trong vòng 24 giờ kể từ khi phát hiện, kèm mô tả và phương án khắc phục; thay đổi hệ thống ảnh hưởng đến việc tách biệt tài sản khách hàng phải báo cáo trước khi thực hiện.\n- Công bố khi đưa vào hoặc hủy giao dịch: việc lựa chọn một tài sản mã hóa đưa vào giao dịch hoặc hủy, hạn chế giao dịch phải được công bố trước ít nhất 7 ngày.\n- Nghĩa vụ của tổ chức phát hành: công bố bản cáo bạch trước khi chào bán; công bố thông tin khi sửa đổi, bổ sung cáo bạch trong vòng 24 giờ; công bố kết quả đợt chào bán trong 7 ngày và báo cáo định kỳ 6 tháng về việc thực hiện cam kết với nhà đầu tư.\n- Nguyên tắc minh bạch: thông tin công bố phải chính xác, trung thực, kịp thời, đầy đủ, không gây hiểu nhầm, được công bố song ngữ Việt - Anh; tài liệu, dữ liệu điện tử phải lưu giữ tối thiểu 10 năm và thông tin công bố phải truy cập được trên trang điện tử ít nhất 5 năm.\n\n## Đối tượng & phạm vi áp dụng\n\n- Tổ chức cung ứng dịch vụ tài sản mã hóa (sàn giao dịch) và tổ chức phát hành tài sản mã hóa — là chủ thể trực tiếp thực hiện nghĩa vụ báo cáo, công bố thông tin; cần xây dựng quy trình, hạ tầng công nghệ đáp ứng thời hạn chặt chẽ.\n- Nhà đầu tư, gồm cả tổ chức, cá nhân nước ngoài tham gia thị trường — được tiếp cận thông tin minh bạch hơn để đánh giá rủi ro; nghĩa vụ báo cáo, công bố không áp dụng trực tiếp cho nhà đầu tư cá nhân.\n- Doanh nghiệp công nghệ tài chính, tổ chức có liên quan — cần lưu ý đây là giai đoạn thí điểm, khung pháp lý có thể tiếp tục được điều chỉnh.\n- Lưu ý: nội dung, biểu mẫu, thời hạn báo cáo cụ thể thực hiện theo Thông tư 165/2026/TT-BTC và Nghị quyết 05/2025/NQ-CP; đây là chính sách thí điểm, cần đối chiếu văn bản gốc và các văn bản sửa đổi (nếu có).\n\n## Khuyến nghị từ NTVLaw\n\nTổ chức cung ứng dịch vụ và phát hành tài sản mã hóa nên khẩn trương xây dựng quy trình báo cáo, công bố thông tin và hệ thống lưu trữ dữ liệu để đáp ứng các mốc thời hạn nghiêm ngặt, đặc biệt là nghĩa vụ báo cáo trước 15 giờ hằng ngày và báo cáo sự cố trong 24 giờ. Nhà đầu tư nên tận dụng thông tin được công bố để đánh giá rủi ro trước khi tham gia thị trường thí điểm. NTVLaw hỗ trợ tư vấn pháp lý về tài sản mã hóa, chứng khoán, công nghệ tài chính, tuân thủ và quản trị rủi ro cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-28",
    image: "/kien-thuc/thong-tu-165-2026-cong-bo-thong-tin-thi-truong-tai-san-ma-hoa.jpg",
  },
  {
    id: "84",
    slug: "nghi-dinh-89-2026-bo-tem-kiem-dinh-o-to-tu-2027",
    title:
      "Nghị định 89/2026/NĐ-CP: Từ ngày 01/01/2027, ô tô không còn dán tem kiểm định trên kính lái, chuyển sang giấy chứng nhận điện tử",
    excerpt:
      "Theo Nghị định 89/2026/NĐ-CP về điều kiện kinh doanh dịch vụ kiểm định xe cơ giới và niên hạn sử dụng, quy định dán tem kiểm định trên kính chắn gió ô tô hết hiệu lực từ ngày 01/01/2027. Giấy chứng nhận kiểm định được cấp dưới dạng điện tử; việc bỏ tem không đồng nghĩa với bỏ kiểm định định kỳ.",
    content:
      "Theo Nghị định số 89/2026/NĐ-CP của Chính phủ quy định về điều kiện kinh doanh dịch vụ kiểm định xe cơ giới, điều kiện hoạt động của cơ sở đăng kiểm và niên hạn sử dụng của xe cơ giới, kể từ ngày 01/01/2027, ô tô sẽ không còn phải dán tem kiểm định trên kính chắn gió. Nghị định có hiệu lực thi hành từ ngày 01/7/2026, song riêng quy định về dán tem kiểm định (khoản 2 Điều 13) hết hiệu lực từ ngày 01/01/2027. Đây là bước chuyển sang quản lý hoạt động kiểm định bằng dữ liệu điện tử.\n\n![Khoang lái và gương chiếu hậu nhìn qua kính ô tô trên đường](/kien-thuc/nghi-dinh-89-2026-bo-tem-kiem-dinh-o-to-tu-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Bỏ tem kiểm định dán trên kính lái: từ ngày 01/01/2027, cơ sở đăng kiểm không in và dán tem kiểm định trên kính chắn gió của ô tô như trước đây.\n- Chuyển sang giấy chứng nhận kiểm định điện tử: kết quả kiểm định được quản lý và cấp dưới dạng bản điện tử trên hệ thống dữ liệu, thay cho tem giấy; thông tin về thời hạn kiểm định được lưu trữ, kết nối và tra cứu trực tuyến.\n- Không bỏ kiểm định (đăng kiểm) định kỳ: việc bỏ tem chỉ thay đổi hình thức thể hiện kết quả, không đồng nghĩa với bỏ nghĩa vụ kiểm định định kỳ. Chủ xe vẫn phải đưa xe đi kiểm định đúng chu kỳ quy định.\n- Kiểm tra bằng dữ liệu điện tử: khi kiểm tra trên đường, lực lượng chức năng tra cứu tình trạng và thời hạn kiểm định của phương tiện qua hệ thống dữ liệu kết nối, thay vì nhìn tem dán trên kính.\n- Trách nhiệm theo dõi thời hạn: chủ phương tiện cần chủ động theo dõi thời hạn kiểm định để đưa xe đi kiểm định đúng hạn, tránh bị xử phạt khi điều khiển xe quá hạn kiểm định theo quy định của pháp luật về xử phạt vi phạm hành chính trong lĩnh vực giao thông đường bộ.\n\n## Đối tượng & phạm vi áp dụng\n\n- Chủ xe ô tô và người điều khiển phương tiện — không còn phải dán tem trên kính, nhưng cần chủ động tra cứu, ghi nhớ thời hạn kiểm định của xe để không bị quá hạn.\n- Cơ sở đăng kiểm xe cơ giới — thay đổi quy trình: không in, dán tem, chuyển sang cấp và quản lý giấy chứng nhận kiểm định điện tử trên hệ thống.\n- Doanh nghiệp vận tải, đơn vị quản lý đội xe — cần cập nhật cách theo dõi hạn kiểm định của toàn bộ phương tiện qua dữ liệu điện tử.\n- Lưu ý: niên hạn sử dụng, chu kỳ kiểm định và trình tự cụ thể thực hiện theo Nghị định 89/2026/NĐ-CP và các văn bản liên quan; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nChủ xe nên lưu lại thông tin và thời hạn kiểm định của phương tiện, chủ động tra cứu trên hệ thống điện tử và đưa xe đi kiểm định trước khi hết hạn để tránh bị xử phạt. Doanh nghiệp vận tải nên thiết lập công cụ theo dõi hạn kiểm định tập trung cho đội xe. NTVLaw hỗ trợ tư vấn pháp lý về giao thông, vận tải, xử phạt vi phạm hành chính và các thủ tục liên quan đến phương tiện. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-28",
    image: "/kien-thuc/nghi-dinh-89-2026-bo-tem-kiem-dinh-o-to-tu-2027.jpg",
  },
  {
    id: "83",
    slug: "nghi-dinh-436-2026-thanh-toan-khong-dung-tien-mat",
    title:
      "Nghị định 436/2026/NĐ-CP: Sửa đổi quy định thanh toán không dùng tiền mặt, rút ngắn thời gian cấp phép trung gian thanh toán; hiệu lực 01/3/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 436/2026/NĐ-CP ngày 05/12/2026 sửa đổi, bổ sung Nghị định 52/2024/NĐ-CP về thanh toán không dùng tiền mặt, hiệu lực từ 01/3/2027. Nghị định rút ngắn thời gian cấp phép dịch vụ trung gian thanh toán từ 90 ngày xuống 60 ngày, bổ sung việc thu hồi dịch vụ đã cấp phép và quy định rõ hơn các trường hợp đóng tài khoản thanh toán.",
    content:
      "Ngày 05/12/2026, Chính phủ ban hành Nghị định số 436/2026/NĐ-CP sửa đổi, bổ sung và bãi bỏ một số điều của Nghị định số 52/2024/NĐ-CP về thanh toán không dùng tiền mặt. Nghị định gồm 20 điều, sửa đổi, bổ sung hoặc bãi bỏ quy định tại 17/38 điều của Nghị định số 52/2024/NĐ-CP và có hiệu lực thi hành từ ngày 01/3/2027. Văn bản nhằm hoàn thiện khung pháp lý cho hoạt động thanh toán, dịch vụ trung gian thanh toán và ví điện tử trong bối cảnh thanh toán số phát triển nhanh.\n\n![Bàn tay cầm điện thoại thông minh bên thẻ ngân hàng để thanh toán trực tuyến](/kien-thuc/nghi-dinh-436-2026-thanh-toan-khong-dung-tien-mat-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Rút ngắn thời gian giải quyết thủ tục hành chính: thời gian cấp Giấy phép hoạt động cung ứng dịch vụ trung gian thanh toán giảm từ 90 ngày xuống còn 60 ngày; thời gian chấp thuận cung ứng dịch vụ thanh toán không qua tài khoản thanh toán của khách hàng giảm từ 60 ngày làm việc xuống còn 40 ngày làm việc.\n- Bổ sung việc thu hồi dịch vụ trung gian thanh toán (Điều 27a): cơ quan quản lý có thể thu hồi một hoặc một số dịch vụ trung gian thanh toán đã được cấp phép, chẳng hạn khi tổ chức không khắc phục kiến nghị sau thanh tra, kiểm tra đúng thời hạn hoặc vi phạm pháp luật liên quan.\n- Quy định rõ hơn về đóng tài khoản thanh toán: bổ sung các trường hợp đóng tài khoản và cách xử lý số dư còn lại sau khi đóng, trong đó có hướng xử lý đối với tài khoản thanh toán không phát sinh giao dịch trong thời gian dài, nhằm hạn chế tài khoản không hoạt động hoặc có nguy cơ bị lợi dụng.\n- Điều kiện về nhân sự: yêu cầu về trình độ, kinh nghiệm tập trung vào Người đại diện theo pháp luật và Tổng Giám đốc (Giám đốc); phạm vi kinh nghiệm được mở rộng sang các lĩnh vực thanh toán, trung gian thanh toán, công nghệ tài chính (Fintech) và viễn thông.\n- Thanh toán xuyên biên giới: sửa đổi định nghĩa về hệ thống thanh toán và hệ thống thanh toán quốc tế, tạo điều kiện cho việc kết nối thanh toán bán lẻ song phương qua mã QR giữa Việt Nam và các nước.\n- Cắt giảm điều kiện kinh doanh: bãi bỏ một số điều kiện không còn phù hợp, như yêu cầu về phòng cháy, chữa cháy và một số điều kiện liên quan đến tổ chức đang trong quá trình chia, tách, hợp nhất, sáp nhập, chuyển đổi, giải thể hoặc phá sản.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân sử dụng tài khoản thanh toán, ví điện tử, thẻ ngân hàng — cần lưu ý quy định mới về đóng tài khoản, đặc biệt với tài khoản lâu không giao dịch; nên kiểm tra và duy trì hoạt động của tài khoản để tránh gián đoạn.\n- Ngân hàng, tổ chức cung ứng dịch vụ trung gian thanh toán, doanh nghiệp công nghệ tài chính — được hưởng lợi từ việc rút ngắn thời gian cấp phép, nhưng đồng thời phải tuân thủ chặt chẽ hơn về điều kiện nhân sự và chịu rủi ro bị thu hồi dịch vụ nếu vi phạm.\n- Doanh nghiệp, hộ kinh doanh chấp nhận thanh toán số, thanh toán qua mã QR — có thêm cơ hội kết nối thanh toán xuyên biên giới.\n- Lưu ý: nội dung, trình tự, thủ tục cụ thể thực hiện theo Nghị định 436/2026/NĐ-CP và các văn bản hướng dẫn của Ngân hàng Nhà nước; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nCác tổ chức cung ứng dịch vụ trung gian thanh toán nên sớm rà soát hồ sơ nhân sự, quy trình nội bộ và điều kiện hoạt động để đáp ứng quy định mới trước ngày 01/3/2027, tránh rủi ro bị thu hồi dịch vụ đã cấp phép. Người dân nên kiểm tra tình trạng các tài khoản thanh toán, ví điện tử của mình, nhất là tài khoản ít sử dụng. NTVLaw hỗ trợ tư vấn pháp lý về ngân hàng, thanh toán, công nghệ tài chính, điều kiện kinh doanh và tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/nghi-dinh-436-2026-thanh-toan-khong-dung-tien-mat.jpg",
  },
  {
    id: "82",
    slug: "quyet-dinh-50-2026-tin-dung-hoc-sinh-sinh-vien",
    title:
      "Quyết định 50/2026/QĐ-TTg: Học sinh, sinh viên có hoàn cảnh khó khăn được vay tối đa 8 triệu đồng/tháng từ ngày 01/01/2027",
    excerpt:
      "Thủ tướng Chính phủ ban hành Quyết định 50/2026/QĐ-TTg ngày 02/11/2026 về tín dụng đối với học sinh, sinh viên, hiệu lực từ 01/01/2027, thay thế Quyết định 157/2007/QĐ-TTg và Quyết định 05/2022/QĐ-TTg. Mức cho vay tối đa là 8 triệu đồng/học sinh, sinh viên/tháng, không phải bảo đảm bằng tài sản.",
    content:
      "Ngày 02/11/2026, Thủ tướng Chính phủ ban hành Quyết định số 50/2026/QĐ-TTg về tín dụng đối với học sinh, sinh viên. Quyết định có hiệu lực thi hành từ ngày 01/01/2027, thay thế Quyết định số 157/2007/QĐ-TTg và Quyết định số 05/2022/QĐ-TTg về cùng lĩnh vực. Chính sách nhằm hỗ trợ học sinh, sinh viên có hoàn cảnh khó khăn trang trải chi phí học tập, theo kịp mức học phí và chi phí sinh hoạt hiện nay.\n\n![Sinh viên ngồi học với sách và máy tính trong thư viện](/kien-thuc/quyet-dinh-50-2026-tin-dung-hoc-sinh-sinh-vien-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Nâng mức cho vay tối đa lên 8 triệu đồng/học sinh, sinh viên/tháng: đây là mức trần; Ngân hàng Chính sách xã hội quyết định mức cho vay cụ thể đối với từng trường hợp căn cứ nhu cầu vay vốn và mức thu học phí của cơ sở đào tạo, nhưng không vượt quá mức trần nêu trên.\n- Lãi suất và tài sản bảo đảm: lãi suất cho vay được áp dụng theo lãi suất cho vay đối với hộ nghèo; người vay không phải thực hiện bảo đảm tiền vay bằng tài sản.\n- Người đứng tên vay: người đại diện của hộ gia đình học sinh, sinh viên là người trực tiếp vay vốn và giao dịch với Ngân hàng Chính sách xã hội.\n- Quy định chuyển tiếp: mức cho vay tối đa 8 triệu đồng/tháng áp dụng đối với các khoản giải ngân mới kể từ ngày Quyết định có hiệu lực; các hợp đồng tín dụng đã ký trước đó tiếp tục thực hiện theo thỏa thuận, trừ những nội dung được điều chỉnh theo quy định mới.\n\n## Đối tượng & phạm vi áp dụng\n\n- Học sinh, sinh viên thuộc hộ nghèo, hộ cận nghèo, hộ có hoàn cảnh khó khăn và các đối tượng khác theo quy định — được vay vốn với mức cao hơn để trang trải học phí, chi phí học tập và sinh hoạt.\n- Hộ gia đình có con em đi học — là chủ thể đứng tên vay, cần nắm rõ điều kiện, hồ sơ, mức vay và nghĩa vụ trả nợ.\n- Lưu ý: đối tượng, điều kiện, hồ sơ và trình tự cho vay cụ thể thực hiện theo Quyết định 50/2026/QĐ-TTg và hướng dẫn của Ngân hàng Chính sách xã hội; đây là chương trình tín dụng dành cho học sinh, sinh viên có hoàn cảnh khó khăn, khác với các chương trình tín dụng ưu đãi khác.\n\n## Khuyến nghị từ NTVLaw\n\nGia đình có con em là học sinh, sinh viên thuộc diện khó khăn nên liên hệ sớm với Ngân hàng Chính sách xã hội tại địa phương để tìm hiểu điều kiện, hồ sơ và mức vay phù hợp, đồng thời chủ động xây dựng kế hoạch trả nợ sau khi ra trường. NTVLaw hỗ trợ tư vấn pháp lý về chính sách an sinh xã hội, tín dụng, hợp đồng và các thủ tục hành chính liên quan. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/quyet-dinh-50-2026-tin-dung-hoc-sinh-sinh-vien.jpg",
  },
  {
    id: "81",
    slug: "thong-tu-177-2026-tt-btc-phi-le-phi",
    title:
      "Thông tư 177/2026/TT-BTC: Sửa đổi nhiều quy định về phí, lệ phí và bãi bỏ 06 thông tư; hiệu lực 01/02/2027",
    excerpt:
      "Bộ Tài chính ban hành Thông tư 177/2026/TT-BTC sửa đổi, bổ sung một số thông tư về phí, lệ phí và bãi bỏ toàn bộ 06 thông tư khác, hiệu lực từ 01/02/2027. Văn bản tác động tới nhiều lĩnh vực như đăng ký doanh nghiệp, giấy phép tổ chức tín dụng, trò chơi điện tử trên mạng, văn hóa, thể thao, du lịch.",
    content:
      "Bộ Tài chính đã ban hành Thông tư số 177/2026/TT-BTC sửa đổi, bổ sung một số điều của một số thông tư và bãi bỏ một số thông tư của Bộ trưởng Bộ Tài chính quy định về phí, lệ phí. Thông tư có hiệu lực thi hành từ ngày 01/02/2027. Đây là bước rà soát, hệ thống hóa quy định về phí, lệ phí nhằm bảo đảm đồng bộ, minh bạch và phù hợp với các quy định hiện hành.\n\n![Máy tính cầm tay, đồng xu và sổ ghi chú đặt cạnh phong bì đựng giấy tờ](/kien-thuc/thong-tu-177-2026-tt-btc-phi-le-phi-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Sửa đổi, bổ sung 05 thông tư về phí, lệ phí, gồm:\n- Thông tư số 150/2016/TT-BTC về lệ phí cấp giấy phép thành lập và hoạt động của tổ chức tín dụng, chi nhánh ngân hàng nước ngoài, văn phòng đại diện và lệ phí cấp giấy phép cung ứng dịch vụ trung gian thanh toán cho tổ chức không phải là ngân hàng.\n- Thông tư số 198/2016/TT-BTC về phí, lệ phí trong lĩnh vực đường thủy nội địa và đường sắt.\n- Thông tư số 290/2016/TT-BTC về phí thẩm định nội dung, kịch bản trò chơi điện tử trên mạng.\n- Thông tư số 47/2019/TT-BTC về phí cung cấp thông tin doanh nghiệp và lệ phí đăng ký doanh nghiệp.\n- Thông tư số 153/2025/TT-BTC về một số khoản phí, lệ phí thuộc lĩnh vực văn hóa, thể thao và du lịch.\n- Bãi bỏ toàn bộ 06 thông tư, gồm: Thông tư số 159/2016/TT-BTC (phí tham quan Làng Văn hóa - Du lịch các dân tộc Việt Nam); Thông tư số 58/2020/TT-BTC (phí xử lý vụ việc cạnh tranh); Thông tư số 02/2021/TT-BTC (phí kiểm định phương tiện phòng cháy và chữa cháy); Thông tư số 09/2024/TT-BTC (phí thẩm định cấp giấy chứng nhận đăng ký hoạt động bán hàng đa cấp); Thông tư số 15/2025/TT-BTC (lệ phí cấp Chứng chỉ hành nghề lưu trữ); Thông tư số 110/2025/TT-BTC (phí thẩm định cấp giấy phép kinh doanh karaoke, vũ trường).\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, tổ chức tín dụng, tổ chức cung ứng dịch vụ trung gian thanh toán — cần cập nhật quy định về lệ phí đăng ký doanh nghiệp, phí cung cấp thông tin doanh nghiệp và lệ phí cấp giấy phép khi làm thủ tục từ ngày 01/02/2027.\n- Tổ chức, cá nhân hoạt động trong lĩnh vực văn hóa, thể thao, du lịch, trò chơi điện tử trên mạng, bán hàng đa cấp, kinh doanh karaoke, vũ trường — cần rà soát nghĩa vụ phí, lệ phí theo các thay đổi tương ứng.\n- Người dân, tổ chức thực hiện thủ tục hành chính có thu phí, lệ phí — nên tra cứu mức thu áp dụng tại thời điểm nộp hồ sơ để tránh nhầm lẫn.\n- Lưu ý: tên gọi, mức thu và phạm vi từng khoản phí, lệ phí cụ thể thực hiện theo Thông tư 177/2026/TT-BTC và các thông tư được sửa đổi; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp và tổ chức nên cập nhật danh mục phí, lệ phí liên quan đến ngành nghề của mình và lưu ý mốc hiệu lực ngày 01/02/2027 để dự trù chi phí khi thực hiện thủ tục hành chính. Việc nắm rõ thông tư nào bị bãi bỏ, thông tư nào được sửa đổi giúp tránh áp dụng sai mức thu. NTVLaw hỗ trợ tư vấn pháp lý về thuế, phí, lệ phí, thủ tục hành chính và tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/thong-tu-177-2026-tt-btc-phi-le-phi.jpg",
  },
  {
    id: "80",
    slug: "luat-ho-tich-2026-03-2026-qh16",
    title:
      "Luật Hộ tịch năm 2026 (Luật số 03/2026/QH16): Từ 01/3/2027, người dân đăng ký khai sinh, kết hôn tại bất kỳ UBND cấp xã, không phụ thuộc nơi cư trú",
    excerpt:
      "Quốc hội thông qua Luật Hộ tịch năm 2026 (Luật số 03/2026/QH16) ngày 23/4/2026, có hiệu lực từ 01/3/2027, thay thế Luật Hộ tịch năm 2014. Người dân được đăng ký khai sinh, kết hôn và các việc hộ tịch khác tại bất kỳ Ủy ban nhân dân cấp xã, không phụ thuộc nơi cư trú; dữ liệu hộ tịch điện tử được công nhận giá trị pháp lý.",
    content:
      "Ngày 23/4/2026, tại Kỳ họp thứ Nhất, Quốc hội khóa XVI đã thông qua Luật Hộ tịch năm 2026 (Luật số 03/2026/QH16). Luật có hiệu lực thi hành từ ngày 01/3/2027 và thay thế Luật Hộ tịch số 60/2014/QH13. Luật gồm 4 chương, 30 điều (giảm 3 chương và 47 điều so với Luật năm 2014), với nhiều cải cách theo hướng số hóa, đơn giản hóa thủ tục và lấy người dân làm trung tâm. Trước ngày 01/3/2027, việc đăng ký hộ tịch vẫn áp dụng quy định hiện hành.\n\n![Cha mẹ bên em bé sơ sinh tại nhà](/kien-thuc/luat-ho-tich-2026-03-2026-qh16-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Đăng ký hộ tịch không phụ thuộc nơi cư trú, địa giới hành chính: người dân có thể yêu cầu đăng ký khai sinh, kết hôn và các việc hộ tịch khác tại bất kỳ Ủy ban nhân dân cấp xã, thay vì phải về đúng nơi cư trú như trước.\n- Giao thẩm quyền cho Ủy ban nhân dân cấp xã: thẩm quyền đăng ký mọi sự kiện, thông tin hộ tịch trong nước được giao cho Ủy ban nhân dân cấp xã; Chủ tịch Ủy ban nhân dân cấp xã có thẩm quyền ký giấy tờ hộ tịch, phù hợp với mô hình chính quyền địa phương hai cấp.\n- Công nhận giá trị pháp lý của dữ liệu hộ tịch điện tử: Cơ sở dữ liệu hộ tịch là cơ sở dữ liệu quốc gia; Luật đẩy mạnh số hóa và công nhận giá trị pháp lý của dữ liệu hộ tịch điện tử.\n- Nguyên tắc cung cấp thông tin một lần: theo khoản 7 Điều 3, cơ quan đăng ký hộ tịch chủ động khai thác dữ liệu đã có và không yêu cầu người dân nộp lại các giấy tờ thành phần, trừ trường hợp không khai thác được hoặc thông tin không đầy đủ, chính xác.\n- Lộ trình đăng ký khai sinh, khai tử chủ động: việc đăng ký khai sinh, khai tử theo hướng chủ động được thực hiện theo lộ trình, bảo đảm thống nhất trên toàn quốc chậm nhất từ ngày 01/01/2031 (theo Điều 29).\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân thực hiện các việc hộ tịch (khai sinh, kết hôn, khai tử, nhận cha, mẹ, con, thay đổi, cải chính hộ tịch…) — được tạo thuận lợi hơn khi có thể đăng ký tại bất kỳ Ủy ban nhân dân cấp xã và giảm giấy tờ phải nộp.\n- Người Việt Nam ở xa nơi cư trú, người lao động di cư — đặc biệt được hưởng lợi từ việc không còn bị ràng buộc về địa giới hành chính khi đăng ký hộ tịch.\n- Ủy ban nhân dân cấp xã — là cơ quan trực tiếp thực hiện, cần chuẩn bị về nhân lực, hạ tầng dữ liệu để đáp ứng thẩm quyền mới.\n- Lưu ý: trình tự, thủ tục, thời hạn giải quyết và các giấy tờ cụ thể thực hiện theo Luật Hộ tịch năm 2026 và văn bản hướng dẫn; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nNgười dân có nhu cầu đăng ký hộ tịch nên lưu ý mốc hiệu lực ngày 01/3/2027 để lựa chọn thời điểm và nơi đăng ký thuận tiện. Việc chuẩn bị, cập nhật thông tin trên các cơ sở dữ liệu quốc gia sẽ giúp thủ tục nhanh gọn hơn theo nguyên tắc cung cấp thông tin một lần. NTVLaw hỗ trợ tư vấn pháp lý về hộ tịch, quốc tịch, hôn nhân và gia đình, cũng như các thủ tục hành chính liên quan. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/luat-ho-tich-2026-03-2026-qh16.jpg",
  },
  {
    id: "79",
    slug: "nghi-dinh-396-2026-thi-truong-carbon-khi-nha-kinh",
    title:
      "Nghị định 396/2026/NĐ-CP: Phân cấp cấp tài khoản trên Hệ thống đăng ký quốc gia về hạn ngạch phát thải và tín chỉ carbon; hiệu lực 12/12/2026",
    excerpt:
      "Chính phủ ban hành Nghị định 396/2026/NĐ-CP ngày 26/10/2026 sửa đổi, bổ sung Nghị định 06/2022/NĐ-CP về giảm nhẹ phát thải khí nhà kính và bảo vệ tầng ô-dôn, hiệu lực từ 12/12/2026. Nghị định phân cấp thẩm quyền cấp tài khoản trên Hệ thống đăng ký quốc gia về hạn ngạch phát thải khí nhà kính và tín chỉ carbon, rút ngắn thời gian xử lý còn 5 ngày làm việc.",
    content:
      "Ngày 26/10/2026, Chính phủ ban hành Nghị định số 396/2026/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 06/2022/NĐ-CP quy định giảm nhẹ phát thải khí nhà kính và bảo vệ tầng ô-dôn. Nghị định có hiệu lực thi hành từ ngày 12/12/2026, trong bối cảnh Việt Nam đang từng bước vận hành thị trường carbon trong nước theo Nghị định số 29/2026/NĐ-CP và thúc đẩy trao đổi tín chỉ carbon.\n\n![Tán rừng xanh nhìn từ trên cao](/kien-thuc/nghi-dinh-396-2026-thi-truong-carbon-khi-nha-kinh-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Phân cấp cấp tài khoản trên Hệ thống đăng ký quốc gia (sửa đổi khoản 2 Điều 18): Bộ Nông nghiệp và Môi trường cấp tài khoản cho cơ sở được phân bổ hạn ngạch phát thải khí nhà kính, cho tổ chức tham gia chương trình, dự án theo cơ chế nêu tại điểm a, điểm b khoản 1 Điều 20a, và cho dự án carbon rừng có diện tích trên địa bàn từ 2 tỉnh trở lên. Chủ tịch Ủy ban nhân dân cấp tỉnh nơi tiếp nhận hồ sơ cấp tài khoản cho dự án theo cơ chế trao đổi, bù trừ tín chỉ carbon.\n- Đa dạng cách nộp hồ sơ: tổ chức, cá nhân có thể nộp hồ sơ trực tiếp hoặc qua dịch vụ bưu chính tới Trung tâm Phục vụ hành chính công cấp tỉnh, hoặc nộp trực tuyến qua Cổng Dịch vụ công quốc gia, Ứng dụng định danh quốc gia.\n- Rút ngắn thời hạn xử lý: thời hạn cấp tài khoản là 5 ngày làm việc kể từ ngày nhận được hồ sơ; trường hợp từ chối cấp tài khoản phải nêu rõ lý do.\n- Định danh, xác thực điện tử: việc định danh và xác thực tổ chức, cá nhân khi truy cập, sử dụng Hệ thống đăng ký quốc gia được thực hiện theo pháp luật về định danh và xác thực điện tử.\n- Thủ tục đối với carbon rừng: bổ sung quy định về trình tự đăng ký, điều chỉnh, hủy đăng ký dự án và cấp tín chỉ carbon rừng; các thủ tục này thực hiện theo Nghị định số 180/2026/NĐ-CP ngày 21/5/2026 về dịch vụ hấp thụ và lưu giữ carbon của rừng.\n- Quy định chuyển tiếp: hồ sơ đã được bộ quản lý lĩnh vực tiếp nhận trước ngày 01/8/2026 tiếp tục được giải quyết theo quy định tại thời điểm tiếp nhận, không phải nộp lại.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, cơ sở thuộc danh mục phải kiểm kê khí nhà kính và được phân bổ hạn ngạch phát thải — cần đăng ký tài khoản trên Hệ thống đăng ký quốc gia để quản lý hạn ngạch và tham gia trao đổi, bù trừ tín chỉ carbon.\n- Tổ chức, cá nhân tham gia dự án giảm phát thải, dự án carbon rừng — cần nắm rõ cơ quan có thẩm quyền cấp tài khoản và cách thức nộp hồ sơ theo phân cấp mới.\n- Chính quyền địa phương cấp tỉnh — được giao thẩm quyền cấp tài khoản đối với một số loại dự án, cần bố trí nguồn lực để tiếp nhận, xử lý hồ sơ.\n- Lưu ý: điều kiện, biểu mẫu và trình tự cụ thể thực hiện theo Nghị định 396/2026/NĐ-CP, Nghị định 06/2022/NĐ-CP và các văn bản liên quan; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp thuộc diện phải kiểm kê khí nhà kính và được phân bổ hạn ngạch nên sớm đăng ký tài khoản và chuẩn hóa hồ sơ, dữ liệu phát thải để chủ động tham gia thị trường carbon. Tổ chức có dự án carbon rừng cần lưu ý áp dụng đúng trình tự theo Nghị định 180/2026/NĐ-CP. NTVLaw hỗ trợ tư vấn pháp lý về môi trường, tín chỉ carbon, tuân thủ phát thải khí nhà kính và các thủ tục liên quan cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/nghi-dinh-396-2026-thi-truong-carbon-khi-nha-kinh.jpg",
  },
  {
    id: "20",
    slug: "thue-gtgt-8-phan-tram-het-hieu-luc-2026",
    title:
      "Thuế GTGT trở lại 10% từ ngày 01/01/2027: Nội dung Công văn 20931/BTC-CST và việc cần làm trước 31/12/2026",
    excerpt:
      "Tại Công văn số 20931/BTC-CST ngày 22/12/2026, Bộ Tài chính nêu rõ hàng hóa, dịch vụ đang được giảm 2% thuế GTGT sẽ áp dụng thuế suất 10% từ ngày 01/01/2027. Doanh nghiệp, hộ kinh doanh cần rà soát hóa đơn, báo giá và hợp đồng chuyển tiếp qua hai năm.",
    content:
      "Từ ngày 01/01/2027, hàng hóa, dịch vụ đang được áp dụng thuế suất thuế giá trị gia tăng (GTGT) 8% trở lại mức 10%. Bộ Tài chính nêu rõ điều này tại Công văn số 20931/BTC-CST ngày 22/12/2026, trả lời kiến nghị gia hạn chính sách giảm thuế của Hiệp hội doanh nghiệp Châu Âu tại Việt Nam (EuroCham). Bài viết được NTVLaw cập nhật ngày 27/12/2026.\n\n![Nhân viên thu ngân trao hàng kèm hóa đơn cho khách](/kien-thuc/thue-gtgt-8-phan-tram-het-hieu-luc-2026-mh.jpg =1200x675)\n\n## Công văn 20931/BTC-CST nêu những gì\n\n- Thời hạn giảm thuế: Nghị quyết số 204/2025/QH15 giảm 2% thuế suất thuế GTGT từ ngày 01/7/2025 đến hết ngày 31/12/2026.\n- Từ ngày 01/01/2027: hàng hóa, dịch vụ được giảm thuế trong thời gian qua thực hiện theo đúng Luật Thuế GTGT số 48/2024/QH15, với thuế suất 10%.\n- Lý do: Luật đã quy định thống nhất mức 10% đối với hầu hết hàng hóa, dịch vụ. Việc giảm thuế đã kéo dài, trong khi biện pháp miễn, giảm thuế thường chỉ áp dụng trong thời gian ngắn.\n- Xăng, dầu, nhiên liệu bay: Bộ Tài chính đang lấy ý kiến dự thảo Nghị quyết riêng, trong đó dự kiến khôi phục thu thuế GTGT. Đây mới là dự thảo, cần theo dõi văn bản chính thức.\n\nCông văn là văn bản trả lời kiến nghị, không phải văn bản quy phạm pháp luật. Mức 8% chấm dứt vì Nghị quyết số 204/2025/QH15 và Nghị định số 174/2025/NĐ-CP hết thời hạn áp dụng, không phải do một chính sách tăng thuế mới.\n\n## Hàng hóa, dịch vụ nào thay đổi\n\n- Trở lại 10%: hàng hóa, dịch vụ thuộc diện chịu thuế suất 10% và đang được giảm còn 8%.\n- Không được giảm từ trước nên không thay đổi vì việc này: viễn thông; hoạt động tài chính, ngân hàng, chứng khoán, bảo hiểm; kinh doanh bất động sản; sản phẩm kim loại; sản phẩm khai khoáng (trừ than); hàng hóa, dịch vụ chịu thuế tiêu thụ đặc biệt (trừ xăng).\n- Không bị ảnh hưởng: hàng hóa, dịch vụ áp dụng thuế suất 0%, 5% hoặc thuộc đối tượng không chịu thuế GTGT.\n- Cơ sở kinh doanh tính thuế theo tỷ lệ % trên doanh thu, gồm cả hộ, cá nhân kinh doanh: không còn được giảm 20% mức tỷ lệ % khi xuất hóa đơn.\n\nVí dụ, món hàng có giá chưa thuế 10 triệu đồng: với thuế suất 8%, người mua trả 10,8 triệu đồng; với thuế suất 10%, người mua trả 11 triệu đồng.\n\n## Xác định thuế suất quanh ngày 31/12/2026\n\n- Giao hàng hoặc hoàn thành dịch vụ trong năm 2026: hóa đơn phải lập tại thời điểm chuyển giao hàng hóa hoặc hoàn thành dịch vụ, không phân biệt đã thu được tiền hay chưa (khoản 1, khoản 2 Điều 9 Nghị định số 254/2026/NĐ-CP). Hàng hóa, dịch vụ thuộc diện được giảm áp dụng mức 8%.\n- Giao hàng từ ngày 01/01/2027: áp dụng thuế suất 10%, kể cả khi hợp đồng đã ký trong năm 2026.\n- Giao hàng nhiều lần hoặc bàn giao từng hạng mục: mỗi lần giao, bàn giao phải lập hóa đơn cho phần tương ứng (khoản 3 Điều 9 Nghị định số 254/2026/NĐ-CP). Vì vậy một hợp đồng có thể phát sinh cả hai mức thuế suất.\n- Thu tiền trước cho dịch vụ kéo dài sang năm 2027: không nên mặc định toàn bộ khoản thu được áp dụng 8%. Trong một trả lời đăng trên Báo Điện tử Chính phủ ngày 28/10/2026, Thuế cơ sở 2 thành phố Hà Nội nêu rằng công ty thu tiền trước cho cả hai năm được giảm thuế đối với doanh thu dịch vụ của năm 2026, đến hết ngày 31/12/2026. Đây là trả lời cho một trường hợp cụ thể, người nộp thuế nên hỏi cơ quan thuế quản lý trực tiếp.\n\n## Việc nên làm trước ngày 31/12/2026\n\n- Lập hóa đơn cho hàng đã giao, dịch vụ đã hoàn thành trong năm 2026, không để sang năm sau.\n- Lập danh sách mặt hàng, dịch vụ đang áp dụng 8% và cập nhật thuế suất trên phần mềm hóa đơn, kế toán, bán hàng cho giao dịch từ ngày 01/01/2027.\n- Rà soát báo giá, hợp đồng còn thực hiện sang năm 2027, ghi rõ giá đã gồm hay chưa gồm thuế GTGT và bên nào chịu phần chênh lệch khi thuế suất thay đổi.\n- Lưu biên bản giao hàng, nghiệm thu để chứng minh thời điểm chuyển giao hoặc hoàn thành.\n\n## Khuyến nghị từ NTVLaw\n\nVới hợp đồng ghi giá đã gồm thuế, thuế suất tăng thêm 2 điểm phần trăm có thể làm giảm phần doanh thu của bên bán nếu các bên không thỏa thuận lại. Doanh nghiệp, hộ kinh doanh nên trao đổi với đối tác và lập phụ lục trước khi giao hàng trong năm 2027. NTVLaw hỗ trợ rà soát điều khoản giá, thuế và hồ sơ chuyển tiếp cuối năm. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864. Bài viết cung cấp thông tin chung, không thay cho tư vấn từng trường hợp cụ thể.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/thue-gtgt-8-phan-tram-het-hieu-luc-2026.jpg",
  },
  {
    id: "78",
    slug: "nghi-dinh-444-2026-xu-phat-hang-gia-hang-cam-bao-ve-nguoi-tieu-dung",
    title:
      "Nghị định 444/2026/NĐ-CP: Nâng mức phạt tối đa lên 400 triệu đồng với tổ chức sản xuất, buôn bán hàng giả, hàng cấm; hiệu lực 01/02/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 444/2026/NĐ-CP ngày 17/12/2026 về xử phạt vi phạm hành chính trong hoạt động thương mại, sản xuất, buôn bán hàng giả, hàng cấm và bảo vệ quyền lợi người tiêu dùng, thay thế Nghị định 98/2020/NĐ-CP. Mức phạt tiền tối đa với tổ chức trong lĩnh vực hàng giả, hàng cấm, bảo vệ người tiêu dùng là 400 triệu đồng.",
    content:
      "Ngày 17/12/2026, Chính phủ ban hành Nghị định số 444/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong hoạt động thương mại, sản xuất, buôn bán hàng giả, hàng cấm và bảo vệ quyền lợi người tiêu dùng. Nghị định có hiệu lực thi hành từ ngày 01/02/2027, thay thế Nghị định số 98/2020/NĐ-CP. Riêng Điều 24, khoản 1 Điều 25 và khoản 2 Điều 27 có hiệu lực từ ngày 01/3/2027.\n\n![Các kiện hàng đóng thùng carton xếp trên kệ cao trong kho hàng](/kien-thuc/nghi-dinh-444-2026-xu-phat-hang-gia-hang-cam-bao-ve-nguoi-tieu-dung-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Nâng mức phạt tiền tối đa: trong lĩnh vực sản xuất, buôn bán hàng giả, hàng cấm và bảo vệ quyền lợi người tiêu dùng, mức phạt tối đa đối với cá nhân là 200 triệu đồng và đối với tổ chức là 400 triệu đồng. Trong hoạt động thương mại nói chung, mức phạt tối đa với cá nhân là 100 triệu đồng và tổ chức là 200 triệu đồng. Với cùng một hành vi, mức phạt đối với tổ chức gấp đôi mức phạt đối với cá nhân.\n- Phạt hàng giả về giá trị sử dụng, công dụng tăng theo giá trị hàng giả: từ 10–20 triệu đồng (hàng giả có giá trị tương đương hàng thật dưới 10 triệu đồng) đến 80–100 triệu đồng (giá trị từ 25 triệu đồng trở lên, hoặc từ 30 triệu đồng trở lên nếu chưa đến mức bị truy cứu trách nhiệm hình sự). Mức phạt được nhân đôi với một số nhóm hàng như lương thực, thực phẩm, thuốc, thức ăn chăn nuôi, phân bón, thuốc bảo vệ thực vật, mỹ phẩm, trang thiết bị y tế, xi măng, sắt thép xây dựng, mũ bảo hiểm.\n- Hàng nhập lậu: phạt từ 1 đến 50 triệu đồng tùy giá trị; mức phạt nhân đôi khi người vi phạm trực tiếp nhập lậu, hàng thuộc danh mục cấm hoặc tạm ngừng nhập khẩu, hoặc thuộc nhóm hàng nhạy cảm nêu trên.\n- Hàng hóa, khoáng sản không rõ nguồn gốc, xuất xứ: cảnh cáo hoặc phạt tiền từ 500.000 đồng đến 50 triệu đồng tùy giá trị hàng vi phạm.\n- Hình thức xử phạt bổ sung và biện pháp khắc phục hậu quả: tước quyền sử dụng giấy phép, chứng chỉ hành nghề hoặc đình chỉ hoạt động có thời hạn; tịch thu tang vật, phương tiện vi phạm; buộc thu hồi sản phẩm, hàng hóa có khuyết tật; buộc sửa đổi hợp đồng theo mẫu, điều kiện giao dịch chung đang áp dụng.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, hộ kinh doanh, thương nhân sản xuất, kinh doanh hàng hóa, dịch vụ — chịu rủi ro pháp lý cao hơn khi vi phạm; cần rà soát nguồn gốc, xuất xứ, nhãn hàng hóa, hóa đơn, chứng từ và điều kiện kinh doanh.\n- Người tiêu dùng — được bảo vệ tốt hơn trước hàng giả, hàng kém chất lượng, hàng không rõ nguồn gốc; có quyền phản ánh, khiếu nại, tố cáo hành vi vi phạm.\n- Lưu ý: xử phạt hành chính không thay thế trách nhiệm hình sự; hành vi đủ yếu tố cấu thành tội phạm vẫn bị xử lý theo Bộ luật Hình sự. Mức phạt, trình tự, thủ tục cụ thể thực hiện theo Nghị định và cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp, hộ kinh doanh nên chủ động kiểm soát chuỗi cung ứng, lưu giữ đầy đủ hóa đơn, chứng từ chứng minh nguồn gốc, xuất xứ hàng hóa và rà soát hợp đồng theo mẫu, điều kiện giao dịch chung để tránh bị xử phạt nặng từ ngày 01/02/2027. Người tiêu dùng khi phát hiện hàng giả, hàng không rõ nguồn gốc có thể phản ánh tới cơ quan quản lý thị trường để được bảo vệ. NTVLaw hỗ trợ tư vấn pháp lý về thương mại, xử phạt vi phạm hành chính, bảo vệ quyền lợi người tiêu dùng và giải quyết tranh chấp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/nghi-dinh-444-2026-xu-phat-hang-gia-hang-cam-bao-ve-nguoi-tieu-dung.jpg",
  },
  {
    id: "77",
    slug: "nghi-dinh-417-2026-hai-quan-thuong-mai-dien-tu-mien-thue",
    title:
      "Nghị định 417/2026/NĐ-CP: Hàng nhập khẩu qua sàn thương mại điện tử từ 1 triệu đồng trở xuống được miễn thuế nhập khẩu, trần 48 triệu đồng/năm; hiệu lực 01/3/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 417/2026/NĐ-CP ngày 20/11/2026 về quản lý hải quan đối với hàng hóa xuất khẩu, nhập khẩu qua nền tảng thương mại điện tử, hiệu lực từ 01/3/2027. Mỗi đơn hàng nhập khẩu trị giá từ 1 triệu đồng trở xuống được miễn thuế nhập khẩu, nhưng tổng mức miễn của mỗi người mua không quá 48 triệu đồng/năm; miễn thuế nhập khẩu không đồng nghĩa với miễn thuế giá trị gia tăng.",
    content:
      "Ngày 20/11/2026, Chính phủ ban hành Nghị định số 417/2026/NĐ-CP quy định về quản lý hải quan đối với hàng hóa xuất khẩu, nhập khẩu giao dịch qua nền tảng thương mại điện tử. Nghị định có hiệu lực thi hành từ ngày 01/3/2027, tạo hành lang pháp lý riêng cho hoạt động mua bán hàng hóa quốc tế qua các sàn thương mại điện tử đang phát triển nhanh.\n\n![Người mua cầm thẻ thanh toán khi mua sắm trực tuyến trên máy tính xách tay](/kien-thuc/nghi-dinh-417-2026-hai-quan-thuong-mai-dien-tu-mien-thue-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Miễn thuế nhập khẩu với đơn hàng giá trị nhỏ: hàng hóa nhập khẩu giao dịch qua nền tảng thương mại điện tử có trị giá hải quan từ 1.000.000 đồng trở xuống trên mỗi đơn hàng được miễn thuế nhập khẩu. Tuy nhiên, tổng trị giá hàng hóa được miễn thuế nhập khẩu của mỗi tổ chức, cá nhân không vượt quá 48 triệu đồng trong một năm.\n- Miễn thuế nhập khẩu không đồng nghĩa với miễn các loại thuế khác: hàng hóa vẫn phải thực hiện nghĩa vụ thuế giá trị gia tăng và các loại thuế, nghĩa vụ khác theo quy định của pháp luật.\n- Phân nhóm hàng hóa: hàng hóa giao dịch qua nền tảng được phân thành Nhóm 1 và Nhóm 2. Nhóm 1 gồm hàng hóa không thuộc diện phải có giấy phép, không phải kiểm tra chuyên ngành và không thuộc đối tượng áp dụng thuế chống bán phá giá, chống trợ cấp, tự vệ; được áp dụng thủ tục hải quan đơn giản hơn.\n- Quản lý bằng dữ liệu đơn hàng: Nghị định thiết lập hệ thống xử lý dữ liệu hải quan đối với thương mại điện tử; dữ liệu đơn hàng được sử dụng để làm thủ tục, phân luồng kiểm tra và phát hiện gian lận về trị giá.\n- Hàng hóa bị loại trừ: hàng cấm xuất khẩu, nhập khẩu không được giao dịch qua nền tảng; các bộ quản lý ngành công bố danh mục hàng hóa không được miễn thuế theo quy định.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân mua hàng trực tuyến từ nước ngoài — cần lưu ý ngưỡng miễn thuế nhập khẩu 1 triệu đồng/đơn và hạn mức 48 triệu đồng/năm; vượt hạn mức hoặc vượt ngưỡng trị giá đơn hàng thì phải nộp thuế nhập khẩu, đồng thời vẫn phải nộp thuế giá trị gia tăng.\n- Doanh nghiệp, hộ kinh doanh bán hàng trong nước — chịu tác động cạnh tranh từ hàng nhập khẩu giá trị nhỏ; cần cân nhắc chiến lược giá, chất lượng và tuân thủ pháp luật.\n- Sàn thương mại điện tử, doanh nghiệp logistics, chuyển phát — phải kết nối, cung cấp dữ liệu đơn hàng và phối hợp làm thủ tục hải quan theo quy định mới.\n- Lưu ý: điều kiện, trình tự, thủ tục và danh mục hàng hóa cụ thể thực hiện theo Nghị định và văn bản hướng dẫn; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nNgười tiêu dùng nên theo dõi hạn mức miễn thuế trong năm để chủ động về chi phí khi mua hàng quốc tế qua sàn. Doanh nghiệp thương mại điện tử, logistics cần sớm chuẩn hóa quy trình cung cấp dữ liệu đơn hàng và khai hải quan để tránh rủi ro bị xử lý. Doanh nghiệp bán lẻ trong nước nên rà soát chính sách giá và tuân thủ để cạnh tranh bình đẳng. NTVLaw hỗ trợ tư vấn pháp luật về hải quan, thuế xuất nhập khẩu, thương mại điện tử và tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/nghi-dinh-417-2026-hai-quan-thuong-mai-dien-tu-mien-thue.jpg",
  },
  {
    id: "76",
    slug: "nghi-dinh-202-2026-le-phi-truoc-ba-o-to-dien",
    title:
      "Nghị định 202/2026/NĐ-CP: Ô tô điện chạy pin tiếp tục hưởng lệ phí trước bạ lần đầu 0% đến hết năm 2030; hiệu lực 01/3/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 202/2026/NĐ-CP sửa đổi Nghị định 10/2022/NĐ-CP về lệ phí trước bạ. Theo đó, từ ngày 01/3/2027 đến hết ngày 31/12/2030, ô tô điện chạy pin tiếp tục được áp dụng mức lệ phí trước bạ lần đầu là 0%. Nghị định có hiệu lực từ 01/3/2027, thay thế Nghị định 51/2025/NĐ-CP.",
    content:
      "Chính phủ đã ban hành Nghị định số 202/2026/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 10/2022/NĐ-CP quy định về lệ phí trước bạ (sửa đổi điểm c khoản 5 Điều 8). Nghị định có hiệu lực thi hành từ ngày 01/3/2027, thay thế Nghị định số 51/2025/NĐ-CP. Theo chính sách mới, kể từ ngày Nghị định có hiệu lực đến hết ngày 31/12/2030, mức thu lệ phí trước bạ lần đầu đối với ô tô điện chạy pin là 0%.\n\n![Biểu tượng xe điện màu xanh sơn trên mặt sân đỗ xe](/kien-thuc/nghi-dinh-202-2026-le-phi-truoc-ba-o-to-dien-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Tiếp tục ưu đãi 0% lệ phí trước bạ lần đầu cho ô tô điện chạy pin: từ ngày 01/3/2027 đến hết ngày 31/12/2030, ô tô điện chạy pin nộp lệ phí trước bạ lần đầu với mức 0%.\n- Nối tiếp chính sách hiện hành: trước đó, Nghị định số 51/2025/NĐ-CP đã kéo dài mức 0% đến hết tháng 02/2027. Nghị định 202/2026/NĐ-CP tiếp nối, bảo đảm chính sách ưu đãi không bị gián đoạn cho giai đoạn từ tháng 3/2027.\n- Ưu đãi áp dụng cho lần nộp đầu tiên: mức 0% áp dụng đối với lệ phí trước bạ lần đầu; việc phân loại ô tô điện chạy pin thực hiện theo quy định của Bộ trưởng Bộ Xây dựng.\n- Lưu ý về xe hybrid: chính sách 0% này dành cho ô tô điện chạy pin; các dòng xe hybrid (HEV, PHEV) không thuộc diện ưu đãi theo quy định này mà áp dụng mức lệ phí trước bạ như xe chạy xăng, dầu.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân mua ô tô điện chạy pin — được tiếp tục miễn lệ phí trước bạ lần đầu, giúp giảm đáng kể chi phí khi đăng ký xe.\n- Doanh nghiệp sản xuất, lắp ráp, kinh doanh ô tô điện — được hưởng lợi gián tiếp nhờ chính sách khuyến khích tiêu dùng xe điện kéo dài, thuận lợi cho kế hoạch kinh doanh trung hạn.\n- Lưu ý: điều kiện, cách xác định “ô tô điện chạy pin” và thủ tục cụ thể thực hiện theo Nghị định và hướng dẫn liên quan; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nNgười dân có kế hoạch mua ô tô điện nên lưu ý mốc thời gian áp dụng ưu đãi (đến hết ngày 31/12/2030) để chủ động về thời điểm đăng ký xe và chi phí. Doanh nghiệp kinh doanh ô tô điện có thể xây dựng chương trình bán hàng gắn với chính sách ưu đãi này. NTVLaw hỗ trợ tư vấn pháp lý về thuế, lệ phí, hợp đồng mua bán và thủ tục đăng ký tài sản. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/nghi-dinh-202-2026-le-phi-truoc-ba-o-to-dien.jpg",
  },
  {
    id: "75",
    slug: "nghi-dinh-443-2026-ho-tro-an-trua-tre-mau-giao",
    title:
      "Nghị định 443/2026/NĐ-CP: Nâng mức hỗ trợ tiền ăn trưa cho trẻ em mẫu giáo lên 360.000 đồng/tháng; hiệu lực 01/02/2027",
    excerpt:
      "Chính phủ ban hành Nghị định 443/2026/NĐ-CP ngày 15/12/2026 sửa đổi, bổ sung Nghị định 105/2020/NĐ-CP về chính sách phát triển giáo dục mầm non. Mức hỗ trợ tiền ăn trưa cho trẻ em mẫu giáo thuộc diện chính sách tăng từ 160.000 đồng lên 360.000 đồng/trẻ/tháng; giáo viên mầm non dân lập, tư thục được hỗ trợ tối thiểu 800.000 đồng/tháng. Nghị định có hiệu lực từ 01/02/2027.",
    content:
      "Ngày 15/12/2026, Chính phủ ban hành Nghị định số 443/2026/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 105/2020/NĐ-CP quy định chính sách phát triển giáo dục mầm non. Nghị định có hiệu lực thi hành từ ngày 01/02/2027, với nhiều chính sách có lợi cho trẻ em mẫu giáo và giáo viên mầm non.\n\n![Hộp cơm trưa với trái cây, rau và thức ăn cho trẻ](/kien-thuc/nghi-dinh-443-2026-ho-tro-an-trua-tre-mau-giao-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Nâng mức hỗ trợ tiền ăn trưa cho trẻ em mẫu giáo: mức hỗ trợ tiền ăn trưa cho trẻ em mẫu giáo thuộc đối tượng được hưởng chính sách tăng từ 160.000 đồng lên 360.000 đồng/trẻ/tháng (sửa đổi quy định tại Điều 7 Nghị định 105/2020/NĐ-CP).\n- Hỗ trợ giáo viên mầm non dân lập, tư thục: giáo viên mầm non làm việc tại cơ sở giáo dục mầm non dân lập, tư thục thuộc diện chính sách được hỗ trợ với mức tối thiểu 800.000 đồng/tháng (sửa đổi quy định tại Điều 10 Nghị định 105/2020/NĐ-CP).\n- Mở rộng đối tượng thụ hưởng: chính sách hỗ trợ đối với con của người lao động được mở rộng, không chỉ giới hạn trong các khu công nghiệp.\n- Phương thức chi trả: cơ sở giáo dục mầm non chịu trách nhiệm tiếp nhận kinh phí và thực hiện việc chi trả hỗ trợ cho các đối tượng theo quy định.\n\n## Đối tượng & phạm vi áp dụng\n\n- Trẻ em mẫu giáo thuộc diện chính sách và gia đình — được tăng mức hỗ trợ tiền ăn trưa, giảm gánh nặng chi phí nuôi dạy trẻ.\n- Giáo viên mầm non dân lập, tư thục thuộc diện chính sách — được hỗ trợ để có thu nhập ổn định hơn.\n- Cơ sở giáo dục mầm non, người lao động có con nhỏ — là nhóm thụ hưởng, cần nắm rõ điều kiện, hồ sơ, thủ tục nhận hỗ trợ.\n- Lưu ý: đối tượng, điều kiện, hồ sơ và trình tự cụ thể thực hiện theo Nghị định và văn bản hướng dẫn; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nPhụ huynh và cơ sở giáo dục mầm non nên tìm hiểu rõ điều kiện, hồ sơ, thủ tục để kịp thời lập hồ sơ nhận hỗ trợ theo mức mới từ năm 2027. NTVLaw hỗ trợ tư vấn pháp lý về chính sách an sinh, lao động, giáo dục và các thủ tục hành chính liên quan. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/nghi-dinh-443-2026-ho-tro-an-trua-tre-mau-giao.jpg",
  },
  {
    id: "74",
    slug: "thong-tu-31-2026-tt-bxd-sac-xe-dien-chung-cu",
    title:
      "Thông tư 31/2026/TT-BXD: Từ 15/12/2026, khu vực sạc xe điện trong chung cư phải là khoang cháy riêng, có chữa cháy tự động và camera giám sát 24/24",
    excerpt:
      "Bộ Xây dựng ban hành Thông tư 31/2026/TT-BXD kèm theo Sửa đổi 01:2026 QCVN 04:2021/BXD (Quy chuẩn kỹ thuật quốc gia về Nhà chung cư), hiệu lực từ 15/12/2026. Khu vực để, sạc xe điện trong chung cư phải bố trí thành khoang cháy riêng, trang bị hệ thống chữa cháy tự động, báo cháy, camera giám sát 24/24; trụ sạc trong tầng hầm có công suất tối đa 22 kW. Chung cư hiện hữu phải rà soát trong vòng 6 tháng.",
    content:
      "Bộ Xây dựng đã ban hành Thông tư số 31/2026/TT-BXD ban hành Sửa đổi 01:2026 QCVN 04:2021/BXD - Quy chuẩn kỹ thuật quốc gia về Nhà chung cư, có hiệu lực thi hành từ ngày 15/12/2026. Sửa đổi này bổ sung nhiều yêu cầu về khu vực để xe điện, sạc xe điện và đổi pin trong nhà chung cư nhằm bảo đảm an toàn phòng cháy, chữa cháy; áp dụng cho cả nhà chung cư xây mới và nhà chung cư hiện hữu. Những nội dung không được sửa đổi vẫn tiếp tục áp dụng theo QCVN 04:2021/BXD.\n\n![Tầng hầm để xe của tòa nhà với hàng cột trắng và hệ thống đường ống trên trần](/kien-thuc/thong-tu-31-2026-tt-bxd-sac-xe-dien-chung-cu-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Ưu tiên vị trí đặt khu vực sạc: thứ tự ưu tiên là ngoài trời, trên mặt đất, rồi mới đến tầng bán hầm, tầng hầm 1 và các tầng hầm tiếp theo. Khi đặt tại tầng hầm, bán hầm phải có giải pháp đưa xe cháy ra ngoài hoặc cô lập xe.\n- Khoang cháy riêng và phòng cháy, chữa cháy: khu vực sạc xe điện phải là khoang cháy riêng, tách khỏi khu vực sạc ô tô và khu vực để xe hai bánh; phải trang bị hệ thống báo cháy tự động, hệ thống chữa cháy tự động, hệ thống hút khói và camera giám sát kết nối với phòng trực 24/24. Yêu cầu phòng cháy, chữa cháy còn phải tuân thủ QCVN 06:2022/BXD (và Sửa đổi 1:2023) cùng QCVN 10:2025/BCA.\n- Giới hạn công suất và quy mô: trụ sạc lắp đặt trong tầng hầm có công suất danh định không vượt quá 22 kW. Khu vực sạc tại tầng hầm, bán hầm được bố trí tối đa 25 trụ sạc ô tô hoặc 50 trụ sạc xe hai bánh cho mỗi khu; khu vực trên mặt đất tối đa 30 trụ sạc ô tô hoặc 80 trụ sạc xe hai bánh.\n- An toàn điện: hệ thống phải có cơ chế tự ngắt khi sạc bất thường, có thiết bị ngắt điện khẩn cấp, chống va đập cơ học và có giải pháp thoát nước, chống ngập cho thiết bị điện.\n- Quy định chuyển tiếp với chung cư hiện hữu: trong vòng 6 tháng kể từ ngày Thông tư có hiệu lực, chủ sở hữu hoặc đơn vị quản lý vận hành phải rà soát khu vực để xe điện, sạc và đổi pin để bổ sung, cải tạo cho phù hợp.\n\n## Đối tượng & phạm vi áp dụng\n\n- Cư dân sống tại chung cư, người sử dụng xe điện — cần tuân thủ quy định về vị trí, khu vực sạc; việc sạc xe có thể phải thực hiện tại khu vực được bố trí riêng, bảo đảm an toàn.\n- Ban quản trị, đơn vị quản lý vận hành nhà chung cư — phải tổ chức rà soát, vận hành hệ thống giám sát, kiểm tra phòng cháy, chữa cháy và xây dựng phương án xử lý sự cố cháy xe điện.\n- Chủ đầu tư dự án nhà chung cư — phải thiết kế, bố trí khu vực để, sạc xe điện đáp ứng quy chuẩn ngay từ khâu lập, thẩm định dự án.\n- Lưu ý: các yêu cầu kỹ thuật, số liệu cụ thể thực hiện theo Thông tư 31/2026/TT-BXD và các quy chuẩn liên quan; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nBan quản trị và đơn vị quản lý vận hành chung cư nên khẩn trương rà soát hạ tầng để, sạc xe điện trong thời hạn 6 tháng để tránh rủi ro pháp lý và bảo đảm an toàn cho cư dân. Cư dân nên phối hợp tuân thủ quy định mới về khu vực sạc. Chủ đầu tư cần cập nhật thiết kế theo quy chuẩn sửa đổi. NTVLaw hỗ trợ tư vấn pháp lý về quản lý, vận hành nhà chung cư, phòng cháy chữa cháy, tranh chấp chung cư và trách nhiệm của các bên liên quan. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dat-dai",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/thong-tu-31-2026-tt-bxd-sac-xe-dien-chung-cu.jpg",
  },
  {
    id: "73",
    slug: "nghi-dinh-386-2026-co-che-dot-pha-du-lieu-quoc-gia",
    title:
      "Nghị định 386/2026/NĐ-CP: Cơ chế đột phá phát triển cho hoạt động sáng tạo, khai thác dữ liệu quốc gia; hỗ trợ doanh nghiệp khởi nghiệp dữ liệu, hiệu lực 01/12/2026",
    excerpt:
      "Chính phủ ban hành Nghị định 386/2026/NĐ-CP quy định cơ chế đột phá phát triển cho hoạt động sáng tạo, khai thác dữ liệu quốc gia và tại Trung tâm Sáng tạo, khai thác dữ liệu thuộc Trung tâm dữ liệu quốc gia, hiệu lực từ 01/12/2026. Nghị định ưu đãi thu hút chuyên gia, nhân tài và hỗ trợ tài chính cho doanh nghiệp khởi nghiệp sáng tạo, doanh nghiệp nhỏ và vừa, doanh nghiệp khoa học công nghệ trong lĩnh vực dữ liệu.",
    content:
      "Chính phủ đã ban hành Nghị định số 386/2026/NĐ-CP quy định cơ chế đột phá phát triển cho hoạt động sáng tạo, khai thác dữ liệu quốc gia và hoạt động sáng tạo, khai thác dữ liệu tại Trung tâm Sáng tạo, khai thác dữ liệu thuộc Trung tâm dữ liệu quốc gia. Nghị định có hiệu lực thi hành từ ngày 01/12/2026, nhằm thúc đẩy phát triển kinh tế dữ liệu, đổi mới sáng tạo và thu hút nguồn lực cho lĩnh vực dữ liệu.\n\n![Dòng mã lập trình nhiều màu hiển thị trên màn hình máy tính](/kien-thuc/nghi-dinh-386-2026-co-che-dot-pha-du-lieu-quoc-gia-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Ưu đãi thu hút chuyên gia, nhân tài: chuyên gia, nhân tài tham gia hoạt động đổi mới sáng tạo, khai thác dữ liệu được hưởng các ưu đãi tốt nhất về thuế thu nhập cá nhân theo quy định của pháp luật thuế, có thể được áp dụng cơ chế miễn thuế thu nhập cá nhân tương tự chính sách cho trung tâm tài chính quốc tế tại Việt Nam; tiền lương, thưởng gắn với vị trí, kết quả và mức độ đóng góp.\n- Chính sách cho nhân tài trẻ: nhân tài trẻ được xác định là công dân Việt Nam từ 16 đến 35 tuổi; người dưới 18 tuổi có thể được hỗ trợ phát hiện, đào tạo, ươm tạo.\n- Hỗ trợ tài chính cho doanh nghiệp dữ liệu: doanh nghiệp khởi nghiệp sáng tạo, doanh nghiệp nhỏ và vừa khởi nghiệp sáng tạo, doanh nghiệp khoa học và công nghệ có sản phẩm, giải pháp, nền tảng dữ liệu được hỗ trợ một phần chi phí hoàn thiện sản phẩm, với mức hỗ trợ tối đa 70% chi phí và không quá 1 tỷ đồng/dự án/năm, trong thời gian không quá 3 năm, theo quy định của Nghị định.\n- Khuyến khích thử nghiệm, chấp nhận rủi ro: kết quả thử nghiệm không thành công trong phạm vi rủi ro được chấp nhận không phải là căn cứ để thu hồi các ưu đãi; Nghị định cũng đề cập cơ chế tài chính và đầu tư mạo hiểm cho hoạt động dữ liệu.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp khởi nghiệp sáng tạo, doanh nghiệp nhỏ và vừa, doanh nghiệp khoa học công nghệ về dữ liệu — được hưởng hỗ trợ tài chính và cơ chế thuận lợi để phát triển sản phẩm, giải pháp dữ liệu.\n- Chuyên gia, nhà khoa học, nhân tài trẻ trong lĩnh vực dữ liệu, công nghệ số, trí tuệ nhân tạo — được hưởng ưu đãi về thu nhập, thuế và điều kiện làm việc.\n- Lưu ý: điều kiện, tiêu chí, mức hỗ trợ và thủ tục cụ thể thực hiện theo Nghị định và văn bản hướng dẫn; doanh nghiệp cần đối chiếu văn bản gốc để xác định đúng đối tượng, điều kiện thụ hưởng.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp hoạt động trong lĩnh vực dữ liệu, công nghệ số nên rà soát điều kiện để tận dụng các cơ chế hỗ trợ tài chính và ưu đãi thu hút nhân tài theo Nghị định 386/2026/NĐ-CP. Việc chuẩn hóa hồ sơ dự án, hợp đồng lao động với chuyên gia và tuân thủ quy định về dữ liệu là yếu tố quan trọng để được thụ hưởng ưu đãi. NTVLaw hỗ trợ tư vấn pháp lý về đầu tư, ưu đãi, hợp đồng và tuân thủ pháp luật dữ liệu cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-27",
    image: "/kien-thuc/nghi-dinh-386-2026-co-che-dot-pha-du-lieu-quoc-gia.jpg",
  },
  {
    id: "72",
    slug: "nghi-quyet-51-2026-nq-cp-tam-hoan-xuat-canh-no-thue-ma-so-thue",
    title:
      "Nghị quyết 51/2026/NQ-CP: Tạm ngưng tạm hoãn xuất cảnh với nhiều trường hợp nợ thuế, giảm tiền phạt đến hết 30/6/2028",
    excerpt:
      "Từ ngày 25/12/2026, người nợ thuế gốc dưới 50 triệu đồng hoặc người đại diện của doanh nghiệp nợ dưới 500 triệu đồng thuộc diện quy định được tạm ngưng tạm hoãn xuất cảnh. Tiền phạt chậm nộp hồ sơ khai thuế cũng được giảm mạnh cho người đã ngừng hoạt động.",
    content:
      "Ngày 25/12/2026, Chính phủ ban hành Nghị quyết số 51/2026/NQ-CP về chính sách đặc thù trong thực hiện pháp luật quản lý thuế để tháo gỡ khó khăn cho người nộp thuế. Nghị quyết có hiệu lực từ ngày ký và áp dụng đến hết ngày 30/6/2028, trừ một số trường hợp chuyển tiếp nêu tại Điều 7.\n\n![Hai bàn tay bấm máy tính cầm tay bên cuốn sổ và giấy tờ trên bàn](/kien-thuc/nghi-quyet-51-2026-nq-cp-tam-hoan-xuat-canh-no-thue-ma-so-thue-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n## 1. Tạm ngưng tạm hoãn xuất cảnh khi nợ thuế gốc dưới ngưỡng (Điều 6)\n\n- Cá nhân kinh doanh, chủ hộ kinh doanh: nợ gốc dưới 50 triệu đồng.\n- Người đại diện theo pháp luật, chủ sở hữu hưởng lợi của doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã: nợ gốc của doanh nghiệp, hợp tác xã dưới 500 triệu đồng.\n- Người Việt Nam xuất cảnh để định cư ở nước ngoài, người Việt Nam định cư ở nước ngoài: nợ gốc dưới 50 triệu đồng.\n\nHai nhóm đầu là các trường hợp cơ quan thuế đã ban hành thông báo người nộp thuế không hoạt động tại địa chỉ đã đăng ký. Nếu đã có thông báo tạm hoãn xuất cảnh, cơ quan thuế hủy bỏ thông báo đó, gửi cho cơ quan quản lý xuất nhập cảnh và người nộp thuế.\n\nRiêng người Việt Nam định cư ở nước ngoài, trong 180 ngày kể từ ngày 25/12/2026, cơ quan thuế tạm ngưng biện pháp này để rà soát nghĩa vụ thuế, kể cả khi số nợ gốc từ 50 triệu đồng trở lên (khoản 8 Điều 7).\n\n## 2. Bảo vệ người bị giả mạo thông tin cá nhân (Điều 5)\n\nNgười bị giả mạo hoặc bị dùng trái phép thông tin cá nhân để đăng ký thuế, lập hộ kinh doanh, doanh nghiệp, hợp tác xã có thể tố giác với cơ quan công an. Trong 03 ngày làm việc kể từ ngày tiếp nhận, công an gửi thông báo cho cơ quan thuế. Khi nhận được thông báo này, cơ quan thuế tạm ngưng hoặc tạm thời hủy bỏ biện pháp tạm hoãn xuất cảnh.\n\n## 3. Không phải nộp hồ sơ khai thuế cho kỳ không phát sinh nghĩa vụ thuế (Điều 2)\n\nQuy định này dành cho người nộp thuế đã ngừng hoạt động nhưng chưa hoàn thành thủ tục chấm dứt hiệu lực mã số thuế, hoặc không hoạt động tại địa chỉ đã đăng ký, tính đến hết ngày 23/10/2026. Thời gian được miễn nộp tính từ ngày không hoạt động tại địa chỉ đăng ký, hoặc từ ngày bị thu hồi giấy chứng nhận đăng ký, đến ngày nộp hồ sơ khôi phục hoặc chấm dứt hiệu lực mã số thuế. Người nộp thuế phải cam kết cụ thể các kỳ không phát sinh nghĩa vụ thuế, không sử dụng hóa đơn và chịu trách nhiệm về cam kết đó.\n\n## 4. Giảm tiền phạt vi phạm thủ tục thuế, hóa đơn (Điều 3)\n\nCũng với nhóm người nộp thuế nêu trên, khi nộp đủ hồ sơ khai thuế và thông báo, báo cáo về hóa đơn, mức phạt được tính theo tỷ lệ của mức phạt tại Điều 13 và Điều 29 Nghị định số 125/2020/NĐ-CP:\n\n- Hộ kinh doanh, cá nhân kinh doanh nộp thuế theo phương pháp kê khai: 15% với hành vi vi phạm từ ngày 25/12/2026 đến hết ngày 30/6/2028.\n- Đối tượng khác: 30% với hành vi vi phạm từ ngày 25/12/2026 đến hết ngày 30/6/2027; 50% từ ngày 01/7/2027 đến hết ngày 31/12/2027; 70% từ ngày 01/01/2028 đến hết ngày 30/6/2028.\n- Hộ kinh doanh, cá nhân kinh doanh nộp thuế theo phương pháp khoán: không xử phạt hành vi vi phạm thủ tục thuế.\n\n## 5. Chấm dứt hiệu lực mã số thuế tồn đọng từ đủ 10 năm (Điều 4)\n\nCơ quan thuế chấm dứt hiệu lực mã số thuế khi người nộp thuế ngừng hoạt động hoặc không hoạt động tại địa chỉ đã đăng ký từ đủ 10 năm liên tục, không còn tiền thuế nợ, không đang bị kiểm tra, thanh tra, điều tra, truy tố, xét xử về vi phạm thuế, hóa đơn và không có dấu hiệu trốn thuế, gian lận thuế chưa được xử lý. Danh sách dự kiến được công khai trong 30 ngày trước khi thực hiện.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân: người từng mở hộ kinh doanh rồi nghỉ, người bị mượn danh lập công ty, người Việt Nam định cư ở nước ngoài.\n- Doanh nghiệp, hợp tác xã: người đại diện theo pháp luật và chủ sở hữu hưởng lợi của đơn vị đã ngừng hoạt động nhưng chưa đóng mã số thuế.\n- Không áp dụng quy định tạm ngưng theo ngưỡng nợ đối với người đang được cơ quan có thẩm quyền xác định trốn thuế, gian lận thuế. Quy định giảm tiền phạt cũng không áp dụng cho hành vi này và cho người đang bị kiểm tra, thanh tra, điều tra, truy tố, xét xử về hành vi này.\n\nTạm ngưng tạm hoãn xuất cảnh không phải là xóa nợ thuế. Số thuế gốc còn nợ vẫn phải nộp. Nếu sau này cơ quan thuế phát hiện người nộp thuế không đủ điều kiện, chính sách sẽ không được áp dụng.\n\n## Khuyến nghị từ NTVLaw\n\nBạn nên kiểm tra tình trạng mã số thuế và số tiền thuế nợ gốc trước khi có kế hoạch xuất cảnh. Doanh nghiệp đã ngừng hoạt động nên hoàn thành thủ tục trước ngày 30/6/2027, khi mức phạt còn ở tỷ lệ 30%. Người bị giả mạo thông tin nên tố giác sớm với cơ quan công an và giữ lại giấy tờ tiếp nhận. Nếu cần rà soát hồ sơ cụ thể, bạn có thể liên hệ NTVLaw qua hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-26",
    image: "/kien-thuc/nghi-quyet-51-2026-nq-cp-tam-hoan-xuat-canh-no-thue-ma-so-thue.jpg",
  },
  {
    id: "67",
    slug: "nghi-dinh-254-2026-hoa-don-dien-tu-chung-tu-dien-tu",
    title:
      "Nghị định 254/2026/NĐ-CP về hóa đơn điện tử, chứng từ điện tử: Hộ, cá nhân kinh doanh doanh thu từ 1 tỷ đồng/năm phải dùng hóa đơn điện tử, hiệu lực 01/7/2026",
    excerpt:
      "Chính phủ ban hành Nghị định số 254/2026/NĐ-CP ngày 30/6/2026 về hóa đơn điện tử, chứng từ điện tử, hiệu lực từ 01/7/2026, hướng dẫn Luật Quản lý thuế số 108/2025/QH15 và thay thế Nghị định 123/2020/NĐ-CP. Nghị định mở rộng đối tượng dùng hóa đơn điện tử, bổ sung các trường hợp không phải lập hóa đơn và siết việc chuyển dữ liệu hóa đơn cho cơ quan thuế.",
    content:
      "Ngày 30/6/2026, Chính phủ đã ban hành Nghị định số 254/2026/NĐ-CP quy định về hóa đơn điện tử và chứng từ điện tử, có hiệu lực thi hành từ ngày 01/7/2026. Nghị định gồm 05 chương, 45 điều và 01 phụ lục kèm theo, được ban hành để hướng dẫn thi hành Luật Quản lý thuế số 108/2025/QH15, thay thế Nghị định số 123/2020/NĐ-CP (đã được sửa đổi, bổ sung bởi Nghị định số 70/2025/NĐ-CP). Bộ Tài chính cũng ban hành Thông tư số 91/2026/TT-BTC hướng dẫn chi tiết, có hiệu lực cùng thời điểm. Đây là khung pháp lý nền tảng về hóa đơn, chứng từ mà mọi doanh nghiệp, hộ và cá nhân kinh doanh đều phải tuân thủ.\n\n![Máy tính cầm tay đặt trên sổ sách, chứng từ kế toán](/kien-thuc/nghi-dinh-254-2026-hoa-don-dien-tu-chung-tu-dien-tu-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Hộ, cá nhân kinh doanh có doanh thu lớn phải dùng hóa đơn điện tử: Nghị định tiếp tục mở rộng đối tượng áp dụng hóa đơn điện tử, trong đó hộ kinh doanh, cá nhân kinh doanh có doanh thu hằng năm từ 1 tỷ đồng trở lên thuộc diện sử dụng hóa đơn điện tử, bao gồm hóa đơn điện tử khởi tạo từ máy tính tiền có kết nối chuyển dữ liệu với cơ quan thuế.\n- Bổ sung các trường hợp không phải lập hóa đơn điện tử: ngoài các trường hợp đã có, Nghị định bổ sung một số khoản thu không phải lập hóa đơn như tiền bồi thường, tiền thưởng, các khoản thu hộ, chi hộ và một số khoản thu tài chính, giúp giảm thủ tục cho người nộp thuế.\n- Hoàn thiện quy định về thời điểm lập hóa đơn (Điều 9): bổ sung nhiều quy định đặc thù cho từng loại hàng hóa, dịch vụ và nới lỏng một số quy định về thời điểm lập hóa đơn so với trước, phù hợp hơn với thực tế kinh doanh.\n- Chuyển dữ liệu hóa đơn cho cơ quan thuế: người bán sử dụng hóa đơn điện tử có mã khởi tạo từ máy tính tiền phải chuyển dữ liệu cho cơ quan thuế vào cuối ngày; người bán sử dụng hóa đơn điện tử không có mã chuyển dữ liệu theo thời hạn nộp hồ sơ khai thuế giá trị gia tăng.\n- Xử lý hóa đơn đặt in còn tồn: hóa đơn do cơ quan thuế đặt in chưa sử dụng hết sẽ hết giá trị sử dụng kể từ ngày 01/7/2026; các tổ chức, cá nhân cần chuyển hẳn sang hóa đơn điện tử.\n- Tăng cường chống thất thu: Nghị định và văn bản hướng dẫn bổ sung cơ chế khuyến khích tổ chức, cá nhân phản ánh, tố giác hành vi không lập hóa đơn, không chuyển dữ liệu hóa đơn theo quy định.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp: cần rà soát, cập nhật phần mềm hóa đơn điện tử, bảo đảm lập hóa đơn đúng thời điểm và chuyển dữ liệu đầy đủ, đúng hạn cho cơ quan thuế; lưu ý các khoản thu không phải lập hóa đơn để tránh lập thừa hoặc thiếu.\n- Hộ kinh doanh, cá nhân kinh doanh: nhất là hộ, cá nhân có doanh thu từ 1 tỷ đồng/năm trở lên, cần trang bị và sử dụng hóa đơn điện tử, đặc biệt là hóa đơn điện tử khởi tạo từ máy tính tiền tại các cơ sở bán lẻ, ăn uống, dịch vụ.\n- Người tiêu dùng: nên chủ động lấy hóa đơn khi mua hàng hóa, dịch vụ để bảo vệ quyền lợi và góp phần minh bạch hóa giao dịch.\n- Lưu ý: ngưỡng doanh thu, trình tự, thủ tục và các trường hợp cụ thể được thực hiện theo Nghị định số 254/2026/NĐ-CP và Thông tư số 91/2026/TT-BTC; doanh nghiệp, hộ kinh doanh nên đối chiếu văn bản gốc và các quy định chuyển tiếp.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp và hộ kinh doanh nên sớm chuẩn hóa quy trình lập, lưu trữ và chuyển dữ liệu hóa đơn điện tử theo Nghị định 254/2026/NĐ-CP, rà soát hợp đồng với nhà cung cấp phần mềm hóa đơn và đào tạo nhân sự để tránh bị xử phạt về hóa đơn, chứng từ. Việc lập hóa đơn đúng, đủ, đúng thời điểm cũng là căn cứ quan trọng để được khấu trừ, tính chi phí hợp lý khi quyết toán thuế. NTVLaw hỗ trợ tư vấn pháp luật về thuế, hóa đơn, chứng từ và tuân thủ cho doanh nghiệp, hộ kinh doanh. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-26",
    image: "/kien-thuc/nghi-dinh-254-2026-hoa-don-dien-tu-chung-tu-dien-tu.jpg",
  },
  {
    id: "68",
    slug: "luat-dien-luc-sua-doi-2026-44-2026-qh16",
    title:
      "Luật Điện lực (sửa đổi) 2026 (Luật số 44/2026/QH16): Áp dụng giá điện nhiều thành phần, từng bước xóa bù chéo giá điện, hiệu lực 01/6/2027",
    excerpt:
      "Quốc hội thông qua Luật sửa đổi, bổ sung một số điều của Luật Điện lực (Luật số 44/2026/QH16) ngày 21/11/2026, hiệu lực từ 01/6/2027. Luật hướng tới giá bán lẻ điện có tối thiểu 02 thành phần, từng bước xóa bỏ bù chéo giá điện, đơn giản hóa thủ tục đầu tư nguồn và lưới điện, đồng thời bổ sung cơ chế cho năng lượng tái tạo và lưu trữ điện.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Điện lực (Luật số 44/2026/QH16), có hiệu lực thi hành từ ngày 01/6/2027; riêng một số nội dung liên quan đến khảo sát điện gió ngoài khơi có hiệu lực từ ngày 01/7/2027. Luật sửa đổi, bổ sung nhiều điều của Luật Điện lực số 61/2024/QH15, với Điều 1 gồm 35 khoản sửa đổi, bổ sung và 12 khoản chuyển tiếp, nhằm hiện đại hóa hành lang pháp lý về điện lực, thúc đẩy đầu tư nguồn và lưới điện, phát triển năng lượng tái tạo và hoàn thiện cơ chế giá điện theo thị trường.\n\n![Cột điện cao thế và đường dây truyền tải trên nền trời xanh](/kien-thuc/luat-dien-luc-sua-doi-2026-44-2026-qh16-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Giá điện nhiều thành phần: theo điểm c khoản 3 Điều 50, Bộ Công Thương trình Thủ tướng Chính phủ lộ trình cải tiến biểu giá bán lẻ điện, hướng tới giá bán lẻ điện có nhiều thành phần mà trong đó có tối thiểu 02 thành phần. Giá điện theo giờ đối với nhóm khách hàng sinh hoạt được áp dụng theo lộ trình khi điều kiện kỹ thuật cho phép.\n- Từng bước xóa bỏ bù chéo giá điện: Luật đặt mục tiêu giảm thiểu, tiến tới xóa bỏ bù chéo giá điện giữa các nhóm khách hàng và giữa các vùng, miền; chi phí chưa được bù đắp đầy đủ trong giá bán lẻ điện bình quân phải được kiểm toán độc lập, bảo đảm minh bạch.\n- Đơn giản hóa thủ tục đầu tư nguồn, lưới điện: dự án thuộc chương trình, dự án thực hiện quy hoạch đã được phê duyệt không còn phải thực hiện thủ tục chấp thuận chủ trương đầu tư mà chỉ cần chấp thuận nhà đầu tư. Hợp đồng mua bán điện được ký theo giá và thời hạn trong hồ sơ dự thầu và không được đàm phán lại làm thay đổi kết quả lựa chọn nhà đầu tư.\n- Cơ chế cho năng lượng mới: Luật định nghĩa giá công suất, tạo khung pháp lý cho thị trường chứng chỉ năng lượng tái tạo; hệ thống lưu trữ điện có giá công suất và giá dịch vụ lưu trữ riêng; điện gió ngoài khơi được hưởng cơ chế đột phá, điện rác có cơ chế đặc thù.\n- Điện hạt nhân và lưới truyền tải: Nhà nước vẫn độc quyền đầu tư, vận hành nhà máy điện hạt nhân (trừ nhà máy sử dụng lò phản ứng mô đun nhỏ) và độc quyền ở lưới điện truyền tải quan trọng; đồng thời mở đường cho đầu tư theo phương thức đối tác công tư ở lưới truyền tải.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân (khách hàng sử dụng điện sinh hoạt): cần lưu ý lộ trình áp dụng giá điện nhiều thành phần và giá điện theo giờ; việc từng bước xóa bù chéo có thể làm thay đổi cơ cấu, cách tính giá điện trong thời gian tới.\n- Doanh nghiệp sản xuất, khách hàng sử dụng điện lớn: chịu tác động trực tiếp từ cơ chế giá công suất và biểu giá bán lẻ mới, cần tính toán lại chi phí năng lượng trong kế hoạch sản xuất, kinh doanh.\n- Doanh nghiệp, nhà đầu tư trong lĩnh vực điện lực, năng lượng tái tạo, điện gió ngoài khơi, lưu trữ điện: được hưởng khung pháp lý và cơ chế khuyến khích rõ ràng hơn để tham gia đầu tư.\n- Lưu ý: các mốc hiệu lực (01/6/2027 và 01/7/2027 đối với một số nội dung), cơ chế giá và quy định chuyển tiếp được thực hiện theo Luật và văn bản hướng dẫn; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp sử dụng nhiều điện năng nên theo dõi sát lộ trình áp dụng giá điện nhiều thành phần và cơ chế giá công suất để chủ động xây dựng phương án tiết kiệm năng lượng và dự liệu chi phí. Nhà đầu tư năng lượng tái tạo, lưu trữ điện cần rà soát kỹ điều kiện, trình tự thủ tục đầu tư và hợp đồng mua bán điện theo quy định mới. NTVLaw hỗ trợ tư vấn pháp lý về đầu tư năng lượng, hợp đồng mua bán điện, thủ tục dự án và tuân thủ pháp luật điện lực cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-26",
    image: "/kien-thuc/luat-dien-luc-sua-doi-2026-44-2026-qh16.jpg",
  },
  {
    id: "69",
    slug: "luat-trung-mua-trung-dung-tai-san-2026-49-2026-qh16",
    title:
      "Luật Trưng mua, trưng dụng tài sản 2026 (Luật số 49/2026/QH16): Chỉ trưng mua, trưng dụng khi thật cần thiết, giá phù hợp giá thị trường, hiệu lực 01/3/2027",
    excerpt:
      "Quốc hội thông qua Luật Trưng mua, trưng dụng tài sản (Luật số 49/2026/QH16) ngày 21/11/2026, hiệu lực từ 01/3/2027, thay thế Luật năm 2008. Luật quy định Nhà nước chỉ trưng mua, trưng dụng tài sản khi thật cần thiết vì quốc phòng, an ninh, lợi ích quốc gia, tình trạng khẩn cấp hoặc phòng, chống thiên tai; giá trưng mua phải phù hợp giá thị trường và bảo đảm công khai, bồi thường.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật Trưng mua, trưng dụng tài sản (Luật số 49/2026/QH16) với 484/484 đại biểu có mặt tán thành, có hiệu lực thi hành từ ngày 01/3/2027. Luật gồm 4 chương, 33 điều, thay thế Luật Trưng mua, trưng dụng tài sản số 15/2008/QH12. Luật hoàn thiện cơ chế để Nhà nước huy động kịp thời nguồn lực trong trường hợp thật cần thiết, đồng thời bảo đảm chặt chẽ quyền tài sản của người dân và doanh nghiệp.\n\n![Các thùng hàng cứu trợ được xếp sẵn để vận chuyển](/kien-thuc/luat-trung-mua-trung-dung-tai-san-2026-49-2026-qh16-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Chỉ áp dụng khi thật cần thiết: Nhà nước chỉ trưng mua, trưng dụng tài sản khi thật cần thiết vì lý do quốc phòng, an ninh và vì lợi ích quốc gia, trong tình trạng khẩn cấp hoặc để phòng, chống thiên tai. Việc trưng mua, trưng dụng phải được thực hiện bằng quyết định hành chính theo đúng trình tự, thủ tục luật định.\n- Phân biệt trưng mua và trưng dụng: trưng mua là việc Nhà nước mua tài sản; trưng dụng là việc Nhà nước sử dụng tài sản có thời hạn. Đối tượng trưng mua là các vật tiêu hao như thuốc, vaccine, sinh phẩm, thiết bị y tế, lương thực, thực phẩm, xăng dầu, khí đốt, hóa chất và nguyên, nhiên, vật liệu; không bao gồm hàng dự trữ quốc gia và tài sản công.\n- Giá và bồi thường theo giá thị trường: giá trưng mua tài sản phải phù hợp với giá thị trường tại thời điểm, địa điểm trưng mua; Nhà nước bảo đảm thanh toán tiền trưng mua và bồi thường thiệt hại cho người có tài sản bị huy động.\n- Hình thức quyết định: quyết định trưng mua được lập bằng văn bản giấy hoặc văn bản điện tử; quyết định trưng dụng phải bằng văn bản. Trường hợp đặc biệt được trưng dụng bằng lời nói nhưng phải ghi âm, ghi hình hoặc lập giấy xác nhận ngay và phải ban hành quyết định bằng văn bản trong thời hạn 2 ngày.\n- Công khai, minh bạch và hoàn trả: việc trưng mua, trưng dụng phải được công khai, trừ nội dung thuộc bí mật nhà nước, dữ liệu cá nhân, bí mật kinh doanh, bí mật công nghệ. Nội dung công khai gồm giá trưng mua, thời hạn trưng dụng, giá trị bồi thường thiệt hại (nếu có) và thời gian hoàn trả. Tài sản trưng dụng được hoàn trả sau khi hoàn thành mục đích; quyết định trái pháp luật hoặc không còn đủ điều kiện phải bị hủy bỏ.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân và doanh nghiệp là chủ sở hữu, người quản lý, sử dụng hợp pháp tài sản: được bảo vệ quyền tài sản, được thanh toán, bồi thường theo giá thị trường và được hoàn trả tài sản trưng dụng theo quy định; cần nắm rõ quyền được biết lý do, phạm vi và quyền khiếu nại khi có căn cứ.\n- Cơ sở y tế, doanh nghiệp kinh doanh lương thực, xăng dầu, hóa chất, vật tư thiết yếu: là nhóm có tài sản dễ thuộc diện trưng mua, trưng dụng trong tình trạng khẩn cấp, thiên tai, dịch bệnh.\n- Cơ quan nhà nước và người có thẩm quyền: thực hiện trưng mua, trưng dụng theo đúng căn cứ, trình tự, thủ tục và trách nhiệm luật định.\n- Lưu ý: căn cứ, thẩm quyền, trình tự và mức bồi thường cụ thể được thực hiện theo Luật và văn bản hướng dẫn; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nNgười dân và doanh nghiệp nên tìm hiểu rõ quyền và nghĩa vụ của mình khi tài sản thuộc diện trưng mua, trưng dụng, đặc biệt là quyền được thanh toán, bồi thường theo giá thị trường và quyền được hoàn trả tài sản. Khi nhận quyết định trưng mua, trưng dụng, cần kiểm tra căn cứ pháp lý, thẩm quyền và lưu giữ đầy đủ chứng từ về tài sản để bảo vệ quyền lợi. NTVLaw hỗ trợ tư vấn pháp lý về quyền tài sản, định giá, bồi thường và giải quyết khiếu nại, tranh chấp liên quan đến trưng mua, trưng dụng tài sản. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-26",
    image: "/kien-thuc/luat-trung-mua-trung-dung-tai-san-2026-49-2026-qh16.jpg",
  },
  {
    id: "70",
    slug: "luat-phong-chong-tac-hai-thuoc-la-sua-doi-2026-55-2026-qh16",
    title:
      "Luật Phòng, chống tác hại của thuốc lá (sửa đổi) 2026 (Luật số 55/2026/QH16): Luật hóa quản lý thuốc lá điện tử, thuốc lá nung nóng; cấm bán thuốc lá qua sàn thương mại điện tử, hiệu lực 01/7/2027",
    excerpt:
      "Quốc hội thông qua Luật sửa đổi, bổ sung một số điều của Luật Phòng, chống tác hại của thuốc lá (Luật số 55/2026/QH16) ngày 21/11/2026, hiệu lực từ 01/7/2027. Luật bổ sung định nghĩa và quản lý thuốc lá điện tử, thuốc lá nung nóng; cấm bán thuốc lá qua sàn thương mại điện tử và máy bán hàng tự động; cấm trưng bày thuốc lá và siết quảng cáo, tiếp thị.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Phòng, chống tác hại của thuốc lá (Luật số 55/2026/QH16), có hiệu lực thi hành từ ngày 01/7/2027. Luật sửa đổi, bổ sung Luật Phòng, chống tác hại của thuốc lá số 09/2012/QH13, nhằm hoàn thiện khung pháp lý kiểm soát thuốc lá, nhất là thuốc lá điện tử, thuốc lá nung nóng, và bảo vệ sức khỏe cộng đồng, đặc biệt là thế hệ trẻ.\n\n![Dòng chữ \"No Smoking\" (Cấm hút thuốc) trên bức tường](/kien-thuc/luat-phong-chong-tac-hai-thuoc-la-sua-doi-2026-55-2026-qh16-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Luật hóa việc quản lý thuốc lá điện tử, thuốc lá nung nóng: Luật bổ sung định nghĩa cụ thể đối với thuốc lá điện tử và thuốc lá nung nóng, đồng thời mở rộng khái niệm \"nguyên liệu thuốc lá\" gồm lá thuốc lá ở nhiều dạng, chất chứa nicotine và các chất, nguyên liệu thay thế dùng cho thuốc lá. Việc kiểm soát được mở rộng tới các sản phẩm mới như túi ngậm nicotine, shisha.\n- Cấm bán thuốc lá qua môi trường điện tử và máy bán hàng tự động: Luật cấm bán thuốc lá trên sàn thương mại điện tử, qua các phương thức giao dịch điện tử khác và qua máy bán hàng tự động; chỉ áp dụng ngoại lệ đối với giao dịch điện tử giữa các tổ chức, cá nhân kinh doanh thuốc lá hợp pháp.\n- Nghiêm cấm quảng cáo, khuyến mại, tiếp thị: cấm quảng cáo, khuyến mại, tiếp thị thuốc lá trực tiếp cũng như tiếp thị liên kết trong thương mại điện tử.\n- Cấm trưng bày thuốc lá: chuyển từ quy định giới hạn số lượng sang nguyên tắc cấm trưng bày thuốc lá, bao bì, hình ảnh, nhãn nhằm nhận diện sản phẩm tại nơi phân phối, bán buôn, bán lẻ và trên môi trường điện tử, trừ trường hợp Chính phủ cho phép. Quy định cũ cho phép trưng bày tối đa một bao, một tút hoặc một hộp mỗi nhãn hiệu được tiếp tục áp dụng trong 6 tháng kể từ ngày Luật có hiệu lực.\n- Sửa đổi toàn diện hành vi bị nghiêm cấm và quản lý theo tuổi: Điều 9 về các hành vi bị nghiêm cấm được sửa đổi toàn diện, kiểm soát từ sản xuất, kinh doanh, lưu thông đến sử dụng. Luật quy định không được bán thuốc lá nếu người mua không chứng minh được đủ tuổi theo quy định.\n- Thuốc lá truyền thống: kinh doanh sản phẩm, nguyên liệu, máy móc chuyên ngành thuốc lá vẫn là ngành, nghề kinh doanh có điều kiện và vẫn cần giấy phép; sản lượng được phép sản xuất, nhập khẩu để tiêu thụ trong nước được công bố theo lộ trình giảm do Chính phủ quy định.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân, đặc biệt là thanh, thiếu niên: được bảo vệ tốt hơn trước tác hại của thuốc lá điện tử, thuốc lá nung nóng và các sản phẩm chứa nicotine; người mua thuốc lá có thể phải xuất trình giấy tờ chứng minh đủ tuổi.\n- Doanh nghiệp, hộ kinh doanh bán lẻ thuốc lá và sàn thương mại điện tử: phải điều chỉnh cách trưng bày, phương thức bán hàng và hoạt động quảng cáo, khuyến mại cho phù hợp với quy định mới, nhất là việc không được bán thuốc lá qua môi trường điện tử và máy bán hàng tự động.\n- Doanh nghiệp sản xuất, nhập khẩu thuốc lá: chịu tác động từ lộ trình giảm sản lượng và các quy định quản lý chặt chẽ hơn.\n- Lưu ý: định nghĩa sản phẩm, phạm vi cấm và các điều kiện áp dụng cụ thể được thực hiện theo Luật và văn bản hướng dẫn; cần đối chiếu văn bản gốc và các quy định chuyển tiếp.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp, hộ kinh doanh bán lẻ thuốc lá và các nền tảng thương mại điện tử nên sớm rà soát hoạt động trưng bày, bán hàng, quảng cáo để tuân thủ các quy định cấm mới trước mốc hiệu lực 01/7/2027, tránh rủi ro bị xử phạt. Các gia đình nên lưu ý quản lý, phòng ngừa việc con em tiếp cận thuốc lá điện tử, thuốc lá nung nóng. NTVLaw hỗ trợ tư vấn pháp lý về điều kiện kinh doanh, quảng cáo, xử phạt vi phạm hành chính và tuân thủ pháp luật trong lĩnh vực thuốc lá cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-26",
    image: "/kien-thuc/luat-phong-chong-tac-hai-thuoc-la-sua-doi-2026-55-2026-qh16.jpg",
  },
  {
    id: "71",
    slug: "luat-chung-khoan-sua-doi-2026-26-2026-qh16",
    title:
      "Luật Chứng khoán (sửa đổi) 2026 (Luật số 26/2026/QH16): Bổ sung cơ chế thử nghiệm có kiểm soát, nới điều kiện IPO, cắt giảm nhiều thủ tục, hiệu lực 01/3/2027",
    excerpt:
      "Quốc hội thông qua Luật sửa đổi, bổ sung một số điều của Luật Chứng khoán (Luật số 26/2026/QH16) ngày 13/11/2026, hiệu lực từ 01/3/2027. Luật bổ sung cơ chế thử nghiệm có kiểm soát (sandbox), nới điều kiện chào bán cổ phiếu lần đầu ra công chúng (IPO), chuyển nhiều thủ tục sang hậu kiểm và cắt giảm điều kiện cho các tổ chức kinh doanh chứng khoán.",
    content:
      "Ngày 13/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Chứng khoán (Luật số 26/2026/QH16), có hiệu lực thi hành từ ngày 01/3/2027. Luật gồm 3 điều, sửa đổi, bổ sung Luật Chứng khoán số 54/2019/QH13, nhằm tiếp tục hoàn thiện khung pháp lý cho thị trường chứng khoán, cắt giảm thủ tục hành chính, thúc đẩy đổi mới sáng tạo và tăng khả năng huy động vốn cho doanh nghiệp.\n\n![Biểu đồ nến thể hiện diễn biến giá chứng khoán trên màn hình](/kien-thuc/luat-chung-khoan-sua-doi-2026-26-2026-qh16-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Bổ sung cơ chế thử nghiệm có kiểm soát (sandbox): Luật cho phép tổ chức thử nghiệm công nghệ, sản phẩm, dịch vụ và mô hình kinh doanh mới trong phạm vi, đối tượng, không gian và thời gian giới hạn, bảo đảm an ninh, quốc phòng và an toàn thị trường. Tổ chức tham gia phải đáp ứng tiêu chí và được cấp giấy chứng nhận; người tham gia được miễn, loại trừ trách nhiệm theo quy định của Luật Khoa học, công nghệ và đổi mới sáng tạo. Quy định về cơ chế thử nghiệm có hiệu lực sau 01 năm kể từ ngày Luật có hiệu lực chung.\n- Nới điều kiện chào bán cổ phiếu lần đầu ra công chúng (IPO): bỏ điều kiện về tỷ lệ cổ phiếu bán được cho nhà đầu tư và cắt giảm hồ sơ tương ứng; các nội dung này được chuyển sang cơ chế kiểm tra sau (hậu kiểm).\n- Cắt giảm hồ sơ chào bán thêm: với chào bán thêm cổ phiếu và trái phiếu chuyển đổi ra công chúng, bỏ yêu cầu về Báo cáo sử dụng vốn của đợt chào bán gần nhất.\n- Công bố thông tin phát hành theo hướng điện tử: trong 7 ngày làm việc kể từ khi Giấy chứng nhận đăng ký chào bán có hiệu lực, tổ chức phát hành công bố Bản thông báo phát hành trên trang thông tin điện tử của mình, của Sở giao dịch chứng khoán liên quan và tối thiểu một báo điện tử; bỏ yêu cầu đăng trên báo in 3 số liên tiếp.\n- Cắt giảm điều kiện, thủ tục cho tổ chức kinh doanh chứng khoán: đơn giản hóa điều kiện đối với công ty chứng khoán, công ty quản lý quỹ, hoạt động lưu ký; ngân hàng thương mại, chi nhánh ngân hàng nước ngoài chỉ cần có Giấy phép thành lập và hoạt động tại Việt Nam để thực hiện một số hoạt động kinh doanh chứng khoán.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp có nhu cầu huy động vốn, phát hành cổ phiếu, trái phiếu ra công chúng: được hưởng điều kiện, thủ tục đơn giản hơn, nhưng cần lưu ý trách nhiệm công bố thông tin và nghĩa vụ tuân thủ khi chuyển từ tiền kiểm sang hậu kiểm.\n- Công ty chứng khoán, công ty quản lý quỹ, ngân hàng thương mại tham gia thị trường: được cắt giảm nhiều điều kiện, thủ tục trong hoạt động kinh doanh, lưu ký chứng khoán.\n- Nhà đầu tư: cần theo dõi thông tin công bố điện tử của tổ chức phát hành và Sở giao dịch chứng khoán; lưu ý rủi ro khi nhiều khâu chuyển sang hậu kiểm, đòi hỏi nhà đầu tư thận trọng hơn trong đánh giá doanh nghiệp.\n- Doanh nghiệp công nghệ tài chính (fintech) trong lĩnh vực chứng khoán: có thêm cơ hội tham gia cơ chế thử nghiệm có kiểm soát.\n- Lưu ý: tiêu chí, trình tự, thủ tục và phạm vi áp dụng cụ thể được thực hiện theo Luật và văn bản hướng dẫn của Chính phủ; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp dự kiến chào bán, niêm yết chứng khoán nên tận dụng các thủ tục được đơn giản hóa, đồng thời chuẩn bị kỹ hồ sơ và quy trình công bố thông tin để đáp ứng yêu cầu hậu kiểm và hạn chế rủi ro pháp lý. Nhà đầu tư cần chủ động thẩm định thông tin doanh nghiệp trước khi ra quyết định. NTVLaw hỗ trợ tư vấn pháp lý về chào bán, phát hành chứng khoán, tuân thủ công bố thông tin, quản trị công ty và các giao dịch trên thị trường vốn. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-26",
    image: "/kien-thuc/luat-chung-khoan-sua-doi-2026-26-2026-qh16.jpg",
  },
  {
    id: "66",
    slug: "luat-52-2026-sua-doi-bo-luat-lao-dong-them-2-ngay-nghi-le",
    title:
      "Luật số 52/2026/QH16: Bổ sung 2 ngày nghỉ lễ hưởng nguyên lương (27/7 và 24/11), người lao động được nghỉ 13 ngày lễ, tết mỗi năm, hiệu lực 01/3/2027",
    excerpt:
      "Quốc hội thông qua Luật sửa đổi, bổ sung một số điều của Bộ luật Lao động, Luật Lưu trữ, Luật Bình đẳng giới, Luật Hoạt động chữ thập đỏ và Luật Việc làm (Luật số 52/2026/QH16), hiệu lực từ 01/3/2027. Luật bổ sung 2 ngày nghỉ lễ hưởng nguyên lương là Ngày Thương binh, liệt sĩ (27/7) và Ngày Văn hóa Việt Nam (24/11), nâng tổng số ngày nghỉ lễ, tết lên 13 ngày mỗi năm.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của Bộ luật Lao động, Luật Lưu trữ, Luật Bình đẳng giới, Luật Hoạt động chữ thập đỏ và Luật Việc làm (Luật số 52/2026/QH16), có hiệu lực thi hành từ ngày 01/3/2027. Luật được ban hành nhằm phân định lại thẩm quyền quản lý nhà nước phù hợp với mô hình chính quyền địa phương hai cấp, cắt giảm thủ tục hành chính và bổ sung một số chính sách có lợi cho người lao động, trong đó đáng chú ý nhất là việc bổ sung hai ngày nghỉ lễ hưởng nguyên lương.\n\n![Một gia đình mang giỏ đồ đi dã ngoại trong công viên](/kien-thuc/luat-52-2026-sua-doi-bo-luat-lao-dong-them-2-ngay-nghi-le-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Bổ sung 2 ngày nghỉ lễ hưởng nguyên lương: Luật bổ sung vào danh mục ngày nghỉ lễ, tết của người lao động hai ngày là Ngày Thương binh, liệt sĩ (27/7) và Ngày Văn hóa Việt Nam (24/11). Như vậy, tổng số ngày nghỉ lễ, tết trong năm của người lao động tăng từ 11 ngày lên 13 ngày.\n- Cách thức áp dụng: căn cứ điều kiện thực tế, Thủ tướng Chính phủ quyết định cụ thể các ngày nghỉ này hằng năm; trước ngày 30/9 hằng năm, Bộ trưởng Bộ Nội vụ thông báo lịch nghỉ lễ, tết của năm sau.\n- Cho thuê lại lao động chuyển sang hậu kiểm: thay cho cơ chế cấp giấy phép, doanh nghiệp hoạt động cho thuê lại lao động thực hiện ký quỹ và thông báo hoạt động với cơ quan nhà nước có thẩm quyền. Bên thuê lại lao động có trách nhiệm giám sát việc thực hiện nghĩa vụ của doanh nghiệp cho thuê lại và yêu cầu trả đủ tiền lương cho người lao động nếu doanh nghiệp cho thuê lại vi phạm.\n- Sửa đổi đồng bộ nhiều luật: cùng với Bộ luật Lao động, Luật phân định lại thẩm quyền quản lý nhà nước về lao động, việc làm giữa trung ương và địa phương; sửa đổi Luật Việc làm, Luật Bình đẳng giới, Luật Lưu trữ và Luật Hoạt động chữ thập đỏ để phù hợp với bộ máy mới.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người lao động làm việc theo hợp đồng lao động — được nghỉ thêm 2 ngày lễ hưởng nguyên lương mỗi năm; nếu ngày nghỉ lễ trùng vào ngày nghỉ hằng tuần thì được nghỉ bù theo quy định của Bộ luật Lao động.\n- Người sử dụng lao động (doanh nghiệp, cơ quan, tổ chức, hộ kinh doanh có thuê lao động) — cần cập nhật lịch nghỉ, bố trí sản xuất, kinh doanh và tính toán chi phí tiền lương cho hai ngày nghỉ mới; trường hợp bố trí người lao động làm việc vào ngày nghỉ lễ thì phải trả lương làm thêm giờ theo quy định.\n- Doanh nghiệp cho thuê lại lao động và bên thuê lại lao động — lưu ý chuyển đổi từ cơ chế cấp phép sang ký quỹ và thông báo hoạt động; doanh nghiệp đã được cấp giấy phép hoặc đã thực hiện thông báo hoạt động không phải thực hiện lại thủ tục thông báo.\n- Lưu ý: nội dung chi tiết, điều kiện và thủ tục cụ thể được thực hiện theo Luật và các văn bản hướng dẫn; doanh nghiệp, người lao động nên đối chiếu văn bản gốc, nhất là các quy định chuyển tiếp.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên sớm cập nhật nội quy lao động, thỏa ước lao động tập thể và kế hoạch nhân sự để áp dụng đúng quy định về hai ngày nghỉ lễ mới và chính sách tiền lương đi kèm từ năm 2027, tránh tranh chấp với người lao động. Doanh nghiệp hoạt động cho thuê lại lao động cần rà soát việc ký quỹ, thông báo hoạt động theo cơ chế mới. NTVLaw hỗ trợ tư vấn pháp luật lao động, rà soát nội quy, hợp đồng và giải quyết tranh chấp lao động. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-26",
    image: "/kien-thuc/luat-52-2026-sua-doi-bo-luat-lao-dong-them-2-ngay-nghi-le.jpg",
  },
  {
    id: "65",
    slug: "luat-dinh-danh-xac-thuc-dien-tu-2026-43-2026-qh16",
    title:
      "Luật Định danh và xác thực điện tử 2026 (Luật số 43/2026/QH16): Thông báo qua VNeID có giá trị như văn bản giấy, hiệu lực 01/7/2027",
    excerpt:
      "Quốc hội thông qua Luật Định danh và xác thực điện tử (Luật số 43/2026/QH16) ngày 20/11/2026, hiệu lực từ 01/7/2027 (riêng quy định về chứng thư chữ ký số công cộng áp dụng sớm từ 01/3/2027). Luật quy định thông báo gửi qua ứng dụng VNeID có giá trị pháp lý như văn bản giấy, bổ sung quyền kiểm soát danh tính điện tử của người dân và yêu cầu xác thực tài khoản giao dịch điện tử trên mạng xã hội.",
    content:
      "Ngày 20/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật Định danh và xác thực điện tử (Luật số 43/2026/QH16), có hiệu lực thi hành từ ngày 01/7/2027. Riêng quy định về việc cơ quan quản lý định danh và xác thực điện tử quốc gia cấp chứng thư chữ ký số công cộng được thực hiện sớm, từ ngày 01/3/2027. Luật hoàn thiện khuôn khổ pháp lý thống nhất về danh tính điện tử, định danh và xác thực điện tử, hướng tới giảm chi phí giao dịch cho người dân và doanh nghiệp trong môi trường số.\n\n![Bàn tay cầm điện thoại thông minh với màn hình để trống](/kien-thuc/luat-dinh-danh-xac-thuc-dien-tu-2026-43-2026-qh16-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Thông báo qua VNeID có giá trị pháp lý như văn bản giấy: Luật quy định thông báo được gửi qua ứng dụng định danh quốc gia (VNeID) có giá trị pháp lý tương đương thông báo bằng văn bản giấy. Đây là điểm mới so với trước đây, tạo cơ sở để các cơ quan, tổ chức gửi thông báo điện tử cho người dân.\n- Quyền kiểm soát danh tính điện tử: khi sử dụng danh tính điện tử để thực hiện thủ tục hành chính, giao dịch trực tuyến, người dân có quyền được biết những cơ quan, tổ chức nào tiếp nhận, sử dụng thông tin của mình, góp phần hạn chế việc thu thập dữ liệu quá mức.\n- Không yêu cầu xuất trình giấy tờ đã được định danh điện tử: cơ quan, tổ chức không được yêu cầu cá nhân cung cấp, xuất trình giấy tờ, tài liệu đã được định danh điện tử, trừ trường hợp không đủ điều kiện thực hiện xác thực điện tử.\n- Xác thực tài khoản giao dịch điện tử trên mạng xã hội: tổ chức, cá nhân sử dụng tài khoản giao dịch điện tử để giao dịch trực tuyến trên mạng xã hội phải xác thực tài khoản với danh tính điện tử quốc gia.\n- Nghiêm cấm làm giả danh tính điện tử: Luật nghiêm cấm sử dụng dữ liệu sinh trắc học giả, hình ảnh, âm thanh giả tạo bằng công nghệ để tạo lập danh tính điện tử hoặc thực hiện xác thực điện tử.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân sử dụng tài khoản định danh điện tử (VNeID) — được bảo vệ tốt hơn về quyền riêng tư, thuận lợi hơn khi thực hiện thủ tục hành chính và giao dịch trực tuyến, nhưng cần lưu ý trách nhiệm xác thực tài khoản và theo dõi các thông báo điện tử.\n- Doanh nghiệp, tổ chức cung cấp dịch vụ trực tuyến, nền tảng mạng xã hội — phải rà soát quy trình xác thực người dùng, tiếp nhận và sử dụng dữ liệu định danh đúng quy định.\n- Lưu ý: nội dung chi tiết, điều kiện và thủ tục cụ thể được thực hiện theo Luật và các nghị định, thông tư hướng dẫn; người dân, doanh nghiệp nên đối chiếu văn bản gốc và theo dõi các mốc hiệu lực (01/3/2027 đối với chứng thư chữ ký số công cộng và 01/7/2027 đối với các quy định còn lại).\n\n## Khuyến nghị từ NTVLaw\n\nNgười dân nên chủ động cập nhật, sử dụng tài khoản định danh điện tử và lưu ý theo dõi các thông báo gửi qua VNeID vì các thông báo này có thể có giá trị pháp lý. Doanh nghiệp cung cấp dịch vụ số, nền tảng trực tuyến cần rà soát quy trình xác thực danh tính và bảo vệ dữ liệu cá nhân để tuân thủ đúng quy định mới. NTVLaw hỗ trợ tư vấn pháp lý về định danh điện tử, bảo vệ dữ liệu cá nhân, hợp đồng điện tử và tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-26",
    image: "/kien-thuc/luat-dinh-danh-xac-thuc-dien-tu-2026-43-2026-qh16.jpg",
  },
  {
    id: "64",
    slug: "luat-an-ninh-du-lieu-2026-39-2026-qh16",
    title:
      "Luật An ninh dữ liệu 2026 (Luật số 39/2026/QH16): Phân loại dữ liệu theo 5 cấp độ rủi ro, siết quản lý dữ liệu và trí tuệ nhân tạo, hiệu lực 01/7/2027",
    excerpt:
      "Quốc hội thông qua Luật An ninh dữ liệu (Luật số 39/2026/QH16) ngày 20/11/2026, hiệu lực từ 01/7/2027. Luật thiết lập cơ chế bảo vệ dữ liệu theo 5 cấp độ rủi ro, lấy hậu kiểm làm chính, quy định nghĩa vụ của tổ chức, doanh nghiệp xử lý dữ liệu và bổ sung quy định về sử dụng dữ liệu để huấn luyện trí tuệ nhân tạo (AI).",
    content:
      "Ngày 20/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật An ninh dữ liệu (Luật số 39/2026/QH16), có hiệu lực thi hành từ ngày 01/7/2027. Luật gồm 6 chương, 28 điều, thiết lập khung pháp lý về bảo vệ an ninh dữ liệu trong toàn bộ vòng đời của dữ liệu, từ khâu tạo lập, thu thập đến lưu trữ, xử lý, sử dụng, chuyển giao, chia sẻ, xóa và hủy. Bộ Công an là cơ quan đầu mối giúp Chính phủ thống nhất quản lý nhà nước về an ninh dữ liệu.\n\n![Máy tính xách tay hiển thị biểu tượng ổ khóa bảo mật trên nền bản đồ thế giới](/kien-thuc/luat-an-ninh-du-lieu-2026-39-2026-qh16-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Phân loại dữ liệu theo 5 cấp độ rủi ro: dữ liệu được phân thành 5 cấp độ dựa trên mức độ tác động đến an ninh quốc gia, trật tự, an toàn xã hội, lợi ích công cộng và quyền, lợi ích hợp pháp của tổ chức, cá nhân. Chủ thể kiểm soát dữ liệu phải tự đánh giá, xác định cấp độ và áp dụng biện pháp bảo vệ tương ứng.\n- Lấy hậu kiểm làm chính: với dữ liệu cấp độ 1 và 2, chủ yếu là nghĩa vụ tự bảo vệ; từ cấp độ 3 trở lên phải đánh giá tác động, kiểm tra an ninh chặt chẽ hơn; cấp độ 4 và 5 bắt buộc kiểm toán và báo cáo cơ quan chuyên trách. Nhà nước chủ yếu hậu kiểm, chỉ tiền kiểm đối với dữ liệu, hệ thống có rủi ro cao.\n- Trách nhiệm khi thuê xử lý dữ liệu: chủ thể kiểm soát dữ liệu vẫn chịu trách nhiệm ngay cả khi thuê bên thứ ba xử lý; bên xử lý phải thực hiện đúng phạm vi, mục đích đã thỏa thuận và trả lại hoặc hủy toàn bộ dữ liệu khi kết thúc hợp đồng, không được giữ lại bản sao, trừ trường hợp pháp luật có quy định khác.\n- Quản lý dữ liệu gắn với trí tuệ nhân tạo (AI): phải kiểm soát, loại bỏ dữ liệu giả, sai lệch, độc hại khỏi tập dữ liệu huấn luyện và hệ thống xử lý; nghiêm cấm hành vi 'đầu độc dữ liệu' (cố ý đưa dữ liệu sai lệch nhằm thao túng kết quả của AI, hệ thống thông tin). Dữ liệu quốc phòng, an ninh từ cấp độ 3 trở lên chỉ được dùng để huấn luyện AI khi được cơ quan có thẩm quyền cho phép.\n- Biện pháp khẩn cấp: trong trường hợp cần thiết, cơ quan có thẩm quyền có thể phong tỏa dữ liệu, tạm ngừng luồng dữ liệu, vô hiệu hóa tài khoản, thiết bị hoặc tạm dừng một phần, toàn bộ hệ thống, dịch vụ, mô hình AI bị xâm phạm; các biện pháp phải có căn cứ pháp lý, phạm vi và thời hạn rõ ràng.\n\n## Đối tượng & phạm vi áp dụng\n\n- Cơ quan, tổ chức, doanh nghiệp xử lý dữ liệu; doanh nghiệp viễn thông, internet, trung tâm dữ liệu, điện toán đám mây — chịu tác động trực tiếp, phải xây dựng quy trình phân loại dữ liệu, đánh giá tác động và ứng phó sự cố theo cấp độ rủi ro.\n- Tổ chức, cá nhân nước ngoài xử lý dữ liệu thuộc phạm vi điều chỉnh của pháp luật Việt Nam hoặc có hành vi xâm phạm an ninh dữ liệu của Việt Nam.\n- Người dân — được bảo vệ tốt hơn trước nguy cơ lộ, mất, mua bán trái phép dữ liệu cá nhân.\n- Lưu ý: cấp độ dữ liệu, nghĩa vụ cụ thể và thời hạn chuyển tiếp để rà soát, phân loại dữ liệu đối với các hệ thống đang vận hành được thực hiện theo Luật và văn bản hướng dẫn; doanh nghiệp cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp, nhất là đơn vị công nghệ, tài chính, viễn thông và doanh nghiệp xử lý khối lượng lớn dữ liệu, nên sớm rà soát hệ thống dữ liệu, xây dựng quy trình phân loại, đánh giá tác động và kế hoạch ứng phó sự cố để kịp đáp ứng trước mốc hiệu lực 01/7/2027, tránh rủi ro bị xử lý. Hợp đồng thuê xử lý dữ liệu cần quy định rõ trách nhiệm bảo mật, trả lại, hủy dữ liệu. NTVLaw hỗ trợ tư vấn tuân thủ pháp luật về an ninh dữ liệu, bảo vệ dữ liệu cá nhân, rà soát hợp đồng và xây dựng quy trình nội bộ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-26",
    image: "/kien-thuc/luat-an-ninh-du-lieu-2026-39-2026-qh16.jpg",
  },
  {
    id: "63",
    slug: "luat-xu-ly-vi-pham-hanh-chinh-sua-doi-2026-40-2026-qh16",
    title:
      "Luật Xử lý vi phạm hành chính (sửa đổi) 2026 (Luật số 40/2026/QH16): Tăng mức phạt tối đa, bổ sung lao động phục vụ cộng đồng thay phạt tiền, hiệu lực 01/01/2028",
    excerpt:
      "Quốc hội thông qua Luật Xử lý vi phạm hành chính (sửa đổi) (Luật số 40/2026/QH16) ngày 20/11/2026, phần lớn hiệu lực từ 01/01/2028. Luật tăng mức phạt tiền tối đa trong một số lĩnh vực, nâng thời hiệu xử phạt lên 3 năm ở một số lĩnh vực, bổ sung biện pháp 'thực hiện công việc phục vụ cộng đồng' thay cho phạt tiền và mở rộng xử lý vi phạm trên môi trường điện tử.",
    content:
      "Ngày 20/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật Xử lý vi phạm hành chính (sửa đổi) (Luật số 40/2026/QH16). Luật gồm 6 chương, 131 điều, có hiệu lực thi hành từ ngày 01/01/2028; riêng một số quy định có lợi như các tình tiết giảm nhẹ, trường hợp không xử phạt được áp dụng sớm từ ngày 03/12/2026. Luật sửa đổi căn bản Luật Xử lý vi phạm hành chính hiện hành theo hướng tăng tính răn đe, bổ sung biện pháp nhân văn và hoàn thiện quy định xử lý vi phạm trong môi trường điện tử.\n\n![Bàn tay ký vào một bản hợp đồng đặt trên bàn làm việc](/kien-thuc/luat-xu-ly-vi-pham-hanh-chinh-sua-doi-2026-40-2026-qh16-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Tăng mức phạt tiền tối đa trong 6 lĩnh vực: mức phạt tiền tối đa đối với cá nhân tăng từ 1 tỷ đồng lên 1,5 tỷ đồng và đối với tổ chức tăng từ 2 tỷ đồng lên 3 tỷ đồng, áp dụng cho 6 lĩnh vực gồm: quản lý quỹ hưu trí bổ sung; xếp hạng tín nhiệm; tiêu chuẩn, quy chuẩn kỹ thuật, đo lường, chất lượng sản phẩm, hàng hóa; định danh và xác thực điện tử; bảo vệ môi trường; an toàn thực phẩm.\n- Nâng thời hiệu xử phạt lên 3 năm ở một số lĩnh vực: thời hiệu xử phạt vi phạm hành chính được nâng tối đa từ 2 năm lên 3 năm, áp dụng đối với 4 lĩnh vực gồm quản lý quỹ hưu trí bổ sung; xếp hạng tín nhiệm; chứng khoán; dầu khí và hoạt động khoáng sản. Các lĩnh vực khác vẫn áp dụng thời hiệu theo quy định riêng, không áp dụng chung mức 3 năm.\n- Bổ sung biện pháp 'thực hiện công việc phục vụ cộng đồng': áp dụng đối với cá nhân bị phạt tiền từ 5 triệu đồng trở xuống, đã nhận lỗi và tự nguyện đề nghị; thời gian tối đa 4 giờ/ngày, 5 ngày/tuần và không quá 40 giờ. Trường hợp người vi phạm không thực hiện, người có thẩm quyền có thể chấm dứt biện pháp này và áp dụng phạt tiền.\n- Bổ sung quy định giảm nhẹ, loại trừ trách nhiệm cho đổi mới, sáng tạo: giảm nhẹ khi vi phạm xảy ra trong quá trình thực hiện nhiệm vụ, giải pháp đổi mới, sáng tạo vì lợi ích chung; loại trừ trách nhiệm hành chính trong trường hợp được loại trừ trách nhiệm hình sự do rủi ro khi nghiên cứu, thử nghiệm, áp dụng tiến bộ khoa học, kỹ thuật, công nghệ.\n- Bổ sung biện pháp ngăn chặn mới và xử lý trên môi trường điện tử: cho phép tạm dừng đăng kiểm, đăng ký phương tiện hoặc cấp giấy phép lái xe; yêu cầu ngừng cung cấp điện, nước; yêu cầu ngừng cung cấp dịch vụ internet, viễn thông, hạ tầng số hoặc chặn truy cập trong trường hợp luật định. Luật cũng quy định nguyên tắc cho phép phát hiện, xác minh và xử lý vi phạm trên môi trường điện tử, giao Chính phủ quy định chi tiết.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân và doanh nghiệp — là đối tượng có thể bị xử phạt vi phạm hành chính, cần nắm rõ mức phạt, thời hiệu và các biện pháp mới để bảo vệ quyền lợi và tuân thủ đúng.\n- Doanh nghiệp trong các lĩnh vực có mức phạt, thời hiệu tăng (chứng khoán, bảo vệ môi trường, an toàn thực phẩm, đo lường, chất lượng sản phẩm...) — chịu rủi ro pháp lý cao hơn khi vi phạm.\n- Cơ quan, người có thẩm quyền xử phạt — áp dụng các biện pháp, thẩm quyền mới theo luật.\n- Lưu ý: phần lớn quy định có hiệu lực từ 01/01/2028; một số quy định có lợi cho người vi phạm được áp dụng sớm từ 03/12/2026. Nội dung chi tiết, điều kiện, thủ tục cụ thể được thực hiện theo Luật và văn bản hướng dẫn; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên rà soát hoạt động trong các lĩnh vực có mức phạt và thời hiệu tăng để chủ động phòng ngừa rủi ro bị xử phạt nặng. Cá nhân, tổ chức khi bị xử phạt cần nắm rõ quyền được giải trình, các tình tiết giảm nhẹ và điều kiện áp dụng biện pháp thực hiện công việc phục vụ cộng đồng. NTVLaw hỗ trợ tư vấn pháp lý về xử phạt vi phạm hành chính, khiếu nại quyết định xử phạt và bảo vệ quyền lợi cho người dân, doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-26",
    image: "/kien-thuc/luat-xu-ly-vi-pham-hanh-chinh-sua-doi-2026-40-2026-qh16.jpg",
  },
  {
    id: "62",
    slug: "bo-luat-to-tung-hinh-su-sua-doi-2026-50-2026-qh16",
    title:
      "Bộ luật Tố tụng hình sự (sửa đổi) 2026 (Bộ luật số 50/2026/QH16): Thừa nhận giá trị pháp lý của tố tụng điện tử, hiệu lực 01/3/2027",
    excerpt:
      "Quốc hội thông qua Bộ luật Tố tụng hình sự (sửa đổi) (Bộ luật số 50/2026/QH16) ngày 21/11/2026, hiệu lực từ 01/3/2027. Bộ luật thừa nhận giá trị pháp lý của hoạt động tố tụng điện tử, bổ sung thủ tục đối với bị can, bị cáo tự nguyện nhận tội và hoàn thiện quy định về thu thập, giám định dữ liệu điện tử.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Bộ luật Tố tụng hình sự (sửa đổi) (Bộ luật số 50/2026/QH16), có hiệu lực thi hành từ ngày 01/3/2027 (một số điều khoản được áp dụng sớm hơn theo quy định chuyển tiếp). Bộ luật gồm 9 phần, 37 chương, 527 điều, trong đó bổ sung 36 điều mới và sửa đổi, bổ sung khoảng 300 điều, nhằm tăng cường tranh tụng, kiểm soát quyền lực, phòng, chống oan sai và đẩy mạnh ứng dụng công nghệ số trong hoạt động tố tụng. Cùng với Bộ luật, Quốc hội ban hành Nghị quyết số 60/2026/QH16 về việc thi hành Bộ luật Tố tụng hình sự, đặt mục tiêu thực hiện thống nhất tố tụng điện tử trên toàn quốc trước ngày 31/12/2028.\n\n![Chiếc búa gỗ có vòng đồng của thẩm phán nhìn từ trên xuống](/kien-thuc/bo-luat-to-tung-hinh-su-sua-doi-2026-50-2026-qh16-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Thừa nhận giá trị pháp lý của tố tụng điện tử: Bộ luật quy định nguyên tắc tạo lập, quản lý, lưu trữ và chuyển giao tài liệu, dữ liệu điện tử xuyên suốt quá trình tố tụng, từ tiếp nhận nguồn tin về tội phạm đến thi hành án. Từ ngày 01/3/2027, văn bản tố tụng có thể được gửi qua ứng dụng định danh quốc gia.\n- Hoàn thiện việc thu thập, giám định dữ liệu điện tử: ưu tiên phục hồi, tìm kiếm, giám định trên bản sao dữ liệu điện tử; chỉ thực hiện trên bản gốc trong trường hợp đặc biệt và phải bảo đảm tính toàn vẹn của dữ liệu.\n- Bổ sung thủ tục đối với bị can, bị cáo tự nguyện nhận tội: quy định rõ điều kiện, phạm vi áp dụng, trách nhiệm giải thích quyền và hậu quả pháp lý, trình tự ghi nhận; cơ quan tiến hành tố tụng phải kiểm tra các căn cứ buộc tội trước khi áp dụng, tránh nhận tội thay, nhận tội oan.\n- Tổ chức lại hệ thống cơ quan điều tra: từ ngày 01/3/2027, cơ quan điều tra hình sự được tổ chức trong Công an nhân dân và Quân đội nhân dân; không còn cơ quan điều tra thuộc Viện kiểm sát nhân dân tối cao.\n- Hoàn thiện tố tụng đối với pháp nhân thương mại: làm rõ quyền, nghĩa vụ, trách nhiệm của người đại diện theo pháp luật của pháp nhân khi tham gia tố tụng.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân, bị can, bị cáo, bị hại và những người tham gia tố tụng khác — được bảo đảm tốt hơn quyền tranh tụng, quyền bào chữa và được thụ hưởng tiện ích từ tố tụng điện tử.\n- Pháp nhân thương mại bị truy cứu trách nhiệm hình sự và người đại diện theo pháp luật của pháp nhân.\n- Cơ quan tiến hành tố tụng, người tiến hành tố tụng, luật sư, người bào chữa.\n- Quy định chuyển tiếp: từ ngày 01/3/2027, vụ việc, vụ án đang được giải quyết theo Bộ luật Tố tụng hình sự năm 2015 mà chưa kết thúc thì về nguyên tắc được tiếp tục giải quyết theo Bộ luật mới. Nội dung chi tiết thực hiện theo Bộ luật và văn bản hướng dẫn; cần đối chiếu văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nCá nhân, doanh nghiệp khi liên quan đến vụ án hình sự nên tìm hiểu kỹ các quyền tố tụng mới, nhất là thủ tục tự nguyện nhận tội và giá trị pháp lý của tài liệu, dữ liệu điện tử, đồng thời mời luật sư tham gia sớm để bảo vệ quyền lợi hợp pháp. Pháp nhân thương mại cần chuẩn bị người đại diện phù hợp khi tham gia tố tụng. NTVLaw hỗ trợ bào chữa, bảo vệ quyền lợi trong các vụ án hình sự, tư vấn thủ tục tố tụng và trách nhiệm hình sự của pháp nhân. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "toa-an",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-26",
    image: "/kien-thuc/bo-luat-to-tung-hinh-su-sua-doi-2026-50-2026-qh16.jpg",
  },
  {
    id: "61",
    slug: "nghi-dinh-441-2026-uu-dai-thue-tndn-cong-nghe-cao",
    title:
      "Nghị định 441/2026/NĐ-CP: Sửa đổi ưu đãi thuế thu nhập doanh nghiệp, áp thuế suất 10% trong 25 năm cho công nghệ chiến lược, hiệu lực 14/12/2026",
    excerpt:
      "Chính phủ ban hành Nghị định số 441/2026/NĐ-CP ngày 14/12/2026 sửa đổi, bổ sung Nghị định 320/2025/NĐ-CP hướng dẫn Luật Thuế thu nhập doanh nghiệp, áp dụng từ kỳ tính thuế năm 2026. Nghị định hoàn thiện quy định về chi phí được trừ, bổ sung ưu đãi mạnh cho công nghệ cao, công nghệ chiến lược với thuế suất 10% trong 25 năm và 17% trong 10 năm.",
    content:
      "Ngày 14/12/2026, Chính phủ đã ban hành Nghị định số 441/2026/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 320/2025/NĐ-CP ngày 15/12/2025 quy định chi tiết thi hành Luật Thuế thu nhập doanh nghiệp (Nghị định 320/2025 trước đó đã được sửa đổi, bổ sung bởi Nghị định số 141/2026/NĐ-CP). Nghị định có hiệu lực thi hành từ ngày 14/12/2026 và áp dụng cho kỳ tính thuế thu nhập doanh nghiệp năm 2026; một số quy định được áp dụng từ các thời điểm sớm hơn (từ ngày 01/7/2026 hoặc 01/3/2026) theo quy định chuyển tiếp tại Điều 6. Nghị định tập trung hoàn thiện quy định về chi phí được trừ, chính sách ưu đãi thuế và thời gian áp dụng ưu đãi, trong đó bổ sung ưu đãi mạnh cho lĩnh vực công nghệ cao, công nghệ chiến lược.\n\n![Kỹ sư trong phòng sạch kiểm tra tấm bán dẫn công nghệ cao](/kien-thuc/nghi-dinh-441-2026-uu-dai-thue-tndn-cong-nghe-cao-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Thuế suất ưu đãi 10% trong 25 năm: Nghị định bổ sung nhóm được hưởng thuế suất 10% trong thời hạn 25 năm, gồm trung tâm nghiên cứu và phát triển về công nghệ chiến lược, doanh nghiệp công nghệ chiến lược, trung tâm nghiên cứu và phát triển công nghệ cao và doanh nghiệp công nghệ cao thuộc Nhóm 1.\n- Thuế suất 17% trong 10 năm: áp dụng đối với doanh nghiệp sản xuất sản phẩm công nghệ cao theo quy định của pháp luật về công nghệ cao.\n- Sửa đổi quy định về chi phí được trừ (Điều 9): khoản chi được trừ khi có đủ hóa đơn, chứng từ theo quy định. Đối với một số khoản mua hàng hóa, dịch vụ của hộ, cá nhân (như nông, lâm, thủy sản do người sản xuất trực tiếp bán ra; sản phẩm thủ công; phế liệu; đồ dùng của hộ gia đình...), doanh nghiệp cần có chứng từ thanh toán và bảng kê kèm theo. Khoản mua từ 5 triệu đồng trở lên trong cùng một ngày của một hộ, cá nhân phải thanh toán không dùng tiền mặt.\n- Bổ sung trường hợp không bắt buộc thanh toán không dùng tiền mặt: gồm khoản mua theo bảng kê; tiền lương, tiền thưởng, phụ cấp và các khoản chi cho người lao động làm việc tại địa bàn có điều kiện kinh tế - xã hội khó khăn, đặc biệt khó khăn; lãi tiền gửi do quỹ tín dụng nhân dân, tổ chức tài chính vi mô chi trả cho cá nhân, hộ gia đình (xác định theo địa bàn cư trú theo Nghị định 96/2026/NĐ-CP).\n- Hoàn thiện quy định về thời điểm bắt đầu tính ưu đãi và nguyên tắc cộng dồn, kế thừa thời gian ưu đãi còn lại khi doanh nghiệp chuyển sang diện ưu đãi công nghệ cao.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp hoạt động trong lĩnh vực công nghệ cao, công nghệ chiến lược, nghiên cứu và phát triển — được hưởng mức ưu đãi thuế hấp dẫn nhằm thu hút đầu tư vào các ngành ưu tiên.\n- Doanh nghiệp nói chung: cần lưu ý điều kiện mới về chi phí được trừ, đặc biệt là yêu cầu thanh toán không dùng tiền mặt với khoản mua từ 5 triệu đồng trở lên trong ngày của một hộ, cá nhân và việc lập bảng kê đối với hàng hóa mua của hộ, cá nhân.\n- Lưu ý: điều kiện cụ thể để xác định doanh nghiệp công nghệ cao, công nghệ chiến lược, phạm vi ngành nghề và cách tính thời gian ưu đãi được thực hiện theo Nghị định và pháp luật về công nghệ cao; doanh nghiệp cần đối chiếu với văn bản gốc. Việc áp dụng từ kỳ tính thuế năm 2026 và các mốc chuyển tiếp (01/7/2026, 01/3/2026) cần được rà soát kỹ khi quyết toán.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp công nghệ cao, công nghệ chiến lược nên rà soát điều kiện để được hưởng mức thuế suất ưu đãi 10% hoặc 17% và chuẩn bị hồ sơ chứng minh. Các doanh nghiệp khác cần cập nhật ngay quy định về chi phí được trừ và thanh toán không dùng tiền mặt để tránh bị loại chi phí khi quyết toán thuế thu nhập doanh nghiệp năm 2026. NTVLaw hỗ trợ tư vấn pháp lý về thuế, điều kiện hưởng ưu đãi và hồ sơ chứng từ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-25",
    image: "/kien-thuc/nghi-dinh-441-2026-uu-dai-thue-tndn-cong-nghe-cao.jpg",
  },
  {
    id: "60",
    slug: "luat-54-2026-sua-doi-6-luat-y-te-bao-hiem-y-te",
    title:
      "Luật số 54/2026/QH16: Sửa đổi 6 luật về y tế và an sinh xã hội, minh bạch giá thuốc, mở rộng quyền lợi bảo hiểm y tế, hiệu lực 01/3/2027",
    excerpt:
      "Quốc hội thông qua Luật sửa đổi, bổ sung Luật Trẻ em, Luật Người khuyết tật, Luật Khám bệnh, chữa bệnh, Luật Dược, Luật Người cao tuổi và Luật Bảo hiểm y tế (Luật số 54/2026/QH16), hiệu lực từ 01/3/2027. Luật bổ sung quy định minh bạch giá thuốc, áp giá dịch vụ chung theo cấp chuyên môn và mở rộng một số quyền lợi bảo hiểm y tế cho người dân.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Trẻ em, Luật Người khuyết tật, Luật Khám bệnh, chữa bệnh, Luật Dược, Luật Người cao tuổi và Luật Bảo hiểm y tế (Luật số 54/2026/QH16), có hiệu lực thi hành từ ngày 01/3/2027. Riêng một số quy định về quảng cáo thuốc có hiệu lực từ ngày 01/7/2027. Luật được ban hành nhằm luật hóa kết quả cắt giảm thủ tục hành chính, phân cấp, phân quyền trong lĩnh vực y tế và an sinh xã hội, đồng thời bảo đảm không có khoảng trống pháp lý khi một số quy định phân cấp theo nghị định hết hiệu lực ngày 28/02/2027.\n\n![Bác sĩ trao đổi hồ sơ bệnh án với người bệnh tại cơ sở khám, chữa bệnh](/kien-thuc/luat-54-2026-sua-doi-6-luat-y-te-bao-hiem-y-te-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Khám bệnh, chữa bệnh: thay việc phê duyệt giá dịch vụ riêng cho từng cơ sở bằng việc áp dụng mức giá chung theo cấp chuyên môn kỹ thuật; bổ sung quy định quản lý giá thuốc và thiết bị y tế. Luật cũng phân định lại thẩm quyền cấp, điều chỉnh, đình chỉ, thu hồi giấy phép hoạt động của cơ sở khám, chữa bệnh, trong đó Bộ Y tế có thẩm quyền đình chỉ hoạt động trên phạm vi toàn quốc.\n- Dược: bổ sung quy định về minh bạch giá thuốc nhằm kiểm soát giá, bảo vệ quyền lợi người bệnh; các quy định về quảng cáo thuốc có hiệu lực muộn hơn, từ ngày 01/7/2027.\n- Bảo hiểm y tế: sửa đổi các trường hợp được hưởng 100% chi phí khám, chữa bệnh bảo hiểm y tế, trong đó bổ sung chi phí tiền giường lưu tại cơ sở khám, chữa bệnh công lập đủ điều kiện bố trí giường lưu (khoản 1 Điều 6). Việc sắp xếp, tổ chức lại cơ sở khám, chữa bệnh không làm gián đoạn quyền lợi thanh toán của người tham gia bảo hiểm y tế.\n- Trẻ em, người khuyết tật, người cao tuổi: sửa đổi, bổ sung để bảo đảm đồng bộ với mô hình tổ chức bộ máy và phân cấp, phân quyền mới, tiếp tục bảo vệ quyền lợi của các nhóm yếu thế.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân tham gia bảo hiểm y tế và người bệnh — được hưởng lợi từ việc minh bạch giá dịch vụ, giá thuốc và mở rộng một số quyền lợi thanh toán.\n- Cơ sở khám, chữa bệnh, cơ sở kinh doanh dược và nhân viên y tế — chịu tác động trực tiếp của quy định mới về giá, cấp phép và quảng cáo thuốc.\n- Trẻ em, người khuyết tật, người cao tuổi và các nhóm được trợ giúp xã hội.\n- Lưu ý: nội dung chi tiết, mức giá, tỷ lệ thanh toán và điều kiện cụ thể được thực hiện theo Luật và các văn bản hướng dẫn. Để triển khai, Thủ tướng Chính phủ đã ban hành Quyết định số 2565/QĐ-TTg ngày 22/12/2026 về kế hoạch thi hành; người dân và cơ sở y tế nên theo dõi các nghị định, thông tư hướng dẫn trước mốc hiệu lực 01/3/2027.\n\n## Khuyến nghị từ NTVLaw\n\nNgười dân nên cập nhật các quyền lợi bảo hiểm y tế mới để bảo đảm được thanh toán đầy đủ khi khám, chữa bệnh. Cơ sở khám, chữa bệnh và cơ sở kinh doanh dược cần rà soát quy định về giá, cấp phép, quảng cáo thuốc để tuân thủ đúng, hạn chế rủi ro pháp lý. NTVLaw hỗ trợ tư vấn pháp lý về điều kiện hoạt động của cơ sở y tế, tuân thủ pháp luật dược và bảo vệ quyền lợi của người bệnh. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-25",
    image: "/kien-thuc/luat-54-2026-sua-doi-6-luat-y-te-bao-hiem-y-te.jpg",
  },
  {
    id: "59",
    slug: "luat-ke-toan-kiem-toan-doc-lap-sua-doi-2026",
    title:
      "Luật số 62/2026/QH16: Sửa đổi Luật Kế toán và Luật Kiểm toán độc lập, chuyển mạnh sang hậu kiểm, hiệu lực 01/3/2027",
    excerpt:
      "Quốc hội thông qua Luật sửa đổi, bổ sung một số điều của Luật Kế toán và Luật Kiểm toán độc lập (Luật số 62/2026/QH16), hiệu lực từ 01/3/2027. Luật bãi bỏ nhiều điều kiện kinh doanh và thủ tục gia nhập thị trường dịch vụ kế toán, chuyển sang cơ chế hậu kiểm, bổ sung khái niệm cá nhân kinh doanh dịch vụ kế toán và rút ngắn thủ tục trong lĩnh vực kiểm toán độc lập.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Kế toán và Luật Kiểm toán độc lập (Luật số 62/2026/QH16), có hiệu lực thi hành từ ngày 01/3/2027. Luật sửa đổi Luật Kế toán năm 2015 (Luật số 88/2015/QH13) và Luật Kiểm toán độc lập năm 2011 (Luật số 67/2011/QH12) theo hướng chuyển mạnh từ tiền kiểm sang hậu kiểm, cắt giảm điều kiện kinh doanh và thủ tục gia nhập thị trường trong lĩnh vực dịch vụ kế toán, kiểm toán.\n\n![Bàn làm việc với báo cáo tài chính, máy tính cầm tay và bút](/kien-thuc/luat-ke-toan-kiem-toan-doc-lap-sua-doi-2026-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Chuyển từ tiền kiểm sang hậu kiểm: bãi bỏ một số điều kiện kinh doanh và thủ tục gia nhập thị trường đối với dịch vụ kế toán, trong đó có Giấy chứng nhận đủ điều kiện kinh doanh dịch vụ kế toán.\n- Bổ sung \"cá nhân kinh doanh dịch vụ kế toán\": Luật bổ sung khái niệm và mở rộng các trường hợp được xác định là cá nhân kinh doanh dịch vụ kế toán, gồm cá nhân tự ký hợp đồng cung cấp dịch vụ; cá nhân do doanh nghiệp, hộ kinh doanh dịch vụ kế toán cử thực hiện; chủ hộ hoặc thành viên hộ kinh doanh dịch vụ kế toán.\n- Nâng cao điều kiện đối với người hành nghề: người cung cấp dịch vụ làm kế toán trưởng phải có chứng chỉ bồi dưỡng kế toán trưởng và ít nhất 02 năm kinh nghiệm thực tế; người ký báo cáo tài chính cho khách hàng phải có chứng nhận năng lực hành nghề theo quy định.\n- Rút ngắn thời hạn thủ tục trong lĩnh vực kiểm toán độc lập: thời hạn cấp Giấy chứng nhận đủ điều kiện kinh doanh dịch vụ kiểm toán giảm từ 30 ngày xuống còn 10 ngày làm việc; thời hạn cấp lại, điều chỉnh giấy chứng nhận giảm từ 20 ngày xuống còn 05 ngày làm việc.\n- Hoàn thiện khái niệm chuẩn mực kế toán, chuẩn mực đạo đức nghề nghiệp và bổ sung quy định về kinh doanh dịch vụ kế toán qua biên giới.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, hộ kinh doanh và cá nhân cung cấp dịch vụ kế toán, kiểm toán độc lập — được giảm thủ tục gia nhập thị trường nhưng phải tăng cường tuân thủ vì chuyển sang cơ chế hậu kiểm.\n- Doanh nghiệp sử dụng dịch vụ kế toán, kiểm toán và bộ phận kế toán của doanh nghiệp nói chung — cần nắm quy định mới về người hành nghề, người ký báo cáo tài chính.\n- Lưu ý: điều kiện, tiêu chuẩn và trình tự cụ thể được thực hiện theo Luật và các nghị định, thông tư hướng dẫn; đơn vị cần đối chiếu văn bản gốc, nhất là các quy định chuyển tiếp đối với giấy chứng nhận đã cấp.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp và cá nhân kinh doanh dịch vụ kế toán, kiểm toán nên rà soát điều kiện hành nghề, hồ sơ năng lực và quy trình nội bộ để đáp ứng cơ chế hậu kiểm, tránh rủi ro bị xử lý khi cơ quan quản lý kiểm tra. Doanh nghiệp sử dụng dịch vụ cũng nên kiểm tra tư cách của đơn vị, cá nhân cung cấp dịch vụ. NTVLaw hỗ trợ tư vấn pháp lý về điều kiện kinh doanh, hợp đồng dịch vụ và tuân thủ pháp luật kế toán, kiểm toán. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-25",
    image: "/kien-thuc/luat-ke-toan-kiem-toan-doc-lap-sua-doi-2026.jpg",
  },
  {
    id: "58",
    slug: "luat-bao-hiem-xa-hoi-sua-doi-2026-53-2026-qh16",
    title:
      "Luật Bảo hiểm xã hội (sửa đổi) 2026 (Luật số 53/2026/QH16): Nhiều thay đổi về đối tượng tham gia, lương hưu và trợ cấp, hiệu lực 01/3/2027",
    excerpt:
      "Quốc hội thông qua Luật sửa đổi, bổ sung một số điều của Luật Bảo hiểm xã hội (Luật số 53/2026/QH16), hiệu lực từ 01/3/2027. Luật điều chỉnh đối tượng tham gia bảo hiểm xã hội bắt buộc, bỏ giới hạn 12 tháng với ủy quyền nhận lương hưu, thay đổi cách tính thời điểm đăng ký đóng bảo hiểm xã hội tự nguyện một lần và trách nhiệm đóng của người sử dụng lao động.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Bảo hiểm xã hội (Luật số 53/2026/QH16), có hiệu lực thi hành từ ngày 01/3/2027. Luật sửa đổi Luật Bảo hiểm xã hội năm 2024 (Luật số 41/2024/QH15) nhằm hoàn thiện chính sách về đối tượng tham gia, quyền lợi hưởng lương hưu và các chế độ bảo hiểm xã hội, phù hợp với thực tiễn tổ chức bộ máy và an sinh xã hội.\n\n![Một cặp vợ chồng lớn tuổi mỉm cười bên nhau](/kien-thuc/luat-bao-hiem-xa-hoi-sua-doi-2026-53-2026-qh16-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Điều chỉnh đối tượng tham gia bảo hiểm xã hội bắt buộc: bổ sung quy định người đang hưởng trợ cấp hưu trí xã hội hằng tháng không thuộc diện tham gia bảo hiểm xã hội bắt buộc hoặc tự nguyện; đồng thời điều chỉnh quy định đối với một số nhóm như người hoạt động không chuyên trách.\n- Về ủy quyền nhận lương hưu, trợ cấp bảo hiểm xã hội: Luật bỏ giới hạn thời hạn 12 tháng đối với văn bản ủy quyền nhận lương hưu và các chế độ bảo hiểm xã hội, tạo thuận lợi hơn cho người thụ hưởng.\n- Về bảo hiểm xã hội tự nguyện: thời điểm đăng ký sớm nhất để đóng một lần được tính từ tháng người tham gia đủ tuổi nghỉ hưu, thay cho cách tính trước đây.\n- Về trách nhiệm của người sử dụng lao động: Luật quy định lại trách nhiệm đóng bảo hiểm xã hội trong thời gian người lao động nghỉ hưởng chế độ ốm đau, bảo đảm quyền lợi của người lao động.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người lao động, người tham gia bảo hiểm xã hội bắt buộc và tự nguyện, người đang hưởng lương hưu, trợ cấp bảo hiểm xã hội — được điều chỉnh quyền lợi theo hướng thuận lợi hơn.\n- Người sử dụng lao động (doanh nghiệp, cơ quan, tổ chức, hộ kinh doanh có thuê lao động) — cần cập nhật trách nhiệm đóng bảo hiểm xã hội theo quy định mới.\n- Người đang hưởng trợ cấp hưu trí xã hội và các nhóm được điều chỉnh về đối tượng tham gia.\n- Lưu ý: nội dung chi tiết, điều kiện và thủ tục cụ thể được thực hiện theo Luật và các nghị định, thông tư hướng dẫn; người dân và doanh nghiệp cần đối chiếu văn bản gốc, nhất là các quy định chuyển tiếp.\n\n## Khuyến nghị từ NTVLaw\n\nNgười lao động nên nắm các thay đổi về quyền lợi lương hưu, trợ cấp và quy định ủy quyền nhận chế độ để bảo vệ quyền lợi của mình. Doanh nghiệp cần rà soát quy trình đóng bảo hiểm xã hội, nhất là trong thời gian người lao động nghỉ ốm đau, để tuân thủ đúng và hạn chế tranh chấp. NTVLaw hỗ trợ tư vấn pháp luật lao động, bảo hiểm xã hội và giải quyết tranh chấp liên quan đến chế độ bảo hiểm. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-25",
    image: "/kien-thuc/luat-bao-hiem-xa-hoi-sua-doi-2026-53-2026-qh16.jpg",
  },
  {
    id: "57",
    slug: "luat-nuoi-con-nuoi-2026-dieu-kien-nhan-con-nuoi",
    title:
      "Luật Nuôi con nuôi 2026 (Luật số 31/2026/QH16): Bổ sung các trường hợp không được nhận con nuôi, hiệu lực 01/3/2027",
    excerpt:
      "Ngày 20/11/2026, Quốc hội khóa XVI thông qua Luật Nuôi con nuôi (Luật số 31/2026/QH16), có hiệu lực từ 01/3/2027, thay thế Luật Nuôi con nuôi năm 2010. Luật bổ sung các trường hợp không được nhận con nuôi (người từng bị xử lý về bạo lực gia đình, xâm hại trẻ em, một số tội về mại dâm), ưu tiên nuôi con nuôi trong nước và hoàn thiện điều kiện bảo vệ trẻ em.",
    content:
      "Ngày 20/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật Nuôi con nuôi (Luật số 31/2026/QH16) với 463/471 đại biểu có mặt tán thành, có hiệu lực thi hành từ ngày 01/3/2027. Luật thay thế Luật Nuôi con nuôi năm 2010 (Luật số 52/2010/QH12) và hoàn thiện các quy định về điều kiện, trình tự nuôi con nuôi nhằm bảo vệ tốt nhất quyền và lợi ích của trẻ em.\n\n![Cha mẹ quây quần bên con nhỏ trong công viên](/kien-thuc/luat-nuoi-con-nuoi-2026-dieu-kien-nhan-con-nuoi-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Bổ sung các trường hợp không được nhận con nuôi: ngoài các trường hợp đã có, Luật bổ sung người từng bị xử lý vi phạm hành chính về hành vi trong lĩnh vực phòng, chống bạo lực gia đình hoặc có hành vi xâm hại trẻ em; người từng bị kết án về một số tội liên quan trực tiếp đến hoạt động mại dâm (như truyền bá văn hóa phẩm đồi trụy, chứa mại dâm, môi giới mại dâm, mua dâm người dưới 18 tuổi).\n- Không đặt giới hạn độ tuổi tối đa của người nhận con nuôi: đề xuất giới hạn độ tuổi tối đa không được đưa vào Luật; việc đánh giá được thực hiện theo từng trường hợp cụ thể.\n- Ưu tiên nuôi con nuôi trong nước: Luật bổ sung nguyên tắc Nhà nước có chính sách hỗ trợ nuôi con nuôi trong nước phù hợp với điều kiện kinh tế - xã hội.\n- Hoàn thiện điều kiện của trẻ em được nhận làm con nuôi: Luật bổ sung định nghĩa \"trẻ em không nơi nương tựa\" (khoản 7 Điều 3) để đồng bộ với pháp luật về trẻ em; chỉ trẻ em không thể hoặc không được sống cùng gia đình gốc mới thuộc diện được cho làm con nuôi.\n- Quyền, nghĩa vụ giữa cha mẹ nuôi và con nuôi: phát sinh đầy đủ kể từ thời điểm quyết định nuôi con nuôi có hiệu lực; quyền thừa kế với cha mẹ đẻ vẫn được bảo đảm theo Bộ luật Dân sự năm 2015.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người có nguyện vọng nhận con nuôi và trẻ em thuộc diện được cho làm con nuôi; cha mẹ đẻ, người giám hộ của trẻ.\n- Cơ quan đăng ký nuôi con nuôi và các tổ chức liên quan.\n- Quy định chuyển tiếp: hồ sơ nuôi con nuôi đã được tiếp nhận trước ngày 01/3/2027 nhưng chưa giải quyết xong được tiếp tục giải quyết theo quy định của pháp luật tại thời điểm tiếp nhận.\n- Lưu ý: điều kiện, trình tự, thủ tục cụ thể được thực hiện theo Luật và nghị định hướng dẫn (đang được xây dựng); người dân nên đối chiếu văn bản gốc và theo dõi văn bản hướng dẫn trước mốc hiệu lực 01/3/2027.\n\n## Khuyến nghị từ NTVLaw\n\nCá nhân, gia đình có nguyện vọng nhận con nuôi nên tìm hiểu kỹ điều kiện mới, nhất là các trường hợp không được nhận con nuôi, để chuẩn bị hồ sơ phù hợp và tránh bị từ chối. Việc thực hiện đúng trình tự, thủ tục cũng giúp bảo vệ vững chắc quyền lợi của trẻ và cha mẹ nuôi về sau. NTVLaw hỗ trợ tư vấn pháp lý về điều kiện, hồ sơ, thủ tục nuôi con nuôi và các vấn đề hôn nhân, gia đình liên quan. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "hon-nhan-gia-dinh",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-25",
    image: "/kien-thuc/luat-nuoi-con-nuoi-2026-dieu-kien-nhan-con-nuoi.jpg",
  },
  {
    id: "56",
    slug: "du-thao-thue-xang-dau-2027-gtgt-bvmt",
    title:
      "Dự thảo chính sách thuế với xăng dầu năm 2027: Đề xuất khôi phục thuế GTGT 10%, cân nhắc phương án thuế bảo vệ môi trường",
    excerpt:
      "Dự thảo — Bộ Tài chính đang lấy ý kiến dự thảo Nghị quyết về chính sách thuế đối với xăng, dầu, nhiên liệu bay áp dụng từ năm 2027. Dự thảo đề xuất khôi phục thuế giá trị gia tăng 10% từ 01/01/2027 và đưa ra các phương án về thuế bảo vệ môi trường; nếu được thông qua, giá bán lẻ xăng dầu có thể tăng. Đây là dự thảo, chưa phải quy định chính thức.",
    content:
      "Dự thảo — Tính đến ngày 25/12/2026, Bộ Tài chính đang lấy ý kiến đối với dự thảo Nghị quyết về một số chính sách thuế đối với xăng, dầu và nhiên liệu bay dự kiến áp dụng từ năm 2027. Đây là dự thảo đang trong quá trình lấy ý kiến, chưa phải văn bản đã được ban hành; các mức thuế, phương án và thời hạn nêu dưới đây là đề xuất, có thể thay đổi khi cấp có thẩm quyền xem xét, quyết định. Trong năm 2026, xăng dầu được áp dụng đồng thời nhiều chính sách thuế hỗ trợ nhằm bình ổn giá; phần lớn các chính sách này sẽ lần lượt hết hiệu lực vào cuối năm 2026 và chậm nhất là ngày 31/3/2027.\n\n![Vòi bơm nhiên liệu tại một cây xăng trong ánh chiều](/kien-thuc/du-thao-thue-xang-dau-2027-gtgt-bvmt-mh.jpg =1200x675)\n\n## Bối cảnh: các chính sách thuế hỗ trợ xăng dầu sắp hết hiệu lực\n\n- Thuế giá trị gia tăng (GTGT): trong năm 2026, xăng dầu thuộc nhóm hàng hóa được áp dụng chính sách giảm thuế GTGT chung (từ 10% xuống 8%). Chính sách giảm thuế GTGT này hết hiệu lực vào ngày 31/12/2026.\n- Thuế bảo vệ môi trường (BVMT): năm 2026, mức thuế BVMT đối với xăng, dầu, mỡ nhờn được áp dụng theo Nghị quyết số 109/2025/UBTVQH15 của Ủy ban Thường vụ Quốc hội (mức giảm so với khung). Theo nghị quyết này, từ ngày 01/01/2027, nếu không có văn bản mới điều chỉnh, mức thuế BVMT sẽ quay lại mức trần của khung quy định tại Nghị quyết số 579/2018/UBTVQH14 (đối với xăng, trừ etanol, là 4.000 đồng/lít).\n- Thuế nhập khẩu ưu đãi và thuế tiêu thụ đặc biệt: trong năm 2026 cũng có các chính sách ưu đãi riêng đối với xăng dầu; theo lộ trình, các chính sách này dự kiến được duy trì đến hết ngày 31/3/2027.\n\n## Nội dung đề xuất đáng chú ý trong dự thảo\n\n- Khôi phục thuế GTGT 10%: Bộ Tài chính đề xuất áp dụng trở lại mức thuế GTGT 10% đối với xăng, dầu diesel, dầu hỏa, dầu mazut và nhiên liệu bay kể từ ngày 01/01/2027, sau khi chính sách giảm thuế GTGT chung kết thúc.\n- Hai phương án về thuế BVMT đối với xăng: theo đề xuất, Bộ Tài chính đưa ra hai phương án. Phương án 1 (được Bộ Tài chính kiến nghị lựa chọn) là tiếp tục giữ mức thuế BVMT hỗ trợ đối với xăng đến hết ngày 31/3/2027, sau đó mới điều chỉnh. Phương án 2 là áp dụng mức thuế BVMT 1.000 đồng/lít đối với xăng ngay từ đầu năm 2027. Với dầu diesel, dầu hỏa, dầu mazut và nhiên liệu bay, cả hai phương án đều đề xuất tiếp tục giữ mức hỗ trợ trong giai đoạn đầu năm 2027.\n- Thuế nhập khẩu, thuế tiêu thụ đặc biệt: dự thảo đề xuất tiếp tục áp dụng các chính sách ưu đãi về thuế nhập khẩu và thuế tiêu thụ đặc biệt đối với xăng dầu, nhiên liệu bay đến hết ngày 31/3/2027.\n- Mục tiêu: các đề xuất nhằm cân đối giữa việc hỗ trợ người dân, doanh nghiệp, kiểm soát lạm phát và bảo đảm nguồn thu ngân sách, tránh gây 'cú sốc' tăng giá đột ngột khi các chính sách hỗ trợ kết thúc.\n\n## Đối tượng & phạm vi tác động\n\n- Người dân: nếu các chính sách hỗ trợ kết thúc và thuế được khôi phục, giá bán lẻ xăng dầu có thể tăng, kéo theo chi phí đi lại và giá nhiều loại hàng hóa, dịch vụ. Mức tác động cụ thể phụ thuộc vào phương án cuối cùng được thông qua.\n- Doanh nghiệp: đặc biệt là doanh nghiệp vận tải, logistics, sản xuất sử dụng nhiều nhiên liệu — chi phí đầu vào có thể thay đổi. Doanh nghiệp đầu mối, kinh doanh xăng dầu cần lưu ý thời điểm áp dụng thuế GTGT 10% để xử lý hóa đơn, kê khai đúng.\n- Lưu ý quan trọng: toàn bộ nội dung trên là ĐỀ XUẤT trong dự thảo, chưa có hiệu lực. Mức thuế, phương án và thời điểm áp dụng chính thức sẽ do cơ quan có thẩm quyền (Quốc hội, Ủy ban Thường vụ Quốc hội hoặc Chính phủ theo thẩm quyền) quyết định. Người dân và doanh nghiệp nên theo dõi văn bản chính thức khi được ban hành.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp kinh doanh, sử dụng nhiều xăng dầu nên chủ động theo dõi tiến trình ban hành chính sách thuế năm 2027 để dự liệu kế hoạch chi phí, giá thành và hợp đồng, nhất là các hợp đồng dài hạn có yếu tố giá nhiên liệu. Khi chính sách chính thức được ban hành, cần rà soát lại cách xuất hóa đơn, kê khai thuế GTGT cho phù hợp. NTVLaw hỗ trợ tư vấn pháp lý về thuế, hợp đồng và tuân thủ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-25",
    image: "/kien-thuc/du-thao-thue-xang-dau-2027-gtgt-bvmt.jpg",
  },
  {
    id: "55",
    slug: "luat-23-2026-ngan-hang-phong-chong-rua-tien-tai-san-ma-hoa",
    title:
      "Luật số 23/2026/QH16: Sửa đổi 3 luật về ngân hàng, bổ sung quy định phòng, chống rửa tiền với tài sản mã hóa, hiệu lực 01/12/2026",
    excerpt:
      "Luật sửa đổi, bổ sung một số điều của Luật Ngân hàng Nhà nước Việt Nam, Luật Phòng, chống rửa tiền và Luật Các tổ chức tín dụng (Luật số 23/2026/QH16) được Quốc hội thông qua ngày 24/8/2026, có hiệu lực từ 01/12/2026. Luật bổ sung tổ chức cung ứng dịch vụ tài sản mã hóa vào đối tượng báo cáo phòng, chống rửa tiền và hoàn thiện nguyên tắc sử dụng ngoại hối.",
    content:
      "Ngày 24/8/2026, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Ngân hàng Nhà nước Việt Nam, Luật Phòng, chống rửa tiền và Luật Các tổ chức tín dụng (Luật số 23/2026/QH16). Chủ tịch nước đã ký Lệnh công bố, và Luật có hiệu lực thi hành từ ngày 01/12/2026. Luật gồm 4 điều, sửa đổi đồng thời ba đạo luật quan trọng trong lĩnh vực tiền tệ, ngân hàng nhằm hoàn thiện khung pháp lý, đặc biệt trước sự phát triển của tài sản mã hóa.\n\n![Đồng tiền mã hóa đặt trước màn hình biểu đồ giao dịch tài chính](/kien-thuc/luat-23-2026-ngan-hang-phong-chong-rua-tien-tai-san-ma-hoa-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Bổ sung đối tượng báo cáo phòng, chống rửa tiền: Luật bổ sung tổ chức được cấp phép cung ứng dịch vụ tài sản mã hóa (tài sản ảo) vào danh sách đối tượng báo cáo theo pháp luật về phòng, chống rửa tiền. Đây là bước quan trọng nhằm kiểm soát rủi ro rửa tiền phát sinh từ giao dịch tài sản mã hóa.\n- Hoàn thiện nguyên tắc sử dụng ngoại hối: Luật bổ sung nguyên tắc hạn chế sử dụng ngoại hối trên lãnh thổ Việt Nam. Theo đó, trên lãnh thổ Việt Nam, các giao dịch, thanh toán, niêm yết, quảng cáo, báo giá, định giá, ghi giá trong hợp đồng, thỏa thuận không được thực hiện bằng ngoại hối, trừ các trường hợp được pháp luật cho phép.\n- Sửa đổi Pháp lệnh Ngoại hối: Luật bãi bỏ một số quy định không còn phù hợp (trong đó có Điều 22 và một phần Điều 34 của Pháp lệnh Ngoại hối) để bảo đảm tính thống nhất của hệ thống pháp luật.\n- Hoàn thiện quy định về tổ chức tín dụng: Luật sửa đổi, bổ sung một số nội dung của Luật Các tổ chức tín dụng nhằm nâng cao an toàn hoạt động của hệ thống tổ chức tín dụng.\n- Văn bản hướng dẫn liên quan: trong lĩnh vực tài sản mã hóa, Bộ Tài chính đã ban hành Thông tư số 165/2026/TT-BTC về chế độ báo cáo, công bố thông tin trên thị trường tài sản mã hóa, có hiệu lực từ ngày 18/12/2026. Thông tư yêu cầu công bố thông tin bằng cả tiếng Việt và tiếng Anh, lưu trữ thông tin tối thiểu 10 năm, công bố bản cáo bạch trước khi chào bán và báo cáo sự cố công nghệ thông tin cho Ủy ban Chứng khoán Nhà nước trong vòng 24 giờ.\n\n## Đối tượng & phạm vi áp dụng\n\n- Tổ chức tín dụng, chi nhánh ngân hàng nước ngoài, tổ chức cung ứng dịch vụ tài sản mã hóa và các tổ chức tài chính khác thuộc đối tượng báo cáo phòng, chống rửa tiền.\n- Doanh nghiệp và người dân tham gia thị trường tài sản mã hóa, giao dịch ngoại hối: cần lưu ý nghĩa vụ tuân thủ, nhất là quy định hạn chế sử dụng ngoại hối và các dấu hiệu giao dịch đáng ngờ mà đối tượng báo cáo phải giám sát (như chia nhỏ giao dịch để né quy định nhận biết khách hàng, giao dịch tài sản mã hóa không phù hợp với hồ sơ khách hàng, chuyển tài sản qua nhiều địa chỉ ví hoặc quốc gia, vùng lãnh thổ có rủi ro cao...).\n- Lưu ý: các quy định chi tiết về cấp phép, điều kiện hoạt động của tổ chức cung ứng dịch vụ tài sản mã hóa và nghĩa vụ báo cáo được thực hiện theo Luật này và các văn bản hướng dẫn; doanh nghiệp cần đối chiếu với văn bản gốc trước khi áp dụng.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp hoạt động trong lĩnh vực tài chính, ngân hàng, tài sản mã hóa cần rà soát quy trình nhận biết khách hàng, báo cáo giao dịch đáng ngờ và chính sách tuân thủ phòng, chống rửa tiền để phù hợp với quy định mới. Người dân khi tham gia giao dịch tài sản mã hóa nên lựa chọn tổ chức được cấp phép và thận trọng với các giao dịch có dấu hiệu rủi ro. NTVLaw hỗ trợ tư vấn tuân thủ pháp luật về ngân hàng, ngoại hối, phòng, chống rửa tiền và xây dựng quy trình nội bộ cho doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-25",
    image: "/kien-thuc/luat-23-2026-ngan-hang-phong-chong-rua-tien-tai-san-ma-hoa.jpg",
  },
  {
    id: "54",
    slug: "nghi-dinh-424-2026-muc-dong-bao-hiem-tai-nan-lao-dong-benh-nghe-nghiep",
    title:
      "Nghị định 424/2026/NĐ-CP: Mức đóng Quỹ bảo hiểm tai nạn lao động, bệnh nghề nghiệp còn 0,3% trong năm 2027, hiệu lực 01/02/2027",
    excerpt:
      "Chính phủ ban hành Nghị định số 424/2026/NĐ-CP ngày 27/11/2026 quy định mức đóng bảo hiểm xã hội bắt buộc vào Quỹ bảo hiểm tai nạn lao động, bệnh nghề nghiệp. Từ 01/02/2027 đến hết 31/12/2027, mức đóng là 0,3% quỹ tiền lương; từ 01/01/2028 là 0,5%. Một số trường hợp đủ điều kiện được áp dụng mức đóng thấp hơn.",
    content:
      "Ngày 27/11/2026, Chính phủ đã ban hành Nghị định số 424/2026/NĐ-CP quy định mức đóng bảo hiểm xã hội bắt buộc vào Quỹ bảo hiểm tai nạn lao động, bệnh nghề nghiệp, có hiệu lực thi hành từ ngày 01/02/2027. Nghị định được ban hành nhằm triển khai Luật Bảo hiểm xã hội năm 2024 và pháp luật về an toàn, vệ sinh lao động, tiếp tục duy trì mức đóng ưu đãi để hỗ trợ doanh nghiệp.\n\n![Công nhân vận hành máy móc trong một nhà máy dệt may](/kien-thuc/nghi-dinh-424-2026-muc-dong-bao-hiem-tai-nan-lao-dong-benh-nghe-nghiep-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Mức đóng 0,3% trong năm 2027: từ ngày 01/02/2027 đến hết ngày 31/12/2027, người sử dụng lao động đóng vào Quỹ bảo hiểm tai nạn lao động, bệnh nghề nghiệp bằng 0,3% quỹ tiền lương làm căn cứ đóng bảo hiểm xã hội.\n- Mức đóng 0,5% từ năm 2028: kể từ ngày 01/01/2028, mức đóng được điều chỉnh lên 0,5% quỹ tiền lương làm căn cứ đóng bảo hiểm xã hội.\n- Trường hợp được áp dụng mức đóng thấp hơn: Nghị định tiếp tục cho phép một số trường hợp đáp ứng điều kiện được áp dụng mức đóng thấp hơn theo quy định. Người sử dụng lao động đã được cơ quan có thẩm quyền quyết định áp dụng mức đóng thấp hơn theo Nghị định số 58/2020/NĐ-CP trước ngày Nghị định này có hiệu lực, nếu còn thời hạn, được tiếp tục áp dụng đến hết thời hạn đó.\n- Đối tượng và phương thức đóng: Nghị định quy định cụ thể nhóm người lao động thuộc diện đóng và phương thức đóng (hằng tháng, hoặc định kỳ 3 tháng, 6 tháng một lần) phù hợp với từng nhóm người sử dụng lao động.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người sử dụng lao động (doanh nghiệp, cơ quan, tổ chức, hộ kinh doanh có thuê lao động) tham gia bảo hiểm xã hội bắt buộc cho người lao động.\n- Người lao động thuộc diện tham gia bảo hiểm tai nạn lao động, bệnh nghề nghiệp — được bảo đảm quyền lợi khi không may bị tai nạn lao động hoặc mắc bệnh nghề nghiệp.\n- Ý nghĩa: việc duy trì mức đóng 0,3% trong năm 2027 (thay vì 0,5%) giúp giảm chi phí cho doanh nghiệp trong giai đoạn phục hồi, trong khi vẫn bảo đảm nguồn quỹ chi trả chế độ cho người lao động.\n- Lưu ý: điều kiện cụ thể để được áp dụng mức đóng thấp hơn và trình tự, thủ tục được thực hiện theo Nghị định; doanh nghiệp cần đối chiếu với văn bản gốc và hướng dẫn của cơ quan bảo hiểm xã hội.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên cập nhật mức đóng mới để tính đúng chi phí nhân sự năm 2027 và chuẩn bị cho kế hoạch tài chính năm 2028 khi mức đóng tăng lên 0,5%. Doanh nghiệp đáp ứng điều kiện giảm mức đóng nên chuẩn bị hồ sơ để được hưởng ưu đãi. Việc đóng đầy đủ, đúng hạn cũng là cơ sở bảo vệ quyền lợi của người lao động và hạn chế rủi ro pháp lý cho doanh nghiệp. NTVLaw hỗ trợ tư vấn pháp luật lao động, bảo hiểm xã hội và giải quyết tranh chấp liên quan đến tai nạn lao động. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-25",
    image: "/kien-thuc/nghi-dinh-424-2026-muc-dong-bao-hiem-tai-nan-lao-dong-benh-nghe-nghiep.jpg",
  },
  {
    id: "53",
    slug: "nghi-dinh-395-2026-co-so-tro-giup-xa-hoi",
    title:
      "Nghị định 395/2026/NĐ-CP về cơ sở trợ giúp xã hội: Chuẩn hóa quản lý, bảo vệ quyền lợi người được chăm sóc, hiệu lực 07/12/2026",
    excerpt:
      "Chính phủ ban hành Nghị định số 395/2026/NĐ-CP quy định về hoạt động và quản lý cơ sở trợ giúp xã hội, có hiệu lực từ 07/12/2026. Nghị định hoàn thiện quy định về chức năng, dịch vụ, điều kiện hoạt động của cơ sở trợ giúp xã hội và bảo đảm quyền lợi của người cao tuổi, trẻ em, người khuyết tật được chăm sóc.",
    content:
      "Chính phủ đã ban hành Nghị định số 395/2026/NĐ-CP quy định về hoạt động và quản lý cơ sở trợ giúp xã hội, có hiệu lực thi hành từ ngày 07/12/2026. Nghị định quy định chi tiết thi hành một số điều của pháp luật về người cao tuổi, người khuyết tật và trợ giúp xã hội, nhằm nâng cao chất lượng dịch vụ và bảo đảm an toàn, quyền lợi cho đối tượng được chăm sóc tại các cơ sở trợ giúp xã hội.\n\n![Bàn tay nắm lấy bàn tay của một người cao tuổi](/kien-thuc/nghi-dinh-395-2026-co-so-tro-giup-xa-hoi-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Chức năng của cơ sở trợ giúp xã hội: cơ sở có chức năng phòng ngừa, chăm sóc, nuôi dưỡng, can thiệp, trị liệu, hỗ trợ phục hồi, phát triển và giúp đối tượng hòa nhập cộng đồng; đồng thời cung cấp các dịch vụ công tác xã hội, giáo dục xã hội và nâng cao năng lực.\n- Hỗ trợ tiếp cận giáo dục: cơ sở trợ giúp xã hội chủ trì, phối hợp với các cơ quan, tổ chức để hỗ trợ đối tượng tiếp cận, tham gia các chương trình giáo dục phổ thông, giáo dục nghề nghiệp, giáo dục đại học và hướng nghiệp phù hợp.\n- Bảo đảm quyền lợi khi cơ sở ngừng hoạt động: Nghị định quy định rõ trách nhiệm bảo đảm quyền lợi và bố trí nơi chăm sóc thay thế cho người đang được chăm sóc khi cơ sở trợ giúp xã hội tạm dừng hoặc chấm dứt hoạt động.\n- Điều kiện hoạt động và cấp phép: Nghị định quy định các loại hình cơ sở trợ giúp xã hội, điều kiện, tiêu chuẩn về cơ sở vật chất, nhân sự và trình tự, thủ tục cấp giấy phép hoạt động nhằm chuẩn hóa chất lượng dịch vụ.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người cao tuổi, trẻ em có hoàn cảnh đặc biệt, người khuyết tật, người cần sự bảo vệ khẩn cấp và các đối tượng bảo trợ xã hội khác đang được chăm sóc, nuôi dưỡng tại cơ sở trợ giúp xã hội.\n- Các cơ sở trợ giúp xã hội công lập và ngoài công lập; tổ chức, cá nhân thành lập và vận hành cơ sở trợ giúp xã hội.\n- Quy định chuyển tiếp: cơ sở trợ giúp xã hội đã được cấp phép trước ngày 07/12/2026 theo quy định cũ được tiếp tục hoạt động và có thời hạn (theo quy định của Nghị định) để rà soát, đáp ứng các yêu cầu mới.\n- Lưu ý: điều kiện, tiêu chuẩn và thủ tục cụ thể được thực hiện theo Nghị định 395/2026/NĐ-CP; tổ chức, cá nhân cần đối chiếu với văn bản gốc.\n\n## Khuyến nghị từ NTVLaw\n\nGia đình có người thân là người cao tuổi, người khuyết tật, trẻ em đang hoặc dự kiến được chăm sóc tại cơ sở trợ giúp xã hội nên tìm hiểu kỹ điều kiện hoạt động, giấy phép và quyền lợi được bảo đảm của cơ sở. Các tổ chức, cá nhân vận hành cơ sở trợ giúp xã hội cần rà soát để đáp ứng điều kiện, tiêu chuẩn mới trong thời hạn chuyển tiếp. NTVLaw hỗ trợ tư vấn pháp lý về điều kiện hoạt động, thủ tục cấp phép và bảo vệ quyền lợi của đối tượng được chăm sóc. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-25",
    image: "/kien-thuc/nghi-dinh-395-2026-co-so-tro-giup-xa-hoi.jpg",
  },
  {
    id: "52",
    slug: "nghi-dinh-384-2026-xac-dinh-xuat-xu-hang-hoa-viet-nam",
    title:
      "Nghị định 384/2026/NĐ-CP: Quy định xác định hàng hóa 'xuất xứ Việt Nam' lưu thông trong nước, hiệu lực 01/01/2027",
    excerpt:
      "Chính phủ ban hành Nghị định số 384/2026/NĐ-CP ngày 09/10/2026 quy định cách xác định xuất xứ Việt Nam đối với hàng hóa sản xuất, lưu thông trong nước, có hiệu lực từ 01/01/2027. Doanh nghiệp tự kê khai, tự chịu trách nhiệm về xuất xứ; hàng hóa đạt tiêu chí chuyển đổi mã số hàng hóa hoặc hàm lượng giá trị Việt Nam từ 30% trở lên được coi là hàng Việt Nam.",
    content:
      "Ngày 09/10/2026, Chính phủ đã ban hành Nghị định số 384/2026/NĐ-CP quy định cách xác định hàng hóa có xuất xứ Việt Nam đối với hàng hóa được sản xuất và lưu thông trong nước, có hiệu lực thi hành từ ngày 01/01/2027. Đây là lần đầu tiên có quy định riêng, rõ ràng về tiêu chí 'hàng Việt Nam' đối với hàng hóa tiêu thụ trong nước, góp phần chấm dứt tình trạng 'mượn danh' xuất xứ và bảo vệ người tiêu dùng cũng như doanh nghiệp làm ăn chân chính. Bộ Công Thương là cơ quan đầu mối quản lý nhà nước thống nhất về xuất xứ hàng hóa.\n\n![Những thùng carton xếp chồng trong kho hàng](/kien-thuc/nghi-dinh-384-2026-xac-dinh-xuat-xu-hang-hoa-viet-nam-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Hàng hóa có xuất xứ thuần túy (Điều 5): gồm các nhóm hàng được tạo ra hoàn toàn tại Việt Nam, như sản phẩm cây trồng được thu hoạch trong nước, động vật được sinh ra và nuôi dưỡng tại Việt Nam, khoáng sản khai thác từ đất hoặc vùng biển Việt Nam, phế liệu thu gom trong nước...\n- Hàng hóa có xuất xứ không thuần túy (Điều 6): hàng hóa sử dụng nguyên liệu nhập khẩu hoặc không rõ xuất xứ được coi là hàng Việt Nam nếu đáp ứng MỘT trong hai tiêu chí: (1) Chuyển đổi mã số hàng hóa (CTC) — nguyên liệu trải qua công đoạn sản xuất làm thay đổi mã HS ở cấp 4 số; hoặc (2) Hàm lượng giá trị Việt Nam (VVC) đạt từ 30% trở lên, tính theo công thức trực tiếp hoặc gián tiếp.\n- Khuyến khích giá trị nội địa công nghệ cao: đối với nhóm hàng công nghệ, công nghệ thông tin, chi phí nghiên cứu phát triển (R&D), thiết kế, phần mềm, tự động hóa thực hiện tại Việt Nam được tính vào hàm lượng giá trị Việt Nam.\n- Doanh nghiệp tự kê khai, tự chịu trách nhiệm (Điều 9): Nhà nước không cấp giấy chứng nhận xuất xứ cho hàng hóa lưu thông trong nước và không yêu cầu đăng ký, xác nhận xuất xứ. Doanh nghiệp tự xác định, tự ghi nhãn và tự chịu trách nhiệm; phải lưu giữ hóa đơn, chứng từ, bảng kê nguyên vật liệu và quy trình sản xuất trong 5 năm để phục vụ kiểm tra, hậu kiểm.\n- Công đoạn gia công, chế biến đơn giản không đủ để hàng hóa được coi là có xuất xứ Việt Nam.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp sản xuất, kinh doanh hàng hóa lưu thông trong nước, bao gồm cả doanh nghiệp có vốn đầu tư nước ngoài (FDI) gắn nhãn 'Made in Vietnam'.\n- Người tiêu dùng — được bảo vệ tốt hơn trước hàng hóa gắn nhãn xuất xứ Việt Nam không đúng thực chất.\n- Quy định chuyển tiếp (Điều 12): hàng hóa đã dán nhãn xuất xứ Việt Nam phù hợp quy định trước ngày 01/01/2027 được tiếp tục lưu thông đến hết hạn sử dụng; bao bì, nhãn mác đã in sẵn còn tồn kho được tiếp tục sử dụng trong thời hạn chuyển tiếp theo quy định.\n- Lưu ý: cách tính hàm lượng giá trị Việt Nam và tiêu chí chuyển đổi mã HS cần được đối chiếu với toàn văn Điều 5, Điều 6 của Nghị định để áp dụng chính xác cho từng mặt hàng.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên rà soát lại chuỗi nguyên liệu, quy trình sản xuất và cách tính hàm lượng giá trị để xác định đúng hàng hóa của mình có đủ điều kiện ghi 'xuất xứ Việt Nam' hay không, đồng thời xây dựng hệ thống lưu trữ hồ sơ, chứng từ phục vụ hậu kiểm. Việc ghi nhãn xuất xứ không đúng có thể dẫn đến rủi ro bị xử lý vi phạm. NTVLaw hỗ trợ tư vấn pháp lý về ghi nhãn, xác định xuất xứ hàng hóa, tuân thủ pháp luật thương mại và xây dựng hồ sơ chứng minh xuất xứ. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-25",
    image: "/kien-thuc/nghi-dinh-384-2026-xac-dinh-xuat-xu-hang-hoa-viet-nam.jpg",
  },
  {
    id: "51",
    slug: "luat-cong-chung-sua-doi-2026-bo-bat-buoc-cong-chung-6-giao-dich",
    title:
      "Luật Công chứng (sửa đổi) 2026 (Luật số 04/2026/QH16): Bỏ bắt buộc công chứng với 6 loại giao dịch từ 01/01/2027",
    excerpt:
      "Ngày 23/4/2026, Quốc hội thông qua Luật sửa đổi, bổ sung một số điều của Luật Công chứng (Luật số 04/2026/QH16), có hiệu lực từ 01/01/2027. Luật thu hẹp phạm vi giao dịch bắt buộc công chứng, bỏ yêu cầu công chứng đối với 6 loại giao dịch; tuy nhiên các giao dịch nhà đất giữa cá nhân vẫn phải công chứng theo luật chuyên ngành.",
    content:
      "Ngày 23/4/2026, Quốc hội đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Công chứng (Luật số 04/2026/QH16), có hiệu lực thi hành từ ngày 01/01/2027. Luật sửa đổi nhiều quy định của Luật Công chứng năm 2024 theo hướng cắt giảm thủ tục, thu hẹp phạm vi giao dịch bắt buộc công chứng và đẩy mạnh công chứng trên môi trường số. Chính phủ ban hành Nghị định số 413/2026/NĐ-CP hướng dẫn thi hành, cũng có hiệu lực từ ngày 01/01/2027.\n\n![Người ký kết hợp đồng, văn bản với cây bút trên tập hồ sơ tại bàn làm việc](/kien-thuc/luat-cong-chung-sua-doi-2026-bo-bat-buoc-cong-chung-6-giao-dich-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Thay đổi cách tiếp cận: Luật sửa đổi khoản 1 Điều 3 theo hướng không còn liệt kê cụ thể danh mục các giao dịch phải công chứng ngay trong Luật, mà đặt ra tiêu chí để xác định trường hợp bắt buộc công chứng. Theo đó, giao dịch bắt buộc công chứng chỉ do các luật chuyên ngành quy định, không còn được quy định trong các nghị định của Chính phủ.\n- Bỏ bắt buộc công chứng với 6 loại giao dịch: do các giao dịch này trước đây được quy định trong nghị định nên từ ngày 01/01/2027 không còn bắt buộc công chứng, gồm: (1) văn bản ủy quyền của người đã xuất cảnh cho người khác đứng tên mua nhà ở thuộc tài sản công; (2) hợp đồng chuyển nhượng hợp đồng kinh doanh bất động sản; (3) văn bản thỏa thuận góp vốn bằng quyền sử dụng đất của các đồng sở hữu; (4) văn bản ủy quyền giải quyết thi hành án khi người phải thi hành án đã xuất cảnh; (5) văn bản ủy quyền thực hiện quyền khiếu nại; (6) hợp đồng chuyển nhượng Văn phòng Thừa phát lại.\n- Giao dịch nhà đất giữa cá nhân vẫn phải công chứng: các giao dịch chuyển nhượng, tặng cho, thế chấp, góp vốn bằng quyền sử dụng đất, mua bán nhà ở giữa cá nhân với nhau vẫn bắt buộc công chứng hoặc chứng thực, vì yêu cầu này được quy định trực tiếp trong các luật chuyên ngành (như pháp luật về đất đai, nhà ở, kinh doanh bất động sản), không nằm trong 6 loại giao dịch được bỏ nêu trên.\n- Thúc đẩy công chứng điện tử và cơ sở dữ liệu công chứng: Luật hoàn thiện các quy định về tổ chức, vận hành cơ sở dữ liệu công chứng và nền tảng công chứng điện tử, tạo cơ sở cho việc công chứng trên môi trường số.\n- Thời điểm áp dụng: các giao dịch được ký kết trước ngày 01/01/2027 vẫn phải tuân thủ yêu cầu công chứng đang có hiệu lực tại thời điểm ký, kể cả đối với 6 loại giao dịch sắp được bỏ công chứng bắt buộc.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân thực hiện các giao dịch dân sự, nhất là ủy quyền, góp vốn, chuyển nhượng hợp đồng kinh doanh bất động sản — những trường hợp được giảm bớt thủ tục công chứng.\n- Tổ chức hành nghề công chứng, công chứng viên, Văn phòng Thừa phát lại và các doanh nghiệp kinh doanh bất động sản.\n- Lưu ý: việc một giao dịch có còn bắt buộc công chứng hay không phụ thuộc vào quy định của luật chuyên ngành; người dân nên kiểm tra kỹ trước khi quyết định không công chứng, bởi công chứng vẫn là biện pháp bảo đảm an toàn pháp lý và giá trị chứng cứ cho giao dịch. Danh mục cụ thể và hướng dẫn chi tiết được thực hiện theo Nghị định 413/2026/NĐ-CP và văn bản của Bộ Tư pháp.\n\n## Khuyến nghị từ NTVLaw\n\nTrước khi lựa chọn không công chứng một giao dịch, các bên nên cân nhắc kỹ rủi ro pháp lý và yêu cầu của luật chuyên ngành, đặc biệt với các giao dịch có giá trị lớn hoặc liên quan đến bất động sản. Việc công chứng, dù không bắt buộc, vẫn giúp xác thực ý chí các bên và hạn chế tranh chấp về sau. NTVLaw hỗ trợ rà soát, soạn thảo hợp đồng, tư vấn hình thức giao dịch phù hợp và thủ tục công chứng, chứng thực. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/luat-cong-chung-sua-doi-2026-bo-bat-buoc-cong-chung-6-giao-dich.jpg",
  },
  {
    id: "50",
    slug: "luat-phat-trien-doanh-nghiep-nho-va-vua-2026",
    title:
      "Luật Phát triển doanh nghiệp nhỏ và vừa 2026 (Luật số 28/2026/QH16): Chuyển từ \"hỗ trợ\" sang \"phát triển\", hiệu lực 01/7/2027",
    excerpt:
      "Ngày 20/11/2026, Quốc hội khóa XVI thông qua Luật Phát triển doanh nghiệp nhỏ và vừa (Luật số 28/2026/QH16), có hiệu lực từ 01/7/2027, thay thế Luật Hỗ trợ doanh nghiệp nhỏ và vừa năm 2017. Luật đổi tư duy từ \"hỗ trợ\" sang \"phát triển\", mở rộng chính sách về vốn, thuế, đất đai, chuyển đổi số và pháp lý.",
    content:
      "Ngày 20/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật Phát triển doanh nghiệp nhỏ và vừa (Luật số 28/2026/QH16), có hiệu lực thi hành từ ngày 01/7/2027. Luật gồm 4 chương, 32 điều, thay thế Luật Hỗ trợ doanh nghiệp nhỏ và vừa năm 2017 (Luật số 04/2017/QH14). Việc đổi tên từ \"hỗ trợ\" sang \"phát triển\" thể hiện bước chuyển tư duy lập pháp: từ Nhà nước hỗ trợ sang kiến tạo điều kiện để doanh nghiệp nhỏ và vừa lớn mạnh về cả số lượng và chất lượng.\n\n![Người làm nghề thủ công phác thảo trên bản vẽ lớn bên cạnh máy tính xách tay](/kien-thuc/luat-phat-trien-doanh-nghiep-nho-va-vua-2026-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Chuyển từ \"hỗ trợ\" sang \"phát triển\": Luật được xây dựng theo hướng kiến tạo, tạo lập môi trường thuận lợi để doanh nghiệp nhỏ và vừa phát triển, thay vì chỉ dừng ở các biện pháp hỗ trợ đơn lẻ như trước.\n- Tiêu chí xác định doanh nghiệp nhỏ và vừa: theo Điều 4, doanh nghiệp nhỏ và vừa bao gồm doanh nghiệp siêu nhỏ, doanh nghiệp nhỏ và doanh nghiệp vừa; việc xác định căn cứ theo lĩnh vực hoạt động của doanh nghiệp.\n- Nhóm chính sách phát triển (Chương II): bao gồm chính sách phát triển chung và các chính sách trọng tâm về tiếp cận vốn và tín dụng, thuế, đất đai và mặt bằng sản xuất, khoa học công nghệ, chuyển đổi số, đào tạo nhân lực, hỗ trợ pháp lý và phát triển thị trường.\n- Tháo gỡ điểm nghẽn về vốn: Luật khuyến khích đổi mới phương thức cấp vốn, tín dụng cho doanh nghiệp nhỏ và vừa và đa dạng hóa tài sản bảo đảm, nhằm giúp doanh nghiệp tiếp cận nguồn vốn thuận lợi hơn.\n- Trách nhiệm và minh bạch: Luật quy định rõ trách nhiệm của cơ quan, tổ chức, cá nhân và của chính doanh nghiệp, yêu cầu công khai thông tin hỗ trợ, kiểm tra, đánh giá, xử lý vi phạm và các quy định chuyển tiếp.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp nhỏ và vừa được thành lập, hoạt động theo pháp luật doanh nghiệp và đáp ứng tiêu chí xác định theo Luật này, chiếm phần lớn số lượng doanh nghiệp đang hoạt động tại Việt Nam.\n- Hộ kinh doanh có nhu cầu chuyển đổi thành doanh nghiệp, các tổ chức hỗ trợ doanh nghiệp, hiệp hội ngành nghề và cơ quan quản lý nhà nước.\n- Lưu ý: mức ưu đãi cụ thể về thuế, tiền thuê đất, lãi suất và các ngưỡng tiêu chí theo từng ngành sẽ được quy định chi tiết trong các nghị định, thông tư hướng dẫn; doanh nghiệp cần theo dõi văn bản hướng dẫn trước mốc hiệu lực 01/7/2027 để tận dụng đầy đủ chính sách.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nhỏ và vừa nên chủ động rà soát tiêu chí phân loại, chuẩn bị hồ sơ và điều kiện để tiếp cận các chính sách về vốn, thuế, đất đai và chuyển đổi số khi Luật có hiệu lực. Hộ kinh doanh đang cân nhắc chuyển đổi thành doanh nghiệp cũng nên đánh giá sớm lợi ích từ khung chính sách mới. NTVLaw hỗ trợ tư vấn mô hình hoạt động, thủ tục pháp lý, hợp đồng và điều kiện hưởng chính sách phát triển doanh nghiệp. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/luat-phat-trien-doanh-nghiep-nho-va-vua-2026.jpg",
  },
  {
    id: "49",
    slug: "luat-an-toan-ve-sinh-lao-dong-sua-doi-2026",
    title:
      "Luật An toàn, vệ sinh lao động (sửa đổi) 2026 (Luật số 57/2026/QH16): Siết khai báo, điều tra tai nạn lao động, hiệu lực 01/3/2027",
    excerpt:
      "Ngày 21/11/2026, Quốc hội khóa XVI thông qua Luật sửa đổi, bổ sung một số điều của Luật An toàn, vệ sinh lao động (Luật số 57/2026/QH16), có hiệu lực từ 01/3/2027. Luật sửa đổi các quy định về khai báo, điều tra tai nạn lao động, huấn luyện an toàn vệ sinh lao động và quản lý dữ liệu.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của Luật An toàn, vệ sinh lao động (Luật số 57/2026/QH16), có hiệu lực thi hành từ ngày 01/3/2027. Luật gồm 2 điều, trong đó Điều 1 sửa đổi, bổ sung nhiều quy định của Luật An toàn, vệ sinh lao động năm 2015 (Luật số 84/2015/QH13). Trước đó, Chính phủ đã ban hành Nghị quyết số 275/NQ-CP ngày 17/9/2026 về dự án luật này.\n\n![Hai người lao động đội mũ bảo hộ xem bản vẽ kỹ thuật tại công trường](/kien-thuc/luat-an-toan-ve-sinh-lao-dong-sua-doi-2026-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Sửa đổi quy định về khai báo, điều tra tai nạn lao động: Luật hoàn thiện trình tự khai báo khi xảy ra tai nạn lao động và trách nhiệm điều tra, nhằm bảo đảm xử lý kịp thời, minh bạch và bảo vệ quyền lợi của người lao động, thân nhân người bị nạn.\n- Huấn luyện an toàn, vệ sinh lao động: Luật bổ sung nghĩa vụ thông báo hoạt động đối với tổ chức cung cấp dịch vụ huấn luyện. Theo quy định chuyển tiếp, tổ chức đã được cấp giấy chứng nhận hoặc đã thông báo hoạt động trước ngày 01/3/2027 không phải thông báo lại, trừ trường hợp thay đổi nội dung, quy mô hoạt động huấn luyện.\n- Quản lý dữ liệu về an toàn, vệ sinh lao động: bổ sung các quy định về thu thập, quản lý và sử dụng dữ liệu, phù hợp với yêu cầu chuyển đổi số trong lĩnh vực lao động.\n- Thanh tra, kiểm tra: hoạt động thanh tra về an toàn, vệ sinh lao động được thực hiện thống nhất theo quy định của pháp luật về thanh tra.\n- Gắn với cải cách thủ tục hành chính: Luật được xây dựng theo hướng cắt giảm, đơn giản hóa thủ tục hành chính, điều kiện kinh doanh trong lĩnh vực an toàn, vệ sinh lao động, giảm chi phí tuân thủ cho doanh nghiệp.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người sử dụng lao động, đặc biệt là doanh nghiệp trong các ngành có nguy cơ cao như xây dựng, sản xuất, cơ khí, khai khoáng — phải rà soát lại quy trình khai báo, điều tra tai nạn lao động và công tác huấn luyện.\n- Người lao động và thân nhân người bị tai nạn lao động, được bảo vệ tốt hơn về quyền lợi khi có sự cố.\n- Tổ chức cung cấp dịch vụ huấn luyện an toàn, vệ sinh lao động và các cơ quan quản lý nhà nước về lao động.\n- Lưu ý: các nội dung cụ thể về trình tự, thủ tục khai báo, điều tra và điều kiện huấn luyện sẽ được quy định chi tiết trong các nghị định, thông tư sửa đổi tương ứng; doanh nghiệp cần theo dõi văn bản hướng dẫn trước mốc hiệu lực 01/3/2027.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên rà soát nội quy, quy trình an toàn, vệ sinh lao động, hợp đồng huấn luyện và phương án xử lý sự cố để phù hợp với quy định mới, hạn chế rủi ro pháp lý khi xảy ra tai nạn lao động. Việc tuân thủ đúng nghĩa vụ khai báo, điều tra không chỉ bảo vệ người lao động mà còn giúp doanh nghiệp giảm thiểu trách nhiệm pháp lý. NTVLaw hỗ trợ tư vấn tuân thủ pháp luật lao động, xây dựng quy trình nội bộ và giải quyết tranh chấp liên quan đến tai nạn lao động. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/luat-an-toan-ve-sinh-lao-dong-sua-doi-2026.jpg",
  },
  {
    id: "48",
    slug: "luat-nha-o-2026-ban-lai-nha-o-xa-hoi",
    title:
      "Luật Nhà ở 2026 (Luật số 56/2026/QH16): Sau 5 năm được bán lại nhà ở xã hội, hiệu lực 01/7/2027",
    excerpt:
      "Ngày 21/11/2026, Quốc hội khóa XVI thông qua Luật Nhà ở (Luật số 56/2026/QH16), có hiệu lực từ 01/7/2027. Luật cho phép chủ sở hữu nhà ở xã hội sau 5 năm được bán lại theo giá thỏa thuận, không phải nộp tiền sử dụng đất nhưng chỉ bán cho đối tượng đủ điều kiện; đồng thời ưu tiên phát triển nhà chung cư cho thuê.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật Nhà ở (Luật số 56/2026/QH16), có hiệu lực thi hành từ ngày 01/7/2027. Luật gồm 13 chương, 129 điều, quy định về sở hữu, phát triển, quản lý vận hành, sử dụng, giao dịch và quản lý nhà nước về nhà ở. Đây là văn bản tác động trực tiếp tới người dân có nhu cầu về nhà ở và các doanh nghiệp đầu tư, phát triển dự án nhà ở.\n\n![Khu nhà ở, chung cư nhiều tầng với ban công san sát của cư dân](/kien-thuc/luat-nha-o-2026-ban-lai-nha-o-xa-hoi-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Nhóm nhà ở chính sách: Luật xác định nhà ở chính sách gồm nhà ở xã hội, nhà ở cho lực lượng vũ trang nhân dân và nhà ở phục vụ tái định cư, với cơ chế phát triển và quản lý riêng.\n- Bán lại nhà ở xã hội sau 5 năm: từ ngày 01/7/2027, sau thời hạn 5 năm, chủ sở hữu nhà ở xã hội được bán lại nhà theo giá do các bên thỏa thuận và không phải nộp tiền sử dụng đất, nhưng chỉ được bán cho đối tượng đủ điều kiện mua nhà ở xã hội. Quy định này vừa bảo đảm quyền lợi của người mua, vừa giữ đúng mục tiêu an sinh của chính sách nhà ở xã hội.\n- Quản lý nhà ở cho thuê thuộc dự án vốn nhà nước: đối với nhà ở cho thuê thuộc dự án đầu tư bằng vốn nhà nước (thông qua quỹ nhà ở), bên thuê không được cho thuê lại hoặc cho mượn; chủ đầu tư được quyền chấm dứt hợp đồng, thu hồi nhà khi bên thuê vi phạm hoặc khi hết thời hạn thuê.\n- Ưu tiên phát triển nhà ở theo dự án: việc phát triển nhà ở tại đô thị được thực hiện chủ yếu thông qua dự án, ưu tiên phát triển nhà chung cư, đặc biệt là chung cư cho thuê tại khu vực phát triển theo định hướng giao thông công cộng (TOD), hạn chế tình trạng phân lô, bán nền.\n- Minh bạch quyền sở hữu nhà chung cư: Luật tiếp tục hoàn thiện các quy định về quyền sở hữu, quản lý vận hành nhà chung cư nhằm bảo vệ quyền lợi của cư dân.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân có nhu cầu mua, thuê nhà ở, đặc biệt là người thuộc diện được mua, thuê nhà ở xã hội và người đang sở hữu nhà ở xã hội có dự định chuyển nhượng.\n- Doanh nghiệp kinh doanh bất động sản, chủ đầu tư dự án nhà ở, nhà ở xã hội và đơn vị quản lý vận hành nhà chung cư.\n- Lưu ý: điều kiện, trình tự mua bán nhà ở xã hội và các nội dung cụ thể khác được xác định theo Luật Nhà ở 2026 cùng các nghị định, thông tư hướng dẫn; người dân và doanh nghiệp cần đối chiếu văn bản hướng dẫn trước mốc hiệu lực 01/7/2027.\n\n## Khuyến nghị từ NTVLaw\n\nNgười đang sở hữu hoặc có nhu cầu mua, thuê nhà ở xã hội nên nắm rõ điều kiện chuyển nhượng, thời hạn 5 năm và đối tượng được phép mua lại để bảo đảm giao dịch hợp pháp, tránh rủi ro bị vô hiệu. Doanh nghiệp phát triển dự án nhà ở cần cập nhật quy định mới về phát triển nhà ở theo dự án và quản lý nhà ở cho thuê. NTVLaw hỗ trợ tư vấn pháp lý dự án nhà ở, điều kiện giao dịch nhà ở xã hội, rà soát hợp đồng mua bán, cho thuê nhà. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dat-dai",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/luat-nha-o-2026-ban-lai-nha-o-xa-hoi.jpg",
  },
  {
    id: "47",
    slug: "luat-dau-gia-tai-san-sua-doi-2026-tien-dat-truoc-bo-coc",
    title:
      "Luật Đấu giá tài sản (sửa đổi) 2026: Siết tiền đặt trước, bổ sung chế tài với người \"bỏ cọc\", hiệu lực 01/7/2027",
    excerpt:
      "Ngày 20/11/2026, Quốc hội khóa XVI thông qua Luật sửa đổi, bổ sung một số điều của Luật Đấu giá tài sản, có hiệu lực từ 01/7/2027. Luật nâng khung tiền đặt trước khi đấu giá quyền sử dụng đất ở lên 20% - 50% giá khởi điểm, bổ sung chế tài cấm tham gia đấu giá đối với người trúng đấu giá nhưng \"bỏ cọc\".",
    content:
      "Ngày 20/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Đấu giá tài sản, gồm 7 chương, 66 điều, có hiệu lực thi hành từ ngày 01/7/2027 (một số quy định có hiệu lực theo lộ trình riêng). Luật sửa đổi, bổ sung Luật Đấu giá tài sản năm 2016 (đã được sửa đổi, bổ sung năm 2024), tập trung khắc phục tình trạng thao túng, trả giá cao rồi \"bỏ cọc\" trong đấu giá quyền sử dụng đất thời gian qua.\n\n![Mô hình ngôi nhà gỗ đặt giữa những chiếc chìa khóa, máy tính và thước đo trên bàn](/kien-thuc/luat-dau-gia-tai-san-sua-doi-2026-tien-dat-truoc-bo-coc-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Nâng khung tiền đặt trước (Điều 35): đối với đấu giá quyền sử dụng đất để giao đất ở cho cá nhân, mức tiền đặt trước từ 20% đến 50% giá khởi điểm; đối với đất giao, cho thuê để thực hiện dự án đầu tư, mức tiền đặt trước tối thiểu 10% và tối đa 20% giá khởi điểm. Chính phủ quy định mức cụ thể trong khung này căn cứ loại tài sản và điều kiện địa phương.\n- Bổ sung chế tài với hành vi \"bỏ cọc\" (Điều 58): ngoài việc mất tiền đặt trước, người trúng đấu giá nhưng từ chối kết quả trúng đấu giá hoặc từ chối ký biên bản đấu giá có thể bị cấm tham gia đấu giá trong thời hạn nhất định.\n- Mở rộng đấu giá trực tuyến (Điều 37): Luật mở rộng việc tổ chức đấu giá trên hệ thống đấu giá trực tuyến; ngưỡng và loại tài sản bắt buộc đấu giá trực tuyến do Chính phủ quy định, bảo đảm công khai, minh bạch.\n- Bảo vệ người mua ngay tình (Điều 7): người mua được tài sản đấu giá ngay tình và đã thực hiện đúng trình tự, thủ tục đấu giá vẫn được giữ quyền sở hữu, kể cả khi bản án, quyết định liên quan sau đó bị thay đổi hoặc hủy.\n- Luật hóa các giải pháp đã thí điểm: nhiều quy định được luật hóa từ các giải pháp đã được áp dụng theo nghị quyết của Chính phủ về cơ chế đặc thù trong hoạt động đấu giá, bước đầu giúp giảm đáng kể tình trạng bỏ cọc.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người dân, nhà đầu tư tham gia đấu giá tài sản, đặc biệt là đấu giá quyền sử dụng đất ở — nhóm chịu tác động trực tiếp từ việc nâng tiền đặt trước và chế tài bỏ cọc.\n- Doanh nghiệp, tổ chức đấu giá tài sản, tổ chức tín dụng và cơ quan nhà nước có tài sản đưa ra đấu giá.\n- Lưu ý: mức tiền đặt trước cụ thể, ngưỡng tài sản bắt buộc đấu giá trực tuyến và trình tự áp dụng sẽ được Chính phủ quy định chi tiết; người tham gia đấu giá cần tìm hiểu kỹ quy chế của từng cuộc đấu giá trước khi nộp tiền đặt trước.\n\n## Khuyến nghị từ NTVLaw\n\nNgười tham gia đấu giá nên tính toán kỹ năng lực tài chính trước khi trả giá, bởi mức tiền đặt trước cao và chế tài cấm tham gia đấu giá làm tăng đáng kể rủi ro khi \"bỏ cọc\". Doanh nghiệp, tổ chức đấu giá cần rà soát quy chế đấu giá để phù hợp với quy định mới. NTVLaw hỗ trợ tư vấn pháp lý về thủ tục đấu giá, rà soát hồ sơ, đánh giá rủi ro và giải quyết tranh chấp phát sinh từ hoạt động đấu giá tài sản. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/luat-dau-gia-tai-san-sua-doi-2026-tien-dat-truoc-bo-coc.jpg",
  },
  {
    id: "46",
    slug: "bo-luat-hinh-su-2026-diem-moi-hieu-luc-01-3-2027",
    title:
      "Bộ luật Hình sự năm 2026 (Luật số 36/2026/QH16): Bỏ hình phạt tử hình với 5 tội danh, hiệu lực từ 01/3/2027",
    excerpt:
      "Ngày 20/11/2026, Quốc hội khóa XVI thông qua Bộ luật Hình sự số 36/2026/QH16, có hiệu lực từ 01/3/2027, thay thế Bộ luật Hình sự năm 2015. Bộ luật bỏ hình phạt tử hình đối với 5 tội danh; một số quy định có lợi cho người phạm tội được áp dụng sớm từ 03/12/2026.",
    content:
      "Ngày 20/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Bộ luật Hình sự (Luật số 36/2026/QH16), có hiệu lực thi hành từ ngày 01/3/2027 và thay thế Bộ luật Hình sự năm 2015 (Luật số 100/2015/QH13, đã được sửa đổi, bổ sung). Cùng với Bộ luật, Quốc hội ban hành Nghị quyết số 54/2026/QH16 về việc thi hành Bộ luật Hình sự, theo đó một số quy định có lợi cho người phạm tội được áp dụng sớm, kể từ ngày 03/12/2026.\n\n![Búa gỗ của thẩm phán đặt trên mặt bàn tối màu, minh họa lĩnh vực pháp luật hình sự](/kien-thuc/bo-luat-hinh-su-2026-diem-moi-hieu-luc-01-3-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Bỏ hình phạt tử hình đối với 5 tội danh: tội Bạo loạn; tội Hiếp dâm người dưới 16 tuổi; tội Mua bán trái phép chất ma túy; tội chống loài người; và tội phạm chiến tranh.\n- Đối với người đã bị kết án tử hình trước ngày 03/12/2026 về các tội nêu trên nhưng chưa thi hành án, hình phạt tử hình không được thi hành; hình phạt được chuyển thành tù chung thân theo quyết định của Chánh án Tòa án nhân dân tối cao.\n- Phi tội phạm hóa một số hành vi: từ ngày 03/12/2026, không xử lý hình sự đối với một số hành vi mà Bộ luật Hình sự năm 2015 coi là tội phạm nhưng Bộ luật mới không còn quy định là tội phạm, trong đó có hành vi tổ chức tảo hôn và một số hành vi liên quan đến làm lộ, làm mất tài liệu bí mật công tác.\n- Áp dụng sớm các quy định có lợi: theo Nghị quyết 54/2026/QH16, kể từ ngày 03/12/2026, Tòa án khẩn trương xem xét miễn chấp hành toàn bộ hoặc phần hình phạt còn lại đối với người đang chấp hành án, đang được tạm đình chỉ, chưa chấp hành hoặc đang được hoãn thi hành án về những hành vi không còn bị coi là tội phạm; người đã chấp hành xong hoặc được miễn toàn bộ hình phạt về hành vi đó được coi là không có án tích.\n- Nguyên tắc chuyển tiếp: các quy định có lợi cho người phạm tội được áp dụng đối với hành vi xảy ra trước ngày 01/3/2027 theo phạm vi, điều kiện do Quốc hội quy định; ngược lại, các quy định làm phát sinh hoặc tăng nặng trách nhiệm hình sự không được áp dụng hồi tố.\n\n## Đối tượng & phạm vi áp dụng\n\n- Bộ luật Hình sự điều chỉnh việc xác định tội phạm và hình phạt, nên tác động tới mọi cá nhân và pháp nhân thương mại có liên quan đến hành vi bị truy cứu trách nhiệm hình sự.\n- Người dân, bị can, bị cáo, người đang chấp hành án và gia đình của họ cần đặc biệt lưu ý các quy định có lợi được áp dụng sớm từ ngày 03/12/2026 để bảo vệ quyền lợi hợp pháp.\n- Lưu ý: việc một hành vi được giảm nhẹ hoặc không còn bị coi là tội phạm phải do cơ quan tiến hành tố tụng xác định theo đúng phạm vi, điều kiện của Nghị quyết thi hành; mức hình phạt nhẹ hơn của Bộ luật mới không đương nhiên được áp dụng cho mọi trường hợp xảy ra trước ngày 01/3/2027. Người dân nên đối chiếu toàn văn Bộ luật số 36/2026/QH16 và Nghị quyết số 54/2026/QH16.\n\n## Khuyến nghị từ NTVLaw\n\nNgười đang là bị can, bị cáo, người đang chấp hành án hoặc thân nhân nên rà soát lại vụ việc của mình theo các quy định mới, đặc biệt là các trường hợp được áp dụng sớm từ ngày 03/12/2026, để kịp thời đề nghị cơ quan có thẩm quyền xem xét. NTVLaw hỗ trợ đánh giá khả năng áp dụng quy định có lợi, bào chữa, bảo vệ quyền lợi trong các vụ án hình sự và thực hiện các thủ tục liên quan đến thi hành án. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "hinh-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/bo-luat-hinh-su-2026-diem-moi-hieu-luc-01-3-2027.jpg",
  },
  {
    id: "45",
    slug: "luat-tro-giup-phap-ly-sua-doi-2026-mo-rong-doi-tuong",
    title:
      "Luật Trợ giúp pháp lý (sửa đổi) 2026: Mở rộng đối tượng được trợ giúp pháp lý miễn phí từ 01/01/2027",
    excerpt:
      "Luật sửa đổi, bổ sung một số điều của Luật Trợ giúp pháp lý (Luật số 05/2026/QH16) được Quốc hội thông qua ngày 23/4/2026, có hiệu lực từ 01/01/2027. Luật mở rộng diện người được trợ giúp pháp lý miễn phí, trong đó bổ sung người dân tộc thiểu số rất ít người.",
    content:
      "Ngày 23/4/2026, Quốc hội đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Trợ giúp pháp lý (Luật số 05/2026/QH16), có hiệu lực thi hành từ ngày 01/01/2027. Luật sửa đổi, bổ sung nhiều điều của Luật Trợ giúp pháp lý năm 2017 theo hướng mở rộng cơ hội tiếp cận công lý cho người dân, nhất là các nhóm yếu thế.\n\n![Buổi tư vấn pháp lý với sách luật và tượng nữ thần công lý đặt trên bàn làm việc](/kien-thuc/luat-tro-giup-phap-ly-sua-doi-2026-mo-rong-doi-tuong-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Mở rộng diện người được trợ giúp pháp lý: bổ sung người dân tộc thiểu số rất ít người vào diện được trợ giúp pháp lý, bên cạnh người dân tộc thiểu số cư trú ở vùng có điều kiện kinh tế - xã hội đặc biệt khó khăn.\n- Bổ sung một số nhóm được trợ giúp, trong đó có: người lao động có thu nhập thấp là người bị buộc tội hoặc bị hại trong tố tụng hình sự; người có khó khăn đột xuất do thiên tai, hỏa hoạn trong vụ việc liên quan đến khắc phục hậu quả; và cá nhân bị thiệt hại thuộc trường hợp được trợ giúp theo pháp luật về trách nhiệm bồi thường của Nhà nước.\n- Linh hoạt điều kiện thành lập Chi nhánh của Trung tâm trợ giúp pháp lý nhà nước: thay vì các tiêu chí cứng trước đây, việc thành lập căn cứ vào điều kiện kinh tế - xã hội và nhu cầu trợ giúp pháp lý tại địa phương.\n- Điều chỉnh tiêu chuẩn, chế độ đối với trợ giúp viên pháp lý: miễn yêu cầu tập sự đối với người đã từng là trợ giúp viên pháp lý; bổ sung các trường hợp không được bổ nhiệm, cấp thẻ và các căn cứ miễn nhiệm, thu hồi thẻ.\n- Thụ lý ngay vụ việc trong trường hợp khẩn cấp: khi vụ việc sắp hết thời hiệu khởi kiện, sắp đến ngày xét xử hoặc cần thực hiện ngay để tránh gây thiệt hại, tổ chức thực hiện trợ giúp pháp lý được thụ lý ngay và hướng dẫn người yêu cầu bổ sung giấy tờ sau.\n\n## Đối tượng & phạm vi áp dụng\n\n- Trợ giúp pháp lý là việc cung cấp dịch vụ pháp lý miễn phí cho người được trợ giúp, do đó Luật tác động trực tiếp tới các nhóm yếu thế: người có công với cách mạng, người thuộc hộ nghèo, hộ cận nghèo, người khuyết tật, trẻ em, người dân tộc thiểu số và các nhóm được bổ sung nêu trên.\n- Người dân thuộc diện được trợ giúp có thể được tư vấn pháp luật, tham gia tố tụng và đại diện ngoài tố tụng miễn phí trong các vụ việc hình sự, dân sự, hành chính theo quy định.\n- Lưu ý: điều kiện, thủ tục và phạm vi trợ giúp của từng nhóm đối tượng được xác định cụ thể trong Luật và văn bản hướng dẫn; một số nội dung sẽ được Chính phủ quy định chi tiết trước thời điểm Luật có hiệu lực ngày 01/01/2027.\n\n## Khuyến nghị từ NTVLaw\n\nNgười dân thuộc diện được trợ giúp pháp lý nên chủ động liên hệ Trung tâm trợ giúp pháp lý nhà nước tại địa phương để được hỗ trợ miễn phí, đồng thời lưu giữ các giấy tờ chứng minh thuộc diện được trợ giúp. Với những vụ việc phức tạp, việc được tư vấn pháp lý sớm giúp bảo vệ tốt hơn quyền và lợi ích hợp pháp. Bên cạnh hoạt động trợ giúp pháp lý của Nhà nước, NTVLaw sẵn sàng tư vấn và đồng hành cùng Quý khách hàng trong các vụ việc dân sự, hình sự, hành chính. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/luat-tro-giup-phap-ly-sua-doi-2026-mo-rong-doi-tuong.jpg",
  },
  {
    id: "44",
    slug: "ho-kinh-doanh-bo-thue-khoan-nguong-1-ty-2026",
    title:
      "Hộ kinh doanh bỏ thuế khoán: Nâng ngưỡng doanh thu không chịu thuế lên 1 tỷ đồng/năm (Nghị định 141/2026/NĐ-CP)",
    excerpt:
      "Từ năm 2026, hộ, cá nhân kinh doanh chuyển từ thuế khoán sang tự kê khai theo doanh thu thực tế. Nghị định 141/2026/NĐ-CP nâng ngưỡng doanh thu không phải chịu thuế GTGT, TNCN từ 500 triệu lên 1 tỷ đồng/năm; hộ có doanh thu trên 1 tỷ đồng phải dùng hóa đơn điện tử.",
    content:
      "Năm 2026 đánh dấu thay đổi lớn trong chính sách thuế đối với hộ kinh doanh, cá nhân kinh doanh: chấm dứt phương pháp thuế khoán, chuyển sang tự kê khai và nộp thuế theo doanh thu thực tế. Chính phủ đã ban hành Nghị định số 68/2026/NĐ-CP ngày 05/3/2026 về chính sách thuế đối với hộ, cá nhân kinh doanh; sau đó ban hành Nghị định số 141/2026/NĐ-CP ngày 29/4/2026 sửa đổi, bổ sung Nghị định 68/2026/NĐ-CP và Nghị định 320/2025/NĐ-CP, nâng ngưỡng doanh thu không phải chịu thuế lên 1 tỷ đồng/năm, áp dụng từ ngày 01/01/2026.\n\n![Dùng máy tính cầm tay và bút tính toán cùng các hóa đơn, chứng từ trên bàn làm việc](/kien-thuc/ho-kinh-doanh-bo-thue-khoan-nguong-1-ty-2026-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Bỏ thuế khoán: thực hiện chủ trương tại Nghị quyết số 198/2025/QH15 của Quốc hội về một số cơ chế, chính sách đặc biệt phát triển kinh tế tư nhân, từ ngày 01/01/2026 hộ, cá nhân kinh doanh không còn nộp thuế theo phương pháp khoán mà chuyển sang tự kê khai, nộp thuế theo doanh thu thực tế.\n- Nâng ngưỡng doanh thu không phải chịu thuế: Nghị định 141/2026/NĐ-CP sửa cụm từ \"500 triệu đồng\" thành \"01 tỷ đồng\" tại nhiều điều của Nghị định 68/2026/NĐ-CP. Theo đó, hộ, cá nhân kinh doanh có doanh thu năm từ 1 tỷ đồng trở xuống thuộc diện không phải nộp thuế giá trị gia tăng và thuế thu nhập cá nhân.\n- Hóa đơn điện tử: hộ, cá nhân kinh doanh có doanh thu năm trên 1 tỷ đồng phải sử dụng hóa đơn điện tử có mã của cơ quan thuế hoặc hóa đơn điện tử khởi tạo từ máy tính tiền có kết nối dữ liệu với cơ quan thuế. Hộ chưa đạt ngưỡng nhưng trong năm phát sinh doanh thu lũy kế trên 1 tỷ đồng phải đăng ký sử dụng hóa đơn điện tử trong thời hạn 30 ngày kể từ ngày cuối cùng của kỳ tính thuế có doanh thu vượt ngưỡng.\n- Miễn thuế thu nhập doanh nghiệp cho doanh nghiệp nhỏ: Nghị định 141/2026/NĐ-CP bổ sung quy định doanh nghiệp có tổng doanh thu năm từ 1 tỷ đồng trở xuống thuộc diện được miễn thuế thu nhập doanh nghiệp (sửa đổi Nghị định 320/2025/NĐ-CP). Doanh nghiệp mới thành lập dự kiến doanh thu không quá 1 tỷ đồng thì không phải tạm nộp thuế TNDN; nếu doanh thu thực tế vượt mức này thì kê khai, quyết toán theo quy định và không bị tính tiền chậm nộp.\n\n## Đối tượng & phạm vi áp dụng\n\n- Hộ kinh doanh, cá nhân kinh doanh trên cả nước, đặc biệt là nhóm có doanh thu quanh ngưỡng 1 tỷ đồng/năm và hộ kinh doanh thương mại điện tử.\n- Doanh nghiệp siêu nhỏ có tổng doanh thu năm từ 1 tỷ đồng trở xuống.\n- Lưu ý: dù được miễn thuế, hộ có doanh thu từ 1 tỷ đồng trở xuống vẫn phải thực hiện nghĩa vụ thông báo, kê khai doanh thu thực tế với cơ quan thuế theo quy định; việc xác định đúng ngưỡng doanh thu và thời điểm chuyển sang dùng hóa đơn điện tử cần đối chiếu với Nghị định 68/2026/NĐ-CP, Nghị định 141/2026/NĐ-CP và hướng dẫn của cơ quan thuế quản lý.\n\n## Khuyến nghị từ NTVLaw\n\nHộ kinh doanh, cá nhân kinh doanh nên theo dõi sát doanh thu thực tế trong năm, chuẩn bị sổ sách, hóa đơn, chứng từ và chủ động đăng ký sử dụng hóa đơn điện tử khi doanh thu tiến gần hoặc vượt ngưỡng 1 tỷ đồng để tránh vi phạm. Doanh nghiệp siêu nhỏ cần rà soát điều kiện được miễn thuế TNDN để kê khai đúng. NTVLaw hỗ trợ hộ kinh doanh và doanh nghiệp rà soát nghĩa vụ thuế, chuyển đổi mô hình hoạt động và xử lý vướng mắc với cơ quan thuế. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/ho-kinh-doanh-bo-thue-khoan-nguong-1-ty-2026.jpg",
  },
  {
    id: "43",
    slug: "luat-21-2026-cat-giam-dieu-kien-kinh-doanh-nong-nghiep-moi-truong",
    title:
      "Luật số 21/2026/QH16: Cắt giảm thủ tục hành chính, điều kiện kinh doanh lĩnh vực nông nghiệp và môi trường từ 01/01/2027",
    excerpt:
      "Luật sửa đổi, bổ sung một số điều của 10 luật liên quan đến thủ tục hành chính, điều kiện kinh doanh (Luật số 21/2026/QH16) có hiệu lực từ 01/01/2027, cắt giảm 40 thủ tục hành chính, đơn giản hóa 12 thủ tục và cắt giảm 40 điều kiện kinh doanh trong lĩnh vực nông nghiệp, môi trường.",
    content:
      "Ngày 24/8/2026, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của 10 luật có liên quan đến thủ tục hành chính, điều kiện kinh doanh (Luật số 21/2026/QH16), có hiệu lực thi hành từ ngày 01/01/2027. Luật gồm 12 điều, sửa đổi đồng thời 10 luật trong lĩnh vực nông nghiệp và môi trường nhằm cắt giảm mạnh thủ tục hành chính và điều kiện kinh doanh, tạo thuận lợi cho người dân và doanh nghiệp.\n\n![Nông dân thu hoạch lúa trên cánh đồng với dãy núi phía xa, minh họa sản xuất nông nghiệp](/kien-thuc/luat-21-2026-cat-giam-dieu-kien-kinh-doanh-nong-nghiep-moi-truong-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Phạm vi sửa đổi: Luật sửa đổi, bổ sung 10 luật gồm Luật Trồng trọt; Luật Bảo vệ và kiểm dịch thực vật; Luật Chăn nuôi; Luật Thú y; Luật Thủy sản; Luật Địa chất và khoáng sản; Luật Tài nguyên nước; Luật Thủy lợi; Luật Khí tượng thủy văn; và Luật Đê điều.\n- Cắt giảm thủ tục hành chính: sửa đổi các luật để cắt giảm 40 thủ tục hành chính và đơn giản hóa 12 thủ tục hành chính.\n- Cắt giảm điều kiện kinh doanh: cắt giảm 40 điều kiện kinh doanh. Tổng cộng, Luật cắt giảm, đơn giản hóa khoảng 80 thủ tục hành chính và điều kiện kinh doanh.\n- Đẩy mạnh phân quyền: chuyển 24 thủ tục hành chính thuộc thẩm quyền của Bộ Nông nghiệp và Môi trường cho Chủ tịch Ủy ban nhân dân cấp tỉnh thực hiện, phù hợp với mô hình chính quyền địa phương hai cấp.\n- Mục tiêu: luật hóa các giải pháp cắt giảm, đơn giản hóa đã được đề ra, giảm chi phí tuân thủ, rút ngắn thời gian giải quyết thủ tục cho doanh nghiệp và người dân trong các ngành trồng trọt, chăn nuôi, thú y, thủy sản, khoáng sản, tài nguyên nước và môi trường.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, hợp tác xã, hộ kinh doanh và cá nhân hoạt động trong các lĩnh vực nông nghiệp, thủy sản, chăn nuôi, thú y, trồng trọt, địa chất - khoáng sản, tài nguyên nước, thủy lợi và môi trường.\n- Người dân thực hiện các thủ tục hành chính liên quan đến các lĩnh vực nêu trên, nhất là những thủ tục được phân quyền về cho Chủ tịch Ủy ban nhân dân cấp tỉnh.\n- Lưu ý: danh mục cụ thể các thủ tục, điều kiện kinh doanh được cắt giảm và trình tự thực hiện sẽ được thể hiện trong các nghị định, thông tư sửa đổi tương ứng; doanh nghiệp cần theo dõi văn bản hướng dẫn trước mốc hiệu lực 01/01/2027.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp trong lĩnh vực nông nghiệp, môi trường nên rà soát lại các giấy phép, điều kiện kinh doanh và thủ tục đang áp dụng để tận dụng các quy định được cắt giảm, đơn giản hóa, đồng thời cập nhật thẩm quyền giải quyết thủ tục mới sau khi phân quyền. NTVLaw hỗ trợ doanh nghiệp rà soát điều kiện kinh doanh, thực hiện thủ tục hành chính và tư vấn tuân thủ pháp luật chuyên ngành. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/luat-21-2026-cat-giam-dieu-kien-kinh-doanh-nong-nghiep-moi-truong.jpg",
  },
  {
    id: "42",
    slug: "luat-27-2026-bao-ve-quyen-loi-nguoi-tieu-dung-moi-truong-so",
    title:
      "Luật số 27/2026/QH16: Tăng cường bảo vệ người tiêu dùng trên môi trường số, hiệu lực từ 01/7/2027",
    excerpt:
      "Ngày 13/11/2026, Quốc hội khóa XVI thông qua Luật sửa đổi, bổ sung một số điều của Luật Thương mại, Luật Cạnh tranh, Luật Quản lý ngoại thương và Luật Bảo vệ quyền lợi người tiêu dùng (Luật số 27/2026/QH16), có hiệu lực từ 01/7/2027, bổ sung nhiều quy định bảo vệ người tiêu dùng khi mua sắm trực tuyến.",
    content:
      "Ngày 13/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật sửa đổi, bổ sung một số điều của Luật Thương mại, Luật Cạnh tranh, Luật Quản lý ngoại thương và Luật Bảo vệ quyền lợi người tiêu dùng (Luật số 27/2026/QH16). Luật có hiệu lực thi hành từ ngày 01/7/2027; riêng một số quy định bãi bỏ chế định hợp đồng trong Luật Thương mại có hiệu lực từ ngày 01/01/2028. Đây là văn bản tác động trực tiếp tới người tiêu dùng, doanh nghiệp bán hàng và các nền tảng thương mại điện tử.\n\n![Người tiêu dùng dùng điện thoại chụp lại kiện hàng mua trực tuyến, minh họa giao dịch thương mại điện tử](/kien-thuc/luat-27-2026-bao-ve-quyen-loi-nguoi-tieu-dung-moi-truong-so-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Bảo vệ dữ liệu cá nhân của người tiêu dùng: bổ sung cơ chế cho phép người tiêu dùng đồng ý theo từng mục đích thay vì buộc chấp nhận toàn bộ điều khoản, cùng nguyên tắc chỉ thu thập dữ liệu cá nhân cần thiết cho giao dịch.\n- Kiểm soát \"giao diện gây nhầm lẫn\": bổ sung quy định về hành vi sử dụng giao diện điện tử nhằm gây nhầm lẫn, tác động không lành mạnh đến quyết định của người tiêu dùng trên môi trường số.\n- Cập nhật tiêu chí đánh giá sức mạnh thị trường trong Luật Cạnh tranh: đưa yếu tố dữ liệu, hiệu ứng mạng lưới và khả năng chuyển đổi nền tảng vào các tiêu chí đánh giá, phù hợp với kinh tế số.\n- Phân định trách nhiệm quản lý theo mô hình chính quyền địa phương hai cấp: quy định cụ thể hơn nhiệm vụ của Ủy ban nhân dân cấp tỉnh và cấp xã trong bảo vệ quyền lợi người tiêu dùng.\n- Đồng bộ bốn luật về thương mại: Luật sửa đổi đồng thời Luật Thương mại, Luật Cạnh tranh, Luật Quản lý ngoại thương và Luật Bảo vệ quyền lợi người tiêu dùng nhằm bảo đảm tính thống nhất của hệ thống pháp luật về thương mại.\n\n## Đối tượng & phạm vi áp dụng\n\n- Người tiêu dùng, đặc biệt là người mua sắm trực tuyến trên các sàn thương mại điện tử, mạng xã hội.\n- Doanh nghiệp bán hàng, tổ chức, cá nhân kinh doanh trên môi trường số và các nền tảng thương mại điện tử, phải rà soát lại cách thu thập, sử dụng dữ liệu cá nhân và thiết kế giao diện giao dịch.\n- Lưu ý: nhiều nội dung sẽ được quy định chi tiết tại các nghị định sửa đổi, thay thế (trong đó có nghị định về xử phạt vi phạm trong lĩnh vực cạnh tranh và bảo vệ người tiêu dùng); doanh nghiệp cần theo dõi văn bản hướng dẫn trước mốc hiệu lực 01/7/2027.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp kinh doanh trực tuyến nên sớm rà soát chính sách thu thập, xử lý dữ liệu cá nhân của khách hàng, điều khoản giao dịch và thiết kế giao diện để phù hợp với quy định mới, tránh rủi ro bị xử phạt khi Luật có hiệu lực. Người tiêu dùng cũng nên nắm rõ quyền của mình khi mua sắm trực tuyến để tự bảo vệ. NTVLaw hỗ trợ doanh nghiệp rà soát hợp đồng, chính sách bảo vệ dữ liệu và tuân thủ pháp luật thương mại, cạnh tranh. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/luat-27-2026-bao-ve-quyen-loi-nguoi-tieu-dung-moi-truong-so.jpg",
  },
  {
    id: "41",
    slug: "nghi-dinh-372-2026-truy-xuat-nguon-goc-hang-hoa-2027",
    title:
      "Từ 01/01/2027: Hàng hóa rủi ro cao bắt buộc truy xuất nguồn gốc trên môi trường số (Nghị định 372/2026/NĐ-CP)",
    excerpt:
      "Chính phủ ban hành Nghị định 372/2026/NĐ-CP về định danh, xác thực và truy xuất nguồn gốc sản phẩm, hàng hóa, có hiệu lực từ ngày 01/01/2027. Từ thời điểm này, hàng hóa có mức độ rủi ro cao bắt buộc phải được định danh, xác thực dữ liệu chủ và truy xuất nguồn gốc trên môi trường số.",
    content:
      "Minh bạch nguồn gốc hàng hóa trên môi trường số đang trở thành yêu cầu bắt buộc đối với nhiều nhóm sản phẩm. Chính phủ đã ban hành Nghị định số 372/2026/NĐ-CP quy định về định danh, xác thực và truy xuất nguồn gốc sản phẩm, hàng hóa, có hiệu lực thi hành từ ngày 01/01/2027. Văn bản thiết lập cách tiếp cận theo mức độ rủi ro: đối với hàng hóa có mức độ rủi ro cao, việc định danh, xác thực dữ liệu chủ và truy xuất nguồn gốc là bắt buộc; đối với hàng hóa rủi ro trung bình và thấp, các hoạt động này được khuyến khích thực hiện tự nguyện.\n\n![Hai nhân viên giao vận bốc dỡ các thùng hàng carton từ xe tải, minh họa hoạt động lưu thông và phân phối hàng hóa](/kien-thuc/nghi-dinh-372-2026-truy-xuat-nguon-goc-hang-hoa-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Phân loại theo mức độ rủi ro: hàng hóa rủi ro cao bắt buộc định danh, xác thực dữ liệu chủ và truy xuất nguồn gốc; hàng hóa rủi ro trung bình và thấp được khuyến khích thực hiện tự nguyện. Đối với hàng hóa xuất khẩu, việc truy xuất nguồn gốc mặc định là tự nguyện, trừ trường hợp pháp luật chuyên ngành có quy định khác.\n- Nghĩa vụ truy xuất không căn cứ vào quy mô doanh nghiệp mà phụ thuộc vào loại hàng hóa. Danh mục cụ thể, lộ trình áp dụng và việc truy xuất theo lô hay theo từng đơn vị sản phẩm do bộ quản lý ngành quyết định.\n- Mã định danh sản phẩm (UID) được Nền tảng quốc gia tạo tự động, tương thích với tiêu chuẩn quốc gia và tiêu chuẩn quốc tế GS1. Một UID có thể định danh theo từng đơn vị sản phẩm, theo lô hoặc theo loại; mỗi UID gắn với một sản phẩm hoặc lô hàng và một bản ghi dữ liệu chủ duy nhất.\n- Các sự kiện then chốt trong vòng đời sản phẩm — sản xuất, nhập khẩu, xuất khẩu, lưu thông, tiêu dùng — được ghi nhận dưới dạng chứng từ số phát hành qua UID, bao gồm cả thời điểm phát hành hóa đơn và thời điểm cơ quan hải quan thông quan.\n- Giấy chứng nhận chất lượng, chứng nhận xuất xứ, công bố hợp quy, hợp chuẩn phải được số hóa, xác thực và đồng bộ với Nền tảng quốc gia theo lộ trình và chuẩn dữ liệu do cơ quan có thẩm quyền quy định.\n- Về chuyển tiếp: dữ liệu truy xuất đã hợp lệ trước ngày Nghị định có hiệu lực không phải thu thập, khai báo lại mà được kết nối, đồng bộ theo quy định.\n\n## Đối tượng & phạm vi áp dụng\n\n- Tổ chức, cá nhân sản xuất, kinh doanh, nhập khẩu, xuất khẩu, phân phối sản phẩm, hàng hóa, đặc biệt là các doanh nghiệp có sản phẩm thuộc danh mục hàng hóa rủi ro cao do bộ quản lý ngành công bố.\n- Doanh nghiệp cần chủ động xác định sản phẩm của mình có thuộc danh mục rủi ro cao hay không, vì nghĩa vụ truy xuất gắn với loại hàng hóa chứ không áp dụng đại trà cho mọi sản phẩm.\n- Lưu ý: danh mục hàng hóa rủi ro cao, lộ trình và yêu cầu kỹ thuật cụ thể phụ thuộc vào văn bản hướng dẫn của từng bộ quản lý ngành; doanh nghiệp xuất khẩu còn phải đối chiếu yêu cầu truy xuất nguồn gốc của thị trường nhập khẩu.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên rà soát danh mục sản phẩm, hệ thống mã số, mã vạch đang sử dụng và hồ sơ chứng nhận chất lượng, xuất xứ để chuẩn bị kết nối với Nền tảng quốc gia trước thời điểm 01/01/2027. Việc xác định đúng sản phẩm thuộc nhóm rủi ro cao và chuẩn hóa dữ liệu truy xuất từ sớm sẽ giúp doanh nghiệp tránh gián đoạn lưu thông, xuất khẩu và hạn chế rủi ro bị xử phạt. NTVLaw hỗ trợ doanh nghiệp rà soát nghĩa vụ tuân thủ, xây dựng quy trình truy xuất nguồn gốc và xử lý vướng mắc pháp lý liên quan. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/nghi-dinh-372-2026-truy-xuat-nguon-goc-hang-hoa-2027.jpg",
  },
  {
    id: "40",
    slug: "nghi-dinh-253-2026-huong-dan-thue-tncn",
    title:
      "Nghị định 253/2026/NĐ-CP hướng dẫn Luật Thuế thu nhập cá nhân: khung pháp lý cho quyết toán thuế TNCN kỳ 2026",
    excerpt:
      "Nghị định 253/2026/NĐ-CP được Chính phủ ban hành ngày 30/6/2026, có hiệu lực từ 01/7/2026, quy định chi tiết thi hành Luật Thuế thu nhập cá nhân số 109/2025/QH15. Đây là khung pháp lý nền tảng cho kỳ quyết toán thuế TNCN năm 2026 với thời hạn nộp hồ sơ là ngày 31/3/2027.",
    content:
      "Ngày 30/6/2026, Chính phủ ban hành Nghị định số 253/2026/NĐ-CP quy định chi tiết một số điều và biện pháp thi hành Luật Thuế thu nhập cá nhân, có hiệu lực từ ngày 01/7/2026. Nghị định hướng dẫn thi hành Luật Thuế thu nhập cá nhân số 109/2025/QH15 (được Quốc hội thông qua ngày 10/12/2025, có hiệu lực từ ngày 01/7/2026) và là khung pháp lý nền tảng cho kỳ tính thuế năm 2026 — cũng chính là kỳ quyết toán thuế thu nhập cá nhân (TNCN) mà người nộp thuế và doanh nghiệp đang chuẩn bị thực hiện, với thời hạn nộp hồ sơ quyết toán là ngày 31/3/2027 (đối với trường hợp kỳ tính thuế theo năm dương lịch).\n\n![Bàn làm việc với máy tính xách tay, máy tính cầm tay và các biểu đồ tài chính, minh họa việc tính toán và quyết toán thuế thu nhập cá nhân](/kien-thuc/nghi-dinh-253-2026-huong-dan-thue-tncn-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Nghị định 253/2026/NĐ-CP là văn bản hướng dẫn tập trung, quy định chi tiết nhiều nội dung của Luật Thuế TNCN mới, bao gồm: người nộp thuế (cá nhân cư trú và không cư trú), thu nhập chịu thuế, thu nhập được miễn thuế và điều kiện áp dụng, căn cứ tính thuế đối với từng loại thu nhập, giảm trừ gia cảnh, xác định người phụ thuộc và hồ sơ chứng minh, khấu trừ, khai và nộp thuế thay, quyết toán và hoàn thuế.\n- Đối với thu nhập từ tiền lương, tiền công của cá nhân cư trú, thuế được tính theo biểu thuế lũy tiến từng phần. Theo Luật số 109/2025/QH15, biểu thuế này được rút gọn từ 07 bậc xuống còn 05 bậc, với các mức thuế suất 5%, 10%, 20%, 30% và 35%, áp dụng cho kỳ tính thuế năm 2026.\n- Mức giảm trừ gia cảnh áp dụng cho kỳ tính thuế năm 2026 theo Nghị quyết số 110/2025/UBTVQH15 của Ủy ban Thường vụ Quốc hội là 15,5 triệu đồng/tháng đối với người nộp thuế và 6,2 triệu đồng/tháng đối với mỗi người phụ thuộc.\n- Nghị định hướng dẫn chi tiết việc xác định người phụ thuộc và hồ sơ, chứng từ chứng minh người phụ thuộc, cũng như các khoản thu nhập được miễn thuế — là những nội dung người nộp thuế cần nắm rõ để kê khai, quyết toán chính xác.\n\n## Đối tượng & phạm vi áp dụng\n\n- Cá nhân cư trú và cá nhân không cư trú có thu nhập chịu thuế thu nhập cá nhân theo quy định.\n- Tổ chức, doanh nghiệp chi trả thu nhập có trách nhiệm khấu trừ, kê khai và quyết toán thuế thay cho người lao động có ủy quyền.\n- Vì biểu thuế 05 bậc và các mức giảm trừ nêu trên áp dụng cho kỳ tính thuế năm 2026, khi quyết toán, cá nhân tự quyết toán hoặc tổ chức quyết toán thay phải tính lại tổng số thuế cả năm theo quy định mới, thay vì biểu thuế 07 bậc trước đây.\n- Lưu ý: các mức thuế suất, mức giảm trừ và điều kiện cụ thể đối với từng loại thu nhập được xác định theo đúng Luật Thuế TNCN số 109/2025/QH15, Nghị định 253/2026/NĐ-CP và các nghị quyết liên quan; người nộp thuế nên đối chiếu văn bản gốc khi áp dụng cho trường hợp cụ thể.\n\n## Khuyến nghị từ NTVLaw\n\nNgười nộp thuế nên rà soát các khoản thu nhập, các khoản giảm trừ và việc đăng ký người phụ thuộc trong thời hạn quy định để tính đúng, tính đủ số thuế phải nộp hoặc được hoàn theo biểu thuế lũy tiến 05 bậc. Doanh nghiệp chi trả thu nhập cần cập nhật biểu thuế mới và các mức giảm trừ trong phần mềm tính lương, hồ sơ quyết toán, hoàn tất trước thời hạn 31/3/2027 để tránh rủi ro bị xử phạt do kê khai sai hoặc chậm nộp. NTVLaw hỗ trợ cá nhân và doanh nghiệp về thủ tục đăng ký người phụ thuộc, quyết toán thuế TNCN và xử lý vướng mắc với cơ quan thuế. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-24",
    image: "/kien-thuc/nghi-dinh-253-2026-huong-dan-thue-tncn.jpg",
  },
  {
    id: "39",
    slug: "tang-thue-tieu-thu-dac-biet-ruou-bia-2027",
    title:
      "Từ 01/01/2027: Tăng thuế tiêu thụ đặc biệt với rượu, bia theo lộ trình (Luật số 66/2025/QH15)",
    excerpt:
      "Theo Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15, từ ngày 01/01/2027 thuế suất thuế tiêu thụ đặc biệt đối với bia và rượu từ 20 độ trở lên tăng từ 65% lên 70%; rượu dưới 20 độ tăng từ 35% lên 40%, theo lộ trình tăng dần đến năm 2031.",
    content:
      "Theo Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15 được Quốc hội thông qua ngày 14/6/2025 (có hiệu lực thi hành từ ngày 01/01/2026), thuế suất thuế tiêu thụ đặc biệt (TTĐB) đối với rượu, bia được điều chỉnh tăng theo lộ trình từng năm. Từ ngày 01/01/2027, thuế suất TTĐB đối với bia và rượu từ 20 độ trở lên tăng từ 65% lên 70%; đối với rượu dưới 20 độ tăng từ 35% lên 40%. Đây là bước tăng tiếp theo trong lộ trình kéo dài đến năm 2031.\n\n![Rót rượu vang đỏ vào ly, minh họa mặt hàng rượu thuộc diện chịu thuế tiêu thụ đặc biệt](/kien-thuc/tang-thue-tieu-thu-dac-biet-ruou-bia-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Lộ trình thuế suất TTĐB đối với rượu từ 20 độ trở lên và đối với bia: 65% (năm 2026) → 70% (2027) → 75% (2028) → 80% (2029) → 85% (2030) → 90% (từ năm 2031).\n- Lộ trình thuế suất TTĐB đối với rượu dưới 20 độ: 35% (năm 2026) → 40% (2027) → 45% (2028) → 50% (2029) → 55% (2030) → 60% (từ năm 2031).\n- Như vậy, kể từ ngày 01/01/2027, mỗi năm thuế suất TTĐB đối với rượu, bia tăng thêm 5 điểm phần trăm cho đến khi đạt mức cao nhất vào năm 2031.\n- Đối với thuốc lá: thuế suất theo tỷ lệ phần trăm được giữ ở mức 75%, đồng thời bổ sung mức thuế tuyệt đối tăng dần theo lộ trình. Riêng thuốc lá điếu, mức thuế tuyệt đối áp dụng từ năm 2027 là 2.000 đồng/bao (loại 20 điếu) và tăng dần đến 10.000 đồng/bao vào năm 2031.\n- Thuế TTĐB là thuế gián thu, cấu thành trong giá bán; việc tăng thuế suất theo lộ trình dự kiến làm tăng giá thành và giá bán lẻ của rượu, bia, thuốc lá qua từng năm.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp sản xuất, nhập khẩu rượu, bia, thuốc lá và các cơ sở kinh doanh dịch vụ ăn uống, giải trí có liên quan.\n- Người tiêu dùng chịu tác động gián tiếp thông qua giá bán sản phẩm.\n- Lưu ý: thuế suất và mức thuế tuyệt đối cụ thể cho từng mặt hàng, từng năm được xác định theo đúng Điều 8 của Luật số 66/2025/QH15. Ngoài rượu, bia, thuốc lá, Luật còn điều chỉnh nhiều nhóm hàng hóa, dịch vụ khác thuộc diện chịu thuế TTĐB; doanh nghiệp cần đối chiếu toàn văn để áp dụng chính xác.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp sản xuất, nhập khẩu và kinh doanh rượu, bia, thuốc lá nên chủ động cập nhật lộ trình tăng thuế để điều chỉnh kế hoạch giá, hợp đồng cung ứng và nghĩa vụ kê khai thuế áp dụng từ ngày 01/01/2027. Việc rà soát các hợp đồng dài hạn, chính sách giá và hồ sơ kê khai TTĐB sẽ giúp hạn chế rủi ro tranh chấp và bị truy thu. NTVLaw hỗ trợ doanh nghiệp rà soát hợp đồng, tư vấn tuân thủ nghĩa vụ thuế và xử lý vướng mắc với cơ quan thuế. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-23",
    image: "/kien-thuc/tang-thue-tieu-thu-dac-biet-ruou-bia-2027.jpg",
  },
  {
    id: "38",
    slug: "nghi-dinh-401-2026-xu-phat-cong-nghiep-cong-nghe-so",
    title:
      "Nghị định 401/2026/NĐ-CP: Phạt tới 200 triệu đồng vi phạm hành chính trong lĩnh vực công nghiệp công nghệ số (từ 22/12/2026)",
    excerpt:
      "Ngày 04/11/2026, Chính phủ ban hành Nghị định 401/2026/NĐ-CP về xử phạt vi phạm hành chính trong lĩnh vực công nghiệp công nghệ số, có hiệu lực từ 22/12/2026. Mức phạt tiền tối đa đến 100 triệu đồng với cá nhân và 200 triệu đồng với tổ chức.",
    content:
      "Ngày 04/11/2026, Chính phủ ban hành Nghị định số 401/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực công nghiệp công nghệ số. Nghị định có hiệu lực thi hành từ ngày 22/12/2026, đồng thời bãi bỏ Điều 74 và Điều 76 của Nghị định số 15/2020/NĐ-CP. Đây là văn bản quy định chế tài xử phạt hành chính để thi hành Luật Công nghiệp công nghệ số số 71/2025/QH15 (được Quốc hội thông qua ngày 14/6/2025, có hiệu lực từ ngày 01/01/2026) — đạo luật điều chỉnh các lĩnh vực mới như công nghiệp bán dẫn, trí tuệ nhân tạo (AI), tài sản số và trung tâm dữ liệu.\n\n![Cận cảnh dãy máy chủ trong trung tâm dữ liệu, minh họa lĩnh vực công nghiệp công nghệ số](/kien-thuc/nghi-dinh-401-2026-xu-phat-cong-nghiep-cong-nghe-so-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Phạm vi điều chỉnh: Nghị định quy định các hành vi vi phạm, hình thức xử phạt, mức phạt, biện pháp khắc phục hậu quả và thẩm quyền xử phạt trong lĩnh vực công nghiệp công nghệ số.\n- Mức phạt tiền tối đa: 100 triệu đồng đối với cá nhân và 200 triệu đồng đối với tổ chức. Với cùng một hành vi vi phạm, mức phạt tiền đối với tổ chức bằng hai lần mức phạt đối với cá nhân.\n- Các nhóm hành vi bị xử phạt gồm: vi phạm quy định về cung cấp, cập nhật, kết nối, chia sẻ dữ liệu với cơ sở dữ liệu về công nghiệp công nghệ số; các hành vi bị cấm trong hoạt động công nghiệp công nghệ số; vi phạm về hưởng chính sách ưu đãi, hỗ trợ đối với sản phẩm, dịch vụ công nghệ số; phát triển nguồn nhân lực; thử nghiệm có kiểm soát (cơ chế \"sandbox\"); và hoạt động khởi nghiệp sáng tạo, phát triển công nghiệp bán dẫn.\n- Một số khung phạt ở mức cao (áp dụng đối với tổ chức): phạt từ 170 đến 200 triệu đồng đối với hành vi lợi dụng hoạt động công nghiệp công nghệ số để xâm phạm lợi ích quốc gia, quốc phòng, an ninh, trật tự, an toàn xã hội, quyền con người, quyền và lợi ích hợp pháp của tổ chức, cá nhân; phạt từ 150 đến 200 triệu đồng đối với hành vi cung cấp thông tin, tài liệu không trung thực để được hưởng ưu đãi đối với dự án sản phẩm công nghệ số trọng điểm hoặc dự án trung tâm dữ liệu trí tuệ nhân tạo quy mô lớn; phạt từ 150 đến 200 triệu đồng đối với vi phạm về thử nghiệm có kiểm soát (như thử nghiệm vượt phạm vi được cấp phép, tiếp tục thử nghiệm sau khi đã bị đình chỉ hoặc chấm dứt).\n- Ngoài phạt tiền, Nghị định quy định hình thức xử phạt bổ sung như tịch thu tang vật, phương tiện vi phạm và trục xuất đối với cá nhân nước ngoài; cùng các biện pháp khắc phục hậu quả như buộc cung cấp, cập nhật dữ liệu, thu hồi hoặc gỡ bỏ sản phẩm, dịch vụ vi phạm và nộp lại số lợi bất hợp pháp có được.\n- Thẩm quyền xử phạt thuộc về Chủ tịch Ủy ban nhân dân các cấp, Giám đốc Sở Khoa học và Công nghệ, Cục trưởng Cục Công nghệ số và Trí tuệ nhân tạo, cùng các lực lượng Công an, Bộ đội Biên phòng, Quản lý thị trường và Thanh tra theo chức năng.\n\n## Đối tượng & phạm vi áp dụng\n\n- Tổ chức, cá nhân Việt Nam và tổ chức, cá nhân nước ngoài có hành vi vi phạm hành chính trong lĩnh vực công nghiệp công nghệ số tại Việt Nam.\n- Doanh nghiệp hoạt động trong các lĩnh vực công nghệ số, bán dẫn, trí tuệ nhân tạo, trung tâm dữ liệu, cung cấp sản phẩm, dịch vụ công nghệ số và các dự án được hưởng ưu đãi, hỗ trợ theo Luật Công nghiệp công nghệ số.\n- Lưu ý: trường hợp điều ước quốc tế mà Việt Nam là thành viên có quy định khác thì áp dụng theo điều ước quốc tế đó. Mức phạt và khung phạt cụ thể cho từng hành vi được xác định theo đúng điều, khoản của Nghị định; doanh nghiệp cần đối chiếu toàn văn để áp dụng chính xác.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp công nghệ số, đặc biệt là các đơn vị tham gia thử nghiệm có kiểm soát, xin hưởng ưu đãi đầu tư hoặc vận hành trung tâm dữ liệu, trung tâm trí tuệ nhân tạo, nên rà soát lại hồ sơ, quy trình tuân thủ và việc kê khai thông tin để tránh rủi ro bị xử phạt theo Nghị định 401/2026/NĐ-CP. Việc bảo đảm tính trung thực của hồ sơ hưởng ưu đãi và tuân thủ đúng phạm vi thử nghiệm được cấp phép là đặc biệt quan trọng do khung phạt ở mức cao. NTVLaw hỗ trợ doanh nghiệp đánh giá rủi ro pháp lý, xây dựng quy trình tuân thủ và xử lý vướng mắc liên quan đến lĩnh vực công nghệ số. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-23",
    image: "/kien-thuc/nghi-dinh-401-2026-xu-phat-cong-nghiep-cong-nghe-so.jpg",
  },
  {
    id: "36",
    slug: "bieu-thue-luy-tien-5-bac-tncn-2026",
    title:
      "Biểu thuế lũy tiến 5 bậc: Điểm mới quan trọng khi quyết toán thuế TNCN năm 2026",
    excerpt:
      "Theo Luật Thuế thu nhập cá nhân số 109/2025/QH15, biểu thuế lũy tiến từng phần đối với tiền lương, tiền công được rút gọn từ 7 bậc xuống còn 5 bậc (5%, 10%, 20%, 30%, 35%) và áp dụng ngay cho kỳ tính thuế năm 2026. Hạn quyết toán là ngày 31/3/2027.",
    content:
      "Ngày 10/12/2025, tại Kỳ họp thứ 10, Quốc hội khóa XV đã thông qua Luật Thuế thu nhập cá nhân số 109/2025/QH15, có hiệu lực thi hành từ ngày 01/7/2026. Trong đó, quy định về biểu thuế lũy tiến từng phần đối với thu nhập từ tiền lương, tiền công của cá nhân cư trú được áp dụng cho kỳ tính thuế năm 2026 — cũng chính là kỳ quyết toán thuế thu nhập cá nhân (TNCN) mà người nộp thuế và doanh nghiệp đang chuẩn bị thực hiện, với hạn cuối nộp hồ sơ là ngày 31/3/2027 (đối với trường hợp kỳ tính thuế theo năm dương lịch).\n\n![Máy tính cầm tay, tiền và các đồng xu minh họa việc tính thuế thu nhập cá nhân](/kien-thuc/bieu-thue-luy-tien-5-bac-tncn-2026-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\nBiểu thuế lũy tiến từng phần áp dụng đối với thu nhập từ tiền lương, tiền công được rút gọn từ 07 bậc xuống còn 05 bậc. Cụ thể, thu nhập tính thuế theo tháng và thuế suất tương ứng như sau:\n\n- Bậc 1: Phần thu nhập tính thuế đến 10 triệu đồng — thuế suất 5%.\n- Bậc 2: Phần trên 10 đến 30 triệu đồng — thuế suất 10%.\n- Bậc 3: Phần trên 30 đến 60 triệu đồng — thuế suất 20%.\n- Bậc 4: Phần trên 60 đến 100 triệu đồng — thuế suất 30%.\n- Bậc 5: Phần trên 100 triệu đồng — thuế suất 35%.\n\nMột số lưu ý về cách tính:\n\n- Thu nhập tính thuế được xác định bằng thu nhập chịu thuế từ tiền lương, tiền công trừ đi các khoản giảm trừ (giảm trừ gia cảnh, các khoản bảo hiểm bắt buộc, khoản đóng góp từ thiện, nhân đạo, khuyến học theo quy định...).\n- Mức giảm trừ gia cảnh áp dụng cho kỳ tính thuế năm 2026 theo Nghị quyết số 110/2025/UBTVQH15 của Ủy ban Thường vụ Quốc hội là 15,5 triệu đồng/tháng đối với bản thân người nộp thuế và 6,2 triệu đồng/tháng đối với mỗi người phụ thuộc.\n- Việc rút gọn số bậc và giãn khoảng cách giữa các bậc nhằm đơn giản hóa cách tính và giảm bớt gánh nặng cho người nộp thuế ở các bậc thấp.\n\n## Đối tượng & phạm vi áp dụng\n\n- Cá nhân cư trú có thu nhập từ tiền lương, tiền công thuộc diện nộp thuế TNCN.\n- Tổ chức, doanh nghiệp chi trả thu nhập có trách nhiệm khấu trừ, kê khai và quyết toán thuế thay cho người lao động thuộc diện ủy quyền.\n- Biểu thuế 5 bậc nêu trên áp dụng cho kỳ tính thuế năm 2026; do đó, khi quyết toán, cá nhân tự quyết toán hoặc tổ chức quyết toán thay cần tính lại tổng số thuế của cả năm theo biểu thuế mới, thay vì biểu 7 bậc trước đây.\n\n## Khuyến nghị từ NTVLaw\n\nNgười nộp thuế nên rà soát lại thu nhập, các khoản giảm trừ và đăng ký người phụ thuộc đúng thời hạn để tính đúng, tính đủ số thuế phải nộp hoặc được hoàn theo biểu thuế lũy tiến 5 bậc. Doanh nghiệp chi trả thu nhập cần cập nhật biểu thuế mới vào phần mềm tính lương và hồ sơ quyết toán, hoàn tất trước hạn 31/3/2027 để tránh rủi ro bị xử phạt do kê khai sai hoặc chậm nộp. NTVLaw hỗ trợ cá nhân và doanh nghiệp về thủ tục đăng ký người phụ thuộc, quyết toán thuế TNCN và xử lý vướng mắc với cơ quan thuế. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-22",
    image: "/kien-thuc/bieu-thue-luy-tien-5-bac-tncn-2026.jpg",
  },
  {
    id: "37",
    slug: "luat-kinh-doanh-bat-dong-san-sua-doi-2026",
    title:
      "Luật Kinh doanh bất động sản (sửa đổi): Trần đặt cọc 5%, siết tiến độ thanh toán, áp dụng từ 01/7/2027",
    excerpt:
      "Sáng 21/11/2026, Quốc hội khóa XVI thông qua Luật Kinh doanh bất động sản (sửa đổi), có hiệu lực từ 01/7/2027. Luật khống chế tiền đặt cọc tối đa 5% giá bán, siết tiến độ thu tiền và yêu cầu công khai hợp đồng dự án nhằm bảo vệ người mua nhà.",
    content:
      "Sáng ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật Kinh doanh bất động sản (sửa đổi), thay thế Luật Kinh doanh bất động sản năm 2023 (Luật số 29/2023/QH15). Theo thông tin từ cơ quan soạn thảo, Luật gồm 10 chương, 63 điều (giảm 20 điều so với luật hiện hành) và có hiệu lực thi hành từ ngày 01/7/2027. Đây là văn bản tác động trực tiếp đến chủ đầu tư dự án, doanh nghiệp kinh doanh bất động sản và quyền lợi của người mua nhà.\n\n![Mô hình ngôi nhà, chùm chìa khóa và hợp đồng minh họa giao dịch mua bán bất động sản](/kien-thuc/luat-kinh-doanh-bat-dong-san-sua-doi-2026-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Trần tiền đặt cọc: Chủ đầu tư dự án bất động sản chỉ được thu tiền đặt cọc tối đa 5% giá bán hoặc giá cho thuê mua, và chỉ khi bất động sản đã đủ điều kiện đưa vào kinh doanh. Khoản đặt cọc được tính vào lần thanh toán đầu tiên; thỏa thuận đặt cọc phải ghi rõ giá bán hoặc giá cho thuê mua.\n- Siết điều kiện thu tiền: Chủ đầu tư không được thu tiền dưới mọi hình thức để bảo đảm việc ký hợp đồng khi dự án chưa đủ điều kiện kinh doanh; đồng thời không được ủy quyền cho tổ chức, cá nhân khác ký hợp đồng đặt cọc, mua bán hoặc thuê mua bất động sản.\n- Tiến độ thanh toán bất động sản hình thành trong tương lai: Lần thanh toán đầu tiên không quá 30% giá trị hợp đồng (bao gồm cả tiền đặt cọc); tổng số tiền thu trước khi bàn giao không quá 70% giá trị hợp đồng; và không quá 95% giá trị hợp đồng khi bên mua chưa được cấp Giấy chứng nhận quyền sử dụng đất, quyền sở hữu tài sản gắn liền với đất.\n- Công khai, minh bạch thông tin: Hợp đồng mẫu mà chủ đầu tư sử dụng để ký với khách hàng phải được công khai trên Hệ thống thông tin về nhà ở và thị trường bất động sản trước khi bán.\n- Đơn giản hóa thủ tục với sàn giao dịch: Cơ chế cấp phép đối với sàn giao dịch bất động sản được thay bằng việc đăng ký tài khoản và cập nhật thông tin trên hệ thống thông tin về nhà ở và thị trường bất động sản.\n- Chuyển đổi số: Luật cho phép thực hiện giao dịch bằng phương thức điện tử và bổ sung việc cấp mã định danh điện tử cho bất động sản, dự án bất động sản, kết nối, chia sẻ dữ liệu với các cơ sở dữ liệu quốc gia từ ngày 01/7/2027.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, chủ đầu tư dự án bất động sản và tổ chức, cá nhân kinh doanh bất động sản.\n- Người mua, thuê mua nhà ở, công trình xây dựng, phần diện tích sàn, đặc biệt là người mua bất động sản hình thành trong tương lai.\n- Sàn giao dịch bất động sản và tổ chức, cá nhân hoạt động môi giới bất động sản.\n- Lưu ý: nhiều nội dung của Luật sẽ được Chính phủ quy định chi tiết; các chủ thể cần theo dõi nghị định, thông tư hướng dẫn trước mốc hiệu lực ngày 01/7/2027.\n\n## Khuyến nghị từ NTVLaw\n\nChủ đầu tư và doanh nghiệp kinh doanh bất động sản nên sớm rà soát quy trình bán hàng, mẫu hợp đồng, thỏa thuận đặt cọc và kế hoạch thu tiền theo tiến độ để phù hợp với quy định mới, tránh rủi ro pháp lý khi luật có hiệu lực. Người mua nhà nên kiểm tra kỹ điều kiện pháp lý và tình trạng đủ điều kiện kinh doanh của dự án trước khi đặt cọc hoặc thanh toán. NTVLaw hỗ trợ thẩm định pháp lý dự án, rà soát và soạn thảo hợp đồng, cũng như giải quyết tranh chấp trong giao dịch bất động sản. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "dat-dai",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-22",
    image: "/kien-thuc/luat-kinh-doanh-bat-dong-san-sua-doi-2026.jpg",
  },
  {
    id: "34",
    slug: "luat-33-2026-sua-doi-thue-tndn-tncn-2027",
    title:
      "Luật 33/2026/QH16: Sửa đổi Luật Thuế TNDN, TNCN và thuế sử dụng đất phi nông nghiệp từ 01/01/2027",
    excerpt:
      "Ngày 20/11/2026, Quốc hội khóa XVI thông qua Luật số 33/2026/QH16, bổ sung nhiều ưu đãi thuế: miễn thuế TNDN 3 năm cho doanh nghiệp nhỏ và vừa, nâng ngưỡng doanh thu được chọn phương pháp tính thuế lên 10 tỷ đồng, đánh thuế đất bỏ hoang 0,2% từ 01/7/2027. Luật có hiệu lực từ 01/01/2027.",
    content:
      "Ngày 20/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Luật số 33/2026/QH16 sửa đổi, bổ sung một số điều của Luật Thuế thu nhập doanh nghiệp (TNDN), Luật Thuế sử dụng đất phi nông nghiệp và Luật Thuế thu nhập cá nhân (TNCN). Luật có hiệu lực thi hành từ ngày 01/01/2027, trong đó một số quy định về thuế sử dụng đất phi nông nghiệp có mốc hiệu lực riêng (áp dụng từ ngày 01/7/2027 và từ ngày 01/01/2028 đối với nội dung liên quan đến bảng giá đất).\n\n![Cây non mọc lên từ những đồng tiền xu, minh họa chính sách thuế hỗ trợ doanh nghiệp phát triển](/kien-thuc/luat-33-2026-sua-doi-thue-tndn-tncn-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\nVề thuế thu nhập doanh nghiệp:\n\n- Bổ sung miễn thuế TNDN trong 03 năm kể từ khi được cấp Giấy chứng nhận đăng ký doanh nghiệp lần đầu đối với doanh nghiệp nhỏ và vừa.\n- Nâng ngưỡng doanh thu năm được áp dụng phương pháp tính thuế theo tỷ lệ trên doanh thu từ 3 tỷ đồng lên 10 tỷ đồng; Chính phủ có thể điều chỉnh mức này.\n- Cho phép tính vào chi phí được trừ các khoản doanh nghiệp lớn chi cho doanh nghiệp nhỏ và vừa trong chuỗi giá trị, như chi phí đào tạo, tư vấn kỹ thuật, cải tiến sản phẩm, chuyển giao công nghệ.\n- Miễn thuế đối với tổ chức khoa học và công nghệ công lập, cơ sở giáo dục công lập và cơ sở giáo dục tư thục hoạt động không vì lợi nhuận (theo quy định của Chính phủ).\n- Doanh nghiệp sử dụng nhiều lao động là người khuyết tật, người dân tộc thiểu số được giảm thuế TNDN tương ứng khoản chi thêm cho các lao động này.\n- Miễn thuế thu nhập doanh nghiệp đối với phần thu nhập từ cung cấp suất ăn cho cơ sở giáo dục, cơ sở khám bệnh, chữa bệnh (khoản 5a Điều 15 Luật Thuế thu nhập doanh nghiệp, được bổ sung).\n\nVề thuế thu nhập cá nhân:\n\n- Nâng ngưỡng doanh thu năm để hộ kinh doanh, cá nhân kinh doanh được lựa chọn phương pháp nộp thuế (theo thu nhập hoặc theo tỷ lệ trên doanh thu) từ 3 tỷ đồng lên 10 tỷ đồng.\n- Miễn thuế đối với thu nhập của cá nhân cư trú từ hoạt động cung cấp suất ăn cho cơ sở giáo dục, cơ sở khám bệnh, chữa bệnh.\n\nVề thuế sử dụng đất phi nông nghiệp:\n\n- Đất sử dụng không đúng mục đích tiếp tục chịu thuế suất 0,15%. Đất bỏ hoang được tách thành trường hợp riêng, chịu thuế suất 0,2%.\n- Áp dụng thuế suất 0,2% đối với đất bỏ hoang và không áp dụng hạn mức; đất của dự án đầu tư được phê duyệt phân kỳ theo tiến độ đăng ký áp dụng thuế suất 0,03%.\n- Chuyển sang xác định giá tính thuế theo bảng giá đất với chu kỳ 3 năm thay cho chu kỳ 5 năm trước đây.\n\nCác mốc áp dụng cần lưu ý (Điều 4 Luật 33/2026/QH16):\n\n- Từ 01/01/2027: Luật có hiệu lực, trừ các quy định có mốc riêng dưới đây.\n- Từ kỳ tính thuế năm 2027: quy định cho doanh nghiệp có doanh thu năm không quá 10 tỷ đồng và cá nhân kinh doanh có doanh thu năm đến 10 tỷ đồng, thuộc diện nộp thuế, được lựa chọn cách tính thuế.\n- Từ 01/7/2027: quy định về diện tích đất tính thuế và các mức thuế suất đất phi nông nghiệp nêu trên, gồm mức 0,2% đối với đất bỏ hoang.\n- Từ 01/01/2028: quy định về giá đất tính thuế theo bảng giá đất, ổn định theo chu kỳ 03 năm. Năm 2027 áp dụng bảng giá đất theo chu kỳ ổn định trước liền kề.\n\n## Đối tượng & phạm vi áp dụng\n\n- Doanh nghiệp, hợp tác xã, tổ chức có thu nhập chịu thuế TNDN, đặc biệt là doanh nghiệp nhỏ và vừa mới thành lập; hộ kinh doanh và cá nhân kinh doanh thuộc diện nộp thuế TNCN.\n- Tổ chức, cá nhân có quyền sử dụng đất phi nông nghiệp thuộc đối tượng chịu thuế.\n- Các nội dung ưu đãi (miễn, giảm thuế) áp dụng theo điều kiện cụ thể của từng nhóm đối tượng và sẽ được Chính phủ quy định chi tiết; người nộp thuế cần theo dõi nghị định, thông tư hướng dẫn để xác định đúng điều kiện được hưởng.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nhỏ và vừa, hộ kinh doanh và cá nhân kinh doanh nên rà soát lại tình trạng đăng ký, doanh thu dự kiến và phương pháp tính thuế để chuẩn bị áp dụng chính sách mới từ kỳ tính thuế năm 2027, tránh bỏ sót quyền được miễn, giảm thuế. Tổ chức, cá nhân đang sử dụng đất phi nông nghiệp cần lưu ý quy định mới về đất bỏ hoang và cách xác định giá tính thuế. NTVLaw hỗ trợ khách hàng đánh giá điều kiện ưu đãi, phương án kê khai và xử lý vướng mắc với cơ quan thuế. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-22",
    image: "/kien-thuc/luat-33-2026-sua-doi-thue-tndn-tncn-2027.jpg",
  },
  {
    id: "35",
    slug: "luat-dau-thau-2026-diem-moi",
    title:
      "Luật Đấu thầu 2026 (Luật 60/2026/QH16): Những điểm mới có hiệu lực từ 01/3/2027",
    excerpt:
      "Luật Đấu thầu số 60/2026/QH16 được Quốc hội khóa XVI thông qua tại Kỳ họp thứ 2, gồm 08 chương, 59 điều, có hiệu lực từ ngày 01/3/2027. Luật bổ sung hình thức đàm phán cạnh tranh, đặt hàng, mở rộng chỉ định thầu và siết điều kiện với nhà thầu nước ngoài.",
    content:
      "Luật Đấu thầu số 60/2026/QH16 được Quốc hội khóa XVI thông qua tại Kỳ họp thứ 2, thay thế Luật Đấu thầu năm 2023 (Luật số 22/2023/QH15). Luật gồm 08 chương, 59 điều và có hiệu lực thi hành từ ngày 01/3/2027; riêng khoản 4 Điều 35 có hiệu lực từ ngày 01/7/2027. Trong giai đoạn chuyển tiếp từ ngày 01/3/2027 đến trước ngày 01/7/2027, việc lựa chọn nhà đầu tư thực hiện dự án đầu tư kinh doanh vẫn áp dụng theo Luật số 22/2023/QH15 và văn bản hướng dẫn.\n\n![Toàn cảnh một công trường xây dựng với đội ngũ kỹ sư, minh họa hoạt động đấu thầu dự án](/kien-thuc/luat-dau-thau-2026-diem-moi-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Bổ sung hình thức lựa chọn nhà thầu mới: đàm phán cạnh tranh (áp dụng khi phạm vi, yêu cầu kỹ thuật, công nghệ hoặc giá gói thầu chưa được xác định đầy đủ) và đặt hàng.\n- Mở rộng các trường hợp chỉ định thầu, đồng thời quy định chặt hơn về điều kiện, giới hạn áp dụng; Chính phủ quy định chi tiết từng trường hợp.\n- Tăng quyền tự chủ cho một số cơ quan nhà nước, doanh nghiệp nhà nước trong lựa chọn nhà thầu đối với một số gói thầu đặc thù.\n- Siết quy định đối với nhà thầu nước ngoài: khi tham dự thầu quốc tế, nhà thầu nước ngoài phải liên danh với nhà thầu trong nước và sử dụng nhà thầu phụ trong nước, trừ trường hợp Chính phủ có quy định khác (trước đây chỉ cần đáp ứng một trong hai điều kiện).\n- Mở rộng đối tượng được hưởng ưu đãi trong đấu thầu, bổ sung doanh nghiệp khoa học và công nghệ, doanh nghiệp công nghệ cao, trung tâm đổi mới sáng tạo và nhà thầu sử dụng nhiều lao động là người khuyết tật, người cao tuổi, người dân tộc thiểu số, phụ nữ.\n- Nhà thầu chính chịu trách nhiệm về chất lượng, tiến độ, kết quả thực hiện gói thầu, kể cả phần công việc do nhà thầu phụ thực hiện; đồng thời tăng trách nhiệm của người đứng đầu và chủ đầu tư trong quyết định hình thức lựa chọn nhà thầu và xác định giá gói thầu.\n\n## Đối tượng & phạm vi áp dụng\n\n- Các cơ quan, tổ chức, cá nhân tham gia hoạt động đấu thầu sử dụng vốn ngân sách nhà nước và các nguồn vốn thuộc phạm vi điều chỉnh của Luật.\n- Chủ đầu tư, bên mời thầu, nhà thầu, nhà đầu tư, trong đó có cả nhà thầu nước ngoài tham dự thầu tại Việt Nam.\n- Doanh nghiệp nhà nước và một số đơn vị được giao quyền tự chủ trong lựa chọn nhà thầu đối với gói thầu đặc thù.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp và nhà thầu nên sớm cập nhật các thay đổi của Luật Đấu thầu 2026, đặc biệt là các hình thức lựa chọn nhà thầu mới, điều kiện chỉ định thầu và yêu cầu đối với nhà thầu nước ngoài, để điều chỉnh chiến lược tham gia đấu thầu và rà soát quy trình nội bộ. Chủ đầu tư cần lưu ý trách nhiệm được tăng cường khi quyết định hình thức lựa chọn nhà thầu và xác định giá gói thầu. NTVLaw hỗ trợ tư vấn pháp lý về hồ sơ dự thầu, điều kiện ưu đãi, xử lý kiến nghị và tranh chấp trong đấu thầu. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-22",
    image: "/kien-thuc/luat-dau-thau-2026-diem-moi.jpg",
  },
  {
    id: "32",
    slug: "nghi-quyet-63-2026-xoa-no-le-phi-mon-bai-tien-cham-nop",
    title:
      "Nghị quyết 63/2026/QH16: Xóa nợ lệ phí môn bài và tiền chậm nộp cho người nộp thuế",
    excerpt:
      "Ngày 21/11/2026, Quốc hội khóa XVI thông qua Nghị quyết 63/2026/QH16, cho phép xử lý xóa nợ lệ phí môn bài và tiền chậm nộp đối với người nộp thuế đã ngừng hoạt động hoặc không hoạt động tại địa chỉ đã đăng ký; áp dụng đến hết ngày 30/6/2028.",
    content:
      "Ngày 21/11/2026, tại Kỳ họp thứ 2, Quốc hội khóa XVI đã thông qua Nghị quyết số 63/2026/QH16 về xử lý một số khoản nợ lệ phí môn bài và tiền chậm nộp nhằm tháo gỡ khó khăn cho người nộp thuế. Nghị quyết có hiệu lực thi hành kể từ ngày thông qua (21/11/2026) đến hết ngày 30/6/2028.\n\n![Cửa hàng nhỏ đã đóng cửa, ngừng hoạt động kinh doanh](/kien-thuc/nghi-quyet-63-2026-xoa-no-le-phi-mon-bai-tien-cham-nop-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\n- Xóa khoản tiền lệ phí môn bài còn nợ và tiền chậm nộp phát sinh từ khoản lệ phí môn bài này đối với nhóm người nộp thuế thuộc diện áp dụng.\n- Người nộp thuế thuộc diện áp dụng mà trước đây thuộc đối tượng phải nộp lệ phí môn bài nhưng chưa kê khai, chưa nộp thì không phải kê khai, không phải nộp và không bị tính tiền chậm nộp đối với khoản này.\n- Đối với việc xóa tiền chậm nộp, người nộp thuế phải nộp đủ tiền nợ gốc và tiền phạt vi phạm hành chính (nếu có); nộp hồ sơ hợp lệ đề nghị khôi phục hoặc chấm dứt hiệu lực mã số thuế và được cơ quan thuế chấp nhận; đồng thời không thuộc các trường hợp loại trừ như trốn thuế, gian lận thuế hoặc sử dụng hóa đơn, chứng từ không hợp pháp.\n- Người nộp thuế không phải lập hồ sơ đề nghị xóa nợ; cơ quan thuế chủ động rà soát, xử lý dựa trên dữ liệu của hệ thống thông tin quản lý thuế.\n\n## Đối tượng & phạm vi áp dụng\n\n- Chính sách áp dụng cho người nộp thuế đã ngừng hoạt động nhưng chưa hoàn thành thủ tục chấm dứt hiệu lực mã số thuế, hoặc không còn hoạt động tại địa chỉ đã đăng ký; tình trạng được cơ quan thuế xác định đến hết ngày 23/10/2026.\n- Nghị quyết giúp xử lý dứt điểm các khoản nợ lệ phí môn bài tồn đọng kéo dài, tạo điều kiện cho hộ kinh doanh, cá nhân và doanh nghiệp thực hiện thủ tục khôi phục hoạt động hoặc đóng mã số thuế.\n- Lưu ý về thời hạn: để được xóa tiền chậm nộp, hồ sơ khôi phục hoặc chấm dứt hiệu lực mã số thuế và việc thanh toán nợ gốc cần được hoàn tất trong thời hạn Nghị quyết có hiệu lực, tức đến hết ngày 30/6/2028.\n\n## Khuyến nghị từ NTVLaw\n\nNgười nộp thuế đang ở tình trạng ngừng hoạt động hoặc không hoạt động tại địa chỉ đã đăng ký nên chủ động rà soát tình trạng mã số thuế và các khoản nợ để tận dụng chính sách trong thời hạn áp dụng. NTVLaw hỗ trợ cá nhân, hộ kinh doanh và doanh nghiệp kiểm tra nghĩa vụ thuế, chuẩn bị hồ sơ khôi phục hoặc chấm dứt hiệu lực mã số thuế đúng quy định. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-22",
    image: "/kien-thuc/nghi-quyet-63-2026-xoa-no-le-phi-mon-bai-tien-cham-nop.jpg",
  },
  {
    id: "33",
    slug: "luong-toi-thieu-vung-2027-nghi-dinh-399-2026",
    title:
      "Lương tối thiểu vùng năm 2027: Vùng I tăng lên 5.700.000 đồng/tháng theo Nghị định 399/2026/NĐ-CP",
    excerpt:
      "Từ ngày 01/01/2027, Nghị định 399/2026/NĐ-CP nâng lương tối thiểu vùng: Vùng I lên 5.700.000 đồng/tháng, Vùng II 5.080.000, Vùng III 4.450.000, Vùng IV 4.040.000 đồng/tháng, tăng thêm từ 310.000 đến 390.000 đồng so với trước.",
    content:
      "Ngày 02/11/2026, Chính phủ ban hành Nghị định số 399/2026/NĐ-CP quy định mức lương tối thiểu đối với người lao động làm việc theo hợp đồng lao động, có hiệu lực thi hành từ ngày 01/01/2027 và thay thế Nghị định số 293/2025/NĐ-CP. Theo đó, mức lương tối thiểu tháng và mức lương tối thiểu giờ ở cả bốn vùng đều được điều chỉnh tăng.\n\n![Đếm tiền mặt bên máy tính và sổ sách, minh họa bảng lương](/kien-thuc/luong-toi-thieu-vung-2027-nghi-dinh-399-2026-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\nMức lương tối thiểu áp dụng từ ngày 01/01/2027 như sau:\n\n- Vùng I: 5.700.000 đồng/tháng; lương tối thiểu giờ 27.400 đồng/giờ.\n- Vùng II: 5.080.000 đồng/tháng; lương tối thiểu giờ 24.400 đồng/giờ.\n- Vùng III: 4.450.000 đồng/tháng; lương tối thiểu giờ 21.400 đồng/giờ.\n- Vùng IV: 4.040.000 đồng/tháng; lương tối thiểu giờ 19.400 đồng/giờ.\n\nSo với mức cũ, lương tối thiểu tháng tăng thêm từ 310.000 đồng đến 390.000 đồng tùy theo vùng.\n\n## Đối tượng & phạm vi áp dụng\n\n- Áp dụng đối với người lao động làm việc theo hợp đồng lao động theo quy định của Bộ luật Lao động và người sử dụng lao động, bao gồm doanh nghiệp, cơ quan, tổ chức, hợp tác xã, hộ gia đình, cá nhân có thuê mướn, sử dụng lao động.\n- Mức lương tối thiểu tháng là mức thấp nhất làm cơ sở để người sử dụng lao động và người lao động thỏa thuận, trả lương; mức lương tối thiểu giờ áp dụng đối với người lao động hưởng lương theo giờ.\n- Danh mục địa bàn áp dụng theo từng vùng được quy định cụ thể tại phụ lục ban hành kèm theo Nghị định. Doanh nghiệp cần đối chiếu địa bàn nơi hoạt động để xác định đúng vùng áp dụng.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên cập nhật kịp thời mức lương tối thiểu vùng mới vào thang bảng lương, hợp đồng lao động và chính sách tiền lương năm 2027, đặc biệt đối với người lao động đang hưởng mức lương gần sát mức tối thiểu, nhằm tránh rủi ro vi phạm và bị xử phạt hành chính. NTVLaw hỗ trợ doanh nghiệp rà soát hệ thống tiền lương, hợp đồng lao động và nghĩa vụ đóng bảo hiểm xã hội bắt buộc phù hợp với quy định mới. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-22",
    image: "/kien-thuc/luong-toi-thieu-vung-2027-nghi-dinh-399-2026.jpg",
  },
  {
    id: "22",
    slug: "giam-30-phan-tram-thue-tncn-tndn-2026-2027",
    title:
      "Giảm 30% thuế TNCN, TNDN cho doanh thu dưới 10 tỷ đồng: Áp dụng cho kỳ tính thuế 2026 và 2027",
    excerpt:
      "Theo Nghị quyết 43/2026/QH16 và Nghị định 398/2026/NĐ-CP, cá nhân kinh doanh và doanh nghiệp có doanh thu năm không quá 10 tỷ đồng được giảm 30% số thuế thu nhập phải nộp của kỳ tính thuế năm 2026 và 2027.",
    content:
      "Quốc hội và Chính phủ đã ban hành chính sách giảm thuế thu nhập nhằm hỗ trợ cá nhân kinh doanh và doanh nghiệp quy mô nhỏ. Theo đó, số thuế thu nhập cá nhân (TNCN) và thuế thu nhập doanh nghiệp (TNDN) phải nộp được giảm 30% đối với nhóm có doanh thu năm không quá 10 tỷ đồng, áp dụng cho kỳ tính thuế năm 2026 và năm 2027.\n\nCăn cứ pháp lý là Nghị quyết số 43/2026/QH16 của Quốc hội khóa XVI (thông qua tại kỳ họp không thường lệ thứ nhất, có hiệu lực thi hành từ ngày 24/8/2026) và Nghị định số 398/2026/NĐ-CP ngày 29/10/2026 của Chính phủ quy định chi tiết thi hành Nghị quyết, có hiệu lực từ ngày ký ban hành.\n\n![Máy tính, tiền mặt và sổ sách kế toán của doanh nghiệp nhỏ](/kien-thuc/giam-30-phan-tram-thue-tncn-tndn-2026-2027-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n- Giảm 30% số thuế TNCN phải nộp đối với cá nhân cư trú có thu nhập từ hoạt động sản xuất, kinh doanh (bao gồm cả hộ kinh doanh), áp dụng cho mọi phương pháp tính thuế.\n- Giảm 30% số thuế TNDN phải nộp đối với doanh nghiệp, tổ chức được thành lập theo pháp luật Việt Nam có thu nhập từ hoạt động sản xuất, kinh doanh.\n- Mức giảm áp dụng cho số thuế phải nộp của kỳ tính thuế năm 2026 và kỳ tính thuế năm 2027.\n- Đối với doanh nghiệp đang được hưởng ưu đãi thuế TNDN, mức giảm 30% được tính trên số thuế phải nộp sau khi đã trừ phần ưu đãi.\n- Quy định chống lợi dụng: không áp dụng giảm thuế đối với doanh nghiệp hình thành từ việc chia, tách doanh nghiệp sau ngày Nghị quyết có hiệu lực, nếu tổng doanh thu của các doanh nghiệp sau chia, tách trong năm 2026 hoặc năm 2027 vượt quá 10 tỷ đồng.\n\n## Đối tượng & phạm vi áp dụng\nChính sách hướng đến cá nhân cư trú có thu nhập từ kinh doanh, hộ kinh doanh và các doanh nghiệp, hợp tác xã, tổ chức có thu nhập chịu thuế TNDN, với điều kiện doanh thu của năm 2026 và năm 2027 không quá 10 tỷ đồng. Điều kiện về ngưỡng doanh thu được xác định theo từng năm; người nộp thuế cần theo dõi doanh thu thực tế để xác định đúng quyền được giảm và kê khai cho phù hợp. Đây là điều kiện áp dụng có ràng buộc, không phải mức giảm áp dụng cho mọi đối tượng.\n\n## Khuyến nghị từ NTVLaw\nĐể hưởng đúng và đủ mức giảm, cá nhân kinh doanh và doanh nghiệp nên rà soát doanh thu dự kiến năm 2026, 2027, xác định phương pháp tính thuế và cập nhật việc kê khai, quyết toán theo hướng dẫn tại Nghị định 398/2026/NĐ-CP. Riêng doanh nghiệp đang hưởng ưu đãi thuế hoặc có phát sinh chia, tách cần đặc biệt lưu ý thứ tự tính giảm và điều kiện loại trừ để tránh rủi ro kê khai sai, bị truy thu. NTVLaw hỗ trợ doanh nghiệp và cá nhân rà soát điều kiện áp dụng, phương án kê khai và xử lý vướng mắc với cơ quan thuế. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-22",
    image: "/kien-thuc/giam-30-phan-tram-thue-tncn-tndn-2026-2027.jpg",
  },
  {
    id: "21",
    slug: "giam-tru-gia-canh-moi-2026-quyet-toan-tncn",
    title:
      "Giảm trừ gia cảnh mới 15,5 triệu đồng/tháng: Lưu ý khi quyết toán thuế TNCN năm 2026",
    excerpt:
      "Từ kỳ tính thuế năm 2026, giảm trừ gia cảnh cho bản thân tăng lên 15,5 triệu đồng/tháng và 6,2 triệu đồng/tháng cho mỗi người phụ thuộc theo Nghị quyết 110/2025/UBTVQH15.",
    content:
      "Từ kỳ tính thuế năm 2026, mức giảm trừ gia cảnh khi tính thuế thu nhập cá nhân (TNCN) đối với thu nhập từ tiền lương, tiền công được điều chỉnh tăng: 15,5 triệu đồng/tháng cho bản thân người nộp thuế (tương đương 186 triệu đồng/năm) và 6,2 triệu đồng/tháng cho mỗi người phụ thuộc.\n\n![Gia đình tính toán các khoản chi tiêu và thuế thu nhập cá nhân](/kien-thuc/giam-tru-gia-canh-moi-2026-quyet-toan-tncn-mh.jpg =1200x675)\n\n## Mức giảm trừ gia cảnh mới\n- Giảm trừ cho bản thân người nộp thuế: 15,5 triệu đồng/tháng (trước đây là 11 triệu đồng/tháng)\n- Giảm trừ cho mỗi người phụ thuộc: 6,2 triệu đồng/tháng (trước đây là 4,4 triệu đồng/tháng)\n- Công thức giảm trừ: 15,5 triệu + 6,2 triệu × số người phụ thuộc\n\n## Căn cứ pháp lý\nMức giảm trừ mới được điều chỉnh theo Nghị quyết số 110/2025/UBTVQH15 của Ủy ban Thường vụ Quốc hội (thông qua ngày 17/10/2025), áp dụng từ kỳ tính thuế năm 2026, thay cho mức cũ tại Nghị quyết số 954/2020/UBTVQH14. Đây là lần điều chỉnh tăng khoảng 41% so với mức giảm trừ trước đó.\n\n## Lưu ý khi quyết toán thuế TNCN năm 2026\n- Kỳ quyết toán thuế TNCN năm 2026 áp dụng mức giảm trừ gia cảnh mới nêu trên\n- Người nộp thuế cần đăng ký người phụ thuộc đúng thời hạn để được tính giảm trừ\n- Doanh nghiệp chi trả thu nhập cần cập nhật mức giảm trừ khi tạm khấu trừ thuế hằng tháng và khi quyết toán thay cho người lao động\n\n## Khuyến nghị từ NTVLaw\nMức giảm trừ gia cảnh tăng giúp giảm nghĩa vụ thuế cho người nộp thuế, nhưng việc kê khai, đăng ký người phụ thuộc và quyết toán vẫn cần thực hiện đúng quy định để tránh rủi ro bị truy thu, xử phạt. NTVLaw hỗ trợ cá nhân và doanh nghiệp về thủ tục đăng ký người phụ thuộc, quyết toán thuế TNCN và xử lý vướng mắc với cơ quan thuế. Liên hệ hotline 0938 676 864 để được tư vấn.",
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-20",
    image: "/kien-thuc/giam-tru-gia-canh-moi-2026-quyet-toan-tncn.jpg",
  },
  {
    id: "18",
    slug: "nghi-dinh-393-2026-lao-dong-nuoc-ngoai",
    title:
      "Nghị định 393/2026/NĐ-CP về lao động nước ngoài: Những thay đổi doanh nghiệp cần lưu ý",
    excerpt:
      "Từ ngày 05/12/2026, Nghị định 393/2026/NĐ-CP thay thế Nghị định 219/2025/NĐ-CP, điều chỉnh nhiều quy định về giấy phép lao động cho người nước ngoài làm việc tại Việt Nam.",
    content:
      "Ngày 20/10/2026, Chính phủ ban hành Nghị định 393/2026/NĐ-CP quy định về người lao động nước ngoài làm việc tại Việt Nam, có hiệu lực thi hành từ ngày 05/12/2026 và thay thế Nghị định 219/2025/NĐ-CP. Nghị định gồm 05 chương, 37 điều và 04 phụ lục, quy định điều kiện, hồ sơ, trình tự, thủ tục cấp, cấp lại, gia hạn, thu hồi giấy phép lao động và giấy xác nhận không thuộc diện cấp giấy phép lao động.\n\n![Nhóm nhân viên đa quốc gia làm việc trong văn phòng](/kien-thuc/nghi-dinh-393-2026-lao-dong-nuoc-ngoai-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\nMở rộng các trường hợp miễn giấy phép lao động: Điều 8 của Nghị định liệt kê 18 trường hợp người lao động nước ngoài không thuộc diện cấp giấy phép lao động, tăng so với 15 trường hợp trước đây theo Nghị định 219/2025/NĐ-CP.\n\nĐiều chỉnh tiêu chí xác định chuyên gia: khoản 3 Điều 4 mở rộng tiêu chí xác định chuyên gia; lao động kỹ thuật không còn được xếp vào diện này. Giấy phép lao động đã cấp cho lao động kỹ thuật theo hình thức di chuyển trong nội bộ doanh nghiệp vẫn tiếp tục được sử dụng cho đến khi hết thời hạn.\n\nĐơn giản hóa hồ sơ gia hạn: giấy khám sức khỏe không còn là thành phần bắt buộc trong hồ sơ gia hạn giấy phép lao động hoặc gia hạn giấy xác nhận không thuộc diện cấp giấy phép lao động. Nghị định cũng bãi bỏ yêu cầu phải có điều ước quốc tế hoặc thỏa thuận công nhận lẫn nhau đối với giấy khám sức khỏe được cấp ở nước ngoài.\n\nSiết quy định cho thuê lại lao động: người sử dụng lao động phải tuyển dụng người lao động nước ngoài nhằm đáp ứng nhu cầu sử dụng trực tiếp của mình và không được cho thuê lại người lao động nước ngoài.\n\n## Đối tượng & phạm vi áp dụng\n\nNghị định tác động trực tiếp đến các doanh nghiệp, tổ chức có sử dụng lao động là người nước ngoài, nhà đầu tư nước ngoài, cũng như chính người lao động nước ngoài đang hoặc dự kiến làm việc tại Việt Nam. Doanh nghiệp cần rà soát lại quy trình tuyển dụng, hồ sơ xin cấp và gia hạn giấy phép lao động để phù hợp với quy định mới có hiệu lực từ ngày 05/12/2026.\n\n## Khuyến nghị từ NTVLaw\n\nDoanh nghiệp nên chủ động đối chiếu toàn văn Nghị định 393/2026/NĐ-CP với thực tế sử dụng lao động nước ngoài của mình, đặc biệt là việc phân loại chuyên gia, lao động kỹ thuật và các trường hợp được miễn giấy phép. Để được tư vấn cụ thể về hồ sơ, thủ tục và rủi ro pháp lý khi sử dụng lao động nước ngoài, Quý khách hàng vui lòng liên hệ NTVLaw qua hotline 0938 676 864.",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-19",
    image: "/kien-thuc/nghi-dinh-393-2026-lao-dong-nuoc-ngoai.jpg",
  },
  {
    id: "19",
    slug: "luat-dat-dai-sua-doi-2026-diem-moi",
    title:
      "Luật Đất đai (sửa đổi) 2026: Những điểm mới về cấp Giấy chứng nhận từ 01/7/2027",
    excerpt:
      "Luật Đất đai (sửa đổi) đã được Quốc hội khóa XVI thông qua, có hiệu lực từ 01/7/2027 với nhiều thay đổi quan trọng về sổ đỏ điện tử và điều kiện cấp Giấy chứng nhận.",
    content:
      "Luật Đất đai (sửa đổi) đã được Quốc hội khóa XVI thông qua, thay thế Luật Đất đai năm 2024. Theo thông tin từ cơ quan soạn thảo, Luật gồm 13 chương, 112 điều và có hiệu lực thi hành từ ngày 01/7/2027. Đây là văn bản có tác động sâu rộng tới quyền của người sử dụng đất, doanh nghiệp bất động sản và công tác quản lý đất đai.\n\n![Ruộng bậc thang Việt Nam nhìn từ trên cao](/kien-thuc/luat-dat-dai-sua-doi-2026-diem-moi-mh.jpg =1200x675)\n\n## Nội dung mới đáng chú ý\n\nCông nhận giá trị pháp lý của sổ đỏ điện tử: từ ngày 01/7/2027, Giấy chứng nhận quyền sử dụng đất, quyền sở hữu tài sản gắn liền với đất được cấp dưới hai hình thức là bản điện tử và bản giấy, theo mẫu thống nhất trên phạm vi cả nước. Sổ đỏ điện tử có giá trị pháp lý như bản giấy.\n\nMở rộng trường hợp được xem xét cấp Giấy chứng nhận: hộ gia đình, cá nhân đang sử dụng đất không có giấy tờ nhưng đã sử dụng ổn định trước ngày 01/7/2014 có thể được xem xét cấp Giấy chứng nhận nếu đáp ứng các điều kiện luật định và không thuộc trường hợp bị loại trừ.\n\nGhi nợ tiền sử dụng đất: cá nhân, hộ gia đình khi được cấp Giấy chứng nhận lần đầu được ghi nợ tiền sử dụng đất nếu có nhu cầu.\n\nVề bảng giá đất: bảng giá đất và hệ số điều chỉnh giá đất theo quy định mới dự kiến được ban hành để áp dụng từ ngày 01/01/2028.\n\n## Đối tượng & phạm vi áp dụng\n\nNhững thay đổi này liên quan trực tiếp tới người dân có nhu cầu cấp, cấp đổi Giấy chứng nhận; hộ gia đình, cá nhân đang sử dụng đất chưa có giấy tờ; cũng như doanh nghiệp hoạt động trong lĩnh vực bất động sản, đầu tư dự án có sử dụng đất. Các chủ thể cần theo dõi lộ trình có hiệu lực và các văn bản hướng dẫn đi kèm.\n\n## Khuyến nghị từ NTVLaw\n\nNgười sử dụng đất và doanh nghiệp nên rà soát hiện trạng pháp lý của thửa đất, hồ sơ, giấy tờ để chuẩn bị cho giai đoạn áp dụng quy định mới từ ngày 01/7/2027. Do nhiều nội dung sẽ được cụ thể hóa bằng nghị định, thông tư hướng dẫn, việc cập nhật kịp thời là cần thiết để bảo vệ quyền lợi. Để được tư vấn về cấp Giấy chứng nhận, tranh chấp đất đai hoặc thủ tục dự án, Quý khách hàng vui lòng liên hệ NTVLaw qua hotline 0938 676 864.",
    category: "dat-dai",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-19",
    image: "/kien-thuc/luat-dat-dai-sua-doi-2026-diem-moi.jpg",
  },
  {
    id: "1",
    slug: "diem-moi-luat-doanh-nghiep",
    title: "Những điểm cần lưu ý khi thành lập doanh nghiệp năm 2026",
    excerpt:
      "Tổng hợp các quy định mới nhất về trình tự, thủ tục thành lập doanh nghiệp mà nhà đầu tư cần nắm rõ.",
    content: `Thành lập doanh nghiệp là bước khởi đầu quan trọng, đặt nền móng pháp lý cho toàn bộ hoạt động kinh doanh về sau. Từ ngày 01/7/2025, Luật Doanh nghiệp được sửa đổi, bổ sung và nghị định hướng dẫn mới có hiệu lực đã thay đổi nhiều quy định về hồ sơ, thủ tục và nghĩa vụ của doanh nghiệp. Bài viết tổng hợp những nội dung nhà đầu tư cần nắm rõ để khởi nghiệp đúng luật, tránh sai sót ngay từ đầu.

![Nhóm cộng sự khởi nghiệp làm việc cùng nhau khi thành lập doanh nghiệp](/kien-thuc/diem-moi-luat-doanh-nghiep-mh.jpg =1200x675)

## Các loại hình doanh nghiệp phổ biến

Nhà đầu tư cần cân nhắc kỹ loại hình phù hợp với quy mô, số lượng thành viên và mức độ chịu trách nhiệm:

- Công ty TNHH một thành viên: do một cá nhân hoặc một tổ chức làm chủ sở hữu, chịu trách nhiệm hữu hạn trong phạm vi vốn điều lệ, không được phát hành cổ phần.
- Công ty TNHH hai thành viên trở lên: có từ 2 đến 50 thành viên, chịu trách nhiệm theo phần vốn góp, không được phát hành cổ phần.
- Công ty cổ phần: tối thiểu 3 cổ đông và không giới hạn số lượng tối đa, vốn chia thành cổ phần, được phát hành cổ phần, trái phiếu và có thể niêm yết.
- Doanh nghiệp tư nhân: do một cá nhân làm chủ, chịu trách nhiệm vô hạn bằng toàn bộ tài sản của mình, không có tư cách pháp nhân.
- Công ty hợp danh: có ít nhất 2 thành viên hợp danh chịu trách nhiệm vô hạn, có thể có thêm thành viên góp vốn chịu trách nhiệm hữu hạn.

## Hồ sơ đăng ký thành lập

Tùy loại hình, hồ sơ cơ bản bao gồm:

- Giấy đề nghị đăng ký doanh nghiệp theo mẫu;
- Điều lệ công ty (trừ doanh nghiệp tư nhân);
- Danh sách thành viên (đối với công ty TNHH hai thành viên trở lên) hoặc danh sách cổ đông sáng lập và cổ đông là nhà đầu tư nước ngoài (đối với công ty cổ phần);
- Bản sao giấy tờ pháp lý của cá nhân (căn cước công dân, hộ chiếu) và của tổ chức góp vốn;
- Danh sách chủ sở hữu hưởng lợi của doanh nghiệp (nội dung mới áp dụng từ ngày 01/7/2025, trừ một số trường hợp được miễn);
- Giấy chứng nhận đăng ký đầu tư và các giấy tờ liên quan nếu có vốn đầu tư nước ngoài.

## Trình tự, thủ tục và thời gian giải quyết

Hồ sơ được nộp trực tuyến qua Cổng thông tin quốc gia về đăng ký doanh nghiệp. Từ ngày 01/7/2025, việc đăng nhập, xác thực khi đăng ký qua mạng được thực hiện bằng tài khoản định danh điện tử. Cơ quan tiếp nhận hồ sơ là Phòng Đăng ký kinh doanh cấp tỉnh (sau khi hợp nhất bộ máy, thuộc cơ quan tài chính cấp tỉnh).

Trong thời hạn 03 ngày làm việc kể từ ngày nhận hồ sơ hợp lệ, cơ quan đăng ký kinh doanh cấp Giấy chứng nhận đăng ký doanh nghiệp; trường hợp từ chối phải thông báo bằng văn bản và nêu rõ lý do. Hồ sơ nộp qua mạng điện tử được miễn lệ phí đăng ký doanh nghiệp.

## Những việc cần làm sau khi thành lập

- Công bố nội dung đăng ký doanh nghiệp trên Cổng thông tin quốc gia trong thời hạn 30 ngày;
- Khắc con dấu: doanh nghiệp tự quyết định loại, số lượng, hình thức và nội dung dấu, không còn phải thông báo mẫu dấu với cơ quan đăng ký kinh doanh;
- Góp đủ vốn điều lệ đã cam kết trong thời hạn 90 ngày kể từ ngày được cấp Giấy chứng nhận đăng ký doanh nghiệp; nếu không góp đủ phải đăng ký điều chỉnh vốn điều lệ;
- Mua chữ ký số, đăng ký sử dụng hóa đơn điện tử với cơ quan thuế, kê khai thuế ban đầu và treo biển hiệu tại trụ sở;
- Mở tài khoản ngân hàng của doanh nghiệp.

Một điểm mới quan trọng: từ ngày 01/01/2026, doanh nghiệp không còn phải nộp lệ phí môn bài theo Nghị quyết số 198/2025/QH15 của Quốc hội về một số cơ chế, chính sách đặc biệt phát triển kinh tế tư nhân.

## Những sai sót thường gặp cần tránh

- Đặt tên doanh nghiệp trùng hoặc gây nhầm lẫn với doanh nghiệp đã đăng ký trên phạm vi toàn quốc;
- Kinh doanh ngành, nghề có điều kiện mà chưa đáp ứng điều kiện (vốn pháp định, chứng chỉ hành nghề, giấy phép con);
- Đặt trụ sở tại căn hộ chung cư, nhà tập thể dùng để ở (không được phép làm trụ sở kinh doanh);
- Kê khai vốn điều lệ không trung thực; kê khai khống vốn điều lệ là hành vi bị nghiêm cấm;
- Bỏ sót nghĩa vụ kê khai thông tin chủ sở hữu hưởng lợi của doanh nghiệp theo quy định mới.

## Căn cứ pháp lý

Luật Doanh nghiệp năm 2020 (Luật số 59/2020/QH14), được sửa đổi, bổ sung bởi Luật số 03/2022/QH15 và Luật số 76/2025/QH15 (có hiệu lực từ ngày 01/7/2025); Nghị định số 168/2025/NĐ-CP về đăng ký doanh nghiệp (có hiệu lực từ ngày 01/7/2025) cùng các thông tư hướng dẫn; Nghị quyết số 198/2025/QH15 của Quốc hội (về việc chấm dứt thu, nộp lệ phí môn bài từ ngày 01/01/2026).

## Khuyến nghị từ NTVLaw

Việc lựa chọn đúng loại hình, chuẩn bị hồ sơ đầy đủ và tuân thủ các nghĩa vụ sau thành lập giúp doanh nghiệp vận hành ổn định, hạn chế rủi ro bị xử phạt. NTVLaw hỗ trợ trọn gói từ tư vấn loại hình, soạn thảo hồ sơ, đại diện nộp và nhận kết quả đến hướng dẫn tuân thủ sau thành lập. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-08-20",
    image: "/kien-thuc/diem-moi-luat-doanh-nghiep.jpg",
  },
  {
    id: "2",
    slug: "quy-dinh-hop-dong-lao-dong",
    title: "5 điều khoản không thể thiếu trong hợp đồng lao động",
    excerpt:
      "Hợp đồng lao động cần đảm bảo những nội dung nào để bảo vệ quyền lợi của cả người lao động và doanh nghiệp?",
    content: `Hợp đồng lao động là cơ sở pháp lý quan trọng nhất ràng buộc quyền và nghĩa vụ giữa người lao động và người sử dụng lao động. Một hợp đồng thiếu nội dung bắt buộc, ký sai loại hoặc giao kết không đúng hình thức có thể khiến doanh nghiệp bị xử phạt và mất lợi thế khi xảy ra tranh chấp. Bài viết điểm lại những điều khoản không thể thiếu và các quy định mà cả hai bên cần nắm rõ khi giao kết hợp đồng lao động.

![Trao bút ký kết hợp đồng lao động](/kien-thuc/quy-dinh-hop-dong-lao-dong-mh.jpg =1200x675)

## Năm nhóm điều khoản không thể thiếu

Theo Điều 21 Bộ luật Lao động năm 2019, hợp đồng lao động phải có đầy đủ các nội dung chủ yếu. Trong đó, năm nhóm điều khoản sau là quan trọng nhất và thường phát sinh tranh chấp nếu thỏa thuận không rõ ràng:

- Công việc và địa điểm làm việc: mô tả rõ công việc phải làm và nơi làm việc, tránh ghi chung chung dẫn đến tranh chấp khi điều chuyển.
- Thời hạn của hợp đồng: xác định rõ loại hợp đồng và thời điểm bắt đầu, kết thúc.
- Mức lương, hình thức trả lương, thời hạn trả lương, phụ cấp lương và các khoản bổ sung khác.
- Thời giờ làm việc, thời giờ nghỉ ngơi.
- Bảo hiểm xã hội, bảo hiểm y tế và bảo hiểm thất nghiệp.

Ngoài năm nhóm trên, hợp đồng còn phải thể hiện thông tin các bên, chế độ nâng bậc, nâng lương, trang bị bảo hộ lao động và chế độ đào tạo, bồi dưỡng nâng cao trình độ, kỹ năng nghề.

## Các loại hợp đồng và quy tắc ký lại

Bộ luật Lao động năm 2019 chỉ quy định hai loại hợp đồng (Điều 20): hợp đồng không xác định thời hạn và hợp đồng xác định thời hạn (tối đa 36 tháng). Khi hợp đồng xác định thời hạn hết hạn mà người lao động vẫn tiếp tục làm việc, trong thời hạn 30 ngày hai bên phải ký hợp đồng mới; quá thời hạn này mà không ký thì hợp đồng đương nhiên trở thành hợp đồng không xác định thời hạn. Hợp đồng xác định thời hạn chỉ được ký thêm tối đa 01 lần, sau đó nếu người lao động tiếp tục làm việc thì phải ký hợp đồng không xác định thời hạn (trừ một số trường hợp đặc biệt luật định).

## Hình thức giao kết

Hợp đồng lao động được giao kết bằng văn bản, lập thành hai bản. Hợp đồng giao kết qua phương tiện điện tử dưới hình thức thông điệp dữ liệu có giá trị như hợp đồng bằng văn bản. Chỉ được giao kết bằng lời nói đối với hợp đồng có thời hạn dưới 01 tháng, trừ một số trường hợp bắt buộc phải bằng văn bản (lao động chưa đủ 15 tuổi, lao động giúp việc gia đình, nhóm lao động ủy quyền giao kết).

## Quy định về thử việc

Hai bên có thể thỏa thuận thử việc, chỉ được thử việc 01 lần cho một công việc, với thời gian tối đa tùy vị trí (không quá 180 ngày với người quản lý doanh nghiệp; 60 ngày với trình độ từ cao đẳng trở lên; 30 ngày với trình độ trung cấp; 06 ngày làm việc với công việc khác). Tiền lương thử việc do hai bên thỏa thuận nhưng ít nhất bằng 85% mức lương của công việc đó. Không áp dụng thử việc đối với hợp đồng có thời hạn dưới 01 tháng.

## Những thỏa thuận cần tránh

Khi giao kết, thực hiện hợp đồng, người sử dụng lao động không được (Điều 17): giữ bản chính giấy tờ tùy thân, văn bằng, chứng chỉ của người lao động; buộc người lao động đặt cọc tiền hoặc tài sản; buộc người lao động thực hiện hợp đồng để trả nợ. Vi phạm các quy định về giao kết hợp đồng có thể bị xử phạt vi phạm hành chính, với mức phạt đối với doanh nghiệp gấp đôi mức áp dụng cho cá nhân.

## Căn cứ pháp lý

Bộ luật Lao động năm 2019 (Luật số 45/2019/QH14, có hiệu lực từ ngày 01/01/2021); Nghị định số 145/2020/NĐ-CP và Thông tư số 10/2020/TT-BLĐTBXH hướng dẫn thi hành; Nghị định số 283/2026/NĐ-CP về xử phạt vi phạm hành chính trong lĩnh vực lao động (có hiệu lực từ ngày 10/9/2026, thay thế Nghị định số 12/2022/NĐ-CP).

## Khuyến nghị từ NTVLaw

Một hợp đồng lao động chặt chẽ, đúng loại và đủ nội dung giúp doanh nghiệp quản trị nhân sự an toàn và bảo vệ quyền lợi của người lao động. NTVLaw hỗ trợ xây dựng, rà soát hệ thống hợp đồng lao động, nội quy, quy chế và tư vấn xử lý tranh chấp lao động. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-08-12",
    image: "/kien-thuc/hop-dong-lao-dong-dieu-khoan.jpg",
  },
  {
    id: "3",
    slug: "thu-tuc-ly-hon-thuan-tinh",
    title: "Hướng dẫn thủ tục ly hôn thuận tình mới nhất",
    excerpt: "Quy trình, hồ sơ và thời gian giải quyết ly hôn thuận tình tại Tòa án.",
    content: `Ly hôn thuận tình là trường hợp cả hai vợ chồng cùng tự nguyện chấm dứt hôn nhân và đã thỏa thuận được về con cái, tài sản. So với ly hôn đơn phương, thủ tục thuận tình thường nhanh gọn hơn vì được giải quyết theo thủ tục việc dân sự. Từ ngày 01/7/2025, cùng với việc tổ chức lại hệ thống Tòa án, nơi nộp đơn ly hôn cũng thay đổi. Bài viết hướng dẫn điều kiện, hồ sơ, trình tự và những lưu ý mới nhất.

![Người cầm đơn ly hôn tại bàn làm việc](/kien-thuc/thu-tuc-ly-hon-thuan-tinh-mh.jpg =1200x675)

## Điều kiện công nhận thuận tình ly hôn

Theo Điều 55 Luật Hôn nhân và gia đình năm 2014, Tòa án công nhận thuận tình ly hôn khi có đủ các điều kiện:

- Hai bên thật sự tự nguyện ly hôn;
- Đã thỏa thuận được về việc chia tài sản (hoặc không yêu cầu Tòa án chia tài sản);
- Đã thỏa thuận được về việc trông nom, nuôi dưỡng, chăm sóc, giáo dục con trên cơ sở bảo đảm quyền lợi chính đáng của vợ và con.

Nếu hai bên không thỏa thuận được, hoặc có thỏa thuận nhưng không bảo đảm quyền lợi chính đáng của vợ và con, Tòa án sẽ giải quyết theo thủ tục của một vụ án ly hôn.

## Nộp đơn ở Tòa án nào?

Từ ngày 01/7/2025, không còn Tòa án nhân dân cấp huyện; yêu cầu công nhận thuận tình ly hôn thuộc thẩm quyền giải quyết sơ thẩm của Tòa án nhân dân khu vực. Đối với thuận tình ly hôn, hai vợ chồng được thỏa thuận lựa chọn nộp đơn tại Tòa án nhân dân khu vực nơi cư trú hoặc nơi làm việc của một trong hai người. Trường hợp vụ việc có yếu tố nước ngoài, thẩm quyền được xác định theo quy định riêng của Bộ luật Tố tụng dân sự; vì vậy, các bên nên tham khảo ý kiến luật sư để xác định đúng Tòa án có thẩm quyền.

## Hồ sơ cần chuẩn bị

- Đơn yêu cầu công nhận thuận tình ly hôn (có chữ ký của cả hai vợ chồng);
- Giấy chứng nhận đăng ký kết hôn (bản chính);
- Bản sao căn cước công dân/hộ chiếu của vợ và chồng;
- Bản sao giấy khai sinh của con chung (nếu có con);
- Giấy tờ về tài sản nếu có yêu cầu công nhận thỏa thuận chia tài sản chung.

## Trình tự, thủ tục giải quyết

Yêu cầu công nhận thuận tình ly hôn được giải quyết theo thủ tục việc dân sự:

- Nộp đơn và tài liệu kèm theo tại Tòa án nhân dân khu vực có thẩm quyền;
- Tòa án xem xét, thông báo nộp tạm ứng lệ phí và thụ lý việc dân sự;
- Tòa án tiến hành hòa giải (thủ tục bắt buộc) nhằm giúp hai bên đoàn tụ;
- Nếu hòa giải đoàn tụ không thành mà hai bên vẫn tự nguyện ly hôn, đồng thời thỏa thuận về con và tài sản là hợp pháp, bảo đảm quyền lợi của vợ và con, Thẩm phán ra quyết định công nhận thuận tình ly hôn và sự thỏa thuận của các đương sự.

Quyết định công nhận thuận tình ly hôn có hiệu lực pháp luật ngay và không bị kháng cáo, kháng nghị theo thủ tục phúc thẩm.

## Thời gian và lệ phí

Trên thực tế, thủ tục thuận tình ly hôn thường được giải quyết trong khoảng 2–3 tháng kể từ ngày thụ lý, tùy từng trường hợp. Lệ phí sơ thẩm giải quyết việc dân sự về hôn nhân và gia đình là 300.000 đồng theo Nghị quyết số 326/2016/UBTVQH14; nếu có yêu cầu chia tài sản có tranh chấp về giá trị thì phần tài sản được tính án phí theo giá trị tài sản.

## Căn cứ pháp lý

Luật Hôn nhân và gia đình năm 2014 (Luật số 52/2014/QH13, Điều 55); Bộ luật Tố tụng dân sự năm 2015 (Luật số 92/2015/QH13) được sửa đổi, bổ sung bởi Luật số 85/2025/QH15 (có hiệu lực từ ngày 01/7/2025); Nghị quyết số 326/2016/UBTVQH14 về án phí, lệ phí Tòa án.

## Khuyến nghị từ NTVLaw

Dù là thuận tình, việc thỏa thuận về quyền nuôi con, cấp dưỡng và phân chia tài sản vẫn cần được soạn thảo chặt chẽ để tránh tranh chấp về sau. NTVLaw tư vấn kín đáo, hỗ trợ soạn đơn, chuẩn bị hồ sơ và hướng dẫn thủ tục ly hôn thuận tình cũng như đơn phương. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "hon-nhan-gia-dinh",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-07-28",
    image: "/kien-thuc/thu-tuc-ly-hon-thuan-tinh.jpg",
  },
  {
    id: "4",
    slug: "quy-dinh-cap-giay-chung-nhan-quyen-su-dung-dat",
    title: "Điều kiện và hồ sơ cấp Giấy chứng nhận quyền sử dụng đất",
    excerpt: "Những điều kiện cần đáp ứng và hồ sơ cần chuẩn bị khi làm sổ đỏ, sổ hồng.",
    content: `Giấy chứng nhận quyền sử dụng đất, quyền sở hữu tài sản gắn liền với đất (thường gọi là "sổ đỏ", "sổ hồng") là chứng thư pháp lý xác nhận quyền hợp pháp của người sử dụng đất. Luật Đất đai năm 2024 và các nghị định hướng dẫn, cùng việc chuyển sang mô hình chính quyền địa phương hai cấp từ ngày 01/7/2025, đã thay đổi đáng kể về điều kiện, thẩm quyền và thủ tục cấp Giấy chứng nhận lần đầu. Bài viết tổng hợp những nội dung hộ gia đình, cá nhân cần nắm rõ.

![Nhân viên đo đạc, trắc địa đất đai ngoài thực địa](/kien-thuc/quy-dinh-cap-giay-chung-nhan-quyen-su-dung-dat-mh.jpg =1200x675)

## Điều kiện được cấp Giấy chứng nhận lần đầu

Trường hợp có giấy tờ về quyền sử dụng đất (Điều 137 Luật Đất đai 2024): hộ gia đình, cá nhân đang sử dụng đất ổn định và có một trong các loại giấy tờ về quyền sử dụng đất theo quy định thì được cấp Giấy chứng nhận và không phải nộp tiền sử dụng đất (hoặc nộp theo quy định tùy từng trường hợp).

Trường hợp không có giấy tờ nhưng sử dụng đất ổn định (Điều 138): hộ gia đình, cá nhân sử dụng đất trước ngày 01/7/2014, không vi phạm pháp luật về đất đai, không có tranh chấp, phù hợp quy hoạch và được Ủy ban nhân dân cấp xã xác nhận thì được xem xét cấp Giấy chứng nhận. Hạn mức công nhận đất ở và nghĩa vụ tài chính được xác định theo từng mốc thời gian sử dụng đất (trước ngày 18/12/1980; từ 18/12/1980 đến trước 15/10/1993; từ 15/10/1993 đến trước 01/7/2014).

## Hồ sơ đề nghị cấp Giấy chứng nhận

- Đơn đăng ký, cấp Giấy chứng nhận theo mẫu quy định;
- Giấy tờ về quyền sử dụng đất (nếu thuộc trường hợp có giấy tờ) hoặc giấy tờ chứng minh việc sử dụng đất ổn định;
- Chứng từ thực hiện nghĩa vụ tài chính hoặc giấy tờ chứng minh được miễn, giảm (nếu có);
- Giấy tờ liên quan khác tùy từng trường hợp (thừa kế, tặng cho, nhận chuyển quyền...).

## Trình tự, thủ tục và nơi nộp

Hồ sơ được nộp tại Bộ phận Một cửa hoặc Văn phòng đăng ký đất đai (chi nhánh), hoặc qua cổng dịch vụ công. Ủy ban nhân dân cấp xã xác nhận hiện trạng sử dụng đất, tình trạng tranh chấp và sự phù hợp quy hoạch; Văn phòng đăng ký đất đai kiểm tra, xác nhận đủ điều kiện và xác định nghĩa vụ tài chính; người sử dụng đất nhận Giấy chứng nhận sau khi hoàn thành nghĩa vụ tài chính (trừ trường hợp được ghi nợ tiền sử dụng đất).

Một điểm mới quan trọng: từ ngày 01/7/2025, do không còn cấp huyện, thẩm quyền cấp Giấy chứng nhận lần đầu cho cá nhân, cộng đồng dân cư được chuyển về Chủ tịch Ủy ban nhân dân cấp xã; nhiều thủ tục đất đai nay được giải quyết ngay tại cấp xã.

## Nghĩa vụ tài chính khi cấp Giấy chứng nhận

Tùy từng trường hợp, người sử dụng đất có thể phải nộp: tiền sử dụng đất; lệ phí trước bạ; lệ phí cấp Giấy chứng nhận; phí thẩm định hồ sơ và chi phí đo đạc, trích lục bản đồ địa chính. Trường hợp đủ điều kiện, người dân có thể được ghi nợ tiền sử dụng đất khi nhận Giấy chứng nhận.

## Điểm mới đáng chú ý

Giấy chứng nhận được cấp theo mẫu mới thống nhất trên cả nước, có in mã QR để tra cứu thông tin; Giấy chứng nhận đã cấp trước đây vẫn có giá trị pháp lý và không bắt buộc phải đổi sang mẫu mới. Việc số hóa dữ liệu đất đai đang được đẩy mạnh nhằm rút ngắn thời gian và tăng tính minh bạch.

## Căn cứ pháp lý

Luật Đất đai năm 2024 (Luật số 31/2024/QH15, có hiệu lực từ ngày 01/8/2024); Nghị định số 101/2024/NĐ-CP về đăng ký, cấp Giấy chứng nhận quyền sử dụng đất; Nghị định số 151/2025/NĐ-CP về phân định, phân cấp thẩm quyền và Nghị định số 226/2025/NĐ-CP sửa đổi, bổ sung các nghị định hướng dẫn Luật Đất đai.

## Khuyến nghị từ NTVLaw

Việc xác định đúng điều kiện, mốc thời gian sử dụng đất và nghĩa vụ tài chính có ý nghĩa quyết định đến khả năng được cấp Giấy chứng nhận và chi phí phải nộp. NTVLaw hỗ trợ kiểm tra pháp lý thửa đất, chuẩn bị hồ sơ, đại diện thực hiện thủ tục và giải quyết tranh chấp đất đai. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "dat-dai",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-07-15",
    image: "/kien-thuc/quy-dinh-cap-giay-chung-nhan-quyen-su-dung-dat.jpg",
  },
  {
    id: "5",
    slug: "dang-ky-bao-ho-nhan-hieu",
    title: "Quy trình đăng ký bảo hộ nhãn hiệu cho doanh nghiệp",
    excerpt: "Các bước cần thực hiện để bảo hộ thương hiệu, tránh bị xâm phạm quyền sở hữu trí tuệ.",
    content: `Nhãn hiệu là tài sản trí tuệ gắn liền với uy tín và giá trị thương hiệu của doanh nghiệp. Đăng ký bảo hộ nhãn hiệu giúp doanh nghiệp độc quyền sử dụng và có cơ sở pháp lý để xử lý hành vi xâm phạm. Bài viết trình bày quy trình đăng ký, hồ sơ và những lưu ý quan trọng theo quy định hiện hành.

![Không gian cửa hàng trưng bày sản phẩm mang thương hiệu](/kien-thuc/dang-ky-bao-ho-nhan-hieu-mh.jpg =1200x675)

## Điều kiện bảo hộ nhãn hiệu

Theo các Điều 72, 73, 74 Luật Sở hữu trí tuệ, nhãn hiệu được bảo hộ khi đáp ứng điều kiện:

- Là dấu hiệu nhìn thấy được dưới dạng chữ cái, từ ngữ, hình vẽ, hình ảnh, hình ba chiều hoặc sự kết hợp, thể hiện bằng một hoặc nhiều màu sắc, hoặc là dấu hiệu âm thanh thể hiện được dưới dạng đồ họa;
- Có khả năng phân biệt hàng hóa, dịch vụ của chủ sở hữu với hàng hóa, dịch vụ của chủ thể khác;
- Không thuộc các dấu hiệu bị loại trừ (trùng hoặc tương tự gây nhầm lẫn với quốc kỳ, quốc huy, biểu tượng cơ quan nhà nước, nhãn hiệu nổi tiếng, chỉ dẫn địa lý đang được bảo hộ...).

## Quy trình đăng ký nhãn hiệu

- Tra cứu khả năng bảo hộ (không bắt buộc nhưng rất nên thực hiện) để đánh giá nguy cơ trùng, tương tự với nhãn hiệu đã có;
- Phân nhóm hàng hóa, dịch vụ theo Bảng phân loại Nice; phí, lệ phí tính theo số nhóm;
- Nộp đơn tại Cục Sở hữu trí tuệ (thuộc Bộ Khoa học và Công nghệ) và được ghi nhận ngày nộp đơn;
- Thẩm định hình thức: trong thời hạn 01 tháng kể từ ngày nộp đơn;
- Công bố đơn: trong thời hạn 02 tháng kể từ ngày đơn được chấp nhận hợp lệ;
- Thẩm định nội dung: không quá 09 tháng kể từ ngày công bố đơn;
- Cấp Giấy chứng nhận đăng ký nhãn hiệu nếu đáp ứng điều kiện và người nộp đơn nộp đủ phí, lệ phí.

## Hồ sơ đăng ký

- Tờ khai đăng ký nhãn hiệu theo mẫu;
- Mẫu nhãn hiệu (nêu rõ màu sắc nếu đăng ký nhãn hiệu màu);
- Danh mục hàng hóa, dịch vụ mang nhãn hiệu, phân nhóm theo Bảng phân loại Nice;
- Chứng từ nộp phí, lệ phí;
- Giấy ủy quyền (nếu nộp đơn thông qua tổ chức đại diện sở hữu công nghiệp);
- Tài liệu chứng minh quyền ưu tiên hoặc quy chế sử dụng (đối với nhãn hiệu tập thể, nhãn hiệu chứng nhận), nếu có.

## Hiệu lực văn bằng và nguyên tắc nộp đơn đầu tiên

Giấy chứng nhận đăng ký nhãn hiệu có hiệu lực từ ngày cấp đến hết 10 năm kể từ ngày nộp đơn và được gia hạn nhiều lần liên tiếp, mỗi lần 10 năm. Pháp luật Việt Nam áp dụng nguyên tắc nộp đơn đầu tiên: khi nhiều đơn đăng ký cho nhãn hiệu trùng hoặc tương tự dùng cho hàng hóa, dịch vụ trùng hoặc tương tự, văn bằng chỉ cấp cho đơn có ngày nộp đơn hoặc ngày ưu tiên sớm nhất. Vì vậy, doanh nghiệp nên đăng ký càng sớm càng tốt; việc sử dụng trước nhưng nộp đơn muộn vẫn có thể bị mất quyền vào tay người nộp đơn trước.

## Căn cứ pháp lý

Luật Sở hữu trí tuệ năm 2005 (Luật số 50/2005/QH11), được sửa đổi, bổ sung nhiều lần, gần nhất bởi Luật số 07/2022/QH15 và Luật số 131/2025/QH15 (có hiệu lực từ ngày 01/4/2026); Nghị định số 65/2023/NĐ-CP về sở hữu công nghiệp và các văn bản sửa đổi, hướng dẫn thi hành.

## Khuyến nghị từ NTVLaw

Một chiến lược bảo hộ nhãn hiệu bài bản, bắt đầu từ việc tra cứu và đăng ký sớm, giúp doanh nghiệp bảo vệ thương hiệu và phòng ngừa tranh chấp. NTVLaw hỗ trợ tra cứu, phân nhóm, soạn và theo dõi đơn đăng ký, cũng như xử lý hành vi xâm phạm nhãn hiệu. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-06-30",
    image: "/kien-thuc/dang-ky-bao-ho-nhan-hieu.jpg",
  },
  {
    id: "6",
    slug: "trach-nhiem-hinh-su-phap-nhan",
    title: "Trách nhiệm hình sự của pháp nhân thương mại: Những điều cần biết",
    excerpt: "Doanh nghiệp có thể phải chịu trách nhiệm hình sự trong những trường hợp nào?",
    content: `Từ Bộ luật Hình sự năm 2015, pháp nhân thương mại (doanh nghiệp, tổ chức kinh tế có mục tiêu lợi nhuận) có thể bị truy cứu trách nhiệm hình sự, không chỉ dừng ở xử phạt hành chính. Đây là chế định quan trọng mà người quản lý doanh nghiệp cần hiểu rõ để chủ động phòng ngừa rủi ro. Bài viết phân tích điều kiện, phạm vi chịu trách nhiệm hình sự, các hình phạt và khuyến nghị phòng ngừa cho doanh nghiệp.

![Hàng cột lớn của tòa án, biểu tượng hoạt động tư pháp](/kien-thuc/trach-nhiem-hinh-su-phap-nhan-mh.jpg =1200x675)

## Điều kiện chịu trách nhiệm hình sự của pháp nhân thương mại

Theo Điều 75 Bộ luật Hình sự, pháp nhân thương mại chỉ phải chịu trách nhiệm hình sự khi có đủ bốn điều kiện:

- Hành vi phạm tội được thực hiện nhân danh pháp nhân thương mại;
- Hành vi phạm tội được thực hiện vì lợi ích của pháp nhân thương mại;
- Hành vi phạm tội được thực hiện có sự chỉ đạo, điều hành hoặc chấp thuận của pháp nhân thương mại;
- Chưa hết thời hiệu truy cứu trách nhiệm hình sự.

Một nguyên tắc quan trọng: việc pháp nhân thương mại chịu trách nhiệm hình sự không loại trừ trách nhiệm hình sự của cá nhân trực tiếp thực hiện hành vi phạm tội.

## Phạm vi chịu trách nhiệm hình sự

Pháp nhân thương mại không chịu trách nhiệm hình sự về mọi tội phạm, mà chỉ về các tội được liệt kê giới hạn tại Điều 76 Bộ luật Hình sự (gồm 33 tội danh), tập trung vào ba nhóm:

- Các tội xâm phạm trật tự quản lý kinh tế: buôn lậu; vận chuyển trái phép hàng hóa, tiền tệ qua biên giới; sản xuất, buôn bán hàng giả; trốn thuế; thao túng thị trường chứng khoán...;
- Các tội phạm về môi trường: gây ô nhiễm môi trường; vi phạm quy định về quản lý chất thải nguy hại; hủy hoại nguồn lợi thủy sản, rừng...;
- Một số tội xâm phạm an toàn công cộng, trật tự công cộng: tài trợ khủng bố; rửa tiền.

## Các hình phạt áp dụng đối với pháp nhân thương mại

Mỗi tội phạm, pháp nhân thương mại chỉ bị áp dụng một hình phạt chính và có thể kèm một hoặc một số hình phạt bổ sung:

- Hình phạt chính: phạt tiền; đình chỉ hoạt động có thời hạn (từ 06 tháng đến 03 năm); đình chỉ hoạt động vĩnh viễn (áp dụng khi gây thiệt hại nghiêm trọng hoặc pháp nhân được thành lập chỉ để phạm tội);
- Hình phạt bổ sung: cấm kinh doanh, cấm hoạt động trong một số lĩnh vực nhất định; cấm huy động vốn; phạt tiền (khi không áp dụng là hình phạt chính);
- Ngoài ra, pháp nhân có thể bị áp dụng các biện pháp tư pháp như buộc khôi phục lại tình trạng ban đầu, buộc thực hiện biện pháp khắc phục, ngăn chặn hậu quả (đặc biệt với các tội về môi trường).

## Khuyến nghị phòng ngừa rủi ro cho doanh nghiệp

- Xây dựng chương trình tuân thủ (compliance) nội bộ bằng văn bản về thuế, hải quan, chứng khoán, môi trường và phòng, chống rửa tiền;
- Thiết lập cơ chế kiểm soát nội bộ, phân quyền và lưu vết quyết định rõ ràng;
- Tuân thủ nghiêm các lĩnh vực rủi ro cao thuộc phạm vi Điều 76 (nghĩa vụ thuế, xuất nhập khẩu, hàng hóa, công bố thông tin chứng khoán, bảo vệ môi trường);
- Đào tạo pháp luật định kỳ cho cán bộ quản lý và các bộ phận nghiệp vụ; khi có dấu hiệu vi phạm, chủ động khắc phục hậu quả và tham vấn luật sư kịp thời.

## Căn cứ pháp lý

Bộ luật Hình sự năm 2015 (Luật số 100/2015/QH13), được sửa đổi, bổ sung bởi Luật số 12/2017/QH14 và Luật số 86/2025/QH15 (có hiệu lực từ ngày 01/7/2025); các điều từ Điều 75 đến Điều 82 về trách nhiệm hình sự của pháp nhân thương mại.

## Khuyến nghị từ NTVLaw

Phòng ngừa rủi ro hình sự cho pháp nhân đòi hỏi doanh nghiệp xây dựng hệ thống tuân thủ ngay từ khi chưa phát sinh vấn đề. NTVLaw tư vấn xây dựng chương trình tuân thủ, rà soát rủi ro pháp lý và bào chữa, bảo vệ quyền lợi cho doanh nghiệp, cá nhân trong các vụ án hình sự. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "hinh-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-06-18",
    image: "/kien-thuc/trach-nhiem-hinh-su-phap-nhan.jpg",
  },
  {
    id: "7",
    slug: "quy-dinh-moi-ve-ma-so-thue-2026",
    title: "Từ 1/7/2026: Quy định mới về mã số thuế người dân, doanh nghiệp cần biết",
    excerpt:
      "Thông tư 90/2026/TT-BTC thay thế Thông tư 86/2024/TT-BTC từ 1/7/2026, tổ chức lại toàn bộ cơ chế đăng ký thuế theo mô hình hai cấp và số hóa toàn trình.",
    content: `Thông tư 90/2026/TT-BTC chính thức thay thế Thông tư 86/2024/TT-BTC kể từ ngày 1/7/2026, thiết lập lại toàn bộ cơ chế quản lý về đăng ký thuế theo mô hình chính quyền hai cấp và nền hành chính số. Từ thẩm quyền tiếp nhận hồ sơ, việc cấp mã số thuế, đến các quy định về tạm ngừng hoạt động – tất cả đều có những thay đổi quan trọng, đòi hỏi sự tuân thủ nghiêm ngặt để tránh rủi ro pháp lý và gián đoạn hoạt động kinh doanh.

Ngày 30/6/2026, Bộ Tài chính ban hành Thông tư số 90/2026/TT-BTC quy định về đăng ký thuế, hướng dẫn chi tiết Luật Quản lý thuế số 108/2025/QH15 và Nghị định 252/2026/NĐ-CP. Văn bản có hiệu lực từ 1/7/2026 và thay thế hoàn toàn Thông tư 86/2024/TT-BTC.

Có thể xem đây là khung pháp lý nền tảng cho mọi thủ tục liên quan đến mã số thuế – từ khâu cấp mới (đăng ký lần đầu), thay đổi thông tin, tạm ngừng, cho đến khi chấm dứt hiệu lực và khôi phục. Mọi cá nhân có thu nhập và tổ chức, doanh nghiệp đều thuộc đối tượng điều chỉnh của văn bản này.

![Người dân đeo thẻ định danh, thao tác thủ tục trên điện thoại](/kien-thuc/quy-dinh-moi-ve-ma-so-thue-2026-mh.jpg =1200x675)

## Vì sao lần này khác? Ba trục thay đổi lớn

Trục 1 – Cơ quan thuế "hai cấp" thay cho cấp chi cục cũ: điểm thay đổi đáng chú ý nhất là thẩm quyền tiếp nhận hồ sơ. Phù hợp với chủ trương sáp nhập và tinh gọn bộ máy hành chính (loại bỏ hoàn toàn cấp quản lý tương đương cấp huyện), hệ thống cơ quan thuế được tổ chức lại theo mô hình hai cấp: Thuế tỉnh, thành phố (quản lý tổ chức, doanh nghiệp, đơn vị quy mô lớn) và Thuế cơ sở (quản lý hộ kinh doanh, cá nhân, tổ chức nhỏ tại địa bàn). Người nộp thuế cần xác định chính xác cơ quan quản lý trực tiếp để tránh nộp sai thẩm quyền, làm kéo dài thời gian giải quyết thủ tục.

Trục 2 – Số hóa gần như toàn trình: kết quả đăng ký thuế được cấp bản điện tử có ký số, gửi qua Cổng Dịch vụ công quốc gia, Ứng dụng định danh quốc gia (VNeID) hoặc Hệ thống thông tin quản lý thuế, và có giá trị pháp lý như bản giấy. Thời hạn xử lý phổ biến là 3 ngày làm việc. Thông tư còn thiết lập cơ chế đối chiếu tự động với Cơ sở dữ liệu quốc gia về dân cư và một "quy trình dự phòng" bằng bản giấy khi hệ thống gặp sự cố.

Trục 3 – Mã số thuế gắn với "định danh" và tăng cường quản lý rủi ro: nguyên tắc "mỗi tổ chức một mã số thuế duy nhất suốt đời hoạt động; mỗi cá nhân một mã số thuế duy nhất suốt đời" được củng cố. Song song, cơ quan thuế được trao công cụ mạnh: chủ động chuyển trạng thái mã số thuế sang diện "chờ xác minh" rồi "không hoạt động tại địa chỉ đã đăng ký" dựa trên đánh giá rủi ro – kể cả ngay từ khâu đăng ký lần đầu hoặc đăng ký hóa đơn điện tử.

## Cấu trúc mã số thuế: phân loại 10 và 13 số

Thông tư phân định rõ cấu trúc mã số thuế do cơ quan thuế cấp: 10 chữ số cho đơn vị độc lập, cá nhân nước ngoài, người Việt Nam ở nước ngoài chưa có số định danh; 13 chữ số (có dấu gạch ngang) cho đơn vị phụ thuộc và một số nhóm nộp thay.

Một điểm đáng chú ý là việc quy định chi tiết về "mã số thuế nộp thay" – được cấp riêng cho bên khấu trừ, nộp thay thuế của cá nhân/tổ chức khác (ví dụ: sàn thương mại điện tử, bên Việt Nam ký hợp đồng với nhà thầu nước ngoài, tổ chức ủy nhiệm thu…).

Lưu ý quan trọng: khi mã số thuế chính của người nộp thuế thay đổi trạng thái (tạm ngừng, chấm dứt, khôi phục), mã số thuế nộp thay và các mã 13 số đi kèm sẽ tự động cập nhật trạng thái tương ứng. Đối với các đơn vị chủ quản, việc thiếu sót trong cập nhật, xử lý trạng thái mã số thuế của đơn vị phụ thuộc có thể dẫn đến ách tắc toàn bộ thủ tục hành chính của đơn vị chính.

## Điểm mới cần ghi nhớ so với Thông tư 86/2024

So với trước 1/7/2026, Thông tư 90/2026 thay đổi 5 điểm nổi bật: về đầu mối cơ quan thuế, trước đây là Cục Thuế/Chi cục Thuế thì nay là Thuế tỉnh, thành phố và Thuế cơ sở; về hộ kinh doanh, cá nhân kinh doanh, trước đây quy định nằm chung thì nay có hẳn một chương riêng (Chương III); về sàn thương mại điện tử trong nước, trước đây chưa có mã số nộp thay riêng thì nay được cấp mã số nộp thay để khấu trừ, nộp thay; về thuế tối thiểu toàn cầu, trước đây chưa quy định thì nay có mã số 10 số riêng để kê khai bổ sung; và về sự cố hệ thống, trước đây chưa có quy trình chuẩn thì nay đã có quy trình dự phòng bằng bản giấy.

## Nguồn tham khảo

Thông tư 90/2026/TT-BTC của Bộ Tài chính quy định về đăng ký thuế (hiệu lực 1/7/2026, thay thế Thông tư 86/2024/TT-BTC); Luật Quản lý thuế số 108/2025/QH15; Nghị định 252/2026/NĐ-CP.`,
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-08-25",
    image: "/thue/thue.jpg",
  },
  {
    id: "8",
    slug: "xu-ly-ma-so-thue-khi-sap-nhap-doanh-nghiep",
    title: "Sáp nhập, đổi loại hình, chuyển trụ sở: Doanh nghiệp xử lý mã số thuế thế nào?",
    excerpt:
      "Hướng dẫn nguyên tắc giữ, cấp mới hay chấm dứt mã số thuế khi doanh nghiệp tái cấu trúc theo Thông tư 90/2026/TT-BTC.",
    content: `Với doanh nghiệp và tổ chức, Thông tư 90/2026/TT-BTC vẽ lại toàn bộ chuỗi thủ tục mã số thuế: giữ nguyên khi nào, cấp mới khi nào, chấm dứt khi nào. Một quyết định tái cấu trúc sai bước có thể khiến mã số thuế bị treo, kéo theo hóa đơn và nghĩa vụ thuế đình trệ.

Chương II của Thông tư dành riêng cho tổ chức đăng ký thuế – từ doanh nghiệp, hợp tác xã, đến chi nhánh, văn phòng đại diện và các tổ chức kinh tế đăng ký trực tiếp với cơ quan thuế. Dưới đây là những tình huống doanh nghiệp gặp thường xuyên nhất.

![Ký kết hồ sơ trong cuộc họp doanh nghiệp](/kien-thuc/xu-ly-ma-so-thue-khi-sap-nhap-doanh-nghiep-mh.jpg =1200x675)

## Đăng ký lần đầu: một cửa liên thông vẫn là "đường chính"

Doanh nghiệp, hợp tác xã, đơn vị phụ thuộc đăng ký thuế cùng lúc với đăng ký kinh doanh theo cơ chế một cửa liên thông – nộp tại cơ quan đăng ký kinh doanh, không phải làm thủ tục riêng với cơ quan thuế. Chỉ những tổ chức thuộc diện đăng ký trực tiếp (tổ chức kinh tế chuyên ngành, đơn vị sự nghiệp có kinh doanh, tổ chức khác…) mới nộp hồ sơ tại Thuế tỉnh, thành phố nơi đặt trụ sở, kèm Tờ khai mẫu 01-ĐKT và các bảng kê tương ứng. Kết quả trả trong 3 ngày làm việc.

## Chuyển trụ sở khác tỉnh: đúng trình tự "đi trước, đến sau"

Đây là nơi nhiều doanh nghiệp vấp. Khi thay đổi địa chỉ làm thay đổi cơ quan thuế quản lý, trình tự bắt buộc là: nộp hồ sơ tại cơ quan thuế nơi chuyển đi trước, chờ Thông báo chuyển địa điểm (mẫu 09-MST), rồi mới đăng ký thay đổi với cơ quan đăng ký kinh doanh và nộp hồ sơ tại nơi chuyển đến trong 10 ngày làm việc.

Rủi ro bị treo mã số thuế: nếu đã hoàn tất thủ tục tại nơi chuyển đi nhưng không nộp hồ sơ ở nơi chuyển đến và cũng không hủy chuyển địa điểm, cơ quan thuế sẽ xác minh thực tế. Kết quả "không hoạt động tại địa chỉ" sẽ đẩy mã số thuế sang trạng thái 06 – đồng nghĩa hóa đơn và nhiều giao dịch bị đình trệ.

## Tổ chức lại doanh nghiệp: nhớ nguyên tắc "giữ – cấp mới – chấm dứt"

Thông tư phân định rất rõ số phận mã số thuế trong từng hình thức tái cấu trúc (Điều 19): khi chia, bên bị chia chấm dứt mã số thuế và các đơn vị mới được cấp mã mới; khi tách, bên bị tách giữ nguyên mã số thuế còn đơn vị được tách nhận mã mới; khi sáp nhập, bên nhận giữ nguyên mã số, không phát sinh đơn vị mới, còn bên bị sáp nhập chấm dứt; khi hợp nhất, các bên bị hợp nhất chấm dứt và tổ chức sau hợp nhất được cấp mã mới; riêng chuyển đổi loại hình doanh nghiệp chỉ cần thông báo thay đổi thông tin trong 10 ngày làm việc, giữ nguyên mã số thuế. Với các trường hợp chuyển đổi mô hình (đơn vị phụ thuộc ↔ đơn vị độc lập, hoặc chuyển sang chủ quản khác), nguyên tắc là cấp mã mới cho đơn vị sau chuyển đổi và chấm dứt mã cũ.

## Trước khi "khai tử" mã số thuế: hoàn thành nghĩa vụ

Doanh nghiệp muốn giải thể, chấm dứt hoạt động chi nhánh phải hoàn tất ba nhóm nghĩa vụ trước: hóa đơn, hồ sơ khai thuế và tiền thuế (xử lý cả số nộp thừa, số thuế giá trị gia tăng chưa khấu trừ). Đơn vị chủ quản chỉ chấm dứt được mã số thuế sau khi toàn bộ đơn vị phụ thuộc đã chấm dứt xong. Trường hợp đơn vị phụ thuộc không đủ khả năng hoàn thành nghĩa vụ, đơn vị chủ quản có thể cam kết kế thừa bằng văn bản điện tử.

Mốc 180 ngày cần lưu tâm: sau khi cơ quan thuế xác nhận doanh nghiệp đã hoàn thành nghĩa vụ để giải thể, nếu quá 180 ngày mà cơ quan đăng ký kinh doanh chưa ghi nhận giải thể, cơ quan thuế có quyền đề nghị cập nhật tình trạng "đã giải thể" làm cơ sở chấm dứt mã số thuế. Đừng để hồ sơ dở dang giữa hai cơ quan.

## Khôi phục mã số thuế: cửa vẫn mở, nhưng có điều kiện

Doanh nghiệp bị thông báo "không hoạt động tại địa chỉ" nhưng chưa bị thu hồi giấy phép và chưa chấm dứt mã số thuế vẫn có thể nộp văn bản đề nghị khôi phục (mẫu 25/ĐKT). Điều kiện tiên quyết: hoàn thành nghĩa vụ khai thuế, nộp thuế, hóa đơn còn thiếu và chấp hành xử phạt. Cơ quan thuế sẽ xác minh thực tế tại trụ sở trước khi khôi phục; nếu quá 30 ngày không hoàn thành nghĩa vụ mà không giải trình được, hồ sơ bị từ chối.

## Nguồn tham khảo

Thông tư 90/2026/TT-BTC của Bộ Tài chính, Chương II (Điều 19 và các điều liên quan) quy định về đăng ký thuế đối với tổ chức.`,
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-08-26",
    image: "/kien-thuc/ma-so-thue-sap-nhap-doanh-nghiep.jpg",
  },
  {
    id: "9",
    slug: "ho-kinh-doanh-ma-so-thue-bi-khoa",
    title: "Hộ kinh doanh: Vì sao mã số thuế có thể bị khóa dù vẫn đang buôn bán bình thường?",
    excerpt:
      "Thông tư 90/2026/TT-BTC dành hẳn một chương cho hộ kinh doanh, đơn giản hóa thủ tục nhưng siết chặt cơ chế xác minh 'không hoạt động tại địa chỉ'.",
    content: `Lần đầu tiên hộ kinh doanh và cá nhân kinh doanh có một chương riêng trong quy định về đăng ký thuế. Thông tư 90/2026/TT-BTC vừa đơn giản hóa thủ tục cho nhóm này, vừa siết chặt cơ chế "không hoạt động tại địa chỉ" – nơi rủi ro bị khóa mã số thuế rình rập nhiều nhất.

Chương III của Thông tư 90/2026 dành trọn cho hộ kinh doanh, hộ gia đình và cá nhân kinh doanh. Đây là tín hiệu cho thấy nhóm đối tượng này được quản lý ngày càng bài bản, đặc biệt trong bối cảnh chuyển đổi cách tính thuế và số hóa mạnh mẽ.

![Kệ hàng hóa trong cửa hàng tạp hóa nhỏ](/kien-thuc/ho-kinh-doanh-ma-so-thue-bi-khoa-mh.jpg =1200x675)

## Đăng ký lần đầu: nộp ở đâu?

Hộ kinh doanh đăng ký cùng đăng ký kinh doanh thì theo cơ chế một cửa liên thông. Hộ gia đình, cá nhân kinh doanh không thuộc diện đăng ký kinh doanh nộp hồ sơ (Tờ khai mẫu 03-ĐKT hoặc hồ sơ khai thuế tích hợp) tại Thuế cơ sở theo thứ tự ưu tiên: nơi đặt trụ sở/địa điểm kinh doanh chính; nếu không có địa điểm cố định thì nơi cư trú của cá nhân, hộ; nếu là cho thuê bất động sản thì nơi có bất động sản (nhiều nơi thì chọn một). Nếu hồ sơ đầy đủ và thông tin khớp Cơ sở dữ liệu quốc gia về dân cư, cơ quan thuế cấp Giấy chứng nhận đăng ký thuế trong 3 ngày làm việc.

Thông tin lệch = hồ sơ dừng: nếu thông tin cá nhân không khớp với dữ liệu dân cư, hồ sơ sẽ bị yêu cầu bổ sung. Quá 10 ngày làm việc không điều chỉnh, mã số thuế bị đưa về trạng thái "chờ cập nhật thông tin số định danh cá nhân". Kiểm tra kỹ họ tên, số định danh, ngày sinh trước khi nộp.

## Điểm nóng: "không hoạt động tại địa chỉ đã đăng ký"

Đây là rủi ro lớn nhất với hộ kinh doanh. Cơ quan thuế có thể chuyển mã số thuế sang trạng thái 09 "chờ xác minh" khi rơi vào các dấu hiệu như: không nộp hồ sơ khai thuế dù đã nhắc lần 2; thư của cơ quan thuế bị bưu điện trả lại vì "không có người nhận"; bị phân loại rủi ro cao khi đăng ký hóa đơn điện tử…

Trong 5 ngày làm việc, nếu hộ vẫn không nộp hồ sơ hoặc không giải trình được, cơ quan thuế phối hợp chính quyền cấp xã/công an xác minh thực tế. Kết quả "không hoạt động" sẽ đẩy mã số thuế sang trạng thái 06 và bị công khai trên hệ thống – ảnh hưởng trực tiếp đến việc xuất hóa đơn và uy tín kinh doanh.

Việc phải làm ngay nếu bị chuyển trạng thái: ngay khi nhận được thông báo (qua tài khoản thuế điện tử, email, EtaxMobile hoặc VNeID), hãy nộp hồ sơ khai thuế còn thiếu hoặc đến cơ quan thuế giải trình trước khi cơ quan thuế đi xác minh. Giải trình được chấp thuận thì trạng thái được khôi phục lại ngay – rẻ và nhanh hơn nhiều so với thủ tục khôi phục sau khi đã bị khóa.

## Chấm dứt hoạt động: chủ hộ không mất mã số thuế cá nhân

Khi hộ kinh doanh chấm dứt hoạt động, chuyển lên doanh nghiệp, hoặc bị thu hồi giấy chứng nhận, mã số thuế dùng cho hoạt động kinh doanh sẽ bị chấm dứt. Nhưng có một điểm nhân văn cần nhớ: khi mã số thuế kinh doanh của hộ bị chấm dứt, mã số thuế cá nhân của chủ hộ không bị chấm dứt và vẫn tiếp tục dùng cho các nghĩa vụ thuế khác của cá nhân đó (thuế thu nhập cá nhân, giảm trừ gia cảnh…).

Trước khi nộp hồ sơ chấm dứt tại cơ quan đăng ký kinh doanh, hộ phải đến cơ quan thuế hoàn thành nghĩa vụ hóa đơn, khai thuế, nộp thuế (Điều 28). Riêng hộ chuyển lên doanh nghiệp nhỏ và vừa có thể để doanh nghiệp mới cam kết kế thừa nghĩa vụ thuế.

## Khôi phục mã số thuế

Hộ bị thông báo không hoạt động nhưng chưa bị thu hồi giấy chứng nhận và chưa chấm dứt mã số thuế vẫn được nộp văn bản đề nghị khôi phục (mẫu 25/ĐKT) – với điều kiện hoàn thành nghĩa vụ thuế, hóa đơn còn thiếu. Trường hợp cá nhân bị chấm dứt mã số thuế do bị tuyên bố mất tích/đã chết, nếu sau đó Tòa án hủy quyết định, cơ quan thuế khôi phục mã số thuế trong 3 ngày làm việc.

## Nguồn tham khảo

Thông tư 90/2026/TT-BTC của Bộ Tài chính, Chương III quy định về đăng ký thuế đối với hộ kinh doanh, hộ gia đình và cá nhân kinh doanh.`,
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-08-27",
    image: "/kien-thuc/ho-kinh-doanh-ma-so-thue.jpg",
  },
  {
    id: "10",
    slug: "ma-so-thue-nop-thay-tmdt-xuyen-bien-gioi",
    title: "Sàn thương mại điện tử, nhà cung cấp nước ngoài và 'mã số thuế nộp thay'",
    excerpt:
      "Thông tư 90/2026/TT-BTC lần đầu thiết lập cơ chế mã số thuế riêng cho nền kinh tế số: sàn TMĐT khấu trừ nộp thay, nhà cung cấp nước ngoài và thuế tối thiểu toàn cầu.",
    content: `Thông tư 90/2026/TT-BTC lần đầu đưa vào một hệ thống mã số thuế dành riêng cho nền kinh tế số: chủ sàn thương mại điện tử khấu trừ nộp thay, nhà cung cấp nước ngoài, và cả cơ chế đăng ký cho thuế tối thiểu toàn cầu. Đây là phần "mới" nhất và cũng phức tạp nhất của văn bản.

Nếu Chương II và III xử lý các đối tượng truyền thống, thì rải rác trong Thông tư – đặc biệt tại Điều 4, Điều 5 và Điều 7 – là một khung quản lý thuế cho hoạt động số và xuyên biên giới, phản chiếu Luật Quản lý thuế 108/2025 và Nghị định 252/2026.

![Mua sắm trực tuyến với thẻ ngân hàng, laptop và điện thoại](/kien-thuc/ma-so-thue-nop-thay-tmdt-xuyen-bien-gioi-mh.jpg =1200x675)

## Chủ sàn TMĐT trong nước: từ trung gian thành "người nộp thay"

Chủ quản nền tảng thương mại điện tử, nền tảng số có chức năng đặt hàng trực tuyến và thanh toán nay thuộc diện khấu trừ và nộp thay thuế cho nhà cung cấp nước ngoài, hộ và cá nhân kinh doanh hoạt động trên nền tảng. Để làm việc đó, sàn được cấp một mã số thuế nộp thay (10 chữ số) riêng, nộp hồ sơ tại cơ quan thuế quản lý trực tiếp bằng Tờ khai mẫu 04.1-ĐKT.

## Nhà cung cấp nước ngoài: đăng ký thẳng qua hệ thống

Tổ chức nước ngoài phát sinh doanh thu tại Việt Nam qua nền tảng số đăng ký thuế trực tiếp qua Hệ thống thông tin quản lý thuế (Tờ khai mẫu 01/NCCNN) và được cấp mã số thuế 10 chữ số. Điểm đáng chú ý mang tính giảm gánh nặng: nhà cung cấp nước ngoài không phải đăng ký thuế nếu toàn bộ doanh thu tại Việt Nam đã được bên khác khấu trừ, nộp thay đầy đủ.

Về việc ai được cấp mã số thuế nào trong hoạt động số và xuyên biên giới: chủ sàn thương mại điện tử trong nước được cấp mã số nộp thay 10 số, đăng ký bằng mẫu 04.1-ĐKT tại cơ quan thuế quản lý; nhà cung cấp nước ngoài được cấp mã số 10 số, đăng ký trực tiếp qua Hệ thống (mẫu 01/NCCNN); bên Việt Nam khấu trừ cho nhà thầu nước ngoài được cấp mã số nộp thay 10 số bằng mẫu 04.1-ĐKT kèm bảng kê hợp đồng; từng nhà thầu nước ngoài (nếu cần) được cấp mã 13 số theo mã nộp thay, kê khai trong bảng kê BK04.1-ĐKT; và tổ chức nộp thuế tối thiểu toàn cầu được cấp mã số 10 số riêng theo Nghị định 236/2025/NĐ-CP.

## Thuế tối thiểu toàn cầu bước vào khâu đăng ký thuế

Tổ chức thuộc diện kê khai, nộp thuế thu nhập doanh nghiệp bổ sung theo cơ chế chống xói mòn cơ sở thuế toàn cầu được cấp mã số thuế 10 chữ số riêng để trực tiếp kê khai. Đây là lần đầu nội dung này được nối vào quy trình đăng ký thuế trong nước, áp dụng cho các tập đoàn đa quốc gia thuộc phạm vi Nghị quyết 107/2023/QH15.

Nghĩa vụ dây chuyền của sàn TMĐT: khi trạng thái mã số thuế chính của sàn thay đổi, mọi mã số nộp thay và mã 13 số đi kèm tự động thay đổi theo. Đặc biệt, khi sàn không còn chức năng đặt hàng trực tuyến và thanh toán, mã số thuế phục vụ nộp thay sẽ bị chấm dứt hiệu lực. Doanh nghiệp vận hành nền tảng cần theo dõi sát để không gián đoạn nghĩa vụ khấu trừ đang thực hiện cho hàng nghìn người bán.

## Nguồn tham khảo

Thông tư 90/2026/TT-BTC của Bộ Tài chính (Điều 4, Điều 5, Điều 7); Luật Quản lý thuế số 108/2025/QH15; Nghị định 252/2026/NĐ-CP; Nghị quyết 107/2023/QH15 về thuế tối thiểu toàn cầu; Nghị định 236/2025/NĐ-CP.`,
    category: "thue",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-08-28",
    image: "/kien-thuc/ma-so-thue-tmdt.jpg",
  },
  {
    id: "11",
    slug: "giao-ket-hop-dong-lao-dong-dien-tu",
    title: "Giao kết hợp đồng lao động và hợp đồng lao động điện tử: Những điều doanh nghiệp phải làm đúng",
    excerpt:
      "Hợp đồng ký sai loại, thiếu nội dung hay giao kết không đúng hình thức khiến doanh nghiệp mất lợi thế khi tranh chấp và có thể bị xử phạt — kể cả khi giao kết qua phương tiện điện tử.",
    content:
      "Dù hai bên đặt tên hợp đồng khác đi (hợp đồng dịch vụ, cộng tác viên, khoán việc...), nếu nội dung thể hiện việc làm có trả công và có sự quản lý, điều hành, giám sát thì vẫn được coi là hợp đồng lao động, doanh nghiệp không thể né tránh nghĩa vụ bảo hiểm, trợ cấp bằng cách đổi tên hợp đồng; pháp luật cũng chỉ cho phép 2 loại hợp đồng là không xác định thời hạn và xác định thời hạn tối đa 36 tháng, hợp đồng xác định thời hạn chỉ được ký thêm tối đa 1 lần, quá 30 ngày kể từ khi hết hạn mà không ký hợp đồng mới thì đương nhiên trở thành không xác định thời hạn, và phụ lục hợp đồng không được dùng để sửa thời hạn. Hợp đồng phải giao kết trước khi người lao động vào làm việc, có đủ nội dung chủ yếu về công việc, tiền lương, bảo hiểm theo quy định, có thể giao kết bằng văn bản, lời nói (dưới 1 tháng) hoặc qua phương tiện điện tử — hợp đồng điện tử có giá trị như văn bản nếu bảo đảm dữ liệu toàn vẹn, chữ ký điện tử hợp lệ (ưu tiên chữ ký số) và lưu trữ, kết xuất được khi cơ quan có thẩm quyền yêu cầu. Doanh nghiệp bị nghiêm cấm giữ giấy tờ tùy thân, văn bằng hoặc buộc người lao động đặt cọc tiền, tài sản; về thử việc, chỉ được thử 1 lần cho một công việc, thời hạn tối đa từ 6 đến 180 ngày tùy vị trí, lương thử việc ít nhất 85% lương chính thức. Theo Nghị định 283/2026/NĐ-CP (hiệu lực từ 10/9/2026, thay Nghị định 12/2022/NĐ-CP), giao kết hợp đồng sai loại hoặc thiếu nội dung bị phạt 2-25 triệu đồng, giữ giấy tờ hoặc buộc đặt cọc bị phạt 20-25 triệu đồng, vi phạm về thử việc bị phạt 0,5-5 triệu đồng — mức phạt đối với doanh nghiệp gấp đôi mức cá nhân, kèm theo buộc khắc phục hậu quả thường lớn hơn cả tiền phạt.\n\n![Trao đổi và ký kết hợp đồng lao động tại văn phòng](/kien-thuc/giao-ket-hop-dong-lao-dong-dien-tu-mh.jpg =1200x675)",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-09-01",
    image: "/kien-thuc/hop-dong-lao-dong-dien-tu.jpg",
  },
  {
    id: "12",
    slug: "xu-ly-ky-luat-lao-dong-dung-quy-dinh",
    title: "Xử lý kỷ luật lao động đúng quy định: Trình tự, thủ tục và những sai lầm khiến doanh nghiệp thua kiện",
    excerpt:
      "Phần lớn quyết định kỷ luật, sa thải bị tòa tuyên trái pháp luật không phải vì thiếu lý do chính đáng, mà vì làm sai trình tự, sai thời hiệu hoặc kỷ luật hành vi chưa được quy định trong nội quy lao động.",
    content:
      "Xử lý kỷ luật lao động phải tuân thủ 4 nguyên tắc bắt buộc: doanh nghiệp có nghĩa vụ chứng minh lỗi của người lao động, phải có sự tham gia của tổ chức đại diện người lao động, người lao động có quyền có mặt và tự bào chữa, và việc xử lý phải được lập biên bản; không được kỷ luật khi người lao động đang nghỉ ốm đau, điều dưỡng, bị tạm giữ tạm giam, chờ kết quả điều tra, hoặc là lao động nữ mang thai, nghỉ thai sản, nuôi con dưới 12 tháng tuổi. Pháp luật chỉ cho phép 4 hình thức kỷ luật là khiển trách, kéo dài thời hạn nâng lương không quá 6 tháng, cách chức và sa thải, nghiêm cấm phạt tiền hoặc cắt lương thay cho kỷ luật; sa thải — hình thức nặng nhất — chỉ được áp dụng trong 4 trường hợp luật định (trộm cắp, tham ô, tiết lộ bí mật kinh doanh gây thiệt hại nghiêm trọng, tái phạm khi chưa xóa kỷ luật, tự ý bỏ việc 5 ngày cộng dồn/30 ngày hoặc 20 ngày/365 ngày), và trừ nhóm hành vi nghiêm trọng nhất, các căn cứ sa thải khác đều phải được quy định cụ thể trong nội quy lao động. Thời hiệu xử lý kỷ luật là 6 tháng kể từ ngày vi phạm (12 tháng với hành vi liên quan tài chính, tài sản, bí mật kinh doanh), có thể kéo dài thêm tối đa 60 ngày trong một số trường hợp; trình tự chuẩn gồm 5 bước: lập biên bản vi phạm, thông báo họp trước ít nhất 5 ngày làm việc, tổ chức họp, lập biên bản họp và ra quyết định kỷ luật trong thời hiệu. Khi cần thiết, doanh nghiệp có thể tạm đình chỉ công việc tối đa 15 ngày (90 ngày trường hợp đặc biệt) nhưng phải tạm ứng 50% lương và hoàn trả đủ nếu người lao động không bị kỷ luật. Theo Nghị định 283/2026/NĐ-CP, kỷ luật sai trình tự, thủ tục, thời hiệu bị phạt 5-10 triệu đồng, còn xâm phạm sức khỏe/danh dự, phạt tiền thay kỷ luật hoặc kỷ luật hành vi không có trong nội quy bị phạt 20-40 triệu đồng (gấp đôi với doanh nghiệp), kèm theo buộc nhận lại người lao động và trả đủ lương những ngày nghỉ việc nếu sa thải bị tuyên trái luật.\n\n![Cuộc họp nghiêm túc tại văn phòng doanh nghiệp](/kien-thuc/xu-ly-ky-luat-lao-dong-dung-quy-dinh-mh.jpg =1200x675)",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-09-02",
    image: "/lao-dong/lao-dong.jpg",
  },
  {
    id: "13",
    slug: "noi-quy-lao-dong-va-thu-tuc-dang-ky",
    title: "Nội quy lao động và thủ tục đăng ký: Hướng dẫn doanh nghiệp làm đúng ngay từ đầu",
    excerpt:
      "Không có nội quy lao động hợp lệ, đã đăng ký và còn hiệu lực, mọi quyết định kỷ luật của doanh nghiệp — đặc biệt là sa thải — đều có nguy cơ bị tuyên trái pháp luật.",
    content:
      "Mọi doanh nghiệp sử dụng lao động đều phải ban hành nội quy lao động; doanh nghiệp từ 10 người lao động trở lên bắt buộc phải có nội quy bằng văn bản, dưới 10 người thì thỏa thuận nội dung kỷ luật và trách nhiệm vật chất ngay trong hợp đồng lao động. Nội quy phải bao gồm đủ 9 nhóm nội dung theo quy định: thời giờ làm việc - nghỉ ngơi, trật tự nơi làm việc, an toàn vệ sinh lao động, phòng chống quấy rối tình dục, bảo vệ tài sản và bí mật kinh doanh, các trường hợp chuyển người lao động làm việc khác, hành vi vi phạm kỷ luật và hình thức xử lý tương ứng, trách nhiệm vật chất, và người có thẩm quyền xử lý kỷ luật — trong đó danh mục hành vi vi phạm cần liệt kê cụ thể, quy định chung chung như 'vi phạm nghiêm trọng' thường không đủ căn cứ khi ra tòa. Trước khi ban hành hoặc sửa đổi nội quy, doanh nghiệp bắt buộc phải tham khảo ý kiến tổ chức đại diện người lao động tại cơ sở; hồ sơ đăng ký gồm văn bản đề nghị, nội quy lao động và văn bản góp ý, phải nộp trong 10 ngày kể từ ngày ban hành tại cơ quan chuyên môn về lao động thuộc UBND cấp tỉnh nơi đăng ký kinh doanh — từ 1/3/2025 là Sở Nội vụ (thay Sở Lao động - Thương binh và Xã hội), và từ 1/7/2025 không còn ủy quyền cho cấp huyện do mô hình chính quyền 2 cấp. Nội quy có hiệu lực sau 15 ngày kể từ khi cơ quan có thẩm quyền nhận đủ hồ sơ, và sau khi ban hành phải được thông báo đến toàn bộ người lao động, niêm yết tại nơi làm việc. Theo Nghị định 283/2026/NĐ-CP, không thông báo hoặc không niêm yết nội quy bị phạt 1-3 triệu đồng, không có nội quy bằng văn bản, không đăng ký, không tham khảo ý kiến tổ chức đại diện người lao động hoặc dùng nội quy hết hiệu lực bị phạt 5-10 triệu đồng (gấp đôi với doanh nghiệp) — và nghiêm trọng hơn, kỷ luật dựa trên nội quy chưa có hiệu lực còn khiến quyết định kỷ luật có nguy cơ bị tuyên trái pháp luật, buộc nhận lại người lao động và bồi thường.\n\n![Hai nhân viên cùng đọc tài liệu, nội quy tại văn phòng](/kien-thuc/noi-quy-lao-dong-va-thu-tuc-dang-ky-mh.jpg =1200x675)",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-09-03",
    image: "/kien-thuc/noi-quy-lao-dong.jpg",
  },
  {
    id: "14",
    slug: "hanh-vi-de-bi-xu-phat-nghi-dinh-283-2026",
    title: "Những hành vi doanh nghiệp dễ bị xử phạt về lao động và mức phạt theo Nghị định 283/2026/NĐ-CP",
    excerpt:
      "Từ 10/9/2026, Nghị định 283/2026/NĐ-CP thay thế Nghị định 12/2022/NĐ-CP, quy định lại toàn bộ mức xử phạt vi phạm hành chính trong lĩnh vực lao động — mức phạt đối với doanh nghiệp gấp đôi cá nhân.",
    content:
      "Nguyên tắc quan trọng nhất cần nhớ: mọi mức phạt tiền trong Nghị định 283/2026/NĐ-CP là mức áp dụng cho cá nhân, đối với tổ chức và doanh nghiệp mức phạt gấp 2 lần. Nhóm vi phạm về hợp đồng lao động (giao kết sai loại, thiếu nội dung, giữ giấy tờ, vi phạm thử việc, không trả đủ trợ cấp thôi việc) bị phạt từ 0,5 đến 25 triệu đồng tùy hành vi và số lượng người lao động; nhóm vi phạm về tiền lương (không công khai thang bảng lương, trả lương không đúng hạn/không đủ, trả dưới mức lương tối thiểu vùng) bị phạt 5-75 triệu đồng, kèm buộc trả đủ tiền lương còn thiếu cộng lãi — khoản này thường lớn hơn cả tiền phạt; nhóm vi phạm về thời giờ làm việc, nghỉ ngơi (huy động làm thêm giờ vượt mức cho phép, không bảo đảm nghỉ hằng tuần/hằng năm) bị phạt 2-75 triệu đồng. Nhóm vi phạm về kỷ luật lao động và nội quy bị phạt 1-40 triệu đồng; nhóm vi phạm về bảo hiểm xã hội gồm chậm đóng và trốn đóng bảo hiểm xã hội bắt buộc, bảo hiểm thất nghiệp — hành vi trốn đóng bị xử lý nghiêm khắc và có thể kèm trách nhiệm hình sự trong trường hợp nghiêm trọng; nhóm vi phạm về công đoàn và lao động nước ngoài gồm chậm/không đóng kinh phí công đoàn (phạt 12-20% số phải đóng, tối đa 75 triệu đồng), cản trở hoạt động công đoàn (3-75 triệu đồng) và sử dụng lao động nước ngoài không phép hoặc giấy phép hết hạn (mức phạt cao, có thể kèm trục xuất, đình chỉ hoạt động). Luật sư khuyến nghị doanh nghiệp tự rà soát tuân thủ (compliance audit) định kỳ tối thiểu mỗi năm một lần theo đúng 6 nhóm nêu trên, ưu tiên xử lý các lỗi 'đắt tiền' nhất là trả lương dưới mức tối thiểu, trốn/chậm đóng bảo hiểm xã hội và kinh phí công đoàn, đồng thời cập nhật toàn bộ quy trình nội bộ theo Nghị định 283/2026/NĐ-CP thay vì Nghị định 12/2022/NĐ-CP cũ.\n\n![Kiểm tra an toàn lao động tại công trường xây dựng](/kien-thuc/hanh-vi-de-bi-xu-phat-nghi-dinh-283-2026-mh.jpg =1200x675)",
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-09-04",
    image: "/kien-thuc/xu-phat-lao-dong-283.jpg",
  },
  {
    id: "15",
    slug: "he-thong-toa-an-nhan-dan-sau-cai-cach-2025",
    title:
      "Hệ thống Toà án nhân dân Việt Nam sau cải cách 2025: Cẩm nang hiểu đúng cho người dân và doanh nghiệp",
    excerpt:
      "Từ 1/7/2025, không còn Toà án nhân dân cấp huyện và cấp cao — thay vào đó là mô hình toà án gọn hơn với Toà án nhân dân khu vực mới, ảnh hưởng trực tiếp đến việc bạn nên nộp đơn khởi kiện ở đâu.",
    content: `Từ ngày 1/7/2025, bản đồ tư pháp Việt Nam đã thay đổi căn bản: không còn Toà án nhân dân cấp huyện và Toà án nhân dân cấp cao, thay vào đó là mô hình toà án gọn hơn với sự xuất hiện của Toà án nhân dân khu vực. Đây là đợt sắp xếp lại bộ máy toà án lớn nhất trong nhiều thập kỷ, ảnh hưởng trực tiếp đến việc "kiện ở đâu, xử thế nào" của mỗi người dân và doanh nghiệp.

Bài viết này giúp bạn hình dung toàn cảnh hệ thống toà án hiện hành một cách dễ hiểu nhất: toà án làm gì, có mấy cấp, một vụ án đi qua những chặng nào, ai là người ngồi ghế xét xử, và khi có tranh chấp thì bạn nên gõ cửa toà nào.

![Cán cân công lý, biểu tượng của hoạt động xét xử](/kien-thuc/he-thong-toa-an-nhan-dan-sau-cai-cach-2025-mh.jpg =1200x675)

## Vì sao bạn cần hiểu về hệ thống toà án?

Hình dung bạn cho một người bạn vay 200 triệu đồng, có giấy viết tay hẳn hoi, nhưng đến hạn không đòi được. Hoặc doanh nghiệp của bạn ký hợp đồng cung cấp hàng, giao xong nhưng đối tác "quên" thanh toán. Khi mọi thương lượng đều bế tắc, cánh cửa cuối cùng để đòi lại công bằng chính là toà án.

Nhưng nộp đơn ở đâu? Trước đây câu trả lời quen thuộc là "toà án quận/huyện nơi bị đơn cư trú". Từ 1/7/2025, câu trả lời đó không còn đúng nữa — vì cấp huyện trong hệ thống toà án đã bị xoá bỏ. Nếu không nắm được thay đổi này, bạn có thể nộp nhầm nơi, mất thời gian, thậm chí lỡ thời hiệu khởi kiện.

Đó là lý do việc hiểu đúng cấu trúc toà án hiện hành không còn là chuyện của riêng giới luật sư, mà là kiến thức thiết thực cho bất kỳ ai.

## Toà án là gì và giữ vai trò gì trong bộ máy nhà nước?

Theo Điều 2 Luật Tổ chức Toà án nhân dân, Toà án nhân dân là cơ quan xét xử của nước Cộng hoà xã hội chủ nghĩa Việt Nam, thực hiện quyền tư pháp.

Nói bằng ngôn ngữ đời thường: trong cả bộ máy nhà nước, toà án là nơi duy nhất có quyền nhân danh Nhà nước phán xử ai đúng – ai sai, ai có tội – ai vô tội, ai thắng – ai thua trong một tranh chấp. Một quyết định của cơ quan hành chính có thể bị kiện; nhưng bản án của toà, khi đã có hiệu lực, buộc các bên phải thi hành.

Để dễ nhớ, hãy hình dung con đường của một vụ án hình sự: Công an điều tra → Viện kiểm sát truy tố → TOÀ ÁN xét xử và ra bản án.

Ba cơ quan, ba vai trò khác nhau. Công an thu thập chứng cứ, Viện kiểm sát quyết định có đưa ra xét xử hay không, còn chỉ duy nhất toà án mới có quyền tuyên một người có tội và định hình phạt. Nguyên tắc này bảo vệ bạn: không ai bị coi là có tội cho đến khi có bản án có hiệu lực của toà.

Nhiệm vụ của toà án không dừng ở việc "xử án". Theo Điều 3, toà án còn: xét xử, giải quyết các vụ án hình sự, hành chính, dân sự (bao gồm hôn nhân – gia đình, kinh doanh – thương mại, lao động) và các vụ việc phá sản, phục hồi doanh nghiệp; quyết định những vấn đề liên quan đến quyền con người, quyền và nghĩa vụ của cơ quan, tổ chức, cá nhân; phát hiện và kiến nghị về tính hợp hiến, hợp pháp của văn bản quy phạm pháp luật trong quá trình xét xử; tổng kết thực tiễn xét xử và phát triển án lệ để bảo đảm áp dụng thống nhất pháp luật.

## Cuộc cải cách lớn 2024 – 2026: Từ đâu mà có "toà án khu vực"?

Chỉ trong khoảng hai năm, hệ thống toà án Việt Nam trải qua hai lần thay đổi lớn: từ 1/1/2025, Luật Tổ chức Toà án nhân dân số 34/2024/QH15 có hiệu lực, đặt nền móng cho mô hình tổ chức mới; từ 1/7/2025, Luật số 81/2025/QH15 tiếp tục sửa đổi để đồng bộ với mô hình chính quyền địa phương 2 cấp (tỉnh – xã) — chính thức xoá bỏ Toà án nhân dân cấp huyện và Toà án nhân dân cấp cao, thành lập Toà án nhân dân khu vực. Toàn bộ các quy định hiện hành được hợp nhất trong Văn bản hợp nhất số 82/VBHN-VPQH.

Điểm thay đổi lớn nhất cần nhớ: Trước 1/7/2025, hệ thống gồm 4 loại — TAND tối cao, TAND cấp cao, TAND cấp tỉnh, TAND cấp huyện. Từ 1/7/2025, không còn TAND cấp cao và TAND cấp huyện; thay vào đó là mô hình gọn hơn, trong đó Toà án nhân dân khu vực đảm nhận vai trò xét xử sơ thẩm ở địa phương. Nếu bạn quen với cách gọi "TAND quận 1" hay "toà huyện X", thì nay các toà này đã được thay bằng TAND khu vực trực thuộc TAND cấp tỉnh, thành phố.

## Hệ thống toà án hiện nay gồm những cấp nào?

Theo Điều 4, tổ chức toà án hiện nay bao gồm: Toà án nhân dân tối cao; Toà án nhân dân cấp tỉnh (tỉnh, thành phố trực thuộc trung ương); Toà án nhân dân khu vực; Toà án chuyên biệt tại Trung tâm tài chính quốc tế; các Toà án quân sự (trung ương; quân khu và tương đương; khu vực).

Thẩm quyền thành lập, giải thể TAND cấp tỉnh và TAND khu vực thuộc về Uỷ ban Thường vụ Quốc hội, theo đề nghị của Chánh án TAND tối cao. Đó là lý do khi một đơn vị hành chính mới ra đời, toà án cũng được điều chỉnh theo — ví dụ, khi thành lập thành phố Đồng Nai, Uỷ ban Thường vụ Quốc hội đã lập TAND thành phố Đồng Nai trên cơ sở kế thừa TAND tỉnh Đồng Nai (Nghị quyết 252/NQ-UBTVQH16).

## Toà án nhân dân tối cao — "đỉnh" của hệ thống

TAND tối cao là cơ quan xét xử cao nhất của cả nước (Điều 46). Đây vừa là nơi xét xử cấp cao nhất, vừa là cơ quan quản lý toàn ngành về tổ chức. Nhiệm vụ chính gồm: giám đốc thẩm, tái thẩm các bản án, quyết định đã có hiệu lực bị kháng nghị; phúc thẩm vụ án hình sự mà bản án sơ thẩm của TAND cấp tỉnh bị kháng cáo, kháng nghị; tổng kết thực tiễn xét xử, phát triển án lệ, bảo đảm áp dụng thống nhất pháp luật; quản lý các toà án về mặt tổ chức, đào tạo cán bộ, trình dự án luật, pháp lệnh.

Cơ quan chuyên môn cao nhất bên trong TAND tối cao là Hội đồng Thẩm phán TAND tối cao, gồm từ 23 đến 27 người (Điều 48 – 49). Khi xét xử giám đốc thẩm, tái thẩm, Hội đồng họp với 5 Thẩm phán hoặc toàn thể Thẩm phán. Quyết định của Hội đồng Thẩm phán là quyết định cao nhất, có hiệu lực và không bị kháng nghị — đây thực sự là "trạm cuối" của một vụ án.

TAND tối cao cũng có ba Toà Phúc thẩm đặt tại Hà Nội, Đà Nẵng và Thành phố Hồ Chí Minh (Nghị quyết 85/2025/UBTVQH15).

## Toà án nhân dân cấp tỉnh — cấp trung gian

TAND cấp tỉnh (đặt tại tỉnh, thành phố trực thuộc trung ương) giữ vai trò "bản lề": vừa xét xử sơ thẩm một số vụ án lớn, vừa xét xử phúc thẩm bản án của TAND khu vực. Theo Điều 55, cấp này: sơ thẩm các vụ án hình sự nghiêm trọng theo quy định của luật; phúc thẩm bản án, quyết định của TAND khu vực bị kháng cáo, kháng nghị; giám đốc thẩm, tái thẩm bản án của TAND khu vực đã có hiệu lực bị kháng nghị.

Bên trong TAND cấp tỉnh có các Toà chuyên trách: Toà Hình sự, Toà Dân sự, Toà Hành chính, Toà Kinh tế, Toà Lao động, Toà Gia đình và người chưa thành niên (Điều 56). Số lượng toà chuyên trách không cố định mà tăng giảm theo khối lượng công việc bình quân 3 năm liên tiếp (Thông tư 08/2025/TT-TANDTC): TAND cấp tỉnh có bình quân từ 5.000 vụ/năm trở lên được tổ chức 06 Toà chuyên trách; từ 2.000 đến dưới 5.000 vụ được tổ chức 05 Toà chuyên trách; từ 1.000 đến dưới 2.000 vụ được tổ chức 04 Toà chuyên trách; dưới 1.000 vụ được tổ chức 03 Toà chuyên trách.

## Toà án nhân dân khu vực — "cửa vào" gần dân nhất

Đây là điểm mới quan trọng nhất của cuộc cải cách. TAND khu vực là cấp toà án mới, thay thế cho TAND cấp huyện trước đây. Mỗi toà khu vực phụ trách một địa bàn gồm nhiều đơn vị hành chính cơ sở (phường, xã), do Uỷ ban Thường vụ Quốc hội quyết định phạm vi thẩm quyền theo lãnh thổ.

Với đại đa số người dân và doanh nghiệp, đây chính là "cửa vào" đầu tiên khi có tranh chấp, bởi TAND khu vực giải quyết sơ thẩm phần lớn các vụ án, vụ việc ở địa phương (Điều 59).

TAND khu vực có các toà chuyên trách: Toà Hình sự, Toà Dân sự, Toà Kinh tế, Toà Hành chính, Toà Gia đình và người chưa thành niên. Đặc biệt, tại một số TAND khu vực còn có hai toà chuyên môn hoá cao: Toà Phục hồi, phá sản — chuyên xử lý phá sản và phục hồi doanh nghiệp; và Toà Sở hữu trí tuệ — chuyên xử tranh chấp về sở hữu trí tuệ, chuyển giao công nghệ.

Ý nghĩa đối với doanh nghiệp / tổ chức: tranh chấp hợp đồng, lao động, kinh doanh – thương mại thường được giải quyết sơ thẩm ngay tại TAND khu vực có thẩm quyền; còn vụ việc phá sản hoặc tranh chấp sở hữu trí tuệ có thể được đưa đến TAND khu vực chuyên trách.

## Toà án chuyên biệt và Toà án quân sự

Ngoài các cấp trên, hệ thống còn hai nhánh đặc thù: Toà án chuyên biệt tại Trung tâm tài chính quốc tế (Điều 62) là loại toà hoàn toàn mới, bổ sung theo Luật số 150/2025/QH15 (hiệu lực 1/1/2026), chuyên giải quyết các tranh chấp đặc thù trong lĩnh vực tài chính — trình tự, thủ tục và cả ngôn ngữ sử dụng do Quốc hội quy định riêng. Toà án quân sự (Điều 64 – 72) được tổ chức trong Quân đội nhân dân, xét xử các vụ án hình sự mà bị cáo là quân nhân tại ngũ và một số vụ án khác; hệ thống gồm ba cấp: Toà án quân sự trung ương; Toà án quân sự quân khu và tương đương; Toà án quân sự khu vực.

## Một vụ án "đi" như thế nào? Ba chặng cần phân biệt

Đây là phần dễ gây nhầm lẫn nhất, nhưng lại quan trọng nhất để hiểu quyền của bạn. Pháp luật phân biệt ba loại nhiệm vụ xét xử: sơ thẩm, phúc thẩm, và xét lại bản án đã có hiệu lực.

Sơ thẩm — "vòng 1" của vụ án: Sơ thẩm là lần xét xử đầu tiên (Điều 23). Toà xem xét toàn diện tình tiết, chứng cứ, nghe các bên tranh luận rồi lần đầu ra bản án. Đây là nơi vụ việc được "mổ xẻ" kỹ nhất về mặt sự thật.

Phúc thẩm — "vòng 2" khi có kháng cáo, kháng nghị: Nếu một bên không đồng ý với bản án sơ thẩm, họ có quyền kháng cáo (nếu là đương sự) hoặc Viện kiểm sát kháng nghị, trong thời hạn luật định (thường 15 ngày). Khi đó vụ án được đưa lên toà cấp trên trực tiếp để xét xử lại — gọi là phúc thẩm (Điều 24). Toà phúc thẩm có quyền giữ nguyên, sửa, hoặc huỷ bản án sơ thẩm.

Lưu ý quan trọng: Không phải vụ án nào cũng đi qua phúc thẩm. Nếu hết thời hạn mà không ai kháng cáo, kháng nghị, thì bản án sơ thẩm có hiệu lực ngay và các bên phải thi hành. Vì vậy, để mất thời hạn kháng cáo có thể khiến bạn mất luôn cơ hội "lật ngược" một bản án bất lợi.

Giám đốc thẩm, tái thẩm — không phải "cấp xử thứ ba": Nhiều người lầm tưởng đây là cấp xét xử thứ ba, nhưng không phải (Điều 25). Đây là thủ tục đặc biệt để xem xét lại bản án đã có hiệu lực: giám đốc thẩm là xét lại khi phát hiện bản án có vi phạm pháp luật nghiêm trọng; tái thẩm là xét lại khi xuất hiện tình tiết mới có thể làm thay đổi bản chất vụ án. Điểm mấu chốt: người dân không thể tự mình "xin" giám đốc thẩm như một quyền đương nhiên. Chỉ những người có thẩm quyền (như Chánh án TAND tối cao, Chánh án TAND cấp tỉnh…) mới được kháng nghị theo thủ tục này.

So sánh phúc thẩm với giám đốc thẩm/tái thẩm: về đối tượng, phúc thẩm áp dụng cho bản án chưa có hiệu lực, còn giám đốc thẩm/tái thẩm áp dụng cho bản án đã có hiệu lực; về việc ai khởi động, phúc thẩm do đương sự kháng cáo hoặc Viện kiểm sát kháng nghị, còn giám đốc thẩm/tái thẩm do người có thẩm quyền kháng nghị; về thời hạn, phúc thẩm có thời hạn ngắn theo luật định (ví dụ 15 ngày), còn giám đốc thẩm/tái thẩm có thời hạn dài hơn theo luật tố tụng; về bản chất, phúc thẩm là một cấp xét xử, còn giám đốc thẩm/tái thẩm là thủ tục xét lại đặc biệt.

## Ai là người ngồi ghế xét xử?

Hiểu về những con người trong toà cũng giúp bạn hình dung phiên xử của mình sẽ diễn ra thế nào.

Thẩm phán: Thẩm phán là người được Chủ tịch nước bổ nhiệm để xét xử. Khi nhậm chức, Thẩm phán tuyên thệ trung thành với Tổ quốc, Nhân dân và Hiến pháp, và "thực hành công lý chỉ tuân theo pháp luật". Một thay đổi đáng chú ý: mô hình cũ có 4 loại thẩm phán (sơ cấp, trung cấp, cao cấp và Thẩm phán TAND tối cao); nay gộp lại còn hai ngạch (Điều 90): Thẩm phán TAND tối cao — do Chủ tịch nước bổ nhiệm căn cứ nghị quyết phê chuẩn của Quốc hội; và Thẩm phán Toà án nhân dân — do Chủ tịch nước bổ nhiệm theo đề nghị của Chánh án TAND tối cao, chia theo bậc. Việc bổ nhiệm Thẩm phán TAND lần đầu phải qua kỳ thi tuyển chọn (Điều 91), và khi xét xử, Thẩm phán độc lập, chỉ tuân theo pháp luật (Điều 102).

Hội thẩm — tiếng nói của người dân trong phiên toà: Hội thẩm là đại diện của nhân dân tham gia xét xử, thể hiện tính dân chủ của hoạt động tư pháp (Điều 121 – 134). Điều bất ngờ với nhiều người: khi xét xử sơ thẩm, Hội thẩm ngang quyền với Thẩm phán khi biểu quyết về bản án. Nghĩa là số phận một vụ án ở cấp sơ thẩm không chỉ nằm trong tay thẩm phán chuyên nghiệp.

Thẩm tra viên và Thư ký toà án: Đứng sau mỗi phiên xử còn có Thẩm tra viên (thẩm tra hồ sơ, hỗ trợ giám đốc thẩm, tái thẩm) và Thư ký toà án (ghi biên bản, tống đạt giấy tờ, hỗ trợ thủ tục tố tụng) — Điều 111 – 119.

## Những nguyên tắc bảo vệ quyền lợi của bạn

Dù ở cấp nào, hoạt động xét xử đều phải tuân theo các nguyên tắc nền tảng. Sáu nguyên tắc dưới đây trực tiếp bảo vệ người dân: nguyên tắc độc lập xét xử (Điều 6, Điều 11) nghĩa là Thẩm phán, Hội thẩm xét xử độc lập, chỉ tuân theo pháp luật, không tổ chức, cá nhân nào được can thiệp; nguyên tắc bình đẳng trước pháp luật (Điều 7) nghĩa là mọi người, mọi tổ chức đều bình đẳng trước Toà án; nguyên tắc xét xử 2 cấp (Điều 9) nghĩa là một vụ án có thể được xét xử sơ thẩm rồi phúc thẩm; nguyên tắc có Hội thẩm tham gia (Điều 10) nghĩa là người dân (Hội thẩm) cùng Thẩm phán tham gia xét xử sơ thẩm; nguyên tắc xét xử tập thể, quyết định theo đa số (Điều 12) nghĩa là Hội đồng xét xử biểu quyết, quyết định theo đa số; và nguyên tắc bảo đảm tranh tụng (Điều 13) nghĩa là các bên được trình bày, tranh luận công khai tại phiên toà.

Trong đó, đáng chú ý nhất với người dân là nguyên tắc bảo đảm tranh tụng (Điều 13): bạn — hoặc luật sư của bạn — có quyền trình bày, đưa chứng cứ và tranh luận công khai tại phiên toà. Đây chính là "sân chơi" để bảo vệ quan điểm của mình, và cũng là lý do việc chuẩn bị lập luận, chứng cứ kỹ lưỡng lại quan trọng đến vậy.

## Toà án điện tử và án lệ: hai xu hướng đang định hình

Toà án điện tử: Luật xác định chủ trương xây dựng toà án điện tử (Điều 148): số hoá hồ sơ, xét xử trực tuyến, công khai bản án trên môi trường điện tử. Với doanh nghiệp, điều này đồng nghĩa nhiều thủ tục tố tụng dần chuyển sang trực tuyến — một lý do để chuẩn hoá và lưu trữ hồ sơ điện tử ngay từ bây giờ.

Án lệ: Án lệ là những lập luận, phán quyết trong một bản án đã có hiệu lực, được Hội đồng Thẩm phán TAND tối cao lựa chọn và Chánh án công bố để các toà tham khảo khi xử vụ việc tương tự (Điều 30 – 32). Nói cách khác, án lệ giúp các toà "xử giống nhau cho những trường hợp giống nhau" — tăng tính dự đoán được cho người dân và doanh nghiệp.

## Tra cứu nhanh: Vụ việc của bạn thuộc toà nào?

Bảng dưới đây tổng hợp cấp giải quyết sơ thẩm thường gặp cho một số loại vụ việc phổ biến: tranh chấp hợp đồng, dân sự thông thường thường do TAND khu vực giải quyết sơ thẩm; tranh chấp lao động, kinh doanh – thương mại thường do TAND khu vực (Toà Kinh tế/Lao động nếu có) giải quyết sơ thẩm; phá sản, phục hồi doanh nghiệp do TAND khu vực có Toà Phục hồi, phá sản giải quyết sơ thẩm; tranh chấp sở hữu trí tuệ, chuyển giao công nghệ do TAND khu vực có Toà Sở hữu trí tuệ giải quyết sơ thẩm; vụ án hình sự nghiêm trọng do TAND cấp tỉnh giải quyết sơ thẩm; và vụ án mà bị cáo là quân nhân tại ngũ do Toà án quân sự giải quyết.

Lưu ý: đây là hướng dẫn khái quát. Thẩm quyền cụ thể của từng toà (theo loại việc, theo lãnh thổ, theo giá trị tranh chấp) được quy định chi tiết trong các luật tố tụng và có thể thay đổi tuỳ tình tiết. Với vụ việc quan trọng, bạn nên đối chiếu văn bản luật hiện hành hoặc tham vấn luật sư trước khi nộp đơn.

## Kết luận

Cuộc cải cách 2024 – 2026 đã tạo ra một hệ thống toà án gọn hơn nhưng cũng khác nhiều so với những gì phần lớn người dân quen thuộc. Có bốn ý cốt lõi đáng nhớ: toà án là nơi duy nhất nhân danh Nhà nước phán xử đúng – sai, có tội – vô tội; hệ thống nay gồm TAND tối cao, TAND cấp tỉnh, TAND khu vực, cùng Toà án chuyên biệt và các Toà án quân sự; một vụ án có thể đi qua sơ thẩm, phúc thẩm và — trong trường hợp đặc biệt — giám đốc thẩm/tái thẩm; và TAND khu vực là "cửa vào" gần dân nhất, thay thế cho toà cấp huyện trước đây.

Pháp luật về tổ chức toà án vẫn đang trong quá trình hoàn thiện và có thể tiếp tục được điều chỉnh theo các đơn vị hành chính mới. Khi đối mặt với một vụ việc cụ thể, hãy luôn đối chiếu văn bản luật đang có hiệu lực và cân nhắc tham vấn người có chuyên môn để bảo vệ tốt nhất quyền lợi của mình.

## Nguồn tham khảo

Luật Tổ chức Toà án nhân dân số 34/2024/QH15 (hiệu lực 01/01/2025); Luật số 81/2025/QH15 sửa đổi, bổ sung Luật Tổ chức Toà án nhân dân (hiệu lực 01/7/2025); Văn bản hợp nhất số 82/VBHN-VPQH — Luật Tổ chức Toà án nhân dân; Luật số 150/2025/QH15 về Toà án chuyên biệt tại Trung tâm tài chính quốc tế (hiệu lực 01/01/2026); Nghị quyết 85/2025/UBTVQH15 về cơ cấu tổ chức TAND tối cao; Thông tư 08/2025/TT-TANDTC về tổ chức các Toà chuyên trách; Nghị quyết 252/NQ-UBTVQH16 (ví dụ thành lập toà án theo đơn vị hành chính mới).`,
    category: "toa-an",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-09-05",
    image: "/toa-an/toa-an.jpg",
  },
  {
    id: "16",
    slug: "cong-doan-quyen-loi-nguoi-lao-dong-trach-nhiem-doanh-nghiep",
    title:
      "Công đoàn tại doanh nghiệp: Quyền lợi người lao động và trách nhiệm doanh nghiệp cần biết",
    excerpt:
      "Luật Công đoàn 2024 (hiệu lực 1/7/2025) củng cố quyền của người lao động khi tham gia công đoàn, đồng thời làm rõ trách nhiệm đóng kinh phí công đoàn 2% quỹ lương của doanh nghiệp.",
    content: `Từ 1/7/2025, Luật Công đoàn số 50/2024/QH15 chính thức có hiệu lực, thay thế Luật Công đoàn 2012 và đặt lại toàn bộ khung pháp lý về tổ chức, hoạt động và tài chính công đoàn tại Việt Nam. Với hàng triệu người lao động và hàng trăm nghìn doanh nghiệp, đây không phải là chuyện riêng của "cán bộ công đoàn" mà là những quyền lợi, nghĩa vụ tác động trực tiếp đến quan hệ lao động hằng ngày.

Bài viết này giúp bạn hiểu công đoàn là gì, người lao động có những quyền gì khi tham gia công đoàn, doanh nghiệp có trách nhiệm gì, kinh phí công đoàn được tính và đóng ra sao, và điều gì xảy ra khi vi phạm các quy định này.

![Tập thể người lao động trao đổi công việc tại văn phòng](/kien-thuc/cong-doan-quyen-loi-nguoi-lao-dong-trach-nhiem-doanh-nghiep-mh.jpg =1200x675)

## Công đoàn là gì và giữ vai trò gì?

Theo Điều 1 Luật Công đoàn, Công đoàn Việt Nam là tổ chức chính trị - xã hội rộng lớn của giai cấp công nhân và người lao động, được thành lập trên cơ sở tự nguyện, là thành viên trong hệ thống chính trị do Đảng Cộng sản Việt Nam lãnh đạo. Công đoàn đại diện cho người lao động, cùng cơ quan nhà nước, tổ chức kinh tế, tổ chức xã hội chăm lo và bảo vệ quyền, lợi ích hợp pháp, chính đáng của người lao động; đồng thời tham gia quản lý nhà nước, quản lý kinh tế - xã hội, giám sát, phản biện xã hội, tham gia kiểm tra, thanh tra hoạt động của cơ quan, tổ chức, doanh nghiệp về các vấn đề liên quan đến quyền, nghĩa vụ của người lao động.

Luật quy định rõ (Điều 2): công đoàn không chỉ "đại diện" mà còn có quyền, trách nhiệm cụ thể với đoàn viên; người lao động có quyền thành lập, gia nhập và hoạt động công đoàn; Nhà nước, doanh nghiệp có trách nhiệm tương ứng đối với công đoàn; và luật cũng quy định cách giải quyết tranh chấp, xử lý vi phạm pháp luật về công đoàn.

## Hệ thống công đoàn 4 cấp

Theo Điều 8, Công đoàn Việt Nam là tổ chức thống nhất gồm 4 cấp: cấp trung ương là Tổng Liên đoàn Lao động Việt Nam; công đoàn cấp tỉnh, ngành trung ương và tương đương (liên đoàn lao động tỉnh, thành phố trực thuộc trung ương; công đoàn ngành trung ương; công đoàn tập đoàn kinh tế, tổng công ty trực thuộc Tổng Liên đoàn); công đoàn cấp trên trực tiếp cơ sở (liên đoàn lao động cấp huyện; công đoàn ngành địa phương; công đoàn các khu công nghiệp, khu chế xuất, khu kinh tế, khu công nghệ cao…); và công đoàn cấp cơ sở, gồm công đoàn cơ sở và nghiệp đoàn cơ sở — đây chính là cấp gần người lao động nhất, thường được thành lập ngay tại từng doanh nghiệp, cơ quan, đơn vị.

## Quyền thành lập, gia nhập và hoạt động công đoàn

Theo Điều 5, người lao động Việt Nam có quyền thành lập, gia nhập và hoạt động công đoàn; người lao động là công dân nước ngoài làm việc tại Việt Nam theo hợp đồng lao động có thời hạn từ đủ 12 tháng trở lên cũng được gia nhập và hoạt động công đoàn tại công đoàn cơ sở. Việc thành lập, gia nhập thực hiện theo Điều lệ Công đoàn Việt Nam và pháp luật có liên quan.

Đáng chú ý, tổ chức của người lao động tại doanh nghiệp (được thành lập theo Điều 172 Bộ luật Lao động 2019) nếu tự nguyện, tán thành Điều lệ Công đoàn Việt Nam thì có quyền gia nhập Công đoàn Việt Nam (Điều 6): nộp hồ sơ đến công đoàn cấp tỉnh, ngành trung ương và tương đương có thẩm quyền; khi được công nhận, tổ chức này đương nhiên chấm dứt tư cách tổ chức của người lao động tại doanh nghiệp, còn thành viên tự nguyện và đủ điều kiện thì được công nhận là đoàn viên công đoàn.

## Công đoàn có những quyền, trách nhiệm gì với người lao động?

Điều 11 liệt kê hàng loạt quyền, trách nhiệm cụ thể của công đoàn đối với đoàn viên và người lao động, trong đó đáng chú ý nhất là: đại diện cho tập thể người lao động thương lượng tập thể, ký kết và giám sát thực hiện thỏa ước lao động tập thể; đại diện theo pháp luật hoặc theo ủy quyền của người lao động khởi kiện vụ việc lao động tại Tòa án khi quyền, lợi ích hợp pháp bị vi phạm; tham gia xây dựng, giám sát thang lương, bảng lương, định mức lao động, nội quy lao động, quy chế trả lương, thưởng; đối thoại tại nơi làm việc với người sử dụng lao động; tổ chức hoạt động chăm lo đời sống, thăm hỏi khi ốm đau, thai sản, khó khăn, hoạn nạn; hỗ trợ pháp lý miễn phí cho đoàn viên và người lao động (tư vấn pháp luật, tham gia tố tụng với tư cách người bảo vệ quyền và lợi ích hợp pháp, đại diện ngoài tố tụng); và tổ chức, lãnh đạo đình công theo quy định của pháp luật.

Ở nơi chưa có tổ chức đại diện người lao động tại cơ sở, công đoàn cấp trên có quyền, trách nhiệm đại diện, bảo vệ quyền, lợi ích hợp pháp của người lao động ngay khi được yêu cầu hoặc khi phát hiện dấu hiệu vi phạm (Điều 20).

## Quyền của đoàn viên công đoàn

Theo Điều 21, đoàn viên công đoàn có quyền: yêu cầu công đoàn đại diện, bảo vệ khi quyền lợi bị xâm phạm; được thông tin, thảo luận, đề xuất, biểu quyết công việc của công đoàn; ứng cử, đề cử, bầu cử cơ quan lãnh đạo công đoàn; chất vấn cán bộ lãnh đạo công đoàn các cấp; được hỗ trợ pháp lý miễn phí về công đoàn, lao động, việc làm, bảo hiểm xã hội, bảo hiểm thất nghiệp, bảo hiểm y tế, an toàn vệ sinh lao động; được tư vấn, hỗ trợ tìm việc làm, học nghề, thăm hỏi khi ốm đau, thai sản, khó khăn; tham gia hoạt động văn hóa, thể thao do công đoàn tổ chức; và được thụ hưởng chính sách thuê nhà ở xã hội của Tổng Liên đoàn Lao động Việt Nam.

## Trách nhiệm của doanh nghiệp đối với công đoàn

Điều 25 quy định người sử dụng lao động phải: thừa nhận, tôn trọng, tạo điều kiện và không cản trở, gây khó khăn khi người lao động thành lập, gia nhập, hoạt động công đoàn; phối hợp với công đoàn xây dựng, ban hành quy chế phối hợp hoạt động; trao đổi, cung cấp đầy đủ, chính xác, kịp thời thông tin khi công đoàn đề nghị; phối hợp tổ chức đối thoại, thương lượng tập thể, ký kết thỏa ước lao động tập thể; lấy ý kiến công đoàn trước khi quyết định các vấn đề liên quan đến quyền, nghĩa vụ người lao động; phối hợp giải quyết tranh chấp lao động; và bảo đảm điều kiện hoạt động công đoàn, đóng kinh phí công đoàn theo quy định.

Về điều kiện làm việc cụ thể cho cán bộ công đoàn không chuyên trách (Điều 27), doanh nghiệp phải bố trí thời gian: 24 giờ làm việc/tháng cho chủ tịch, phó chủ tịch công đoàn cơ sở; 12 giờ làm việc/tháng cho ủy viên ban chấp hành, tổ trưởng, tổ phó tổ công đoàn để làm công tác công đoàn, và vẫn được trả lương như bình thường; thời gian tham dự đại hội, hội nghị, tập huấn do công đoàn cấp trên triệu tập không tính vào quỹ giờ này, vẫn được trả lương và được công đoàn chi trả chi phí đi lại, ăn ở.

## Bảo vệ cán bộ công đoàn không chuyên trách

Đây là điểm rất thiết thân với người lao động kiêm nhiệm công tác công đoàn. Theo Điều 28: nếu hợp đồng lao động hết hạn trong khi cán bộ công đoàn không chuyên trách đang trong nhiệm kỳ, hợp đồng được gia hạn cho đến hết nhiệm kỳ công đoàn; người sử dụng lao động không được đơn phương chấm dứt hợp đồng, sa thải, buộc thôi việc hoặc chuyển công việc khác đối với cán bộ công đoàn không chuyên trách nếu không có ý kiến thỏa thuận bằng văn bản của công đoàn cấp trên trực tiếp — nếu hai bên không thỏa thuận được thì phải báo cáo cơ quan, tổ chức có thẩm quyền, và chỉ sau 30 ngày kể từ ngày báo cáo, người sử dụng lao động mới có quyền tự quyết định (và chịu trách nhiệm về quyết định đó). Nếu bị chấm dứt hợp đồng, sa thải trái pháp luật, công đoàn có trách nhiệm yêu cầu cơ quan có thẩm quyền can thiệp hoặc đại diện khởi kiện tại Tòa án; nếu không thể trở lại làm việc cũ, cán bộ công đoàn được hỗ trợ tìm việc làm mới và được hỗ trợ tiền từ tài chính công đoàn trong thời gian gián đoạn việc làm.

## Kinh phí công đoàn: ai phải đóng, đóng bao nhiêu, đóng khi nào?

Theo Điều 29, tài chính công đoàn gồm 4 nguồn: đoàn phí do đoàn viên đóng theo Điều lệ Công đoàn Việt Nam; kinh phí công đoàn do cơ quan, tổ chức, đơn vị, doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã đóng bằng 2% quỹ tiền lương làm căn cứ đóng bảo hiểm xã hội bắt buộc cho người lao động; ngân sách nhà nước cấp hỗ trợ; và nguồn thu khác từ hoạt động văn hóa, thể thao, kinh tế của công đoàn, từ đề án Nhà nước giao, viện trợ, tài trợ hợp pháp.

Nghị định 105/2026/NĐ-CP hướng dẫn chi tiết: hầu hết doanh nghiệp, hợp tác xã, cơ quan, tổ chức, đơn vị đóng kinh phí công đoàn mỗi tháng một lần cùng thời điểm đóng bảo hiểm xã hội bắt buộc, chậm nhất là ngày cuối cùng của tháng tiếp theo; riêng doanh nghiệp nông nghiệp, lâm nghiệp, ngư nghiệp, diêm nghiệp trả lương theo chu kỳ sản xuất được đóng theo tháng hoặc 3 tháng một lần trên cơ sở đăng ký với công đoàn. Nguồn đóng được hạch toán vào chi phí hoạt động sản xuất, kinh doanh, dịch vụ của doanh nghiệp (hoặc từ ngân sách/nguồn thu sự nghiệp đối với đơn vị sự nghiệp công lập).

## Chậm đóng, không đóng kinh phí công đoàn: ranh giới cần biết

Nghị định 105/2026/NĐ-CP phân biệt rõ hai mức độ vi phạm (Điều 6): chậm đóng kinh phí công đoàn là chưa đóng hoặc đóng chưa đầy đủ số tiền phải đóng kể từ sau thời hạn quy định; không đóng kinh phí công đoàn là một trong các trường hợp nặng hơn — hoàn toàn không trích, không đóng; hoặc không đóng, đóng không đầy đủ số tiền trong 60 ngày kể từ ngày hết thời hạn đóng; hoặc không đóng, đóng không đầy đủ số người thuộc đối tượng phải đóng trong cùng thời hạn 60 ngày đó. Việc tạm dừng đóng hoặc giảm mức đóng theo đúng thủ tục được duyệt thì không bị coi là chậm đóng hay không đóng.

## Miễn, giảm, tạm dừng đóng kinh phí công đoàn khi doanh nghiệp gặp khó khăn

Luật Công đoàn (Điều 30) và Nghị định 105/2026/NĐ-CP mở ra cơ chế hỗ trợ doanh nghiệp thực sự khó khăn: doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã giải thể hoặc phá sản theo đúng thủ tục pháp luật được xem xét miễn số tiền kinh phí công đoàn chưa đóng; doanh nghiệp đã hết thời gian tạm dừng đóng mà vẫn phải cắt giảm lao động ở mức đáng kể (từ 30% hoặc từ 30 người trở lên với doanh nghiệp dưới 200 lao động, từ 50 người với doanh nghiệp 200-1.000 lao động, từ 100 người với doanh nghiệp trên 1.000 lao động) được xem xét giảm mức đóng tối đa 20%, trong thời gian không quá 6 tháng; doanh nghiệp phải tạm dừng sản xuất kinh doanh từ 30 ngày trở lên do khó khăn kinh tế, thiên tai, hỏa hoạn, dịch bệnh, mất mùa (với ít nhất 50% lao động phải tạm dừng đóng bảo hiểm xã hội bắt buộc, hoặc thiệt hại trên 50% giá trị tài sản) được xem xét tạm dừng đóng kinh phí công đoàn tối đa 12 tháng — hết thời hạn phải đóng bù đầy đủ số tháng đã tạm dừng. Hồ sơ đề nghị gửi Tổng Liên đoàn Lao động Việt Nam hoặc Liên đoàn Lao động cấp tỉnh, được xem xét, trả lời bằng văn bản trong 15 ngày làm việc.

## Các hành vi bị nghiêm cấm

Điều 10 liệt kê một loạt hành vi bị cấm, đáng chú ý với người lao động và doanh nghiệp: cản trở, gây khó khăn trong việc thực hiện quyền công đoàn; phân biệt đối xử vì lý do tham gia công đoàn (sa thải, kỷ luật, đơn phương chấm dứt hợp đồng, phân biệt đối xử về lương, thưởng, thời giờ làm việc, hứa hẹn lợi ích để người lao động không tham gia công đoàn…); sử dụng biện pháp kinh tế, đe dọa tinh thần hoặc can thiệp, thao túng quá trình thành lập, hoạt động của công đoàn; không đóng, chậm đóng, đóng không đúng mức hoặc không đủ số người thuộc đối tượng phải đóng kinh phí công đoàn; và thông tin không đúng sự thật, xuyên tạc, phỉ báng về tổ chức, hoạt động công đoàn.

## Vi phạm bị xử lý thế nào?

Điều 36 Luật Công đoàn quy định: tùy tính chất, mức độ vi phạm, cơ quan, tổ chức, đơn vị, doanh nghiệp, cá nhân vi phạm quy định về công đoàn bị xử lý kỷ luật, xử phạt vi phạm hành chính hoặc truy cứu trách nhiệm hình sự; nếu gây thiệt hại thì phải bồi thường. Theo Nghị định 283/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực lao động (mức phạt áp dụng cho cá nhân; đối với tổ chức, doanh nghiệp mức phạt gấp 2 lần), nhóm vi phạm về công đoàn bị xử phạt gồm: chậm, không đóng kinh phí công đoàn bị phạt từ 12-20% số tiền phải đóng, tối đa 75 triệu đồng; cản trở hoạt động công đoàn bị phạt từ 3-75 triệu đồng, tùy hành vi.

## Giải quyết tranh chấp về quyền công đoàn

Theo Điều 35, tranh chấp về quyền công đoàn phát sinh trong quan hệ lao động được giải quyết theo pháp luật về lao động; tranh chấp trong quan hệ khác theo pháp luật có liên quan; còn tranh chấp liên quan đến việc người sử dụng lao động không thực hiện hoặc từ chối thực hiện trách nhiệm đối với công đoàn (ngoài hai trường hợp trên) thì công đoàn cơ sở hoặc công đoàn cấp trên trực tiếp có quyền kiến nghị cơ quan nhà nước có thẩm quyền giải quyết.

## Kết luận

Luật Công đoàn 2024 củng cố thêm nhiều quyền thiết thực cho người lao động (đại diện khởi kiện tại Tòa án, hỗ trợ pháp lý miễn phí, bảo vệ cán bộ công đoàn không chuyên trách khỏi bị sa thải tùy tiện) đồng thời làm rõ trách nhiệm tài chính của doanh nghiệp (đóng kinh phí công đoàn 2% quỹ lương, đúng hạn, đúng số người). Với doanh nghiệp, việc chủ động phối hợp với công đoàn cơ sở, đóng kinh phí công đoàn đúng hạn và tôn trọng quyền thành lập, gia nhập công đoàn của người lao động không chỉ là tuân thủ pháp luật mà còn giúp xây dựng quan hệ lao động ổn định, hài hòa, giảm thiểu rủi ro tranh chấp và xử phạt.

## Nguồn tham khảo

Luật Công đoàn số 50/2024/QH15 (hiệu lực 1/7/2025); Nghị định 105/2026/NĐ-CP quy định chi tiết và hướng dẫn thi hành một số điều của Luật Công đoàn về tài chính công đoàn (hiệu lực 16/5/2026); Nghị định 283/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực lao động; Bộ luật Lao động năm 2019 (Điều 172 về tổ chức của người lao động tại doanh nghiệp).`,
    category: "lao-dong",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-09-07",
    image: "/kien-thuc/cong-doan-nguoi-lao-dong.jpg",
  },
  {
    id: "17",
    slug: "khai-sinh-truc-tuyen-lien-thong-4-thu-tuc-tre-duoi-6-tuoi",
    title:
      "Từ 01/9/2026: Khai sinh trực tuyến cho trẻ em dưới 6 tuổi có thể thực hiện đồng thời nhiều thủ tục hành chính",
    excerpt:
      "Nghị định 301/2026/NĐ-CP mở rộng cơ chế liên thông điện tử khi sinh con lên 4 thủ tục — khai sinh, thường trú, bảo hiểm y tế và cấp thẻ căn cước cho trẻ dưới 6 tuổi — đồng thời liên thông cả thủ tục khai tử.",
    content: `6 điểm mới đáng chú ý của Nghị định 301/2026/NĐ-CP.

Từ ngày 01/9/2026, cha mẹ có thể nộp hồ sơ trực tuyến để đăng ký khai sinh cho con, đồng thời thực hiện đăng ký thường trú, cấp thẻ bảo hiểm y tế và, nếu có nhu cầu, đề nghị cấp thẻ căn cước cho trẻ dưới 6 tuổi trong cùng một quy trình liên thông.

Ngày 30/7/2026, Chính phủ ban hành Nghị định số 301/2026/NĐ-CP, sửa đổi, bổ sung Nghị định số 63/2024/NĐ-CP về liên thông điện tử hai nhóm thủ tục hành chính gắn với hai sự kiện hộ tịch quan trọng là đăng ký khai sinh và đăng ký khai tử.

## Giảm số lần đi lại khi thực hiện thủ tục cho trẻ mới sinh

Trước đây, khi một đứa trẻ chào đời, cha mẹ thường phải thực hiện nhiều thủ tục tại các cơ quan khác nhau, gồm đăng ký khai sinh, đăng ký thường trú và cấp thẻ bảo hiểm y tế. Mỗi thủ tục có biểu mẫu, hồ sơ và thời hạn xử lý riêng, dẫn đến phát sinh thời gian đi lại và chi phí tuân thủ cho người dân.

Cơ chế liên thông điện tử theo Nghị định số 63/2024/NĐ-CP đã cho phép gộp ba thủ tục nêu trên trong một quy trình. Tuy nhiên, sau khi Luật Căn cước năm 2023 quy định trẻ em dưới 6 tuổi có thể được cấp thẻ căn cước theo nhu cầu, việc tích hợp thêm thủ tục này vào quy trình khai sinh trở thành yêu cầu thực tiễn.

Nghị định 301/2026/NĐ-CP được ban hành nhằm bổ sung nội dung còn thiếu này, đồng thời điều chỉnh thời hạn, trách nhiệm xử lý và cơ chế phối hợp giữa các cơ quan trong hai nhóm thủ tục liên thông về khai sinh và khai tử.

## 6 điểm mới nổi bật của Nghị định 301/2026/NĐ-CP

![Cha mẹ thực hiện thủ tục hành chính liên thông cho trẻ qua dịch vụ công trực tuyến](/dan-su/khai-sinh-quy-trinh-4-trong-1.jpg =1200x675)

## 1. Bổ sung thủ tục cấp thẻ căn cước cho trẻ dưới 6 tuổi

Điểm mới đáng chú ý nhất là nhóm thủ tục khi sinh con được mở rộng từ ba thủ tục lên bốn thủ tục: đăng ký khai sinh, đăng ký thường trú, cấp thẻ bảo hiểm y tế và cấp thẻ căn cước cho trẻ dưới 6 tuổi theo nhu cầu của người đại diện hợp pháp (Điều 1; Điều 6 khoản 4 bổ sung điểm 3a Nghị định 63/2024/NĐ-CP).

Cần lưu ý: việc cấp thẻ căn cước cho trẻ dưới 6 tuổi là thủ tục thực hiện khi có nhu cầu, không phải nghĩa vụ bắt buộc. Khi nộp hồ sơ trực tuyến, cha mẹ hoặc người đại diện hợp pháp có thể tích chọn đề nghị cấp thẻ căn cước; đối với trẻ dưới 6 tuổi, cơ quan công an không thu nhận vân tay, không chụp ảnh khuôn mặt mà sử dụng dữ liệu khai sinh và dữ liệu liên quan đã được xác thực để phục vụ việc cấp thẻ (Điều 6 khoản 4).

## 2. Giảm yêu cầu về giấy tờ bản cứng và chữ ký số trong hồ sơ trực tuyến

Người dân có thể đăng nhập Cổng Dịch vụ công quốc gia hoặc ứng dụng VNeID để nộp hồ sơ. Đối với các thông tin đã có trong cơ sở dữ liệu quốc gia, hệ thống có thể tự động điền hoặc hỗ trợ đối chiếu, qua đó giảm yêu cầu người dân phải kê khai lại nhiều lần.

Không yêu cầu nộp bản giấy trong trường hợp dữ liệu, giấy tờ điện tử đủ điều kiện xử lý, chuyển trọng tâm từ tiền kiểm sang hậu kiểm theo quy định (Điều 3 khoản 1).

Không phải ký số biểu mẫu điện tử nếu người nộp hồ sơ đã đăng nhập, xác thực qua Cổng Dịch vụ công quốc gia hoặc VNeID theo quy định (Điều 3 khoản 3).

## 3. Được xem xét hỗ trợ tài chính khi sinh con ngay tại bước khai sinh

Khi tiếp nhận hồ sơ khai sinh, Chủ tịch Ủy ban nhân dân cấp xã đồng thời xem xét, quyết định việc hỗ trợ tài chính khi sinh con và chi trả cho người mẹ theo quy định của pháp luật về dân số (Điều 6 khoản 2 bổ sung điểm d).

Nội dung này cần được hiểu là cơ chế xem xét, giải quyết trong cùng quy trình khi đáp ứng điều kiện theo pháp luật về dân số, không phải khoản hỗ trợ tự động áp dụng cho mọi trường hợp sinh con.

![Chính sách hỗ trợ tài chính khi sinh con, Nhà nước đồng hành cùng gia đình trẻ](/dan-su/khai-sinh-ho-tro-tai-chinh.jpg =1200x675)

## 4. Quy định rõ thời hạn giải quyết và trách nhiệm khi chậm trả kết quả

Nghị định 301/2026/NĐ-CP quy định rõ thời hạn giải quyết nhằm hạn chế tình trạng chậm xử lý hồ sơ: nhóm khai sinh, thường trú và thẻ bảo hiểm y tế được giải quyết tối đa 3 ngày làm việc, trường hợp phải xác minh thì tối đa 5 ngày làm việc (Điều 5); nếu chọn làm thêm thẻ căn cước thì tối đa 5 ngày làm việc (Điều 5; Điều 6 khoản 4); riêng khâu đăng ký khai sinh trên hệ thống hộ tịch được giải quyết trong 24 giờ kể từ khi nhận đủ hồ sơ hợp lệ (Điều 6 khoản 1).

Đáng chú ý, nếu quá thời hạn giải quyết, cơ quan có thẩm quyền phải xin lỗi tổ chức, cá nhân bằng văn bản, nêu rõ lý do và hẹn lại ngày trả kết quả (Điều 5 khoản 3; Điều 3 khoản 2). Quy định này góp phần tăng trách nhiệm giải trình trong quá trình xử lý hồ sơ.

## 5. Liên thông thủ tục khai tử, xóa đăng ký thường trú và giải quyết chế độ liên quan

Nhóm thủ tục liên quan đến khai tử gồm đăng ký khai tử, xóa đăng ký thường trú và giải quyết chế độ mai táng phí, tử tuất. Thay vì thực hiện riêng lẻ từng bước, hồ sơ khai tử được chuyển tiếp giữa các cơ quan có thẩm quyền để xử lý các thủ tục tiếp theo theo cơ chế liên thông (Điều 10 sửa đổi Điều 14): sau khi có Trích lục khai tử, cơ quan cư trú tự xóa đăng ký thường trú trong 1 ngày làm việc.

Hồ sơ được chuyển tới đúng cơ quan chi trả chế độ. Nghị định phân định rõ (Điều 2; Điều 10): cơ quan Bảo hiểm xã hội giải quyết trợ cấp mai táng, trợ cấp tuất tối đa 8 ngày làm việc, thôi hưởng trợ cấp tuất hằng tháng tối đa 2 ngày làm việc; ngành Y tế (với người đang hưởng bảo trợ xã hội) hỗ trợ chi phí mai táng tối đa 3 ngày làm việc; ngành Nội vụ (với người có công với cách mạng) giải quyết trợ cấp mai táng, trợ cấp tuất tối đa 18 ngày làm việc.

## 6. Cập nhật thẩm quyền và thuật ngữ theo mô hình tổ chức mới

Nghị định 301/2026/NĐ-CP sửa đổi nhiều cụm từ để phù hợp với mô hình chính quyền địa phương 2 cấp và việc sắp xếp chức năng giữa các bộ, ngành (Điều 15): thay "cấp huyện, cấp xã" thành "cấp xã" — người dân giải quyết thủ tục tại Bộ phận Một cửa cấp xã, không còn cấp huyện; thay "lao động, thương binh và xã hội" thành "nội vụ, y tế", phản ánh việc chuyển chức năng giữa các bộ; thay "Bộ Thông tin và Truyền thông" thành "Bộ Khoa học và Công nghệ".

## Vẫn còn "khoảng trống" và điều cần chờ

Là văn bản có nội dung chuyển tiếp, Nghị định 301/2026/NĐ-CP đặt ra một số mốc thời gian và điều kiện thực hiện mà người dân cần lưu ý để áp dụng đúng quy định.

Chưa áp dụng cơ chế tự động đăng ký khai sinh ngay. Việc Ủy ban nhân dân cấp xã chủ động đăng ký khai sinh cho trẻ khi dữ liệu bệnh viện được kết nối, chia sẻ tự động chỉ áp dụng từ ngày 01/3/2027 (Điều 18 khoản 2).

Tên gọi giấy tờ sẽ được điều chỉnh. Từ ngày 01/3/2027, cụm từ "Trích lục khai tử" được thay bằng "Giấy chứng tử" theo Luật Hộ tịch mới (Điều 18 khoản 2).

Phần mềm dịch vụ công liên thông sẽ được tích hợp thống nhất. Việc tích hợp, thay thế trên Cổng Dịch vụ công quốc gia dự kiến hoàn thiện đến ngày 01/01/2027 (Điều 18 khoản 3), nên giai đoạn chuyển tiếp có thể phát sinh khác biệt về tốc độ xử lý giữa các địa phương.

Hồ sơ nộp trước ngày 01/9/2026 tiếp tục được giải quyết theo Nghị định 63/2024/NĐ-CP, trừ trường hợp người dân đề nghị áp dụng quy định mới (Điều 18 khoản 1).

Hiệu quả thực tế của cơ chế liên thông phụ thuộc vào mức độ sẵn sàng của dữ liệu giấy chứng sinh, giấy báo tử điện tử, khả năng kết nối giữa các hệ thống và hạ tầng số tại từng địa phương. Vì vậy, người dân vẫn nên theo dõi trạng thái hồ sơ và lưu giữ các giấy tờ điện tử cần thiết để bổ sung khi được yêu cầu hợp lệ.

## Khuyến nghị đối với người dân

Từ các thay đổi nêu trên, người dân có thể chủ động chuẩn bị hồ sơ và tài khoản số để sử dụng hiệu quả quy trình liên thông: cài đặt và hoàn tất định danh mức 2 trên tài khoản VNeID của cha hoặc mẹ để thuận tiện cho việc nộp hồ sơ, xác nhận thông tin và nhận thông báo kết quả; chuẩn bị giấy chứng sinh hoặc giấy báo tử ở dạng điện tử để đính kèm khi hệ thống chưa tự động khai thác được dữ liệu từ cơ sở khám chữa bệnh (Điều 4; Điều 8); nếu muốn cấp thẻ căn cước cho trẻ dưới 6 tuổi, cần tích chọn đề nghị ngay khi nộp hồ sơ vì đây là bước thực hiện theo nhu cầu và không mặc nhiên phát sinh trong mọi hồ sơ khai sinh; theo dõi thông báo trên Cổng Dịch vụ công quốc gia, VNeID hoặc tin nhắn điện thoại để kịp thời bổ sung thông tin khi được yêu cầu và biết thời điểm nhận kết quả; trường hợp có người thân qua đời, nên thực hiện đăng ký khai tử trước vì đây là thủ tục khởi đầu để hệ thống chuyển tiếp việc xóa đăng ký thường trú và giải quyết chế độ mai táng phí, tử tuất.

Tóm lại, Nghị định 301/2026/NĐ-CP tiếp tục cụ thể hóa định hướng "người dân chỉ khai một lần, cơ quan nhà nước phối hợp xử lý nhiều việc". Từ ngày 01/9/2026, các thủ tục gắn với việc khai sinh và khai tử được thiết kế theo hướng liên thông, giảm yêu cầu giấy tờ, rút ngắn thời gian xử lý và tăng trách nhiệm giải trình của cơ quan có thẩm quyền. Đây là bước tiến đáng ghi nhận của cải cách hành chính số, đồng thời đòi hỏi sự chuẩn bị đồng bộ về dữ liệu, hạ tầng kỹ thuật và hướng dẫn thực hiện tại địa phương.

## Nguồn tham khảo

Nghị định số 301/2026/NĐ-CP ngày 30/7/2026 của Chính phủ (sửa đổi, bổ sung Nghị định số 63/2024/NĐ-CP ngày 10/6/2024); Luật Căn cước số 26/2023/QH15; Luật Hộ tịch; Luật Cư trú (sửa đổi). Các trích dẫn điều, khoản trong bài dẫn theo bản Nghị định 301/2026/NĐ-CP. Bài viết mang tính phổ biến pháp luật, không thay thế cho tư vấn pháp lý cho từng trường hợp cụ thể.`,
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-09-15",
    image: "/dan-su/khai-sinh-lien-thong-vneid.jpg",
  },
  {
    id: "22",
    slug: "chia-tai-san-chung-vo-chong-khi-ly-hon",
    title: "Chia tài sản chung của vợ chồng khi ly hôn: Nguyên tắc và những điều cần biết",
    excerpt:
      "Tài sản chung của vợ chồng khi ly hôn được chia theo nguyên tắc chia đôi nhưng có tính đến công sức đóng góp, hoàn cảnh và lỗi của mỗi bên theo Điều 59 Luật Hôn nhân và gia đình 2014.",
    content: `Chia tài sản là một trong những nội dung phức tạp và dễ phát sinh tranh chấp nhất khi vợ chồng ly hôn. Hiểu đúng quy định pháp luật về tài sản chung, tài sản riêng và nguyên tắc phân chia sẽ giúp các bên bảo vệ quyền lợi chính đáng của mình và hạn chế tranh chấp kéo dài.

![Hai bàn tay cùng giữ mô hình ngôi nhà - minh họa chia tài sản chung của vợ chồng](/kien-thuc/chia-tai-san-chung-vo-chong-khi-ly-hon-mh.jpg =1200x675)

## Phân biệt tài sản chung và tài sản riêng

Theo Điều 33 Luật Hôn nhân và gia đình 2014 (Luật số 52/2014/QH13), tài sản chung của vợ chồng gồm tài sản do vợ, chồng tạo ra, thu nhập do lao động, hoạt động sản xuất, kinh doanh, hoa lợi, lợi tức phát sinh từ tài sản riêng và thu nhập hợp pháp khác trong thời kỳ hôn nhân; tài sản mà vợ chồng được thừa kế chung hoặc được tặng cho chung. Quyền sử dụng đất có được sau khi kết hôn là tài sản chung, trừ trường hợp được thừa kế riêng, tặng cho riêng hoặc có được thông qua giao dịch bằng tài sản riêng.

Điều 43 quy định tài sản riêng gồm tài sản mỗi người có trước khi kết hôn; tài sản được thừa kế riêng, tặng cho riêng trong thời kỳ hôn nhân; tài sản phục vụ nhu cầu thiết yếu và tài sản được hình thành từ tài sản riêng.

Một nguyên tắc rất quan trọng tại khoản 3 Điều 33: trong trường hợp không có căn cứ để chứng minh tài sản đang tranh chấp là tài sản riêng của mỗi bên thì tài sản đó được coi là tài sản chung. Đây là lý do nhiều khách hàng nhầm lẫn rằng "tài sản đứng tên ai là của người đó", trong khi tài sản hình thành trong thời kỳ hôn nhân vẫn được coi là tài sản chung nếu không chứng minh được là riêng.

## Hai con đường giải quyết tài sản khi ly hôn

Điều 59 Luật Hôn nhân và gia đình 2014 ưu tiên sự thỏa thuận của vợ chồng. Nếu hai bên tự thỏa thuận được việc phân chia, Tòa án ghi nhận thỏa thuận đó; cách này nhanh gọn và tiết kiệm án phí. Chỉ khi không thỏa thuận được, Tòa án mới giải quyết theo quy định của pháp luật.

## Nguyên tắc chia đôi có tính đến nhiều yếu tố

Khi Tòa án giải quyết, tài sản chung về nguyên tắc được chia đôi, nhưng có tính đến các yếu tố:

- Hoàn cảnh của gia đình và của vợ, chồng;
- Công sức đóng góp của vợ, chồng vào việc tạo lập, duy trì và phát triển khối tài sản chung. Lao động của vợ, chồng trong gia đình được coi như lao động có thu nhập;
- Bảo vệ lợi ích chính đáng của mỗi bên trong sản xuất, kinh doanh và nghề nghiệp để các bên có điều kiện tiếp tục lao động tạo thu nhập;
- Lỗi của mỗi bên trong vi phạm quyền, nghĩa vụ của vợ chồng.

Quy định "lao động trong gia đình được coi như lao động có thu nhập" là điểm nhân văn quan trọng, bảo vệ người vợ (hoặc chồng) đã dành thời gian nội trợ, chăm sóc con cái mà không có thu nhập bằng tiền. Khoản 5 Điều 59 cũng đặt ra yêu cầu bảo vệ quyền, lợi ích hợp pháp của vợ, con chưa thành niên, con đã thành niên mất năng lực hành vi dân sự hoặc không có khả năng lao động.

Về cách chia, tài sản chung được chia bằng hiện vật; nếu không chia được bằng hiện vật thì chia theo giá trị, bên nào nhận phần tài sản bằng hiện vật có giá trị lớn hơn phần mình được hưởng thì phải thanh toán phần chênh lệch cho bên kia.

## Chia quyền sử dụng đất, nhà ở và quyền lưu cư

Điều 62 quy định việc chia quyền sử dụng đất tùy theo loại đất. Đối với đất nông nghiệp trồng cây hàng năm, nuôi trồng thủy sản, nếu chỉ một bên có nhu cầu và điều kiện trực tiếp sử dụng thì bên đó tiếp tục sử dụng nhưng phải thanh toán cho bên kia phần giá trị mà họ được hưởng. Đất ở, đất nông nghiệp trồng cây lâu năm, đất lâm nghiệp được chia theo nguyên tắc tại Điều 59.

Điều 63 ghi nhận quyền lưu cư: nhà ở thuộc sở hữu riêng của một bên đã đưa vào sử dụng chung thì khi ly hôn vẫn thuộc sở hữu riêng của bên đó; nhưng nếu bên kia có khó khăn về chỗ ở thì được quyền lưu cư trong thời hạn 06 tháng kể từ ngày quan hệ hôn nhân chấm dứt, trừ trường hợp các bên có thỏa thuận khác.

Ngoài ra, nghĩa vụ tài sản chung, nợ chung của vợ chồng cũng phải được giải quyết khi ly hôn theo Điều 60; nhiều người chỉ quan tâm đến phần tài sản được chia mà quên trách nhiệm đối với các khoản nợ chung.

## Án phí khi chia tài sản

Theo Nghị quyết 326/2016/UBTVQH14, yêu cầu ly hôn không có tranh chấp về tài sản chịu án phí 300.000 đồng. Khi có tranh chấp về chia tài sản, đây là vụ việc có giá ngạch, án phí được tính lũy tiến theo giá trị phần tài sản tranh chấp. Mỗi bên chịu án phí tương ứng với giá trị phần tài sản mà mình được chia. Vì vậy, việc định giá tài sản (đặc biệt là bất động sản) có ảnh hưởng trực tiếp đến mức án phí.

## Khuyến nghị từ NTVLaw

Để bảo vệ quyền lợi khi chia tài sản, các bên nên chuẩn bị đầy đủ chứng cứ về nguồn gốc và công sức đóng góp đối với từng tài sản, cân nhắc phương án thỏa thuận để tiết kiệm thời gian và chi phí, đồng thời lưu ý giải quyết cả các khoản nợ chung. NTVLaw hỗ trợ khách hàng tư vấn, thu thập chứng cứ, định giá tài sản và tham gia bảo vệ quyền lợi trong các vụ việc ly hôn, chia tài sản chung. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "hon-nhan-gia-dinh",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-17",
    image: "/kien-thuc/chia-tai-san-ly-hon.jpg",
  },
  {
    id: "23",
    slug: "quyen-nuoi-con-nghia-vu-cap-duong-sau-ly-hon",
    title: "Quyền nuôi con và nghĩa vụ cấp dưỡng sau ly hôn",
    excerpt:
      "Sau ly hôn, việc giao con cho ai trực tiếp nuôi căn cứ vào quyền lợi về mọi mặt của con; con dưới 36 tháng tuổi được ưu tiên giao cho mẹ, con từ đủ 7 tuổi phải xem xét nguyện vọng theo Luật Hôn nhân và gia đình 2014.",
    content: `Quyền nuôi con và nghĩa vụ cấp dưỡng là vấn đề được cha mẹ quan tâm hàng đầu khi ly hôn. Pháp luật hướng đến mục tiêu cao nhất là bảo đảm quyền lợi về mọi mặt của con, đồng thời duy trì trách nhiệm của cả cha và mẹ sau khi hôn nhân chấm dứt.

![Bàn tay cha mẹ nắm tay con nhỏ](/kien-thuc/quyen-nuoi-con-nghia-vu-cap-duong-sau-ly-hon-mh.jpg =1200x675)

## Ai được quyền trực tiếp nuôi con

Theo Điều 81 Luật Hôn nhân và gia đình 2014 (Luật số 52/2014/QH13), vợ chồng thỏa thuận về người trực tiếp nuôi con; nếu không thỏa thuận được thì Tòa án quyết định giao con cho một bên trực tiếp nuôi căn cứ vào quyền lợi về mọi mặt của con. Có ba mốc tuổi pháp lý cần lưu ý:

- Con dưới 36 tháng tuổi được giao cho mẹ trực tiếp nuôi, trừ trường hợp người mẹ không đủ điều kiện để trực tiếp trông nom, chăm sóc, nuôi dưỡng, giáo dục con hoặc cha mẹ có thỏa thuận khác phù hợp với lợi ích của con;
- Con từ đủ 07 tuổi trở lên thì phải xem xét nguyện vọng của con;
- Con đã thành niên (đủ 18 tuổi) thường chấm dứt việc cấp dưỡng, trừ khi con mất năng lực hành vi dân sự hoặc không có khả năng lao động và không có tài sản để tự nuôi mình.

Trên thực tế, "quyền lợi về mọi mặt của con" được Tòa án xem xét dựa trên cả điều kiện vật chất (thu nhập, chỗ ở) lẫn điều kiện tinh thần (thời gian chăm sóc, môi trường sống, sự gắn bó, đạo đức, lối sống). Người có thu nhập cao hơn không đương nhiên được quyền nuôi con nếu bên kia chứng minh bảo đảm tốt hơn cho sự phát triển toàn diện của con.

## Nghĩa vụ cấp dưỡng của người không trực tiếp nuôi con

Điều 82 quy định cha, mẹ không trực tiếp nuôi con có nghĩa vụ cấp dưỡng cho con. Về mức cấp dưỡng, Điều 116 xác định mức cấp dưỡng do người có nghĩa vụ và người được cấp dưỡng (hoặc người giám hộ) thỏa thuận, căn cứ vào thu nhập, khả năng thực tế của người có nghĩa vụ cấp dưỡng và nhu cầu thiết yếu của người được cấp dưỡng; nếu không thỏa thuận được thì yêu cầu Tòa án giải quyết.

Pháp luật không ấn định một mức cấp dưỡng cố định bằng con số cụ thể. Tòa án quyết định trên cơ sở thu nhập của người cấp dưỡng và nhu cầu thực tế của con. Khi có lý do chính đáng, mức cấp dưỡng có thể được thay đổi theo thỏa thuận hoặc theo quyết định của Tòa án. Về phương thức, theo Điều 117, việc cấp dưỡng có thể thực hiện định kỳ hằng tháng, hằng quý, nửa năm, hằng năm hoặc một lần.

## Quyền thăm nom con

Người không trực tiếp nuôi con có quyền, nghĩa vụ thăm nom con mà không ai được cản trở (Điều 82). Ngược lại, người trực tiếp nuôi con không được cản trở người kia thăm nom, chăm sóc, nuôi dưỡng, giáo dục con (Điều 83). Nếu người không trực tiếp nuôi con lạm dụng việc thăm nom để cản trở hoặc gây ảnh hưởng xấu đến việc trông nom, chăm sóc, giáo dục con thì người trực tiếp nuôi con có quyền yêu cầu Tòa án hạn chế quyền thăm nom.

Cấp dưỡng và thăm nom là hai quyền, nghĩa vụ độc lập. Việc một bên chậm hoặc không cấp dưỡng không làm mất quyền thăm con; tuy nhiên, trốn tránh nghĩa vụ cấp dưỡng có thể bị cưỡng chế thi hành án, xử phạt hành chính, thậm chí bị xem xét trách nhiệm hình sự trong trường hợp luật định.

## Thay đổi người trực tiếp nuôi con

Sau khi ly hôn, theo Điều 84, người trực tiếp nuôi con có thể được thay đổi khi cha mẹ thỏa thuận thay đổi phù hợp với lợi ích của con, hoặc khi người đang trực tiếp nuôi con không còn đủ điều kiện trực tiếp trông nom, chăm sóc, nuôi dưỡng, giáo dục con. Việc thay đổi cũng phải xem xét nguyện vọng của con từ đủ 07 tuổi trở lên. Ngoài cha mẹ, người thân thích, cơ quan quản lý nhà nước về gia đình, về trẻ em và Hội Liên hiệp Phụ nữ cũng có quyền yêu cầu thay đổi người trực tiếp nuôi con trong các trường hợp luật định.

## Thẩm quyền giải quyết

Từ ngày 01/7/2025, theo mô hình tổ chức Tòa án mới, vụ việc ly hôn, tranh chấp về nuôi con, cấp dưỡng ở cấp sơ thẩm thuộc thẩm quyền của Tòa án nhân dân khu vực. Người có yêu cầu cần xác định đúng Tòa án có thẩm quyền theo nơi cư trú, làm việc của các bên để tránh bị trả lại đơn.

## Khuyến nghị từ NTVLaw

Để giành và giữ quyền nuôi con, cha hoặc mẹ cần chuẩn bị chứng cứ chứng minh điều kiện nuôi dưỡng tốt nhất cho con về cả vật chất lẫn tinh thần. Về cấp dưỡng, nên thỏa thuận rõ mức và phương thức, đồng thời lưu giữ chứng từ thực hiện. NTVLaw hỗ trợ khách hàng tư vấn và tham gia giải quyết các tranh chấp về quyền nuôi con, cấp dưỡng, thay đổi người trực tiếp nuôi con. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "hon-nhan-gia-dinh",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-15",
    image: "/kien-thuc/quyen-nuoi-con-sau-ly-hon.jpg",
  },
  {
    id: "24",
    slug: "dieu-kien-thu-tuc-huong-an-treo",
    title: "Điều kiện và thủ tục hưởng án treo theo quy định hiện hành",
    excerpt:
      "Án treo là biện pháp miễn chấp hành hình phạt tù có điều kiện, chỉ áp dụng khi người bị kết án đáp ứng đầy đủ các điều kiện theo Điều 65 Bộ luật Hình sự 2015 và Nghị quyết 02/2018/NQ-HĐTP (sửa đổi bởi Nghị quyết 01/2022/NQ-HĐTP).",
    content: `Án treo là chế định thể hiện chính sách khoan hồng của pháp luật hình sự. Tuy nhiên, không phải trường hợp nào bị phạt tù cũng được hưởng án treo. Việc hiểu đúng bản chất và điều kiện hưởng án treo giúp người bị buộc tội và gia đình có định hướng phù hợp.

![Người dân ký văn bản cam kết tại bàn làm việc](/kien-thuc/dieu-kien-thu-tuc-huong-an-treo-mh.jpg =1200x675)

## Án treo là gì

Án treo không phải là một hình phạt, mà là biện pháp miễn chấp hành hình phạt tù có điều kiện. Khi cho hưởng án treo, Tòa án ấn định một thời gian thử thách; nếu người được hưởng án treo chấp hành tốt trong thời gian thử thách thì không phải chấp hành hình phạt tù đã tuyên.

Căn cứ pháp lý là Điều 65 Bộ luật Hình sự 2015 (Luật số 100/2015/QH13, sửa đổi, bổ sung năm 2017), được hướng dẫn chi tiết tại Nghị quyết 02/2018/NQ-HĐTP của Hội đồng Thẩm phán Tòa án nhân dân tối cao, sửa đổi, bổ sung bởi Nghị quyết 01/2022/NQ-HĐTP.

## Các điều kiện để được hưởng án treo

Theo hướng dẫn hiện hành, người bị xử phạt tù được xem xét cho hưởng án treo khi có đủ các điều kiện:

- Bị xử phạt tù không quá 03 năm;
- Có nhân thân tốt. Ngoài lần phạm tội này, người phạm tội chấp hành chính sách, pháp luật và thực hiện đầy đủ nghĩa vụ của công dân ở nơi cư trú, nơi làm việc. Một số trường hợp nhân thân chưa thật sự tốt vẫn có thể được xem xét theo hướng dẫn bổ sung;
- Có từ 02 tình tiết giảm nhẹ trách nhiệm hình sự trở lên, trong đó có ít nhất 01 tình tiết giảm nhẹ quy định tại khoản 1 Điều 51 Bộ luật Hình sự và không có tình tiết tăng nặng. Trường hợp có tình tiết tăng nặng thì số tình tiết giảm nhẹ phải nhiều hơn số tình tiết tăng nặng từ 02 tình tiết trở lên;
- Có nơi cư trú rõ ràng hoặc nơi làm việc ổn định để cơ quan, tổ chức có thẩm quyền giám sát, giáo dục;
- Xét thấy không cần phải bắt chấp hành hình phạt tù nếu người phạm tội có khả năng tự cải tạo và việc cho hưởng án treo không gây nguy hiểm cho xã hội, không ảnh hưởng xấu đến an ninh, trật tự, an toàn xã hội.

Cần lưu ý, "02 tình tiết giảm nhẹ" không chỉ là số lượng đơn thuần: bắt buộc phải có ít nhất một tình tiết thuộc khoản 1 Điều 51 (tình tiết luật định), tình tiết do Tòa án tự ghi nhận không thay thế được yêu cầu này.

## Thời gian thử thách

Thời gian thử thách của án treo bằng hai lần mức hình phạt tù, nhưng không được dưới 01 năm và không được quá 05 năm. Thời gian thử thách được tính từ ngày tuyên án sơ thẩm cho hưởng án treo. Trong thời gian thử thách, nếu đã chấp hành được một phần hai thời gian thử thách và có nhiều tiến bộ, người được hưởng án treo có thể được xem xét rút ngắn thời gian thử thách.

## Các trường hợp không cho hưởng án treo

Hướng dẫn hiện hành liệt kê nhiều trường hợp không cho hưởng án treo, trong đó có: người chủ mưu, cầm đầu, chỉ huy, ngoan cố chống đối, côn đồ, dùng thủ đoạn xảo quyệt, phạm tội có tính chất chuyên nghiệp, lợi dụng chức vụ quyền hạn để trục lợi; người phạm tội bỏ trốn và đã bị bắt theo quyết định truy nã (trừ trường hợp đã ra đầu thú trước khi có quyết định đưa vụ án ra xét xử); người được hưởng án treo phạm tội mới trong thời gian thử thách; người bị xét xử cùng một lần về nhiều tội hoặc phạm tội nhiều lần (trừ một số ngoại lệ); người tái phạm, tái phạm nguy hiểm.

## Hậu quả khi vi phạm thời gian thử thách

Trong thời gian thử thách, nếu người được hưởng án treo cố ý vi phạm nghĩa vụ từ 02 lần trở lên thì Tòa án có thể buộc họ phải chấp hành hình phạt tù của bản án đã cho hưởng án treo. Trường hợp phạm tội mới trong thời gian thử thách, họ phải chấp hành hình phạt của bản án mới tổng hợp với hình phạt tù của bản án trước.

## Khuyến nghị từ NTVLaw

Ngay cả khi đáp ứng đủ các điều kiện hình thức, việc cho hưởng án treo vẫn thuộc thẩm quyền cân nhắc của Tòa án chứ không đương nhiên. Vì vậy, việc thu thập đầy đủ tình tiết giảm nhẹ và trình bày thuyết phục có vai trò quan trọng. NTVLaw hỗ trợ khách hàng đánh giá khả năng được hưởng án treo, chuẩn bị tài liệu về nhân thân và tình tiết giảm nhẹ, tham gia bào chữa tại các giai đoạn tố tụng. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "hinh-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-12",
    image: "/kien-thuc/dieu-kien-huong-an-treo.jpg",
  },
  {
    id: "25",
    slug: "quyen-bao-chua-moi-luat-su-khi-bi-khoi-to-tam-giam",
    title: "Quyền bào chữa và mời luật sư khi bị khởi tố, tạm giữ, tạm giam",
    excerpt:
      "Quyền bào chữa là quyền hiến định, phát sinh ngay từ khi một người bị bắt, tạm giữ chứ không chờ đến khi ra tòa. Người bị buộc tội và người thân có quyền mời luật sư tham gia bào chữa theo Bộ luật Tố tụng hình sự 2015.",
    content: `Khi một người bị bắt, tạm giữ, khởi tố, việc mời luật sư sớm có ý nghĩa quan trọng để bảo vệ quyền và lợi ích hợp pháp của họ. Pháp luật tố tụng hình sự Việt Nam ghi nhận quyền bào chữa là một trong những quyền cơ bản của người bị buộc tội.

![Luật sư trao đổi hồ sơ với thân chủ tại văn phòng](/kien-thuc/quyen-bao-chua-moi-luat-su-khi-bi-khoi-to-tam-giam-mh.jpg =1200x675)

## Quyền bào chữa là quyền hiến định

Điều 31 Hiến pháp 2013 khẳng định người bị bắt, tạm giữ, tạm giam, khởi tố, điều tra, truy tố, xét xử có quyền tự bào chữa, nhờ luật sư hoặc người khác bào chữa. Nguyên tắc này được cụ thể hóa tại Điều 16 Bộ luật Tố tụng hình sự 2015 (Luật số 101/2015/QH13, sửa đổi, bổ sung năm 2021): người bị buộc tội có quyền tự bào chữa, nhờ luật sư hoặc người khác bào chữa.

Như vậy, quyền bào chữa phát sinh rất sớm, ngay từ khi một người bị bắt hoặc bị tạm giữ, chứ không phải chờ đến giai đoạn xét xử.

## Ai có thể làm người bào chữa

Theo Điều 72, người bào chữa có thể là luật sư, người đại diện của người bị buộc tội, bào chữa viên nhân dân hoặc trợ giúp viên pháp lý trong trường hợp người bị buộc tội thuộc đối tượng được trợ giúp pháp lý. Điều luật cũng quy định những người không được làm người bào chữa.

Người bị buộc tội có quyền tự mình mời người bào chữa. Trong trường hợp người bị tạm giữ, tạm giam chưa thể tự mình thực hiện, người thân thích (cha, mẹ, vợ, chồng…) có thể đứng ra mời luật sư.

## Thời điểm luật sư tham gia tố tụng

Điều 74 quy định thời điểm người bào chữa tham gia tố tụng. Theo nguyên tắc chung, người bào chữa tham gia từ khi khởi tố bị can. Trường hợp bắt, tạm giữ người thì người bào chữa tham gia từ khi người bị bắt có mặt tại trụ sở của Cơ quan điều tra hoặc từ khi có quyết định tạm giữ — tức là sớm hơn cả thời điểm khởi tố bị can. Riêng đối với một số tội xâm phạm an ninh quốc gia cần giữ bí mật điều tra, việc tham gia của người bào chữa có thể được quyết định từ khi kết thúc điều tra.

## Thủ tục đăng ký bào chữa

Theo Điều 78, để tham gia tố tụng, người bào chữa phải thực hiện thủ tục đăng ký bào chữa, xuất trình các giấy tờ theo quy định (đối với luật sư là thẻ luật sư kèm giấy yêu cầu hoặc giấy giới thiệu). Trong thời hạn 24 giờ kể từ khi nhận đủ giấy tờ hợp lệ, cơ quan có thẩm quyền tiến hành tố tụng kiểm tra và nếu không thuộc trường hợp từ chối thì vào sổ đăng ký bào chữa, gửi văn bản thông báo người bào chữa. Văn bản này có giá trị trong suốt quá trình tham gia tố tụng, không phải đăng ký lại ở từng giai đoạn, trừ trường hợp bị hủy bỏ hoặc thay đổi theo quy định.

## Các quyền cốt lõi của người bào chữa

Điều 73 quy định người bào chữa có nhiều quyền, trong đó quan trọng nhất gồm: gặp, hỏi người bị buộc tội; có mặt khi lấy lời khai của người bị bắt, người bị tạm giữ, khi hỏi cung bị can và sau mỗi lần lấy lời khai, hỏi cung được hỏi lại thân chủ; có mặt trong hoạt động đối chất, nhận dạng, nhận biết giọng nói; đọc, ghi chép, sao chụp tài liệu trong hồ sơ vụ án liên quan đến việc bào chữa kể từ khi kết thúc điều tra; thu thập, đưa ra chứng cứ, tài liệu, đồ vật, yêu cầu; đề nghị thay đổi người tiến hành tố tụng; khiếu nại và tham gia kháng cáo theo quy định.

Cần lưu ý, quyền đọc và sao chụp hồ sơ chỉ phát sinh từ khi kết thúc điều tra. Trong giai đoạn điều tra, vai trò của luật sư chủ yếu là gặp thân chủ, có mặt khi hỏi cung và đưa ra kiến nghị.

## Các trường hợp bắt buộc có người bào chữa

Theo Điều 76, nếu người bị buộc tội, người đại diện hoặc người thân thích của họ không mời người bào chữa thì cơ quan có thẩm quyền tiến hành tố tụng phải chỉ định người bào chữa trong các trường hợp: bị can, bị cáo về tội mà Bộ luật Hình sự quy định mức cao nhất của khung hình phạt là 20 năm tù, tù chung thân hoặc tử hình; người bị buộc tội có nhược điểm về thể chất mà không thể tự bào chữa, người có nhược điểm về tâm thần hoặc là người dưới 18 tuổi. Người được chỉ định bào chữa vẫn có quyền yêu cầu thay đổi hoặc từ chối người bào chữa, và chi phí trong các trường hợp này do Nhà nước chi trả.

## Khuyến nghị từ NTVLaw

Lời khuyên quan trọng nhất là nên mời luật sư càng sớm càng tốt, ngay từ khi bị tạm giữ, bởi giai đoạn đầu của quá trình tố tụng có ý nghĩa then chốt. Người thân có thể chủ động liên hệ luật sư khi người bị tạm giữ, tạm giam chưa thể tự thực hiện. NTVLaw cung cấp dịch vụ bào chữa, bảo vệ quyền và lợi ích hợp pháp cho người bị buộc tội trong các giai đoạn điều tra, truy tố, xét xử. Quý khách hàng cần hỗ trợ vui lòng liên hệ hotline 0938 676 864.`,
    category: "hinh-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-10",
    image: "/kien-thuc/quyen-bao-chua-moi-luat-su.jpg",
  },
  {
    id: "26",
    slug: "thu-tuc-khoi-kien-vu-an-dan-su",
    title: "Thủ tục khởi kiện vụ án dân sự: Hồ sơ, án phí và nộp đơn ở đâu sau cải cách 2025",
    excerpt:
      "Từ ngày 01/7/2025, vụ án dân sự ở cấp sơ thẩm chủ yếu thuộc thẩm quyền của Tòa án nhân dân khu vực. Bài viết hướng dẫn điều kiện khởi kiện, hồ sơ, trình tự thụ lý và án phí theo Bộ luật Tố tụng dân sự 2015 (sửa đổi năm 2025).",
    content: `Khởi kiện là bước đầu tiên để yêu cầu Tòa án bảo vệ quyền, lợi ích hợp pháp bị xâm phạm. Sau cải cách tổ chức Tòa án năm 2025, nhiều quy định về thẩm quyền và nơi nộp đơn đã thay đổi, người dân cần nắm rõ để tránh nhầm lẫn.

![Điền và ký đơn từ, hồ sơ trên bàn làm việc](/kien-thuc/thu-tuc-khoi-kien-vu-an-dan-su-mh.jpg =1200x675)

## Ai có quyền khởi kiện và điều kiện khởi kiện

Theo Điều 186 Bộ luật Tố tụng dân sự 2015 (Luật số 92/2015/QH13), cơ quan, tổ chức, cá nhân có quyền tự mình hoặc thông qua người đại diện hợp pháp khởi kiện để yêu cầu Tòa án bảo vệ quyền, lợi ích hợp pháp của mình. Điều 187 cho phép một số cơ quan, tổ chức khởi kiện để bảo vệ quyền, lợi ích của người khác hoặc lợi ích công cộng, lợi ích của Nhà nước.

Để khởi kiện hiệu quả, người khởi kiện cần lưu ý: vụ việc còn trong thời hiệu khởi kiện; thuộc thẩm quyền giải quyết của Tòa án; và chưa được giải quyết bằng bản án, quyết định đã có hiệu lực pháp luật.

## Nộp đơn ở Tòa án nào sau cải cách 01/7/2025

Đây là nội dung thay đổi quan trọng nhất. Từ ngày 01/7/2025, hệ thống Tòa án không còn Tòa án nhân dân cấp huyện; thay vào đó, việc giải quyết sơ thẩm vụ án dân sự chủ yếu thuộc thẩm quyền của Tòa án nhân dân khu vực. Bộ luật Tố tụng dân sự đã được sửa đổi, bổ sung bởi Luật số 85/2025/QH15 (hiệu lực 01/7/2025) để phù hợp với mô hình tổ chức mới.

Về thẩm quyền theo lãnh thổ (Điều 39), nguyên tắc chung là Tòa án nơi bị đơn cư trú, làm việc (hoặc nơi có trụ sở nếu bị đơn là tổ chức) có thẩm quyền giải quyết; đối với tranh chấp về bất động sản thì Tòa án nơi có bất động sản có thẩm quyền. Các bên cũng có thể thỏa thuận bằng văn bản yêu cầu Tòa án nơi nguyên đơn cư trú giải quyết trong một số trường hợp. Khi ghi tên Tòa án trong đơn, cần ghi đúng tên Tòa án nhân dân khu vực, tránh dùng tên Tòa án cấp huyện cũ đã không còn.

## Hồ sơ khởi kiện

Theo Điều 189, đơn khởi kiện phải có các nội dung chính: ngày, tháng, năm làm đơn; tên Tòa án nhận đơn; tên, nơi cư trú, địa chỉ của người khởi kiện, người bị kiện, người có quyền lợi, nghĩa vụ liên quan; quyền, lợi ích hợp pháp bị xâm phạm và những yêu cầu cụ thể đề nghị Tòa án giải quyết. Kèm theo đơn, người khởi kiện phải gửi các tài liệu, chứng cứ chứng minh cho yêu cầu của mình là có căn cứ và hợp pháp.

## Trình tự nộp đơn và thụ lý

Người khởi kiện có thể nộp đơn trực tiếp tại Tòa án, gửi qua dịch vụ bưu chính hoặc gửi trực tuyến qua Cổng dịch vụ công của Tòa án. Sau khi nhận đơn, Tòa án xem xét và có thể yêu cầu sửa đổi, bổ sung đơn, trả lại đơn hoặc tiến hành thụ lý.

Theo Điều 195, khi vụ án thuộc thẩm quyền, Thẩm phán dự tính số tiền tạm ứng án phí và thông báo cho người khởi kiện nộp. Người khởi kiện nộp tạm ứng án phí trong thời hạn 07 ngày kể từ ngày nhận được giấy báo; Tòa án thụ lý vụ án kể từ ngày người khởi kiện nộp biên lai thu tiền tạm ứng án phí (trường hợp được miễn hoặc không phải nộp thì Tòa án thụ lý khi nhận được đơn và tài liệu kèm theo).

## Án phí và thời hiệu

Theo Nghị quyết 326/2016/UBTVQH14, án phí dân sự sơ thẩm đối với vụ việc không có giá ngạch là 300.000 đồng (riêng tranh chấp kinh doanh, thương mại là 3.000.000 đồng). Đối với vụ việc có giá ngạch, án phí được tính lũy tiến theo giá trị tài sản tranh chấp. Tiền tạm ứng án phí đối với vụ án có giá ngạch bằng 50% mức án phí mà Tòa án dự tính.

Về thời hiệu, cần lưu ý một số mốc: thời hiệu khởi kiện tranh chấp hợp đồng là 03 năm, bồi thường thiệt hại ngoài hợp đồng là 03 năm kể từ ngày người có quyền biết hoặc phải biết quyền, lợi ích của mình bị xâm phạm (theo Bộ luật Dân sự 2015). Tòa án chỉ áp dụng quy định về thời hiệu khi có yêu cầu của một bên trước khi Tòa án cấp sơ thẩm ra bản án.

## Khuyến nghị từ NTVLaw

Chuẩn bị đầy đủ chứng cứ ngay từ đầu, xác định đúng Tòa án có thẩm quyền và nộp tạm ứng án phí đúng hạn là những yếu tố quyết định để vụ án được thụ lý thuận lợi. NTVLaw hỗ trợ khách hàng đánh giá khả năng thắng kiện, soạn đơn khởi kiện, thu thập chứng cứ và tham gia tố tụng. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "toa-an",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-08",
    image: "/kien-thuc/thu-tuc-khoi-kien-dan-su.jpg",
  },
  {
    id: "27",
    slug: "thu-tuc-khang-cao-khang-nghi-ban-an-so-tham",
    title: "Kháng cáo, kháng nghị bản án sơ thẩm: Thời hạn và thủ tục phúc thẩm",
    excerpt:
      "Đương sự có quyền kháng cáo bản án sơ thẩm chưa có hiệu lực trong thời hạn 15 ngày kể từ ngày tuyên án; Viện kiểm sát có quyền kháng nghị. Bài viết hướng dẫn thủ tục phúc thẩm theo Bộ luật Tố tụng dân sự 2015 và mô hình Tòa án mới từ 01/7/2025.",
    content: `Khi không đồng ý với bản án, quyết định sơ thẩm, đương sự có quyền kháng cáo để yêu cầu Tòa án cấp trên xét xử lại. Nắm vững thời hạn và thủ tục kháng cáo là điều kiện tiên quyết để bảo vệ quyền lợi ở giai đoạn phúc thẩm.

![Luật sư nghiên cứu hồ sơ, tài liệu vụ án](/kien-thuc/thu-tuc-khang-cao-khang-nghi-ban-an-so-tham-mh.jpg =1200x675)

## Phúc thẩm là gì

Phúc thẩm là việc Tòa án cấp trên trực tiếp xét xử lại vụ án mà bản án, quyết định sơ thẩm chưa có hiệu lực pháp luật bị kháng cáo hoặc kháng nghị. Theo mô hình tổ chức Tòa án từ ngày 01/7/2025, bản án sơ thẩm do Tòa án nhân dân khu vực tuyên sẽ do Tòa án nhân dân cấp tỉnh xét xử phúc thẩm khi có kháng cáo, kháng nghị.

## Ai có quyền kháng cáo, ai kháng nghị

Theo Điều 271 Bộ luật Tố tụng dân sự 2015, đương sự, người đại diện hợp pháp của đương sự, cơ quan, tổ chức, cá nhân khởi kiện có quyền kháng cáo bản án, quyết định tạm đình chỉ, đình chỉ giải quyết vụ án của Tòa án cấp sơ thẩm để yêu cầu Tòa án cấp phúc thẩm giải quyết lại.

Bên cạnh quyền kháng cáo của đương sự, Viện kiểm sát có quyền kháng nghị. Theo mô hình mới, bản án do Tòa án nhân dân khu vực tuyên thì Viện kiểm sát cùng cấp là Viện kiểm sát khu vực, Viện kiểm sát cấp trên trực tiếp là Viện kiểm sát cấp tỉnh có quyền kháng nghị theo thẩm quyền.

## Thời hạn kháng cáo, kháng nghị

Đây là nội dung quan trọng nhất cần ghi nhớ:

- Thời hạn kháng cáo đối với bản án sơ thẩm là 15 ngày kể từ ngày tuyên án. Đối với đương sự không có mặt tại phiên tòa hoặc không có mặt khi tuyên án thì thời hạn tính từ ngày họ nhận được bản án hoặc bản án được niêm yết;
- Thời hạn kháng cáo đối với quyết định tạm đình chỉ, đình chỉ giải quyết vụ án là 07 ngày kể từ ngày đương sự nhận được quyết định hoặc kể từ ngày quyết định được niêm yết;
- Thời hạn kháng nghị của Viện kiểm sát cùng cấp đối với bản án sơ thẩm là 15 ngày, của Viện kiểm sát cấp trên trực tiếp là 01 tháng kể từ ngày tuyên án.

Trường hợp kháng cáo quá hạn, theo Điều 275, có thể được xem xét chấp nhận nếu có lý do chính đáng.

## Cách nộp đơn kháng cáo

Một điểm người dân thường nhầm lẫn: đơn kháng cáo được nộp tại Tòa án đã xét xử sơ thẩm (tức Tòa án nhân dân khu vực đã ra bản án), chứ không nộp thẳng lên Tòa án cấp phúc thẩm. Tòa án sơ thẩm kiểm tra rồi chuyển hồ sơ lên Tòa án nhân dân cấp tỉnh để xét xử phúc thẩm. Như vậy, cần phân biệt "nơi nộp đơn kháng cáo" (Tòa án khu vực) và "nơi xét xử phúc thẩm" (Tòa án cấp tỉnh).

Khi gửi đơn kháng cáo qua dịch vụ bưu chính, ngày kháng cáo được xác định theo ngày đóng dấu của tổ chức bưu chính nơi gửi. Vì vậy, nên giữ lại biên lai, vận đơn để chứng minh đã nộp đơn đúng hạn.

## Hậu quả của kháng cáo, kháng nghị

Phần bản án, quyết định sơ thẩm bị kháng cáo, kháng nghị thì chưa được đưa ra thi hành, trừ trường hợp pháp luật quy định cho thi hành ngay. Phần bản án, quyết định không bị kháng cáo, kháng nghị thì có hiệu lực pháp luật và được thi hành. Tòa án cấp phúc thẩm chỉ xem xét lại phần của bản án, quyết định sơ thẩm có kháng cáo, kháng nghị hoặc có liên quan đến việc xem xét nội dung kháng cáo, kháng nghị. Do đó, đương sự cần cân nhắc kháng cáo toàn bộ hay chỉ một phần bản án.

## Án phí phúc thẩm

Theo Nghị quyết 326/2016/UBTVQH14, án phí phúc thẩm là mức cố định, không tính theo giá ngạch. Người kháng cáo phải nộp tạm ứng án phí phúc thẩm theo thông báo của Tòa án. Về nghĩa vụ chịu án phí, người kháng cáo phải chịu án phí phúc thẩm nếu Tòa án cấp phúc thẩm giữ nguyên bản án sơ thẩm; nếu bản án sơ thẩm bị sửa hoặc bị hủy thì người kháng cáo không phải chịu án phí phúc thẩm.

## Khuyến nghị từ NTVLaw

Thời hạn kháng cáo 15 ngày là rất ngắn và dễ bị bỏ lỡ. Ngay khi nhận được bản án sơ thẩm, đương sự nên khẩn trương đánh giá căn cứ kháng cáo và chuẩn bị đơn. NTVLaw hỗ trợ khách hàng đánh giá bản án sơ thẩm, soạn đơn kháng cáo và tham gia bảo vệ quyền lợi tại phiên tòa phúc thẩm. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "toa-an",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-05",
    image: "/kien-thuc/thu-tuc-khang-cao-phuc-tham.jpg",
  },
  {
    id: "28",
    slug: "lap-di-chuc-hop-phap-chia-thua-ke",
    title: "Lập di chúc hợp pháp và chia thừa kế: Những quy định cần biết",
    excerpt:
      "Di chúc chỉ có hiệu lực khi đáp ứng điều kiện về người lập, tính tự nguyện, nội dung và hình thức theo Bộ luật Dân sự 2015. Khi không có di chúc hợp pháp, di sản được chia theo pháp luật theo ba hàng thừa kế.",
    content: `Lập di chúc và chia thừa kế là vấn đề gắn liền với mỗi gia đình. Việc hiểu đúng điều kiện để di chúc hợp pháp và thứ tự chia thừa kế theo pháp luật giúp bảo vệ ý nguyện của người để lại di sản và hạn chế tranh chấp giữa những người thừa kế.

![Người lớn tuổi ký văn bản quan trọng tại bàn làm việc](/kien-thuc/lap-di-chuc-hop-phap-chia-thua-ke-mh.jpg =1200x675)

## Ai được lập di chúc và điều kiện hợp pháp

Theo Điều 625 Bộ luật Dân sự 2015 (Luật số 91/2015/QH13), người thành niên, minh mẫn, sáng suốt trong khi lập di chúc, không bị lừa dối, đe dọa, cưỡng ép có quyền lập di chúc. Người từ đủ 15 tuổi đến chưa đủ 18 tuổi được lập di chúc nếu được cha, mẹ hoặc người giám hộ đồng ý về việc lập di chúc.

Điều 630 quy định di chúc hợp pháp phải đáp ứng: người lập di chúc minh mẫn, sáng suốt, không bị lừa dối, đe dọa, cưỡng ép; nội dung không vi phạm điều cấm của luật, không trái đạo đức xã hội; hình thức không trái quy định của luật. Lưu ý một số trường hợp đặc biệt: di chúc của người bị hạn chế về thể chất hoặc của người không biết chữ phải được người làm chứng lập thành văn bản và có công chứng hoặc chứng thực.

## Các hình thức di chúc

Theo Điều 627, di chúc phải được lập thành văn bản; nếu không thể lập được di chúc bằng văn bản thì có thể di chúc miệng. Điều 628 quy định di chúc bằng văn bản gồm bốn loại: di chúc không có người làm chứng; di chúc có người làm chứng; di chúc có công chứng; di chúc có chứng thực.

Đối với di chúc miệng (Điều 629), chỉ áp dụng khi tính mạng một người bị cái chết đe dọa và không thể lập di chúc bằng văn bản. Di chúc miệng được coi là hợp pháp nếu người lập thể hiện ý chí cuối cùng trước mặt ít nhất hai người làm chứng, và ngay sau đó những người làm chứng ghi chép lại, cùng ký tên hoặc điểm chỉ; trong thời hạn 05 ngày làm việc, di chúc phải được công chứng viên hoặc cơ quan có thẩm quyền chứng thực xác nhận chữ ký hoặc điểm chỉ của người làm chứng. Sau 03 tháng kể từ thời điểm lập di chúc miệng mà người đó còn sống, minh mẫn, sáng suốt thì di chúc miệng mặc nhiên bị hủy bỏ.

Di chúc viết tay không công chứng, chứng thực vẫn có thể hợp pháp nếu đáp ứng các điều kiện về nội dung và hình thức, nhưng dễ bị tranh chấp về tính xác thực. Vì vậy, nên công chứng hoặc chứng thực để tăng giá trị chứng cứ.

## Người thừa kế không phụ thuộc vào nội dung di chúc

Đây là quy định quan trọng tại Điều 644. Những người sau đây vẫn được hưởng phần di sản bằng hai phần ba suất của một người thừa kế theo pháp luật, ngay cả khi không được người lập di chúc cho hưởng hoặc chỉ cho hưởng phần ít hơn: con chưa thành niên, cha, mẹ, vợ, chồng; con thành niên mà không có khả năng lao động. Quy định này nhằm bảo vệ những người thân phụ thuộc, trừ trường hợp họ từ chối nhận di sản hoặc không có quyền hưởng di sản theo luật.

## Chia thừa kế theo pháp luật

Khi không có di chúc, di chúc không hợp pháp, hoặc người thừa kế theo di chúc không còn, di sản được chia theo pháp luật theo Điều 650 và Điều 651. Những người thừa kế theo pháp luật được quy định theo ba hàng:

- Hàng thừa kế thứ nhất: vợ, chồng, cha đẻ, mẹ đẻ, cha nuôi, mẹ nuôi, con đẻ, con nuôi của người chết;
- Hàng thừa kế thứ hai: ông nội, bà nội, ông ngoại, bà ngoại, anh ruột, chị ruột, em ruột của người chết; cháu ruột của người chết mà người chết là ông nội, bà nội, ông ngoại, bà ngoại;
- Hàng thừa kế thứ ba: cụ nội, cụ ngoại; bác ruột, chú ruột, cậu ruột, cô ruột, dì ruột; cháu ruột, chắt ruột theo quan hệ luật định.

Những người thừa kế cùng hàng được hưởng phần di sản bằng nhau. Người ở hàng thừa kế sau chỉ được hưởng thừa kế nếu không còn ai ở hàng thừa kế trước do đã chết, không có quyền hưởng, bị truất quyền hoặc từ chối nhận di sản.

## Thời hiệu thừa kế

Theo Điều 623, thời hiệu để người thừa kế yêu cầu chia di sản là 30 năm đối với bất động sản và 10 năm đối với động sản, kể từ thời điểm mở thừa kế. Hết thời hạn này thì di sản thuộc về người thừa kế đang quản lý di sản đó. Thời hiệu để người thừa kế yêu cầu xác nhận hoặc bác bỏ quyền thừa kế của người khác là 10 năm kể từ thời điểm mở thừa kế. Nhiều tranh chấp đất đai kéo dài nhiều thế hệ dễ bỏ lỡ các mốc thời hiệu này.

## Khuyến nghị từ NTVLaw

Để di chúc phát huy hiệu lực và tránh tranh chấp, nên lập di chúc rõ ràng về nội dung, bảo đảm đúng hình thức và cân nhắc công chứng, chứng thực. Khi chia thừa kế, cần xác định đúng di sản, hàng thừa kế và thời hiệu. NTVLaw hỗ trợ khách hàng soạn thảo di chúc, tư vấn và giải quyết tranh chấp thừa kế. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-03",
    image: "/kien-thuc/lap-di-chuc-chia-thua-ke.jpg",
  },
  {
    id: "29",
    slug: "thu-tuc-cong-chung-hop-dong-giao-dich-2025",
    title: "Thủ tục công chứng hợp đồng, giao dịch theo Luật Công chứng 2024",
    excerpt:
      "Luật Công chứng 2024 có hiệu lực từ 01/7/2025 bổ sung chế định công chứng điện tử và khẳng định giá trị chứng cứ của văn bản công chứng. Nhiều giao dịch về nhà đất vẫn bắt buộc công chứng hoặc chứng thực.",
    content: `Công chứng là một bước pháp lý quan trọng bảo đảm an toàn cho các hợp đồng, giao dịch. Luật Công chứng 2024 đã thay thế Luật Công chứng 2014 với nhiều điểm mới, trong đó đáng chú ý nhất là chế định công chứng điện tử.

![Ký kết văn bản, hợp đồng tại bàn làm việc](/kien-thuc/thu-tuc-cong-chung-hop-dong-giao-dich-2025-mh.jpg =1200x675)

## Luật Công chứng 2024 và giá trị pháp lý của văn bản công chứng

Luật Công chứng 2024 (Luật số 46/2024/QH15) có hiệu lực từ ngày 01/7/2025, thay thế Luật Công chứng 2014. Theo Điều 6, văn bản công chứng có hiệu lực kể từ thời điểm được công chứng viên ký và tổ chức hành nghề công chứng đóng dấu. Hợp đồng, giao dịch được công chứng có giá trị thực hiện đối với các bên liên quan; đồng thời có giá trị chứng cứ: những tình tiết, sự kiện trong văn bản công chứng không phải chứng minh, trừ trường hợp bị Tòa án tuyên bố là vô hiệu.

Chính giá trị chứng cứ này là lý do nên công chứng hợp đồng ngay cả khi pháp luật không bắt buộc: khi xảy ra tranh chấp, các tình tiết đã được công chứng không phải chứng minh lại, tạo lợi thế lớn cho các bên.

## Một số điểm mới nổi bật

Luật Công chứng 2024 có nhiều điểm mới đáng chú ý:

- Bổ sung chế định công chứng điện tử, áp dụng từ 01/7/2025, với hai hình thức là công chứng điện tử trực tiếp (các bên ký trước mặt công chứng viên và được chứng nhận bằng chữ ký số) và công chứng điện tử trực tuyến (các bên giao kết tại các địa điểm khác nhau dưới sự chứng kiến trực tuyến của công chứng viên);
- Bảo hiểm trách nhiệm nghề nghiệp của công chứng viên là loại hình bảo hiểm bắt buộc;
- Quy định về độ tuổi hành nghề của công chứng viên và các điều khoản chuyển tiếp;
- Chuyển việc chứng nhận bản dịch sang hình thức chứng thực chữ ký người dịch.

Công chứng điện tử trực tuyến mở ra khả năng công chứng từ xa, hữu ích cho khách hàng ở xa hoặc ở nước ngoài, song điều kiện và phạm vi áp dụng cụ thể được hướng dẫn bởi văn bản dưới luật.

## Phân biệt công chứng và chứng thực

Nhiều người nhầm lẫn giữa công chứng và chứng thực:

- Công chứng do công chứng viên của tổ chức hành nghề công chứng (Phòng công chứng, Văn phòng công chứng) thực hiện; chứng nhận tính xác thực, hợp pháp của nội dung hợp đồng, giao dịch; công chứng viên chịu trách nhiệm về nội dung và văn bản công chứng có giá trị chứng cứ;
- Chứng thực do cơ quan nhà nước có thẩm quyền thực hiện; chủ yếu xác nhận bản sao đúng với bản chính, chữ ký đúng là của người ký, thời gian, địa điểm giao kết, mà không chịu trách nhiệm về nội dung của giao dịch.

Từ ngày 01/7/2025, cùng với việc tổ chức chính quyền địa phương hai cấp, Ủy ban nhân dân cấp xã có thẩm quyền chứng thực hợp đồng, giao dịch, bản sao, chữ ký theo quy định. Khi nêu địa chỉ, tên cơ quan trong hồ sơ, cần sử dụng tên đơn vị hành chính cấp xã, phường mới.

## Những giao dịch bắt buộc công chứng, chứng thực

Việc một giao dịch có bắt buộc công chứng hay không do pháp luật chuyên ngành quy định, chủ yếu là pháp luật đất đai và nhà ở. Theo quy định hiện hành, các hợp đồng chuyển nhượng, tặng cho, thế chấp, góp vốn bằng quyền sử dụng đất (hoặc quyền sử dụng đất và tài sản gắn liền với đất) giữa cá nhân với nhau phải được công chứng hoặc chứng thực; hợp đồng mua bán, tặng cho nhà ở giữa cá nhân cũng thuộc diện này. Trường hợp một bên là tổ chức kinh doanh bất động sản thì việc công chứng, chứng thực thực hiện theo yêu cầu của các bên.

## Cập nhật: Luật Công chứng sửa đổi có hiệu lực từ 01/01/2027

Người đọc cần lưu ý, Luật sửa đổi, bổ sung một số điều của Luật Công chứng (Luật số 04/2026/QH16) có hiệu lực từ ngày 01/01/2027, theo hướng thu hẹp phạm vi một số giao dịch bắt buộc công chứng và điều chỉnh một số nội dung liên quan. Vì vậy, khi thực hiện giao dịch, các bên nên cập nhật quy định tại thời điểm giao kết. Tính đến hiện tại, quy định đang áp dụng vẫn là Luật Công chứng 2024.

## Khuyến nghị từ NTVLaw

Công chứng hợp đồng không chỉ là thủ tục bắt buộc trong nhiều trường hợp mà còn là biện pháp bảo vệ quyền lợi nhờ giá trị chứng cứ của văn bản công chứng. NTVLaw hỗ trợ khách hàng soạn thảo, rà soát hợp đồng, tư vấn về yêu cầu công chứng, chứng thực đối với từng loại giao dịch. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "dan-su",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-12-01",
    image: "/kien-thuc/thu-tuc-cong-chung-2024.jpg",
  },
  {
    id: "30",
    slug: "thu-tuc-chuyen-nhuong-quyen-su-dung-dat-mua-ban-nha-dat",
    title: "Thủ tục chuyển nhượng quyền sử dụng đất, mua bán nhà đất",
    excerpt:
      "Giao dịch chuyển nhượng quyền sử dụng đất giữa cá nhân phải đáp ứng điều kiện theo Luật Đất đai 2024, bắt buộc công chứng hoặc chứng thực và thực hiện đăng ký biến động. Bài viết hướng dẫn trình tự, thuế phí và những rủi ro cần tránh.",
    content: `Mua bán, chuyển nhượng nhà đất là giao dịch có giá trị lớn và tiềm ẩn nhiều rủi ro pháp lý. Nắm rõ điều kiện, trình tự và nghĩa vụ tài chính giúp các bên thực hiện giao dịch an toàn, tránh tranh chấp về sau.

![Mô hình ngôi nhà, chìa khóa và hồ sơ nhà đất trên bàn](/kien-thuc/thu-tuc-chuyen-nhuong-quyen-su-dung-dat-mua-ban-nha-dat-mh.jpg =1200x675)

## Điều kiện để được chuyển nhượng

Theo Điều 45 Luật Đất đai 2024 (Luật số 31/2024/QH15), người sử dụng đất được thực hiện quyền chuyển nhượng khi có đủ các điều kiện: có Giấy chứng nhận quyền sử dụng đất (trừ một số trường hợp luật định); đất không có tranh chấp hoặc tranh chấp đã được giải quyết bằng bản án, quyết định đã có hiệu lực; quyền sử dụng đất không bị kê biên, không bị áp dụng biện pháp khác để bảo đảm thi hành án; đất còn trong thời hạn sử dụng; và quyền sử dụng đất không bị áp dụng biện pháp khẩn cấp tạm thời.

## Hợp đồng phải công chứng hoặc chứng thực

Theo quy định của Luật Đất đai 2024, hợp đồng chuyển nhượng quyền sử dụng đất, quyền sử dụng đất và tài sản gắn liền với đất giữa cá nhân với nhau phải được công chứng hoặc chứng thực. Trường hợp một bên hoặc các bên là tổ chức kinh doanh bất động sản thì việc công chứng, chứng thực thực hiện theo yêu cầu của các bên.

## Trình tự thực hiện

Giao dịch chuyển nhượng nhà đất thường gồm ba bước chính:

- Công chứng hoặc chứng thực hợp đồng chuyển nhượng tại tổ chức hành nghề công chứng hoặc Ủy ban nhân dân cấp xã;
- Kê khai và nộp thuế, phí liên quan đến giao dịch;
- Nộp hồ sơ đăng ký biến động (sang tên) và nhận Giấy chứng nhận đã cập nhật thông tin người sử dụng đất mới.

Hồ sơ đăng ký biến động cơ bản gồm đơn đăng ký biến động theo mẫu, hợp đồng chuyển nhượng đã được công chứng, chứng thực, bản gốc Giấy chứng nhận, cùng tờ khai thuế, lệ phí và giấy tờ nhân thân của các bên.

## Các khoản thuế, phí phải nộp

Khi chuyển nhượng nhà đất, các bên có nghĩa vụ nộp:

- Thuế thu nhập cá nhân: 2% trên giá chuyển nhượng. Giao dịch chuyển nhượng bất động sản giữa những người có quan hệ thân thích theo quy định (như giữa vợ với chồng, cha mẹ với con…) thuộc trường hợp được miễn thuế;
- Lệ phí trước bạ: 0,5% tính trên giá tính lệ phí trước bạ theo quy định;
- Phí thẩm định hồ sơ và lệ phí cấp Giấy chứng nhận: do Hội đồng nhân dân cấp tỉnh quy định, nên mức thu khác nhau giữa các địa phương.

Các bên nên thỏa thuận rõ trong hợp đồng về việc ai chịu khoản thuế, phí nào. Việc kê khai giá chuyển nhượng thấp hơn giá thực tế nhằm giảm thuế là hành vi có rủi ro pháp lý, có thể bị truy thu và xử phạt về thuế; đồng thời, nếu xảy ra tranh chấp, Tòa án xử lý theo giá ghi trong hợp đồng khiến bên mua chịu thiệt.

## Thời gian giải quyết và nơi nộp hồ sơ

Thời gian giải quyết thủ tục đăng ký biến động khi chuyển nhượng quyền sử dụng đất theo quy định là không quá 10 ngày làm việc, không tính thời gian thực hiện nghĩa vụ tài chính của người sử dụng đất. Từ ngày 01/7/2025, cùng với việc tổ chức chính quyền địa phương hai cấp, người dân nộp hồ sơ tại bộ phận một cửa, Văn phòng đăng ký đất đai hoặc chi nhánh theo quy định, hoặc nộp qua cổng dịch vụ công trực tuyến.

## Những rủi ro cần tránh

- Mua bán bằng giấy viết tay không công chứng: hợp đồng chuyển nhượng giữa cá nhân bắt buộc công chứng hoặc chứng thực; giao dịch bằng giấy tay không được cơ quan đăng ký đất đai sang tên, bên mua không có đầy đủ quyền pháp lý và rủi ro tranh chấp rất cao;
- Không kiểm tra quy hoạch trước khi đặt cọc: cần tra cứu thửa đất có thuộc quy hoạch, có thông báo thu hồi, có nằm trong hành lang bảo vệ công trình hay không;
- Đặt cọc thiếu chặt chẽ: nên lập hợp đồng đặt cọc rõ số tiền, thời hạn ký hợp đồng công chứng và điều khoản phạt cọc; hạn chế đặt cọc số tiền lớn khi chưa kiểm tra xong tình trạng pháp lý;
- Không kiểm tra tình trạng "sạch" của thửa đất: cần xác minh Giấy chứng nhận thật, đất không đang thế chấp, không bị kê biên, không tranh chấp và còn thời hạn sử dụng.

## Khuyến nghị từ NTVLaw

Kiểm tra pháp lý kỹ lưỡng trước khi đặt cọc và thực hiện đúng trình tự công chứng, nộp thuế, sang tên là cách tốt nhất để bảo đảm an toàn cho giao dịch nhà đất. NTVLaw hỗ trợ khách hàng kiểm tra pháp lý thửa đất, soạn thảo hợp đồng đặt cọc, hợp đồng chuyển nhượng và thực hiện thủ tục sang tên. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "dat-dai",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-11-28",
    image: "/kien-thuc/thu-tuc-chuyen-nhuong-nha-dat.jpg",
  },
  {
    id: "31",
    slug: "ho-kinh-doanh-chuyen-doi-thanh-doanh-nghiep-2026",
    title: "Hộ kinh doanh chuyển đổi thành doanh nghiệp năm 2026: Thủ tục và ưu đãi",
    excerpt:
      "Từ 01/01/2026, chính sách bỏ thuế khoán và bỏ lệ phí môn bài cùng nhiều ưu đãi khuyến khích hộ kinh doanh chuyển đổi thành doanh nghiệp. Bài viết phân tích lợi ích, loại hình phù hợp và thủ tục chuyển đổi.",
    content: `Năm 2026 đánh dấu nhiều thay đổi về chính sách thuế đối với hộ kinh doanh, đồng thời mở ra các ưu đãi khuyến khích hộ kinh doanh "lớn lên" thành doanh nghiệp. Đây là thời điểm nhiều hộ kinh doanh cân nhắc chuyển đổi mô hình hoạt động.

![Tiểu thương buôn bán nông sản trên phố](/kien-thuc/ho-kinh-doanh-chuyen-doi-thanh-doanh-nghiep-2026-mh.jpg =1200x675)

## Bối cảnh năm 2026

Thực hiện chủ trương phát triển kinh tế tư nhân, Nghị quyết 198/2025/QH15 của Quốc hội về một số cơ chế, chính sách đặc biệt phát triển kinh tế tư nhân đã đặt ra nhiều chính sách quan trọng, trong đó có việc chấm dứt phương thức thuế khoán đối với hộ kinh doanh, cá nhân kinh doanh từ ngày 01/01/2026 (chuyển sang tự kê khai, nộp thuế theo quy định), và chấm dứt việc thu, nộp lệ phí môn bài từ ngày 01/01/2026.

Việc bỏ thuế khoán đòi hỏi hộ kinh doanh phải minh bạch hóa sổ sách, kê khai doanh thu, chi phí. Trong bối cảnh đó, chuyển đổi thành doanh nghiệp là hướng đi được khuyến khích và đi kèm nhiều ưu đãi.

## Vì sao nên cân nhắc chuyển đổi

Hộ kinh doanh và doanh nghiệp tư nhân chịu trách nhiệm vô hạn bằng toàn bộ tài sản của chủ. Khi hoạt động mở rộng, nhu cầu xuất hóa đơn giá trị gia tăng, huy động vốn, mở chi nhánh và giới hạn rủi ro trở nên cấp thiết. Chuyển đổi lên mô hình công ty trách nhiệm hữu hạn giúp chủ sở hữu giới hạn trách nhiệm trong phạm vi vốn góp, đây là lý do pháp lý cốt lõi để chuyển đổi chứ không chỉ là "đổi tên".

## Chọn loại hình doanh nghiệp phù hợp

Theo Luật Doanh nghiệp 2020 (Luật số 59/2020/QH14, được sửa đổi, bổ sung bởi Luật số 76/2025/QH15), hộ kinh doanh có thể cân nhắc các loại hình:

- Doanh nghiệp tư nhân: do một cá nhân làm chủ, chịu trách nhiệm vô hạn, gần với mô hình hộ kinh doanh nhất;
- Công ty trách nhiệm hữu hạn một thành viên: do một tổ chức hoặc một cá nhân làm chủ, chịu trách nhiệm hữu hạn trong phạm vi vốn điều lệ;
- Công ty trách nhiệm hữu hạn hai thành viên trở lên: có từ 2 đến 50 thành viên, phù hợp khi có nhiều người cùng góp vốn.

Việc lựa chọn loại hình nên căn cứ vào số lượng người góp vốn, nhu cầu giới hạn trách nhiệm và định hướng phát triển.

## Thủ tục chuyển đổi và cơ quan tiếp nhận

Thủ tục đăng ký thành lập doanh nghiệp trên cơ sở chuyển đổi từ hộ kinh doanh được thực hiện theo pháp luật về đăng ký doanh nghiệp. Hồ sơ cơ bản gồm hồ sơ đăng ký thành lập doanh nghiệp tương ứng với loại hình lựa chọn và bản sao Giấy chứng nhận đăng ký hộ kinh doanh. Nguyên tắc chung là hộ kinh doanh chấm dứt hoạt động kể từ thời điểm doanh nghiệp chuyển đổi được cấp Giấy chứng nhận đăng ký doanh nghiệp.

Sau khi sắp xếp lại bộ máy, cơ quan đăng ký kinh doanh đối với doanh nghiệp là Phòng Đăng ký kinh doanh thuộc Sở Tài chính cấp tỉnh. Do quy định về tổ chức bộ máy và đăng ký kinh doanh có thể tiếp tục được điều chỉnh, các bên nên tra cứu trên Cổng thông tin quốc gia về đăng ký doanh nghiệp hoặc liên hệ cơ quan tại địa phương để xác nhận nơi nộp hồ sơ.

## Các ưu đãi khi chuyển đổi

Pháp luật dành nhiều chính sách hỗ trợ cho doanh nghiệp nhỏ và vừa chuyển đổi từ hộ kinh doanh. Theo Luật Hỗ trợ doanh nghiệp nhỏ và vừa 2017 (Luật số 04/2017/QH14) và Nghị định 80/2021/NĐ-CP, điều kiện để được hưởng hỗ trợ là hộ kinh doanh đã đăng ký và hoạt động liên tục ít nhất 01 năm tính đến ngày được cấp Giấy chứng nhận đăng ký doanh nghiệp lần đầu. Các hỗ trợ gồm: tư vấn, hướng dẫn miễn phí về hồ sơ, thủ tục thành lập doanh nghiệp; miễn lệ phí đăng ký doanh nghiệp và phí công bố nội dung đăng ký doanh nghiệp lần đầu; miễn phí thẩm định, lệ phí cấp phép lần đầu đối với ngành, nghề kinh doanh có điều kiện; tư vấn, hướng dẫn miễn phí về thủ tục hành chính thuế và chế độ kế toán trong thời hạn nhất định.

Về thuế thu nhập doanh nghiệp, pháp luật hiện hành có chính sách miễn thuế thu nhập doanh nghiệp cho doanh nghiệp thành lập mới từ hộ kinh doanh trong một thời gian theo quy định. Do có nhiều căn cứ ưu đãi với điều kiện áp dụng khác nhau, doanh nghiệp nên trao đổi với cơ quan thuế để xác định chính sách áp dụng phù hợp cho trường hợp của mình. Ngoài ra, từ 01/01/2026, việc bỏ lệ phí môn bài áp dụng chung cho mọi đối tượng.

## Nghĩa vụ kế toán, thuế sau chuyển đổi

Sau khi chuyển đổi, doanh nghiệp phải thực hiện chế độ kế toán, sử dụng hóa đơn điện tử, kê khai thuế thu nhập doanh nghiệp, thuế giá trị gia tăng và tham gia bảo hiểm xã hội bắt buộc cho người lao động. Gánh nặng tuân thủ tăng lên so với mô hình hộ kinh doanh, song cũng có các công cụ hỗ trợ như nền tảng số, phần mềm kế toán dùng chung theo chính sách hỗ trợ. Trước khi đóng mã số thuế hộ kinh doanh, cần hoàn tất nghĩa vụ quyết toán thuế và xử lý hóa đơn, hàng tồn.

## Khuyến nghị từ NTVLaw

Chuyển đổi từ hộ kinh doanh thành doanh nghiệp là bước đi phù hợp xu hướng, nhưng cần chuẩn bị kỹ về loại hình, thủ tục và năng lực tuân thủ kế toán, thuế. NTVLaw hỗ trợ khách hàng tư vấn lựa chọn loại hình, thực hiện thủ tục chuyển đổi, đăng ký doanh nghiệp và tư vấn tuân thủ sau chuyển đổi. Quý khách hàng cần tư vấn vui lòng liên hệ hotline 0938 676 864.`,
    category: "doanh-nghiep",
    author: "LS. Nguyễn Thế Vũ",
    published_at: "2026-11-25",
    image: "/kien-thuc/ho-kinh-doanh-len-doanh-nghiep.jpg",
  },
];

// Video hướng dẫn pháp luật — hiển thị ở bảng video dọc bên phải mọi trang và
// ở trang /video (bản Anh /en/video).
// Video mới thêm vào đầu danh sách sẽ hiện lên trước. Mỗi mục dùng một trong hai:
// - youtubeId: ID video trên YouTube (phần sau "youtu.be/" hoặc "watch?v=");
// - src + poster: file mp4 và ảnh bìa đặt trong public/video/.
// Thêm publishAt để hẹn giờ: video tự hiện khi tới giờ, không cần đăng lại web.
export const guideVideos: GuideVideo[] = [
  {
    id: "7",
    title: "Thuế GTGT trở lại 10% từ 01/01/2027: người bán cần làm gì?",
    youtubeId: "A9c84YXIXSk",
    topic: "Thuế",
    note: "Căn cứ: Nghị quyết 204/2025/QH15; Nghị định 174/2025/NĐ-CP; Điều 8, Điều 9 Luật Thuế GTGT 48/2024/QH15; Điều 9 Nghị định 254/2026/NĐ-CP; Công văn 20931/BTC-CST ngày 22/12/2026. Ví dụ giả định. Nội dung cung cấp thông tin chung, không thay cho tư vấn từng trường hợp cụ thể. Video có sự hỗ trợ của AI.",
    en: {
      title: "VAT returns to 10% from January 1, 2027: what should sellers do?",
      topic: "Tax",
      note: "Video in Vietnamese. Legal basis: Resolution 204/2025/QH15; Decree 174/2025/ND-CP; Articles 8 and 9 of the VAT Law 48/2024/QH15; Article 9 of Decree 254/2026/ND-CP; Official Letter 20931/BTC-CST dated December 22, 2026. Hypothetical example. General information only, not a substitute for advice on a specific case. Made with the help of AI.",
    },
  },
  {
    id: "4",
    title: "Còn nợ thuế, ra sân bay có bị chặn không?",
    youtubeId: "9QmGJDEB32I",
    topic: "Thuế",
    note: "Căn cứ: Điều 1, Điều 6, Điều 8 Nghị quyết số 51/2026/NQ-CP, áp dụng từ 25/12/2026 đến hết ngày 30/6/2028. Tạm ngưng không phải là xóa nợ, số thuế còn nợ vẫn phải nộp. Nội dung cung cấp thông tin chung, không thay cho tư vấn từng trường hợp cụ thể. Video có sự hỗ trợ của AI.",
    en: {
      title: "Owing tax in Vietnam: will you be stopped at the airport?",
      topic: "Tax",
      note: "Video in Vietnamese. Legal basis: Articles 1, 6 and 8 of Resolution No. 51/2026/NQ-CP, applied from December 25, 2026 to the end of June 30, 2028. Putting exit suspension on hold does not write off the tax debt; the outstanding tax must still be paid. General information only, not a substitute for advice on a specific case. Made with the help of AI.",
    },
  },
  {
    id: "6",
    title: "Từ 2027, mua nhà đất khỏi công chứng? Hiểu vậy là sai",
    youtubeId: "ql0pJkM22Ak",
    topic: "Nhà đất",
    note: "Căn cứ: Luật 04/2026/QH16; khoản 3 Điều 27 Luật Đất đai 2024; Điều 164 Luật Nhà ở 2023; khoản 4 Điều 21 Luật Đất đai 47/2026/QH16. Nội dung cung cấp thông tin chung, không thay cho tư vấn từng trường hợp cụ thể. Video có sự hỗ trợ của AI.",
    en: {
      title: "No more notarization for home and land purchases from 2027? That is a misunderstanding",
      topic: "Real estate",
      note: "Video in Vietnamese. Legal basis: Law 04/2026/QH16; Clause 3, Article 27 of the 2024 Land Law; Article 164 of the 2023 Housing Law; Clause 4, Article 21 of Land Law 47/2026/QH16. General information only, not a substitute for advice on a specific case. Made with the help of AI.",
    },
  },
  {
    id: "5",
    title: "Nghỉ việc trước Tết có mất thưởng không?",
    youtubeId: "qbq4yUEBptY",
    topic: "Lao động",
    note: "Căn cứ: Điều 48, Điều 104 Bộ luật Lao động 2019. Nội dung cung cấp thông tin chung, không thay cho tư vấn từng trường hợp cụ thể. Video có sự hỗ trợ của AI.",
    en: {
      title: "Do you lose your Tet bonus if you resign before Tet?",
      topic: "Labor",
      note: "Video in Vietnamese. Legal basis: Articles 48 and 104 of the 2019 Labor Code. General information only, not a substitute for advice on a specific case. Made with the help of AI.",
    },
  },
  {
    id: "3",
    title: "Thu nhập 6,8 triệu một tháng vẫn có thể dưới lương tối thiểu 2027",
    youtubeId: "d5D_M0akbRM",
    topic: "Lao động",
    note: "Căn cứ: Điều 90 Bộ luật Lao động 2019; Nghị định 399/2026/NĐ-CP; Nghị định 283/2026/NĐ-CP. Ví dụ giả định, áp dụng cho vùng I từ 01/01/2027, người lao động làm đủ giờ và đủ định mức. Nội dung cung cấp thông tin chung, không thay cho tư vấn từng trường hợp cụ thể. Video có sự hỗ trợ của AI.",
    en: {
      title: "Earning VND 6.8 million a month can still be below the 2027 minimum wage",
      topic: "Labor",
      note: "Video in Vietnamese. Legal basis: Article 90 of the 2019 Labor Code; Decree 399/2026/ND-CP; Decree 283/2026/ND-CP. Hypothetical example for Region I from January 1, 2027, for an employee working full hours and meeting work norms. General information only, not a substitute for advice on a specific case. Made with the help of AI.",
    },
  },
  {
    id: "2",
    title: "Hộ kinh doanh từ 2027: nên tính thuế theo doanh thu hay theo lãi?",
    youtubeId: "6OC1BE_pTw0",
    topic: "Thuế",
    note: "Căn cứ: Luật 33/2026/QH16; Luật 109/2025/QH15; Nghị quyết 43/2026/QH16; Nghị định 68/2026, 141/2026, 398/2026/NĐ-CP. Các số đã trừ phần giảm 30% của năm 2026 và 2027. Ví dụ giả định, chưa gồm thuế GTGT. Nội dung cung cấp thông tin chung, không thay cho tư vấn từng trường hợp cụ thể. Video có sự hỗ trợ của AI.",
    en: {
      title: "Business households from 2027: pay tax on revenue or on profit?",
      topic: "Tax",
      note: "Video in Vietnamese. Legal basis: Law 33/2026/QH16; Law 109/2025/QH15; Resolution 43/2026/QH16; Decrees 68/2026, 141/2026 and 398/2026/ND-CP. Figures already include the 30% reduction for 2026 and 2027. Hypothetical example, VAT not included. General information only, not a substitute for advice on a specific case. Made with the help of AI.",
    },
  },
  {
    id: "1",
    title: "Luật Sở hữu trí tuệ",
    youtubeId: "zDyGMqf9E-Y",
    topic: "Sở hữu trí tuệ",
    en: {
      title: "Intellectual Property Law",
      topic: "Intellectual property",
      note: "Video in Vietnamese.",
    },
  },
];

export const faqs: FaqItem[] = [
  {
    id: "1",
    question: "Chi phí tư vấn pháp lý ban đầu có mất phí không?",
    answer:
      "NTVLaw cung cấp buổi tư vấn sơ bộ ban đầu miễn phí để đánh giá tổng quan vụ việc. Chi phí dịch vụ cụ thể sẽ được báo giá minh bạch sau khi luật sư nắm rõ yêu cầu và phạm vi công việc của khách hàng.",
    category: "chung",
  },
  {
    id: "2",
    question: "Thời gian giải quyết một vụ việc tranh chấp thường mất bao lâu?",
    answer:
      "Thời gian giải quyết phụ thuộc vào tính chất, mức độ phức tạp của từng vụ việc và trình tự tố tụng áp dụng. Luật sư sẽ tư vấn cụ thể về lộ trình và thời gian dự kiến ngay từ buổi làm việc đầu tiên.",
    category: "chung",
  },
  {
    id: "3",
    question: "Doanh nghiệp nước ngoài có thể thành lập công ty 100% vốn tại Việt Nam không?",
    answer:
      "Tùy theo ngành nghề kinh doanh, pháp luật Việt Nam cho phép nhà đầu tư nước ngoài thành lập doanh nghiệp 100% vốn đầu tư nước ngoài trong nhiều lĩnh vực. Một số ngành nghề có điều kiện về tỷ lệ sở hữu vốn hoặc hình thức đầu tư.",
    category: "doanh-nghiep",
  },
  {
    id: "4",
    question: "Khi ly hôn, tài sản hình thành trong thời kỳ hôn nhân được chia như thế nào?",
    answer:
      "Về nguyên tắc, tài sản chung của vợ chồng được chia đôi nhưng có tính đến các yếu tố như công sức đóng góp, hoàn cảnh của mỗi bên, lợi ích chính đáng của mỗi bên trong sản xuất, kinh doanh và lỗi của mỗi bên (nếu có).",
    category: "hon-nhan-gia-dinh",
  },
  {
    id: "5",
    question: "Người sử dụng lao động có được đơn phương chấm dứt hợp đồng lao động không?",
    answer:
      "Người sử dụng lao động chỉ được đơn phương chấm dứt hợp đồng lao động trong các trường hợp pháp luật quy định và phải tuân thủ đúng thời hạn báo trước, nếu không sẽ phải bồi thường theo quy định pháp luật.",
    category: "lao-dong",
  },
];
