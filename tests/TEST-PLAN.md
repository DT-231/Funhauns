# Test plan
| ID | Layer | Scenario | Expected |
|---|---|---|---|
| U01 | Unit | MDX invalid fields, duplicate slug, unpublished | reject invalid; exclude unpublished |
| U02 | Unit | category and related sorting | correct category, newest first, exclude self |
| C01 | Component | button and FAQ keyboard | accessible name, focus, one expanded |
| E01 | E2E | mobile drawer and announcement | Escape, return focus, dismissal per session |
| E02 | E2E | home/category/article navigation | correct routes, no broken links |
| E03 | E2E | forms invalid/pending/error/success | no false success; retry possible |
| E04 | E2E | commerce disabled | no affiliate links, no money route/sitemap |
| E05 | E2E | unknown slug | 404 status and useful links |
| E06 | E2E | SEO | one H1, metadata, canonical, sitemap, robots |
| A01 | axe | all page templates | no serious/critical violations; manual keyboard check |
| V01 | visual | home/category/article/static/drawer | owner-reviewed baseline at 390/1280 |
| R01 | responsive | 320/390/768/1024/1280/1536 | no page overflow; table local scroll only |
| P01 | performance | production mobile Lighthouse | LCP <2.5s, CLS <=0.1 target; report lab vs field |
| D01 | manual | live domain, SSL, real provider submission | verified before launch |
Run browser tests against production build. Mock providers for CI, real smoke separately. See progress/LOG.md for executed checks, results and outstanding production gates.
