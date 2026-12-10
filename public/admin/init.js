const CMS = window.CMS;
const repo = document.querySelector('meta[name="cms-repo"]').content;
const backend = document.querySelector('meta[name="cms-backend"]').content;
CMS.init({
  config: {
    backend: {
      name: backend,
      repo,
      base_url: location.origin,
      proxy_url: "/api/cms/data",
    },
    ...(backend === "supabase" && {
      media_folder: "public/images/uploads",
      public_folder: "/images/uploads",
    }),
  },
});

// Suggest a slug while typing the title, preserving an editor's manual choice.
let lastTitle = "";
let suggestion = "";
CMS.editor.onEditorChange((entry) => {
  if (!entry?.newRecord) {
    lastTitle = "";
    suggestion = "";
    return;
  }
  const title = entry.data.title || "";
  if (title === lastTitle) return;
  lastTitle = title;
  if (entry.data.slug && entry.data.slug !== suggestion) return;
  suggestion = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  if (suggestion !== entry.data.slug)
    CMS.editor.applyFieldPatch([{ path: "slug", value: suggestion }]);
});
CMS.registerEventListener({
  name: "preSave",
  handler: ({ entry }) => {
    const data = entry.get("data");
    if (!entry.get("newRecord") && entry.get("slug") !== data.get("slug"))
      throw Error(
        "Keep the published URL slug when editing an existing guide.",
      );
    // Publishing an older local draft uses the same frontmatter as a new guide.
    return data.remove("published");
  },
});
