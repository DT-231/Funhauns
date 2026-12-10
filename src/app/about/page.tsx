import Link from "next/link";
import { pinterest, roomNames } from "../../config/rooms";
import { websiteGuides } from "../../lib/content/guides";
export const metadata = { title: "About FunHaus" };
export default async function Page() {
  return (
    <main>
      <article className="reading section prose">
        <p className="kicker">• About FunHaus</p>
        <h1>A Home That Loves Color.</h1>
        <p>
          FunHaus is a maximalist home decor blog. Browse by room for striped
          ceilings, bold wallpaper, and jewel-tone palettes.
        </p>
        <p>
          Our homepage room illustration comes from the FunHaus Pinterest
          collection. We label AI-modified illustrations and identify affiliate
          links when we use them.
        </p>
        <p>
          <a href={pinterest}>Find FunHaus on Pinterest ↗</a> ·{" "}
          <Link href="/contact">Contact FunHaus</Link>
        </p>
      </article>
      <section className="bg-dark-section text-on-primary">
        <div className="reading section">
          <h2>Inside FunHaus</h2>
          <p>
            {(await websiteGuides()).length} published guides ·{" "}
            {roomNames.length} rooms and categories
          </p>
        </div>
      </section>
    </main>
  );
}
