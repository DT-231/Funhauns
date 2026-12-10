# Progress

## 2026-12-10 · T01 complete

Added package.json, pnpm-lock.yaml, .nvmrc, .gitignore, .prettierrc.json, tsconfig.json, ESLint/PostCSS configs, src/app/{layout,page}.tsx and src/styles/globals.css. Updated README, D05, T01 and manifest. Staged scaffold in a temporary directory and merged. Node 24.22.0, pnpm 10.34.9.

Passed: pnpm install --frozen-lockfile, pnpm lint (zero warnings), pnpm typecheck, pnpm build (static /), Prettier check of new code/configs. Dev server on loopback port 3187 returned HTTP 200 and the FunHaus H1. Next: T02.

## 2026-12-10 · T02 done

Added Vitest/RTL, Playwright, axe and Lighthouse CI configs, package scripts and lockfile, component/e2e/a11y/visual smoke tests and .github/workflows/ci.yml. Local pnpm test passed; adding a temporary deliberately failing assertion made the identical CI command exit 1. Removed probe. Lint, typecheck, build and four production browser tests passed. Hosted CI awaits a repository push.

## 2026-12-10 · T03 done

Updated src/styles/{tokens,globals}.css, src/app/layout.tsx, dependencies/lockfile, lint ignores, and tests/unit/tokens.test.ts. Fonts bundled through next/font/local. Contrast test failed before the accent token existed and passed after implementation. pnpm test, lint, typecheck, build and four production browser checks passed. Prior T02 Lighthouse also passed all assertions on three runs.

## 2026-12-10 · T04 done

Added category registry src/config/rooms.ts, server-only src/lib/content/guides.ts, tests/unit/content.test.ts, content test script and pinned dependencies. Initial module-missing test failed. pnpm test:content passed seven cases, pnpm test passed nine; lint/typecheck/build passed. Empty content directory returns no published guides.

## 2026-12-10 · T05 done

Added src/components/layout/{Shell,Controls}.tsx, shell CSS, layout composition and tests/e2e/shell.spec.ts. Native modal drawer, session dismissal, newsletter anchor and live footer guide list. Actual subscription is gated on D04. pnpm test/lint/typecheck/build passed. axe detected a footer contrast issue; corrected the wordmark on sage, rebuilt and all five production Playwright tests passed.

## 2026-12-10 · T06 in_progress

Implemented homepage hero, room navigation with actual counts, latest six and featured guide from published data (src/app/page.tsx, GuideGrid.tsx and globals.css). Updated home component test. pnpm test, lint, typecheck, build and five Playwright tests passed. No approved room photos or published guides in blueprint; populated homepage visual acceptance remains open.

## 2026-12-10 · T07 done

Added shared CategoryPage, Breadcrumb, five explicit room pages, /guides, category styles and category route tests. pnpm test/lint/typecheck/build and all six production Playwright tests passed; all six listing routes returned 200 and the correct current breadcrumb.

## 2026-12-10 · T08 done

Added /guides/[slug], ArticleBody, article metadata, CSS, optional validated FAQ/tips/caption fields and tests for duplicate headings, anchors, grouped FAQ and 404 responses. Next MDX compiles trusted repository content. pnpm test passed ten tests, lint/typecheck/build passed and seven Playwright tests passed. Published article assets remain with T11.

## 2026-12-10 · T09 done

Added About, Contact, Privacy, Disclosure, custom 404 and tests/e2e/static.spec.ts. Contact and privacy reflect current closed submissions and actual session storage. pnpm test/lint/typecheck/build, eight Playwright tests and three local mobile Lighthouse runs passed.

## 2026-12-10 · T10 blocked

D04: the project supplies neither a newsletter account/list nor a contact inbox or Formspree endpoint. No live submissions, mock success or credentials were introduced. Implementation and real provider checks require those external resources.

## 2026-12-10 · T11 blocked

The official Pinterest feed has pin images and short captions, including the homepage asset; it does not supply the nine reviewed 800–1500-word articles. The referenced NEXTJS_VERCEL_WEBSITE_SPEC_20261120.md and approved full copy are absent from the blueprint and its ZIP. D07 and the repository content-release gate remain open. Zero articles published.

## 2026-12-10 · T12 blocked

Depends on T11. Final canonical domain, article URLs and OG assets are not available for release acceptance.

## 2026-12-10 · T13 blocked

Full release QA depends on T10, T11 and T12. Recorded checks elsewhere cover only the locally implemented routes and test fixtures.

## 2026-12-10 · T14 blocked

Depends on release QA and an approved hosting account and domain. No external deployment.

## 2026-12-10 · T15 blocked

Commercial functionality is deferred pending deployment and explicit Amazon eligibility/release evidence under D06.

## Additional verification and asset sources

Built a separate temporary copy with one MDX test fixture. Chromium verified HTTP 200 for the statically generated article, a working TOC fragment and exclusive FAQ expansion. Test content stayed outside the project.

