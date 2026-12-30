# BENSTORY — Website renewal prototype

Bản mẫu nội bộ để Thai/Hưng và sếp Unhee review trước khi triển khai thiết kế chính thức. Dựa trên:
- 01_BENSTORY_Sitemap_Infographic(2).docx
- 02_BENSTORY_Proposal_Korea(2).docx (10/12/2026)
- Chỉ đạo của Unhee ngày 24/12/2026: dùng Tailwind CSS và làm prototype.

## 1. Chạy project trong VS Code (Windows)

Cần Node.js **20.9 trở lên** (khuyến nghị phiên bản LTS đang được hỗ trợ) và npm.
1. Giải nén file zip.
2. Mở VS Code → File → Open Folder → chọn thư mục benstory-prototype (phải nhìn thấy package.json).
3. Mở terminal trong chính thư mục đó. Chạy lần lượt:

```bash
node -v
npm ci
npm run dev
```

Mở http://localhost:3000 (tự chuyển tới /en). Dừng bằng Ctrl+C.
Không cần MongoDB/MySQL, tài khoản đăng nhập, khóa API hoặc backend riêng.
Nếu port 3000 đang dùng, Next.js có thể chọn port khác; xem URL trong terminal.
Khi cài thư viện, luôn đứng trong thư mục có package.json của project, không đứng ở thư mục cha (tránh hai bản React như lỗi trước đây).

## 2. Công nghệ

- Next.js (App Router), React, TypeScript, Tailwind CSS 4.
- File-based routing, shared layout, static site generation (SSG) cho các trang nội dung.
- Client Component chỉ dành cho menu tương tác/chuyển ngôn ngữ và bộ lọc portfolio. Những trang còn lại dùng Server Component.
- Khung media placeholder màu xám với đường chéo. Component dùng chung hỗ trợ next/image (lazy-load) khi truyền đường dẫn ảnh thật.
- Lucide React cho icon, không sử dụng MUI hay react-router-dom.
- package-lock.json khóa chính xác dependency. Không commit node_modules hoặc .next vào git.

## 3. Cấu trúc source

```text
src/
  app/
    (root)/                   # route / chuyển đến /en
      layout.tsx
      page.tsx
    [locale]/                  # en, vi, ko
      layout.tsx              # header / main / footer, html lang phù hợp
      page.tsx                 # Home
      about/page.tsx           # About us + contact
      portfolios/page.tsx      # Danh sách portfolio
      portfolios/[slug]/page.tsx # Chi tiết một project
      privacy/page.tsx         # Bản dự thảo, chờ duyệt
    globals.css                # Theme màu Tailwind + global CSS nhỏ
    robots.ts
    sitemap.ts
    icon.tsx
  components/
    Header.tsx                 # Menu, mobile menu, đổi ngôn ngữ
    Footer.tsx
    Logo.tsx                   # Logo tạm, thay bằng logo chuẩn sau
    ContactCTA.tsx
    PortfolioGrid.tsx          # useState để lọc dự án
    ProjectCard.tsx
    MediaPlaceholder.tsx       # Khung ảnh màu xám, hỗ trợ ảnh thật về sau
    SectionTitle.tsx
  lib/
    i18n.ts                    # Nội dung EN / VI / KO và dữ liệu công ty
    projects.ts                # Danh sách mẫu, category, slug
    seo.ts                     # Metadata, canonical, hreflang, noindex
public/
  images/                      # Nơi lưu ảnh chính thức khi được cung cấp
```

Hai nhóm root layout được dùng để có thể đặt html lang của mỗi ngôn ngữ đúng ngay trên HTML đã tạo sẵn mà không cần middleware/SSR. Trang / chỉ redirect; tất cả route /en, /vi, /ko dùng layout của [locale].

## 4. Các đường dẫn

| Trang | EN | VI | KO |
| --- | --- | --- | --- |
| Home | /en | /vi | /ko |
| Portfolios | /en/portfolios | /vi/portfolios | /ko/portfolios |
| About us | /en/about | /vi/about | /ko/about |
| Project detail | /en/portfolios/academic-editorial | /vi/portfolios/academic-editorial | /ko/portfolios/academic-editorial |
| Privacy | /en/privacy | /vi/privacy | /ko/privacy |

Contact là section #contact của About us, không phải menu riêng. Language switch giữ cùng route/slug. Bộ lọc theo nhiều loại dịch vụ, mỗi dự án có thể thuộc nhiều loại.

## 5. Cách phát triển tiếp

- Thay văn bản theo ngôn ngữ tại src/lib/i18n.ts.
- Thêm hồ sơ vào mảng projects tại src/lib/projects.ts. Dùng slug duy nhất, categories (mảng), client, year, title, description; đặt isSample=false khi đã xác nhận là dự án thật. Thêm ảnh vào public/images rồi khai báo image, ví dụ image: "/images/academic-editorial.webp". Nếu chưa có image, hệ thống tự hiển thị khung placeholder.
- Thêm ảnh chính thức cho Hero, About Us bằng cách truyền src="/images/ten-anh.webp" vào MediaPlaceholder; thay placeholder Map bằng bản đồ khi được duyệt. Thay logo tạm bằng file chính thức (chỉ dùng tài liệu được công ty cho phép).
- Đổi màu tại @theme trong globals.css hoặc sửa className Tailwind tại component.
- Khi Hưng hoàn thiện thiết kế, thay bố cục trong page.tsx và các component nhưng có thể giữ phần routing/dữ liệu đã tạo.

