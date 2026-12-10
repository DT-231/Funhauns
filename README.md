# FunHaus

FunHaus là website blog nội thất và trang trí nhà cửa bằng tiếng Anh dành cho độc giả Mỹ. Website dùng Next.js App Router và quản trị qua Decap CMS cùng domain. Chế độ GitHub đọc MDX trong repo. Khi kích hoạt Supabase, bài được lưu trong Postgres, ảnh mới trong Storage và website đọc nội dung tại thời điểm truy cập.

## Tính năng & Các trang hiện có

- **Trang chủ (`/`)**: Hero giới thiệu, điều hướng nhanh 5 chuyên mục phòng kèm số lượng bài viết thực tế, bài viết nổi bật và danh sách bài mới nhất.
- **5 chuyên mục phòng**:
  - Living Room (`/living-room`)
  - Bedroom (`/bedroom`)
  - Nursery (`/nursery`)
  - Striped Ceilings (`/striped-ceilings`)
  - Wallpaper (`/wallpaper`)
- **Chỉ mục & Chi tiết bài viết (`/guides`, `/guides/[slug]`)**: Hiển thị toàn bộ bài hướng dẫn đã xuất bản, mục lục tự động, mẹo nhanh (`tips`), hỏi đáp (`faq`) và bài viết liên quan.
- **Các trang thông tin & lỗi**: About (`/about`), Contact (`/contact`), Privacy (`/privacy`), Disclosure (`/disclosure`) và trang `404`.
- **Quản trị nội dung (`/admin`)**: Tích hợp Decap CMS xác thực qua GitHub OAuth để tạo, sửa, xóa bài viết MDX và tải ảnh trực tiếp vào repository.

> [!NOTE]
> Dự án hiện ở giai đoạn hoàn thiện khung ứng dụng và quy trình CMS ở local. Kho nội dung `content/guides/` chưa có bài viết chính thức; các tính năng gửi form ngoài (newsletter/contact) và liên kết thương mại affiliate đang tạm khóa chờ cấu hình và phê duyệt phát hành. Chi tiết xem trong [nhật ký tiến độ](progress/LOG.md) và [các quyết định kiến trúc](docs/00-decisions.md).

## Công nghệ sử dụng

- **Framework**: Next.js 15 (App Router), React 19, TypeScript (strict)
- **Giao diện & Font chữ**: Tailwind CSS v4 (`@theme` CSS-first), bộ font tự host qua `@fontsource-variable` (`Instrument Sans`, `Playfair Display`, `Spline Sans Mono`)
- **Nội dung & Kiểm chuẩn dữ liệu**: MDX (`next-mdx-remote`, `gray-matter`, `mdast-util-to-string`) kết hợp `zod`
- **CMS**: Decap CMS 3.19.0 (GitHub backend + OAuth handler tại `/api/cms/[action]`)
- **Kiểm thử & Chất lượng**: ESLint, Prettier, Vitest + React Testing Library, Playwright (E2E, A11y với `@axe-core/playwright`, Visual), Lighthouse CI

## Cấu trúc thư mục

```text
content/guides/          # Các bài viết MDX (không dùng database runtime)
public/
  admin/                 # Cấu hình Decap CMS (vendor/ được build qua script)
  images/                # Ảnh nội dung cục bộ
scripts/
  prepare-cms.mjs        # Chuẩn bị tài nguyên Decap CMS trước khi dev/build
src/
  app/                   # Routes App Router, API OAuth CMS, trang 404
  components/            # UI primitives (ui/) và khung trang toàn cục (layout/)
  config/                # Cấu hình chuyên mục phòng và liên kết ngoài
  features/              # Thành phần theo nghiệp vụ (articles/, categories/)
  lib/                   # Content loader/schema (content/) và GitHub CMS helper (cms/)
  styles/                # Design tokens và stylesheet toàn cục
tests/                   # Kiểm thử unit, component, e2e, a11y, visual
docs/                    # Tài liệu kiến trúc và quyết định dự án
progress/                # Nhật ký tiến độ và kết quả kiểm thử
```

## Cài đặt & Chạy ứng dụng

Yêu cầu Node.js phiên bản theo [.nvmrc](.nvmrc) (`24.22.0`) và `pnpm` (khuyến nghị bật Corepack):

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

Mở trình duyệt tại `http://localhost:3000`.

Để build và chạy bản production ở local:

```sh
corepack pnpm build
corepack pnpm start
```

## Lệnh kiểm tra chất lượng

```sh
corepack pnpm lint          # Kiểm tra ESLint
corepack pnpm typecheck     # Sinh kiểu Next.js và chạy tsc --noEmit
corepack pnpm test          # Chạy unit & component tests (Vitest)
corepack pnpm test:content  # Kiểm tra riêng schema và loader nội dung
corepack pnpm test:e2e      # Chạy kiểm thử end-to-end (Playwright)
corepack pnpm test:a11y     # Kiểm tra khả năng tiếp cận (axe-core)
corepack pnpm test:visual   # Kiểm tra sai khác giao diện (Playwright visual)
corepack pnpm test:perf     # Chạy Lighthouse CI
```

