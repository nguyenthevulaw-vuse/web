/**
 * Nội dung tiếng Anh cho các trang chung (dịch vụ, đội ngũ, hỏi đáp).
 *
 * ⚠️ Bản dịch cần được công ty rà soát lại, đặc biệt là tên riêng, chức danh
 * và thuật ngữ pháp lý. Phần nội dung 34 bài Kiến thức pháp luật KHÔNG dịch.
 */
import type { PracticeArea, TeamMember, FaqItem } from "./types";
import type { Lang } from "./i18n";

export const practiceAreasEn: Record<string, Partial<PracticeArea>> = {
  "tu-van-doanh-nghiep": {
    "title": "Corporate Advisory",
    "summary": "Company formation, internal governance, mergers & acquisitions (M&A), and restructuring.",
    "content": "NTVLaw works alongside businesses throughout their entire life cycle — from choosing a corporate structure, incorporation, and building a governance framework, through to restructuring, mergers and acquisitions (M&A), and ongoing legal compliance.\n\n## Scope of services\n- Advising on the choice of corporate structure and carrying out company registration procedures\n- Drafting charters, internal governance regulations, and shareholder/member agreements\n- Amending business registration details: capital, business lines, legal representatives, and branches\n- Advising on mergers and acquisitions (M&A), capital transfers, and corporate restructuring\n- Providing ongoing legal compliance advice and organising General Meetings of Shareholders/Members' Councils\n\n## Legal basis\nOur services are based on the 2020 Law on Enterprises (Law No. 59/2020/QH14), as amended and supplemented by Law No. 03/2022/QH15 and Law No. 76/2025/QH15 (effective from 1 July 2025), together with the decrees and circulars guiding business registration. The new provisions have introduced the concept of a company's \"beneficial owner\" and the use of electronic identification accounts in online business registration procedures.\n\n## How NTVLaw supports you\n- Reviewing your needs and advising on the optimal legal approach and estimated costs\n- Drafting and finalising the application and representing you in filing with the business registration authority\n- Tracking the outcome, handing over the results, and guiding you on post-incorporation compliance obligations\n\n## Why choose NTVLaw\nOur team of lawyers combines up-to-date legal knowledge with practical experience, helping businesses operate in full compliance, minimise risks, and optimise governance efficiency."
  },
  "dau-tu-nuoc-ngoai": {
    "title": "Foreign Investment",
    "summary": "Advising on investment procedures, investment licences, and cross-border business cooperation.",
    "content": "NTVLaw helps foreign investors enter and expand their operations in Vietnam lawfully and efficiently — from obtaining investment approvals and establishing companies to ensuring compliance throughout operations.\n\n## Scope of services\n- Advising on market access conditions and conditional investment business lines\n- Procedures for obtaining the Investment Registration Certificate (IRC) and the Enterprise Registration Certificate (ERC)\n- Advising on investment structures, capital contribution, and the purchase of shares or capital contributions by foreign investors\n- Adjusting investment projects, extending project terms, and transferring projects\n- Advising on investment incentives and post-licensing compliance obligations\n\n## Legal basis\nOur services are based on the 2020 Law on Investment (Law No. 61/2020/QH14), as amended and supplemented by Law No. 90/2025/QH15 (a single law amending eight laws, effective from 1 July 2025), the 2020 Law on Enterprises and its guiding documents, and the international investment treaties to which Vietnam is a party (such as free trade agreements — FTAs). The list of business lines with conditional market access for foreign investors is applied in accordance with the prevailing regulations.\n\n## How NTVLaw supports you\n- Assessing investment conditions and recommending a structure suited to your business objectives\n- Preparing the application and representing you in dealings with the investment regulatory authorities\n- Providing post-licensing support: foreign labour, tax, contracts, and intellectual property\n\n## Why choose NTVLaw\nWe have a clear understanding of the approval process and local implementation practices, helping investors shorten timelines, anticipate risks, and proceed with their projects with confidence."
  },
  "so-huu-tri-tue": {
    "title": "Intellectual Property",
    "summary": "Trademark and copyright registration, and handling intellectual property infringements.",
    "content": "Intellectual property is a core competitive advantage for any business. NTVLaw helps clients establish, protect, and effectively exploit their intellectual property rights in Vietnam.\n\n## Scope of services\n- Searching, registering, and managing trademarks, industrial designs, and patents\n- Registering copyright and related rights\n- Advising on strategies for building and exploiting brands, and on rights transfers (licensing)\n- Handling intellectual property infringements, and filing oppositions and appeals against applications\n- Representing clients in resolving intellectual property disputes before the competent authorities\n\n## Legal basis\nOur services are based on the 2005 Law on Intellectual Property (Law No. 50/2005/QH11), which has been amended and supplemented several times, most recently by Law No. 131/2025/QH15, Law No. 11/2026/QH16, and Law No. 61/2026/QH16 (effective from 1 March 2027), together with the consolidated documents and decrees guiding the establishment, transfer, and administrative sanctioning of infringements. Under the prevailing regulations, the Ministry of Science and Technology carries out state management of industrial property rights and plant variety rights, while the Ministry of Culture, Sports and Tourism is responsible for copyright and related rights.\n\n## How NTVLaw supports you\n- Assessing protectability and conducting searches before filing\n- Drafting, filing, and monitoring applications through to the grant of the protection title\n- Advising on protective measures, warnings, and enforcement when rights are infringed\n\n## Why choose NTVLaw\nWe help clients proactively protect their brands from an early stage, turning intellectual property into a competitive tool and preventing disputes before they arise."
  },
  "dat-dai-bat-dong-san": {
    "title": "Land & Real Estate",
    "summary": "Advising on land transactions and disputes, and the legal aspects of real estate projects.",
    "content": "Land transactions and disputes always carry significant legal risk. NTVLaw provides comprehensive legal services for individuals, households, and businesses in the land and real estate sector.\n\n## Scope of services\n- Legal due diligence on land parcels and real estate projects\n- Advising on transactions involving the transfer, donation, lease, and mortgage of land use rights\n- Procedures for issuing and re-issuing Land Use Right Certificates, and for changing land use purposes\n- Legal advice on projects: land allocation, land lease, compensation, support, and resettlement\n- Representing clients in resolving land disputes before People's Committees and the courts\n\n## Legal basis\nOur services are based on the 2024 Law on Land (Law No. 31/2024/QH15, effective from 1 August 2024), the Law on Real Estate Business, and the 2023 Law on Housing, together with their guiding decrees. Since the introduction of the two-tier local government model (abolishing the district level from 1 July 2025), land-related competence has been adjusted under Decree No. 151/2025/ND-CP on the determination and decentralisation of authority and Decree No. 226/2025/ND-CP amending the decrees guiding the Law on Land — many procedures previously handled at the district level are now carried out by commune-level People's Committees.\n\n## How NTVLaw supports you\n- Checking the zoning, origin, and legal status of the property\n- Drafting and reviewing contracts and completing procedures to register changes\n- Developing a strategy and representing you to protect your interests in the event of a dispute\n\n## Why choose NTVLaw\nWe help clients transact safely, guard against risks relating to land title (the \"red book\"), zoning, and disputes, while effectively protecting their lawful land-related interests."
  },
  "hon-nhan-gia-dinh": {
    "title": "Marriage & Family",
    "summary": "Divorce, division of marital property, child custody, and inheritance.",
    "content": "Marriage and family matters are inherently sensitive and bear on long-term interests. NTVLaw advises with care and discretion, representing clients to protect their legitimate rights.\n\n## Scope of Services\n- Advising on and handling both uncontested and contested divorce proceedings\n- Dividing marital property and determining each spouse's separate property\n- Disputes over child custody, changing the direct caregiver, and child support\n- Advising on property relations by agreement and establishing parentage\n- Advising on and resolving inheritance disputes and the distribution of estates\n\n## Legal Basis\nOur services are based on the 2014 Law on Marriage and Family (Law No. 52/2014/QH13) and the 2015 Civil Code (Law No. 91/2015/QH13) for inheritance matters, together with the 2015 Civil Procedure Code (as amended and supplemented by Law No. 85/2025/QH15) governing the order and procedures for resolution before the Court. As of 1 July 2025, marriage and family disputes are heard at first instance by the Regional People's Court under the new court organization model.\n\n## How NTVLaw Supports You\n- Listening to you, advising on a suitable approach, and favoring an amicable resolution wherever possible\n- Preparing case files and evidence and drafting petitions and agreements\n- Representing and protecting your interests before the competent Court\n\n## Why Choose NTVLaw\nWe place understanding and confidentiality above all, helping clients through a difficult period while securing the best protection for their own interests and those of their children."
  },
  "lao-dong": {
    "title": "Labor & Employment",
    "summary": "Employment contracts, labor discipline, and the resolution of labor disputes.",
    "content": "Lawful employment relations keep businesses stable and safeguard the rights of workers. NTVLaw advises and represents both employers and employees.\n\n## Scope of Services\n- Drafting and reviewing employment contracts, internal labor regulations, and collective bargaining agreements\n- Advising on pay scales, salary tables, working hours, and social insurance\n- Advising on labor discipline and the lawful termination of employment contracts in due order\n- Advising on the employment of foreign workers and work permit procedures\n- Representing clients in the resolution of individual and collective labor disputes\n\n## Legal Basis\nOur services are based on the 2019 Labor Code (Law No. 45/2019/QH14) together with its implementing decrees and circulars, and the 2024 Law on Social Insurance (Law No. 41/2024/QH15, effective from 1 July 2025) for social insurance matters. For foreign workers, note Decree No. 393/2026/ND-CP on foreign workers in Vietnam (effective from 5 December 2026).\n\n## How NTVLaw Supports You\n- Reviewing records and procedures to ensure compliance and minimize the risk of disputes\n- Advising on how to handle specific situations and drafting the necessary documents\n- Representing clients in negotiation, conciliation, and litigation where required\n\n## Why Choose NTVLaw\nWe strike a balance between legal compliance and practical interests, helping businesses manage personnel safely while enabling workers to protect their legitimate rights."
  },
  "tranh-tung-giai-quyet-tranh-chap": {
    "title": "Litigation & Dispute Resolution",
    "summary": "Representation in proceedings before the Courts and Commercial Arbitration.",
    "content": "When a dispute arises, choosing the right strategy and the right lawyer is decisive. NTVLaw represents and protects clients' interests before the Courts and Commercial Arbitration.\n\n## Scope of Services\n- Assessing the case and advising on strategy and prospects of success\n- Representing clients in civil, commercial, labor, and administrative disputes\n- Participating in proceedings before the People's Courts at all levels and Commercial Arbitration\n- Defending and protecting clients' interests in criminal cases\n- Assisting with judgment enforcement and debt recovery once a judgment or decision has been issued\n\n## Legal Basis\nOur services are based on the 2015 Civil Procedure Code (Law No. 92/2015/QH13), as amended and supplemented by Law No. 85/2025/QH15 (effective from 1 July 2025, consolidated in Consolidated Document No. 99/VBHN-VPQH), the 2010 Law on Commercial Arbitration (Law No. 54/2010/QH12), the 2015 Criminal Procedure Code, and the substantive laws relevant to each type of dispute. Under the new court organization model, most cases are heard at first instance by the Regional People's Court, while requests concerning commercial arbitral awards fall within the jurisdiction of the Provincial People's Court.\n\n## How NTVLaw Supports You\n- Gathering and assessing evidence and building the case file for the claim or defense\n- Drafting petitions and legal submissions and advocating directly at the hearing\n- Following the case closely through each level of adjudication and the enforcement stage\n\n## Why Choose NTVLaw\nDrawing on hands-on litigation experience, we build a clear strategy and rigorous arguments to protect our clients' lawful rights and interests to the fullest."
  },
  "hop-dong": {
    "title": "Contract Drafting & Review",
    "summary": "Drafting, reviewing, and negotiating commercial and civil contracts.",
    "content": "A well-drafted contract is the legal \"shield\" for every transaction. NTVLaw drafts, reviews, and advises on the negotiation of contracts to minimize risk for clients before signing.\n\n## Scope of Services\n- Drafting commercial, civil, employment, and business cooperation contracts\n- Reviewing contracts, assessing risks, and proposing amendments to unfavorable terms\n- Advising on strategy and supporting the negotiation of key terms\n- Developing standard form contracts and general terms and conditions for businesses\n- Advising on handling breaches of contract, contractual penalties, and damages\n\n## Legal Basis\nOur services are based on the 2015 Civil Code (Law No. 91/2015/QH13) and the 2005 Commercial Law (Law No. 36/2005/QH11, currently consolidated in Consolidated Document No. 113/VBHN-VPQH), together with the specialized laws governing each specific type of contract. These remain the foundational instruments governing the conclusion and performance of contracts in Vietnam.\n\n## How NTVLaw Supports You\n- Understanding the goals of the transaction and identifying latent legal risks\n- Drafting and reviewing contracts with clear terms that balance the parties' interests\n- Accompanying you through negotiation and advising throughout the performance of the contract\n\n## Why Choose NTVLaw\nWe emphasize the rigor and enforceability of contracts, helping clients proactively prevent disputes and protect their interests in the event of a breach."
  }
};

