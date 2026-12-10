import Image from "next/image";
import { notFound } from "next/navigation";
import { publishedGuides } from "../../../lib/content/guides";
import { Breadcrumb } from "../../../components/ui/Breadcrumb";
import { GuideGrid } from "../../../components/ui/GuideGrid";
import { ArticleBody } from "../../../features/articles/ArticleBody";
export const dynamicParams = false;
export function generateStaticParams() {
  return publishedGuides().map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = publishedGuides().find((g) => g.slug === slug);
  if (!guide) notFound();
  return { title: guide.title + " | FunHaus", description: guide.excerpt };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const guides = publishedGuides();
  const g = guides.find((item) => item.slug === slug);
  if (!g) notFound();
  const related = guides
    .filter((item) => item.slug !== slug && item.room === g.room)
    .slice(0, 3);
  return (
    <main>
      <Breadcrumb current={g.title} guide />
      <article className="reading section">
        <p className="kicker">• {g.room}</p>
        <h1>{g.title}</h1>
        <p className="byline">
          <time dateTime={g.date}>{g.date}</time> · {g.readTime} min read · By
          FunHaus
        </p>
        <figure>
          <Image
            src={g.heroImage}
            alt={g.heroAlt}
            priority
            width={1000}
            height={1500}
            sizes="(min-width:768px) 680px,100vw"
          />
          {g.caption && <figcaption>{g.caption}</figcaption>}
        </figure>
        <ArticleBody source={g.body} tips={g.tips} faq={g.faq} />
      </article>
      {related.length > 0 && (
        <section className="wrap section">
          <h2>More Ideas You&apos;ll Love</h2>
          <GuideGrid guides={related} />
        </section>
      )}
    </main>
  );
}
