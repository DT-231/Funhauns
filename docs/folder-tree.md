# Target application tree (planned)
```text
public/images/
content/guides/
src/app/{layout,page,not-found,sitemap,robots}.tsx (metadata routes use .ts)
src/app/{living-room,bedroom,nursery,striped-ceilings,wallpaper,about,contact,privacy,disclosure}/page.tsx
src/app/guides/page.tsx
src/app/guides/[slug]/page.tsx
src/components/ui/
src/components/layout/
src/features/{home,categories,articles,forms,commerce}/
src/lib/{content,seo}/
src/config/
src/styles/{globals,tokens}.css
tests/{unit,component,e2e,visual,a11y,fixtures}/
.github/workflows/ci.yml
```
Commerce directory only after release gate. No empty source folders needed until corresponding task.