export const teamMembersEn: Record<string, Partial<TeamMember>> = {
  "nguyen-the-vu": {
    "name": "Nguyễn Thế Vũ",
    "title": "Director",
    "summary": "Founder and Director of NTVLaw.",
    "bio": "Nguyễn Thế Vũ is the founder and Director of NTVLaw. He has many years of experience advising businesses on corporate law, restructuring, risk management, and dispute litigation. Having held legal advisory and in-house legal management positions at major organizations such as Trung Nguyên Coffee, Saigon Paper, Hòa Bình Construction Group, and the ASIF Foundation, he has deep insight into internal operations, investment activities, and project development, as well as the governance mechanisms of non-profit social organizations.",
    "highlights": [
      {
        "title": "Dedication",
        "description": "Always accompanying and listening to clients, placing their lawful interests and safety at the heart of every piece of legal advice."
      },
      {
        "title": "Transparency",
        "description": "Clear about solutions, procedures, legal risks, and service costs, earning the complete trust of partners and clients."
      },
      {
        "title": "Practical & Comprehensive",
        "description": "Combining solid legal reasoning with real-world management experience gained at multi-industry corporations."
      }
    ],
    "expertise": [
      "Corporate, Investment & M&A Legal Advisory",
      "Real Estate, Construction & Project Law",
      "Litigation & Resolution of Commercial / Land Disputes",
      "Legal Counsel & Governance for Social Organizations and Social Enterprises (SEs)"
    ]
  },
  "vo-thi-phuong-vy": {
    "name": "Võ Thị Phương Vy",
    "title": "Legal Specialist",
    "summary": "Over 5 years of experience in corporate legal compliance and HR administration.",
    "bio": "Võ Thị Phương Vy holds a Bachelor of Economic Law and has completed the professional lawyer training course. With over 5 years of experience in combined legal and HR-administration roles at various companies, she handles contract drafting and review, business registration and conditional-sector licensing procedures, advises on labor-law and social-insurance compliance, and supports the handling of complaints and disputes as well as liaising with competent state authorities.",
    "highlights": [
      {
        "title": "Diligence & Compliance",
        "description": "Emphasizing care, responsibility, and compliance in every file and legal document assigned to her."
      },
      {
        "title": "Proactive Risk Identification",
        "description": "Not merely handling issues as they arise, but proactively reviewing, identifying, and controlling legal risks for the business."
      },
      {
        "title": "Multidisciplinary Knowledge",
        "description": "Combining corporate legal experience with HR administration to handle work comprehensively and efficiently."
      }
    ],
    "expertise": [
      "Drafting and reviewing contracts & corporate legal documents",
      "Advising on company formation, registration changes & conditional-sector licensing",
      "Labor law, wages & social insurance",
      "Legal risk management & internal compliance"
    ]
  }
};

