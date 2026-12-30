export const locales = ["en", "vi", "ko"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const isLocale = (value: string): value is Locale =>
  locales.includes(value as Locale);
export type Localized = Record<Locale, string>;
export const l = (en: string, vi: string, ko: string): Localized => ({
  en,
  vi,
  ko,
});
export const languages = {
  en: "English",
  vi: "Tiếng Việt",
  ko: "한국어",
} as const;
export const copy = {
  navHome: l("Home", "Trang chủ", "홈"),
  navPortfolio: l("Portfolios", "Danh mục dự án", "포트폴리오"),
  navAbout: l("About us", "Giới thiệu", "회사소개"),
  privacy: l("Privacy policy", "Chính sách bảo mật", "개인정보처리방침"),
  contact: l("Contact us", "Liên hệ", "문의하기"),
  contactHeadline: l(
    "Let's make something meaningful.",
    "Cùng tạo nên những ấn phẩm có giá trị.",
    "함께 의미 있는 콘텐츠를 만들어 갑니다.",
  ),
  contactDesc: l(
    "Have a publishing or content project in mind? Get in touch with our Hanoi studio.",
    "Bạn đang có dự án xuất bản hoặc sản xuất nội dung? Hãy kết nối với đội ngũ tại Hà Nội.",
    "출판 또는 콘텐츠 제작 프로젝트가 있으신가요? 하노이 스튜디오에 문의해 주세요.",
  ),
  menu: l("Open navigation", "Mở menu", "메뉴 열기"),
  close: l("Close", "Đóng", "닫기"),
  language: l("Language", "Ngôn ngữ", "언어"),
  heroLine1: l(
    "Designing knowledge.",
    "Thiết kế tri thức.",
    "지식을 디자인하고,",
  ),
  heroLine2: l(
    "Connecting cultures.",
    "Kết nối văn hóa.",
    "문화를 연결합니다.",
  ),
  heroDesc: l(
    "We bring ideas to life through thoughtful publishing design, illustration and precise typesetting. Made in Vietnam, connected to Korea.",
    "Chúng tôi hiện thực hóa ý tưởng bằng thiết kế xuất bản, minh họa và dàn trang chỉn chu. Từ Việt Nam, kết nối với Hàn Quốc.",
    "출판 디자인, 일러스트, 정교한 조판으로 아이디어를 완성합니다. 베트남에서 한국과 연결되는 콘텐츠를 만듭니다.",
  ),
  viewWork: l("Explore our work", "Khám phá dự án", "프로젝트 보기"),
  heroMedia: l("Hero image / video", "Ảnh / video hero", "메인 이미지 / 영상"),
  officeMedia: l("Office photo", "Ảnh văn phòng", "사무실 사진"),
  studioCaption: l(
    "Official office photography to be added.",
    "Ảnh văn phòng chính thức sẽ được bổ sung.",
    "공식 사무실 사진 추가 예정.",
  ),
  projectMedia: l("Project image", "Ảnh dự án", "프로젝트 이미지"),
  mapMedia: l("Map", "Bản đồ", "지도"),
  who: l("Who we are", "Về chúng tôi", "벤스토리 소개"),
  whoHeadline: l(
    "Where creativity meets precision.",
    "Sáng tạo đi cùng sự chính xác.",
    "창의성과 정교함이 만나는 곳",
  ),
  whoDesc: l(
    "Founded in Hanoi in 2018 by Korean publisher Park Young Sa, Benstory brings Korean-speaking typesetters and Vietnamese designers together to create carefully crafted publishing content.",
    "Được nhà xuất bản Park Young Sa của Hàn Quốc thành lập tại Hà Nội năm 2018, Benstory kết nối đội ngũ dàn trang thông thạo tiếng Hàn và các nhà thiết kế Việt Nam để tạo ra ấn phẩm chỉn chu.",
    "2018년 한국 출판사 박영사가 하노이에 설립한 벤스토리는 한국어 조판 인력과 베트남 디자이너가 함께 완성도 높은 출판 콘텐츠를 제작합니다.",
  ),
  learnMore: l("Get to know us", "Tìm hiểu thêm", "회사소개 보기"),
  business: l("Our business", "Dịch vụ chính", "핵심 사업"),
  businessDesc: l(
    "Specialized expertise, from the first visual idea to the finished page.",
    "Chuyên môn xuyên suốt từ ý tưởng hình ảnh đầu tiên đến trang sách hoàn thiện.",
    "첫 시각적 아이디어부터 완성된 페이지까지, 전문적인 제작 역량을 제공합니다.",
  ),
  featured: l("Featured projects", "Dự án tiêu biểu", "대표 프로젝트"),
  featuredDesc: l(
    "Explore our approach to academic and editorial publishing. The following projects are prototype examples.",
    "Khám phá định hướng thiết kế xuất bản học thuật. Các dự án dưới đây là dữ liệu minh họa cho prototype.",
    "학술 및 출판 디자인의 제작 방향을 살펴보세요. 아래 프로젝트는 프로토타입 예시입니다.",
  ),
  allProjects: l("All projects", "Tất cả dự án", "전체 프로젝트"),
  portfolioIntro: l(
    "Thoughtful work for the world of publishing.",
    "Thiết kế chỉn chu cho lĩnh vực xuất bản.",
    "출판을 위한 완성도 높은 디자인",
  ),
  portfolioDesc: l(
    "Explore sample case studies across our publishing disciplines.",
    "Khám phá các trường hợp minh họa theo lĩnh vực xuất bản.",
    "출판 분야별 제작 사례 예시를 확인해 보세요.",
  ),
  filterLabel: l("Filter by service", "Lọc theo dịch vụ", "분야별 필터"),
  results: l("projects", "dự án", "건"),
  sample: l("Sample project", "Dự án minh họa", "예시 프로젝트"),
  sampleNotice: l(
    "Prototype content — not an actual client project.",
    "Nội dung prototype — không phải dự án khách hàng thực tế.",
    "프로토타입용 콘텐츠이며 실제 고객 프로젝트가 아닙니다.",
  ),
  stats: l("Production experience", "Kinh nghiệm sản xuất", "제작 실적"),
  statsDesc: l(
    "Verified production figures will be added after the portfolio collection is complete.",
    "Số liệu sản xuất thực tế sẽ được bổ sung sau khi hoàn tất thu thập dữ liệu portfolio.",
    "포트폴리오 자료 수집이 완료되면 확인된 제작 실적을 추가합니다.",
  ),
  illustrations: l(
    "Illustrations created",
    "Minh họa đã thực hiện",
    "삽화 제작 수",
  ),
  books: l(
    "Book designs completed",
    "Thiết kế sách đã thực hiện",
    "북디자인 제작 수",
  ),
  pending: l("To be confirmed", "Chờ xác nhận", "확인 예정"),
  back: l("Back to portfolios", "Về danh mục dự án", "포트폴리오 목록"),
  overview: l("Project overview", "Tổng quan dự án", "프로젝트 개요"),
  client: l("Client", "Khách hàng", "고객사"),
  year: l("Year", "Năm", "연도"),
  category: l("Services", "Dịch vụ", "제작 분야"),
  process: l("Production approach", "Hướng triển khai", "제작 과정"),
  related: l("More projects", "Dự án khác", "다른 프로젝트"),
  aboutHeadline: l(
    "One team. Two cultures.",
    "Một đội ngũ. Hai nền văn hóa.",
    "하나의 팀, 두 문화",
  ),
  aboutDesc: l(
    "Publishing expertise, built together in Hanoi.",
    "Năng lực xuất bản được xây dựng cùng nhau tại Hà Nội.",
    "하노이에서 함께 쌓아 온 출판 제작 전문성.",
  ),
  companyOverview: l("Company overview", "Tổng quan công ty", "기업 개요"),
  companyDesc: l(
    "Benstory is an agency specializing in publishing design and content production. We deliver consistent quality for our parent publisher Park Young Sa while expanding into Vietnamese publishing content with our local team.",
    "Benstory là đơn vị chuyên cung cấp dịch vụ thiết kế và sản xuất nội dung trong lĩnh vực xuất bản. Bên cạnh các dự án của công ty mẹ Park Young Sa, chúng tôi cùng đội ngũ địa phương mở rộng sang nội dung xuất bản tiếng Việt.",
    "벤스토리는 출판 산업에 특화된 디자인 및 콘텐츠 제작 에이전시입니다. 모기업 박영사의 출판 제작 프로젝트에 안정적인 품질을 제공하며 현지 인력과 함께 베트남어 출판 콘텐츠 분야를 넓혀가고 있습니다.",
  ),
  founded: l("Established", "Thành lập", "설립일"),
  headcount: l(
    "Team members (Dec 2026)",
    "Nhân sự (12/2026)",
    "임직원 (2026년 12월)",
  ),
  rep: l("Representative", "Người đại diện", "대표자"),
  mission: l("Mission", "Sứ mệnh", "미션"),
  missionDesc: l(
    "Raise the quality of publications from illustrations and covers to interior design and typesetting. With accumulated publishing expertise, deliver precise, polished work on time and become a trusted partner.",
    "Nâng cao chất lượng toàn diện của ấn phẩm, từ minh họa, thiết kế bìa đến thiết kế nội dung và dàn trang. Cung cấp sản phẩm chuẩn xác, chỉn chu, đúng tiến độ để trở thành đối tác xuất bản đáng tin cậy.",
    "삽화와 표지 디자인부터 본문 디자인과 조판까지 출판물 제작 전반의 완성도를 높입니다. 축적된 노하우로 정확하고 세련된 결과물을 제때 제공하는 신뢰받는 출판 파트너가 되고자 합니다.",
  ),
  vision: l("Vision", "Tầm nhìn", "비전"),
  visionDesc: l(
    "Become a leading hub for publishing design and content production connecting Korea and Vietnam, with a strong foundation in Korean publications and growing expertise in Vietnamese publishing.",
    "Trở thành đầu mối sản xuất thiết kế và nội dung xuất bản kết nối Hàn Quốc và Việt Nam; duy trì năng lực sản xuất ấn phẩm Hàn Quốc và phát triển trên thị trường xuất bản tiếng Việt.",
    "한국과 베트남을 잇는 출판 디자인과 콘텐츠 제작의 핵심 거점으로 성장합니다. 한국 출판물 제작 역량을 이어가며 베트남 출판 시장에서도 경쟁력을 갖춥니다.",
  ),
  values: l("Core values", "Giá trị cốt lõi", "핵심 가치"),
  history: l("Our history", "Lịch sử phát triển", "연혁"),
  location: l("Location & contact", "Địa chỉ & liên hệ", "위치 및 연락처"),
  address: l(
    "7th floor, AuViet Building, 1 Le Duc Tho Street, Tu Liem Ward, Hanoi, Vietnam",
    "Tầng 7, Tòa nhà AuViet, số 1 đường Lê Đức Thọ, phường Từ Liêm, Hà Nội, Việt Nam",
    "베트남 하노이시 뜨리엠, 레득토길 1, 오비엣빌딩 7층",
  ),
  hours: l(
    "Monday–Friday, 8:30–17:30",
    "Thứ Hai–Thứ Sáu, 8:30–17:30",
    "평일 오전 8시 30분 ~ 오후 5시 30분",
  ),
  officeHours: l("Office hours", "Giờ làm việc", "업무 시간"),
  email: l("Email address", "Email liên hệ", "대표 이메일"),
  maps: l("Open in Google Maps", "Mở Google Maps", "Google Maps에서 보기"),
  privacyTitle: l("Privacy policy", "Chính sách bảo mật", "개인정보처리방침"),
  privacyDraft: l(
    "Draft for internal review. This is not an approved privacy policy.",
    "Bản dự thảo để review nội bộ. Chưa phải chính sách bảo mật được phê duyệt.",
    "내부 검토용 초안이며 승인된 개인정보처리방침이 아닙니다.",
  ),
  privacyBody: l(
    "This prototype has no account, inquiry submission, or database. Before launch, confirm the real data collection, processing, retention, rights and privacy contact, and replace this page with the approved policy.",
    "Prototype không có tài khoản, chức năng gửi yêu cầu hỏi đáp hoặc cơ sở dữ liệu. Trước khi ra mắt, cần xác nhận việc thu thập, xử lý, lưu trữ dữ liệu, quyền của người dùng và đầu mối bảo mật, rồi thay thế trang này bằng chính sách đã được duyệt.",
    "이 프로토타입에는 회원가입, 문의 제출 기능 및 데이터베이스가 없습니다. 오픈 전 실제 개인정보 수집, 처리, 보관, 권리 및 담당자를 확인하고 승인된 방침으로 교체해야 합니다.",
  ),
  footerDesc: l(
    "Publishing design & content development",
    "Thiết kế xuất bản và phát triển nội dung",
    "출판 디자인 및 콘텐츠 개발",
  ),
  prototypeLabel: l(
    "Prototype / Internal review",
    "Prototype / Review nội bộ",
    "프로토타입 / 내부 검토용",
  ),
  skip: l("Skip to content", "Chuyển tới nội dung", "본문 바로가기"),
} as const;

export const services = [
  {
    key: "illustration",
    title: l("Illustration", "Vẽ minh họa", "일러스트"),
    desc: l(
      "Clear and expressive illustrations for academic and educational content.",
      "Minh họa rõ ràng, giàu biểu đạt cho nội dung học thuật và giáo dục.",
      "학술 및 교육 콘텐츠를 위한 명확하고 표현력 있는 삽화.",
    ),
  },
  {
    key: "design",
    title: l("Cover design", "Thiết kế bìa", "표지 디자인"),
    desc: l(
      "Distinctive cover identities that reflect the character of each publication.",
      "Tạo bản sắc bìa sách thể hiện đặc trưng từng ấn phẩm.",
      "각 출판물의 특성을 살린 차별화된 표지 디자인.",
    ),
  },
  {
    key: "publishing",
    title: l(
      "Interior & typesetting",
      "Thiết kế nội dung & dàn trang",
      "본문 디자인 및 조판",
    ),
    desc: l(
      "Precise page composition for readable, consistent publications.",
      "Bố cục trang chính xác, dễ đọc và nhất quán.",
      "가독성과 일관성을 고려한 정교한 본문 편집 및 조판.",
    ),
  },
  {
    key: "ebook",
    title: l("E-book", "Sách điện tử", "전자책"),
    desc: l(
      "Digital reading layouts adapted to modern reading experiences.",
      "Bố cục đọc kỹ thuật số phù hợp với trải nghiệm đọc hiện đại.",
      "현대적인 독서 경험에 맞춘 디지털 출판물 제작.",
    ),
  },
] as const;

export const values = [
  {
    title: l("Professionalism", "Tính chuyên môn", "전문성"),
    desc: l(
      "Care for every detail, without compromising on quality.",
      "Chú trọng từng chi tiết, không thỏa hiệp về chất lượng.",
      "디테일과 완성도에서 타협하지 않는 전문성.",
    ),
  },
  {
    title: l("Collaboration", "Hợp tác", "협업"),
    desc: l(
      "Respect each person's strengths and communicate closely across cultures.",
      "Tôn trọng thế mạnh của mỗi thành viên và phối hợp chặt chẽ giữa các nền văn hóa.",
      "서로의 강점을 존중하며 긴밀하게 소통하고 협력합니다.",
    ),
  },
  {
    title: l("Growth", "Phát triển", "성장"),
    desc: l(
      "Learn together and grow with a changing publishing industry.",
      "Cùng học hỏi và phát triển với sự thay đổi của ngành xuất bản.",
      "함께 배우고 성장하며 변화하는 출판 환경에 대응합니다.",
    ),
  },
];
export const history = [
  {
    year: "2018",
    desc: l(
      "Benstory established in Hanoi; Moon Sun-Mee appointed first general director.",
      "Thành lập Benstory tại Hà Nội; bổ nhiệm Tổng Giám đốc đầu tiên Moon Sun-Mee.",
      "벤스토리 설립, 초대 법인장 문선미 취임.",
    ),
  },
  {
    year: "2022",
    desc: l(
      "Lee Young-Jo appointed second general director.",
      "Bổ nhiệm Tổng Giám đốc thứ hai Lee Young-Jo.",
      "제2대 법인장 이영조 취임.",
    ),
  },
  {
    year: "2025",
    desc: l(
      "Hosted four design interns from VNU-SIS for a two-month academic partnership.",
      "Tiếp nhận bốn sinh viên thiết kế VNU-SIS thực tập trong hai tháng.",
      "하노이국립대학교 VNU-SIS 디자인학과 실습생 4명 수용 및 실습 지원.",
    ),
  },
  {
    year: "2026",
    desc: l(
      "Grew to 45 team members and pursued new areas of business.",
      "Duy trì quy mô 45 nhân sự và mở rộng lĩnh vực kinh doanh.",
      "임직원 45명 규모 운영 및 사업 영역 확장 추진.",
    ),
  },
];
export const mapUrl = "https://maps.app.goo.gl/gUN8evbuYTfstTL17";
