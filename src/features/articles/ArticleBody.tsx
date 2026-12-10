import { hasSupabase } from "../../lib/content/supabase";
import { compileMDX } from "next-mdx-remote/rsc";
import { toString } from "mdast-util-to-string";
import type { Root } from "mdast";
import type { Guide } from "../../lib/content/guides";

export async function ArticleBody({
  source,
  tips,
  faq,
}: { source: string } & Pick<Guide, "tips" | "faq">) {
  const headings: { id: string; title: string }[] = [];
  const extras = [
    ...(tips?.length ? [{ id: "how-to-style", title: "How to Style" }] : []),
    ...(faq?.length
      ? [{ id: "faq", title: "Frequently Asked Questions" }]
      : []),
  ];
  function contents() {
    const links = (
      <ol>
        {[...headings, ...extras].map((h) => (
          <li key={h.id}>
            <a href={"#" + h.id}>{h.title}</a>
          </li>
        ))}
      </ol>
    );
    return (
      <nav aria-label="Table of contents" className="toc">
        <details>
          <summary>In this guide</summary>
          {links}
        </details>
        <div>
          <strong>In this guide</strong>
          {links}
        </div>
      </nav>
    );
  }
  const { content } = await compileMDX({
    source,
    options: {
      mdxOptions: {
        ...(hasSupabase() && { format: "md" as const }),
        remarkPlugins: [
          () => (tree: Root) => {
            for (const node of tree.children) {
              if (node.type !== "heading" || node.depth !== 2) continue;
              const id = "idea-" + (headings.length + 1);
              headings.push({ id, title: toString(node) });
              node.data = { ...node.data, hProperties: { id } };
            }
          },
        ],
      },
    },
    components: {
      h2: ({ id, children }) => (
        <>
          {id === headings[0]?.id && contents()}
          <h2 id={id}>{children}</h2>
        </>
      ),
    },
  });
  return (
    <div className="prose">
      {content}
      {!headings.length && extras.length > 0 && contents()}
      {tips && (
        <aside className="style-box">
          <h2 id="how-to-style">How to Style</h2>
          <ul>
            {tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </aside>
      )}
      {faq && (
        <section className="faq">
          <h2 id="faq">Frequently Asked Questions</h2>
          {faq.map((f) => (
            <details name="guide-faq" key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </section>
      )}
    </div>
  );
}