export const faqsEn: Record<string, Partial<FaqItem>> = {
  "1": {
    "question": "Is the initial legal consultation free of charge?",
    "answer": "NTVLaw offers a free initial preliminary consultation to assess the matter overall. Specific service fees are quoted transparently once the lawyer clearly understands the client's requirements and scope of work."
  },
  "2": {
    "question": "How long does it usually take to resolve a dispute?",
    "answer": "The time required depends on the nature and complexity of each matter and the applicable legal procedure. The lawyer will advise specifically on the roadmap and expected timeline from the very first working session."
  },
  "3": {
    "question": "Can a foreign business establish a 100% foreign-owned company in Vietnam?",
    "answer": "Depending on the business sector, Vietnamese law allows foreign investors to establish 100% foreign-owned enterprises in many fields. Certain sectors have conditions on the ownership ratio or form of investment."
  },
  "4": {
    "question": "Upon divorce, how is property acquired during the marriage divided?",
    "answer": "In principle, the common property of a married couple is divided equally, but factors are taken into account such as each party's contribution, each party's circumstances, each party's legitimate interests in production and business, and each party's fault (if any)."
  },
  "5": {
    "question": "Can an employer unilaterally terminate a labor contract?",
    "answer": "An employer may unilaterally terminate a labor contract only in the cases prescribed by law and must comply with the required advance-notice period; otherwise, it must pay compensation as prescribed by law."
  }
};