## 6. Kiểm tra

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

- Thử Home, Portfolios, About us, Privacy trong 3 ngôn ngữ.
- Thử lọc dự án, mở detail, đổi ngôn ngữ ngay ở detail, quay về danh sách, mở Contact.
- Bật Chrome DevTools (F12) → Toggle device toolbar; thử mobile / tablet / desktop.
- View page source để xem HTML nội dung đã render sẵn.

## 7. Phạm vi và các điểm cần xác nhận

- Ngôn ngữ mặc định là EN theo đề xuất trong tài liệu, chưa chốt.
- Bộ màu Violet #7954D1, Pink #E36BAE, Blue #4389DC, Deep Navy #242239 và các màu hỗ trợ theo tài liệu. Logo và giao diện là thiết kế tạm, không phải thiết kế đã duyệt.
- Dịch vụ: Illustration, Cover Design, Interior & Typesetting, E-book. Webtoon chưa đưa vào vì Thai đã cho biết Benstory không còn cung cấp dịch vụ này; cần chốt lại với quản lý vì tài liệu vẫn liệt kê Webtoon.
- 6 dự án hoàn toàn là dữ liệu mẫu (không phải dự án thật), 4 dự án tiêu biểu trên Home. Không đặt tên khách hàng thật hay tự tạo số lượng sản phẩm. Chỉ tiêu sản xuất đang để chờ xác nhận.
- Địa chỉ, giờ làm việc, thông tin nhân sự và mốc lịch sử lấy từ bản đề xuất. Email chính thức và SNS đang trống trong tài liệu; liên hệ dùng thông tin đã có và đường dẫn Google Maps trong tài liệu. Chưa có form gửi email, không có admin site.
- Privacy mới là bản dự thảo review, không phải văn bản pháp lý. Không thu thập thông tin từ form.
- Hero, ảnh văn phòng, portfolio và bản đồ dùng placeholder dạng wireframe; chưa có video, flipbook hoặc hiệu ứng scroll phức tạp. Sẽ bổ sung theo yêu cầu/asset thiết kế đã duyệt.
- Có nền tảng SEO kỹ thuật: metadata riêng, canonical, hreflang, sitemap, robots, Organization JSON-LD, nội dung HTML có cấu trúc. Không đảm bảo thứ hạng SEO/AEO/GEO; cần nội dung chính thức và đánh giá sau triển khai.
- Prototype mặc định noindex, robots disallow. Chỉ khi chuẩn bị production: tạo .env.local theo .env.example, xác nhận domain, duyệt nội dung và privacy, mới đặt NEXT_PUBLIC_ALLOW_INDEXING=true và rebuild. Trang privacy vẫn noindex cho đến khi được duyệt và cập nhật source.
- Prototype chạy cục bộ, chưa deploy/public.

### Kết quả kiểm tra tại thời điểm bàn giao

- npm run lint: pass.
- npm run typecheck: pass.
- npm run build: pass (SSG cho 30 URL nội dung).
- Trình duyệt: truy cập 30 URL, root redirect /en, slug không tồn tại → 404; lọc Illustration → 2 kết quả; đổi EN → VI tại cùng slug; menu mobile và layout ở 390px; không phát hiện lỗi JavaScript trong luồng thử.

Có thể chạy lại kiểm tra các URL bằng `npm run smoke` trong terminal thứ hai khi website đang chạy ở port 3000. Nếu bạn thêm hoặc xóa project, cập nhật danh sách slug trong scripts/smoke-test.mjs.
- Kiểm tra không tràn ngang trên Home tiếng Việt ở 320, 390, 768, 1024 và 1440px; bản đầu đã kiểm tra ảnh lazy-load. Bản wireframe không tải ảnh mẫu AI.
- Font Inter, Noto Sans KR và Be Vietnam Pro được phục vụ từ các package Fontsource cục bộ, không cần truy cập Google Fonts lúc chạy.

### Thay đổi bản wireframe

- Bỏ ảnh AI khỏi các trang và gói source. Các vị trí cần ảnh/video hoặc bản đồ có khung xám hình chữ X, nhãn EN/VI/KO. Đường dẫn Google Maps, routing, bộ lọc, theme màu và nội dung được giữ nguyên.
- Kiểm tra lại bản wireframe: lint, typecheck, build, smoke test 30 URL đều pass. Browser xác nhận khung placeholder tại Home, danh sách/chi tiết Portfolio, About và Map, không còn ảnh AI; lọc Illustration, chuyển EN → VI và responsive ở 320, 390, 768, 1024px hoạt động.