## Quản trị bài viết (`/admin`)

Biên tập viên mở `/admin` trên chính domain FunHaus và đăng nhập bằng tài khoản GitHub được cấp quyền. Chọn **Guides → New Guide**, nhập nội dung, kiểm tra slug, tải ảnh vào thư viện và chọn **Publish**.

- Ảnh hero và ảnh trong bài dùng định dạng `.jpg`, dung lượng nhỏ hơn 300 KB.
- Đặt tên file rõ nghĩa trước khi tải lên (ví dụ: `teal-velvet-sofa-gallery-wall.jpg`).
- Bài viết trên website sẽ cập nhật sau khi bản build mới của Vercel hoàn tất.
- Thao tác **Delete** xóa bài viết khỏi repo và giữ lại ảnh trong thư viện.

### Kết nối CMS lần đầu trên Production

1. Kết nối project Vercel với repository GitHub của website, đặt Production Branch là `main` và bật tự động deploy khi có commit. Tài khoản biên tập viên cần có quyền push lên nhánh này.
2. Tạo GitHub OAuth App với Homepage URL là domain chính và Authorization callback URL là `https://<domain>/api/cms/callback`.
3. Trong Vercel Production Environment Variables, cấu hình các biến sau rồi build lại:
   - `CMS_SITE_URL`: origin HTTPS chính xác (không có dấu `/` ở cuối)
   - `CMS_GITHUB_USER_ID`: ID số của tài khoản GitHub được phép truy cập
   - `CMS_GITHUB_CLIENT_ID`: Client ID của GitHub OAuth App
   - `CMS_GITHUB_CLIENT_SECRET`: Client Secret của GitHub OAuth App
   - `CMS_GITHUB_REPO`: chỉ cần đặt dạng `owner/repo` nếu biến hệ thống Vercel Git bị tắt
4. Trên domain thật, kiểm tra luồng đăng nhập đúng/sai tài khoản, tạo/sửa/xóa một bài qua `/admin` và theo dõi tiến trình build. Khi xóa bài, kiểm tra URL cũ trả về 404.

Callback chỉ trả access token cho cửa sổ Decap cùng origin sau khi xác minh đúng ID GitHub và quyền ghi repository. Với GitHub backend trực tiếp, trình duyệt lưu token phiên OAuth để Decap ghi commit; hãy chọn **Sign out** sau khi dùng trên máy dùng chung. `CMS_GITHUB_CLIENT_SECRET` chỉ được xử lý ở phía server. Tài liệu tham khảo: [GitHub backend](https://decapcms.org/docs/github-backend/), [external OAuth clients](https://decapcms.org/docs/external-oauth-clients/).

### Lưu Guides và ảnh trên Supabase

Chế độ Supabase giữ nguyên trình soạn Decap và GitHub OAuth trên `/admin`. Bài được lưu nguyên văn (frontmatter + Markdown) vào Postgres. Ảnh JPG mới được lưu trong Supabase Storage. Trang công khai đọc bài khi có yêu cầu, nên tạo, sửa, xóa hoặc đến ngày đăng đều có hiệu lực mà không cần commit hay build lại. Ngày đăng tính theo UTC. Ảnh cũ tiếp tục dùng đường dẫn của bản deploy.

1. Tạo project Supabase Free dành cho FunHaus. Mở **SQL Editor** và chạy [setup.sql](supabase/setup.sql). Bảng guides chỉ cho phép truy cập bằng khóa server. Bucket public cho phép đọc ảnh; quyền upload thuộc server quản trị.
2. Lấy **Project URL** và **Secret key** (dạng `sb_secret_…`) của project. Đặt `SUPABASE_URL` và `SUPABASE_SECRET_KEY` trong file `.env` local và trong Vercel Production. Giữ khóa trong môi trường server.
3. Trước khi bật trên production, lấy bản mới nhất của nhánh chứa bài đã đăng. Tạm ngưng chỉnh bài trong lần chuyển này. Từ checkout đó chạy `node --env-file=.env scripts/import-guides.mjs`. Script nhập tất cả MDX hiện có và bỏ qua slug đã tồn tại khi chạy lại. Giữ ảnh cũ trong public/images. Kiểm tra các slug thực tế trong bảng guides trước khi chuyển.
4. Deploy code và hai biến cùng một lần, giữ nguyên các biến GitHub OAuth. Kiểm tra tạo bài bằng ảnh JPG mới, mở trang chủ, chuyên mục và URL bài; sửa và xóa bài thử. Sau lần chuyển này, xuất bản qua admin không tạo deployment. Không cần tạo GitHub OAuth App mới.
5. Nếu cần quay về backend GitHub, sao lưu các bài và ảnh mới trên Supabase trước. Gỡ cả hai biến và redeploy sẽ dùng lại nội dung MDX trong repo; thao tác này không đồng bộ ngược nội dung mới.