export function localizeArea(area: PracticeArea, lang: Lang): PracticeArea {
  if (lang === "vi") return area;
  const t = practiceAreasEn[area.slug];
  return t ? { ...area, ...t } : area;
}

export function localizeAreas(areas: PracticeArea[], lang: Lang): PracticeArea[] {
  return areas.map((a) => localizeArea(a, lang));
}

export function localizeMember(member: TeamMember, lang: Lang): TeamMember {
  if (lang === "vi") return member;
  const t = teamMembersEn[member.slug];
  return t ? { ...member, ...t } : member;
}

export function localizeMembers(members: TeamMember[], lang: Lang): TeamMember[] {
  return members.map((m) => localizeMember(m, lang));
}

export function localizeFaq(faq: FaqItem, lang: Lang): FaqItem {
  if (lang === "vi") return faq;
  const t = faqsEn[faq.id];
  return t ? { ...faq, ...t } : faq;
}

export function localizeFaqs(faqs: FaqItem[], lang: Lang): FaqItem[] {
  return faqs.map((f) => localizeFaq(f, lang));
}

/** Nhãn chuyên mục bài viết bằng tiếng Anh (chỉ dùng cho giao diện tiếng Anh). */
export const categoryLabelsEn: Record<string, string> = {
  thue: "Tax",
  "doanh-nghiep": "Corporate",
  "dan-su": "Civil",
  "lao-dong": "Labor",
  "dat-dai": "Land & Real Estate",
  "hon-nhan-gia-dinh": "Marriage & Family",
  "hinh-su": "Criminal",
  "toa-an": "Courts",
  chung: "General",
};
