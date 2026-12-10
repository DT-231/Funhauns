import Image from "next/image";
import Link from "next/link";
import type { Guide } from "../../lib/content/guides";
export function GuideGrid({ guides }: { guides: Guide[] }) {
  return (
    <div className="guide-grid">
      {guides.map((g) => (
        <Link key={g.slug} href={"/guides/" + g.slug} className="guide-card">
          <Image
            unoptimized={g.heroImage.startsWith("/images/uploads/")}
            src={g.heroImage}
            alt={g.heroAlt}
            width={1000}
            height={1500}
            sizes="(min-width: 768px) 33vw, 100vw"
          />
          <p className="kicker">• {g.room}</p>
          <h3>{g.title}</h3>
          <p>{g.excerpt}</p>
          <small>
            {g.date} · {g.readTime} min read
          </small>
        </Link>
      ))}
    </div>
  );
}
