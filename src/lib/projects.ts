import { l, type Localized } from "./i18n";

export const categories = [
  { id: "all", label: l("All", "Tất cả", "전체") },
  { id: "publishing", label: l("Publishing", "Xuất bản", "출판") },
  { id: "design", label: l("Design", "Thiết kế", "디자인") },
  { id: "illustration", label: l("Illustration", "Minh họa", "일러스트") },
  { id: "ebook", label: l("E-book", "Sách điện tử", "전자책") },
] as const;

export type Category = Exclude<(typeof categories)[number]["id"], "all">;
export type Project = {
  slug: string; title: Localized; categories: Category[]; description: Localized;
  isSample: boolean; image?: string; client: Localized; year: string; featured: boolean;
};
const demoClient = l("Sample client", "Khách hàng mẫu", "예시 고객사");
export const projects: Project[] = [
  { slug: "academic-editorial", title: l("Academic editorial", "Thiết kế giáo trình", "학술 교재 디자인"), categories: ["publishing","design"], description: l("A sample academic book concept with careful typography, diagrams and a clear editorial hierarchy.", "Mẫu thiết kế giáo trình với typography chỉn chu, sơ đồ và cấu trúc nội dung rõ ràng.", "정교한 타이포그래피, 도표, 명확한 정보 구조를 갖춘 학술 교재 디자인 예시."), isSample: true, client: demoClient, year: "—", featured: true },
  { slug: "science-illustrations", title: l("Science illustrations", "Minh họa khoa học", "과학 삽화"), categories: ["illustration","publishing"], description: l("A concept for turning complex educational ideas into clear visual explanations.", "Ý tưởng minh họa trực quan hóa kiến thức giáo dục phức tạp.", "복잡한 교육 내용을 알기 쉬운 시각 자료로 표현하는 제작 예시."), isSample: true, client: demoClient, year: "—", featured: true },
  { slug: "modern-cover", title: l("Modern cover collection", "Bộ sưu tập bìa sách", "현대적인 표지 컬렉션"), categories: ["design"], description: l("A contemporary cover concept emphasizing color, grid and bold typography.", "Mẫu bìa đương đại nhấn mạnh màu sắc, lưới bố cục và typography.", "색상과 그리드, 타이포그래피를 강조한 현대적인 표지 디자인 예시."), isSample: true, client: demoClient, year: "—", featured: true },
  { slug: "digital-learning", title: l("Digital learning edition", "Ấn bản học tập số", "디지털 학습 콘텐츠"), categories: ["ebook","publishing"], description: l("A sample digital edition designed for approachable and consistent on-screen reading.", "Mẫu ấn bản số với bố cục dễ tiếp cận và nhất quán trên màn hình.", "화면에서 읽기 편하고 일관성 있는 디지털 판형 예시."), isSample: true, client: demoClient, year: "—", featured: true },
  { slug: "humanities-typesetting", title: l("Humanities typesetting", "Dàn trang sách nhân văn", "인문 교재 조판"), categories: ["publishing"], description: l("A sample typesetting system for long-form text, structured notes and citations.", "Mẫu hệ thống dàn trang văn bản dài, ghi chú và trích dẫn có cấu trúc.", "긴 본문과 주석, 인용을 위한 조판 시스템 예시."), isSample: true, client: demoClient, year: "—", featured: false },
  { slug: "visual-learning", title: l("Visual learning materials", "Học liệu trực quan", "시각 학습 자료"), categories: ["illustration","design"], description: l("A sample set of visual learning materials combining graphics and editorial layout.", "Mẫu học liệu kết hợp đồ họa và bố cục biên tập.", "그래픽과 편집 레이아웃을 결합한 시각 학습 자료 예시."), isSample: true, client: demoClient, year: "—", featured: false },
];
export const getProject = (slug: string) => projects.find(p => p.slug === slug);
export const categoryLabel = (id: Category, locale: keyof Localized) =>
  categories.find(c => c.id === id)?.label[locale] ?? id;