The homepage photo is the original 1000 × 1500 FunHaus image from [the jewel-tone living room pin](https://www.pinterest.com/pin/251990541651810786/), discovered via the project's [Pinterest RSS feed](https://www.pinterest.com/funhausdecorideas/feed.rss). The brand mark comes from the matching [FunHaus profile](https://www.pinterest.com/funhausdecorideas/). Added public/images/{jewel-tone-living-room,living-room-hero}.jpg and src/app/icon.png. Used the landscape crop for the homepage and the original mark in the shell. Updated README.md and tests/TEST-PLAN.md to point to actual results.

LCP investigation: the original portrait used as the homepage hero exceeded the 2.5 s lab target. Inspected Lighthouse network and LCP diagnostics, cropped a 3:2 hero derivative, prioritized its request, configured AVIF negotiation and removed competing font preloads. The original 1000 × 1500 source remains available for article use. QA thresholds were retained.

## 2026-12-10 · T06 done

Verified home composition with seven fixture guides (six latest and a real featured link), real FunHaus hero, and mobile/desktop positioning in Chromium. Final changes: src/app/{page,layout}.tsx, Shell.tsx, globals.css, next.config.ts, brand/hero assets and home/visual tests. Final pnpm lint, typecheck, build, 11 unit/component tests, 9 Playwright tests and Lighthouse CI assertions passed. Additional read-only production smoke checked 12 routes at seven widths and 24 internal link destinations. Experimental Next 15 inlineCss is enabled to avoid a render-blocking stylesheet round trip. No remote publication.

## 2026-12-10 · Empty states and navigation copy

Updated src/app/{page,not-found}.tsx, src/app/contact/page.tsx, src/components/layout/Shell.tsx, src/features/categories/CategoryPage.tsx, src/styles/globals.css and tests/component/home.test.tsx. Closed contact submissions show only the status and Pinterest link. Homepage counts and latest section follow published data; the striped-ceiling CTA links to the newest published guide in that category. Updated listing, footer and 404 copy.

The two homepage regression cases failed before the change. pnpm test passed 11 tests; pnpm lint, pnpm typecheck and pnpm build passed; pnpm exec playwright test passed all 9 browser tests. Checked generated HTML for home, Contact, Guides, Striped Ceilings and 404. Local build only.

## 2026-12-10 · Local editorial admin

Added admin/{index.html,editor.css,editor.js,server.mjs,store.ts} and tests/unit/admin.test.ts. Extracted the existing guide schema to src/lib/content/schema.ts for both the editor and the public loader. Updated src/lib/content/guides.ts, tsconfig.json, package.json, pnpm-lock.yaml and README.md. The editor binds to loopback, validates write origins, checks revision conflicts and writes guides by atomic rename. Uploads are decoded, resized and re-encoded locally. No database or public write endpoint.

Initial targeted Vitest run failed on the missing store. After implementation, pnpm test passed 13 tests; lint, typecheck and build passed; 9 production Playwright tests passed. Separate Chromium smoke using a temporary content directory passed MDX import, cover upload, save draft, publish, reload, edit and unpublish. No fixture was written to project content or deployed.

## 2026-12-10 · Decap CMS same-domain administration — local acceptance passed, production connection pending

Replaced the standalone local editor and its store test with Decap CMS 3.19.0. Updated package.json, pnpm-lock.yaml, .gitignore, eslint.config.mjs, README.md, docs/00-decisions.md, the two owner-requested sections of source-requirements.txt and the guide schema. Added scripts/prepare-cms.mjs, public/admin/{config.yml,init.js}, src/app/admin/route.ts, src/app/api/cms/[action]/route.ts and src/lib/cms/repository.ts. Added OAuth and admin route tests, plus a direct-publication content regression test.

The original content loader rejected Decap's unquoted date-only scalar and hid entries without the local published flag. Verified compatibility using actual Decap-generated MDX. Legacy explicit drafts, affiliate articles and future dates remain filtered. Browser testing found and corrected Decap validation of media library settings and the hero widget's basename pattern.

Actual checks: pnpm install --frozen-lockfile, pnpm test (17 passed), pnpm lint, pnpm typecheck, pnpm build and pnpm exec playwright test (10 passed). In a separate temporary site, the production GitHub backend rendered its login screen. Using the real Decap editor with the test-repo backend in Chromium, entered the article, verified suggested slug, uploaded a JPG, published, edited the title, and deleted it; the media remained. Three separate Next production builds using the emitted MDX verified the article route, home, Guides, category, room count, next/image URL, retained image under 300 KB and final 404. Temporary fixture content and image removed. No test content in the project.

OAuth tests mock GitHub: allowed numeric identity with push access succeeds, other ID, missing push access and invalid state fail. Current workspace has no .git, local environment files or linked Vercel project; accessible GitHub repository names did not identify FunHaus. No credential patterns were detected in the checked project files. Git history, DT's real OAuth App/account, GitHub commits, the production domain and Vercel rebuilds remain unverified. No deployment or external content changes.

## 2026-12-10 · Homepage LCP on mobile CI

GitHub Actions reported LCP of 3007, 2507 and 2580 ms against the existing 2500 ms ceiling. The unchanged local production build measured 2509, 2477 and 2474 ms with CLS 0. The Lighthouse report identified img.hero-image as the largest element and showed three font downloads competing on the first view.

Updated src/app/layout.tsx, package.json and pnpm-lock.yaml to use the static regular Latin Playfair Display and Spline Sans Mono faces actually used by the UI, saving roughly 40 KB across the two fonts. Added src/app/images/living-room-hero-mobile.avif, generated from public/images/living-room-hero.jpg at 750 px wide with sharp AVIF quality 31 and effort 7 (20,937 bytes). src/app/page.tsx preloads the same static URL selected by the mobile picture source, eliminating on-demand AVIF encoding on the runner's cold request. Desktop and fallback browsers use the existing responsive Next image. Updated src/styles/globals.css and the existing tests/visual/home.spec.ts to cover grid order and the selected mobile resource.

Verified pnpm install --frozen-lockfile, lint, typecheck, 17 Vitest cases, production build and 10 Playwright cases. The existing desktop layout test caught a picture-wrapper ordering regression during implementation; fixed grid placement before the final build. Final pnpm test:perf with Playwright Chromium measured 2355, 2320 and 2323 ms with CLS 0 on all three runs. Lighthouse assertions and CI configuration were unchanged. Hosted Actions verification requires the new revision.

A second pnpm test:perf with system Chrome passed the existing assertions. Individual LCP values were 2668, 2319 and 2314 ms with CLS 0 throughout.

## Admin sign-in retry
Updated src/app/api/cms/[action]/route.ts to request GitHub's account picker on every sign-in. Added a regression assertion in tests/unit/cms-oauth.test.ts. Before the fix, pnpm exec vitest run tests/unit/cms-oauth.test.ts failed on the missing prompt. After the fix, pnpm test (17), pnpm lint, pnpm typecheck, pnpm build and pnpm test:e2e (6) passed. The E2E run required local port access. Production sign-in with the owner's GitHub session remains unverified.

## GitHub sign-in denial diagnostics
Updated src/app/api/cms/[action]/route.ts and tests/unit/cms-oauth.test.ts to distinguish an invalid session, failed code exchange, identity mismatch and repository access failure without returning upstream error data. The added assertions failed before the change. pnpm test (17), pnpm lint, pnpm typecheck, pnpm build and pnpm test:e2e (6) passed. Verified the live admin HTML identifies DT-231/Funhauns at funhaus-blush.vercel.app and its auth endpoint returns a redirect. Corrected the ignored local environment file's origin. The production callback has not been tested with the owner's session.

## Supabase content and image storage — implemented locally, production cutover pending
Added supabase/setup.sql, scripts/import-guides.mjs, src/lib/content/supabase.ts, src/app/api/cms/data/route.ts, src/app/images/uploads/[name]/route.ts and public/admin/supabase.js. Updated admin bootstrap, guide loader, public guide consumers (home, room index, about, footer, 404, detail, article rendering and guide grid), setup documentation, decisions and tests. Added empty server-only Supabase settings to the ignored local .env. Existing OAuth changes in the working tree precede this task.
The Supabase-specific regression test initially failed before implementation. pnpm test passed 22 tests, pnpm lint and pnpm typecheck passed. pnpm build passed with and without fixture Supabase settings, pnpm exec playwright test passed all 10 existing browser tests. An isolated production build with a mock REST service and real Decap bundle showed GitHub sign-in, correctly handled lookup of a new slug, serialized a publish, and displayed an inserted/updated/deleted row across the article and indexes without rebuilding. The upload redirect resolved to the expected bucket URL. The importer validated the existing maximalist guide with a mocked destination and no live writes. git diff --check passed.
Live Supabase credentials are absent. SQL, real uploads, production import and deployment have not been executed. Cutover instructions in README specify importing from the current production branch before enabling the new backend.

## Homepage LCP with five published guides
Reproduced the reported regression on main d1ceae9, with the five committed MDX articles and the Supabase environment disabled for the CI-equivalent build. Baseline pnpm test:perf measured 2484, 2763 and 2756 ms; the mobile hero was the LCP element. The browser requested four below-the-fold guide photos during the initial load (about 195 KB in the recorded trace).
Updated src/app/page.tsx, src/components/ui/GuideGrid.tsx and src/components/ui/NearbyPhoto.tsx to reserve thumbnail space and request homepage gallery images within 240 px of the viewport, including a noscript fallback. Removed experimental inlineCss in next.config.ts to serve cacheable CSS and reduce initial HTML. Extended tests/visual/home.spec.ts with a scroll-to-load and decode check; the new check failed before the gallery change and passed afterward. An inline hero experiment and font-preload changes did not consistently improve the result and were discarded.
Validated lint, typecheck, 22 unit/component tests, production build and 11 Playwright checks. Keeping the original 2500 ms limit, pnpm test:perf passed twice: system Chrome 2397 / 2455 / 2379 ms, Playwright Chromium 2503 / 2471 / 2462 ms. CLS was 0 on each run. GitHub-hosted verification requires the revision to be pushed.
