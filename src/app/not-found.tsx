import Link from "next/link";
import { GuideGrid } from "../components/ui/GuideGrid";
import { publishedGuides } from "../lib/content/guides";
export default function NotFound() {
  const latest = publishedGuides().slice(0, 3);
  return (
    <main className="wrap section">
      <p className="kicker">404</p>
      <h1>Page Not Found</h1>
      <p className="my-4">Browse room ideas from the FunHaus homepage.</p>
      <Link className="btn" href="/">
        Back to Home
      </Link>
      {latest.length > 0 && (
        <section className="section">
          <h2>Fresh From the Blog</h2>
          <GuideGrid guides={latest} />
        </section>
      )}
    </main>
  );
}
