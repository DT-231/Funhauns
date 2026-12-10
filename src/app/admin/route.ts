import { repository } from "../../lib/cms/repository";
export const dynamic = "force-static";
export function GET() {
  const repo = repository();
  return new Response(
    `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="cms-repo" content="${repo}"><title>FunHaus | Guide editor</title>
<link rel="cms-config-url" type="text/yaml" href="/admin/config.yml"></head><body>
${repo ? '<script>window.CMS_MANUAL_INIT=true;</script><script src="/admin/vendor/decap-cms.js"></script><script src="/admin/init.js"></script>' : "<main><h1>FunHaus guide editor</h1><p>Connect the FunHaus GitHub repository in the site settings to enable sign-in.</p></main>"}
<noscript>Enable JavaScript to edit guides.</noscript></body></html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
      },
    },
  );
}
