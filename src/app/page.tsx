import Link from "next/link";
import Image from "next/image";
import mobileHero from "./images/living-room-hero-mobile.avif";
import { roomNames, roomColors, roomPath } from "../config/rooms";
import { websiteGuides } from "../lib/content/guides";
import { GuideGrid } from "../components/ui/GuideGrid";
export default async function Home() {
  const guides = await websiteGuides();
  const stripedGuide = guides.find(
    (guide) => guide.room === "Striped Ceilings",
  );
  const featured = guides[0];
  return (
    <main>
      <link
        rel="preload"
        as="image"
        type="image/avif"
        media="(max-width: 767px)"
        href={mobileHero.src}
        fetchPriority="high"
      />
      <section className="home-hero">
        <div className="hero-copy">
          <p className="kicker">• Maximalist Home Decor</p>
          <h1>Bold Rooms, Big Pattern, Zero Boring Walls.</h1>
          <p>
            Explore maximalist home decor, from striped ceilings to jewel-tone
            living rooms.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#rooms">
              Browse Room Ideas
            </a>
            {stripedGuide && (
              <Link href={"/guides/" + stripedGuide.slug}>
                Start with striped ceilings →
              </Link>
            )}
          </div>
        </div>
        <picture className="order-first md:order-none min-w-0">
          <source
            type="image/avif"
            media="(max-width: 767px)"
            srcSet={mobileHero.src}
          />
          <Image
            className="hero-image"
            quality={50}
            fetchPriority="high"
            decoding="sync"
            src="/images/living-room-hero.jpg"
            alt="Blue velvet sofa and red cushions beneath a gold-framed gallery wall in an emerald living room"
            loading="eager"
            width={1000}
            height={667}
            sizes="(min-width:768px) 50vw,100vw"
          />
        </picture>
      </section>
      <section id="rooms" aria-label="Browse by room" className="room-band">
        {roomNames.map((room) => {
          const count = guides.filter((g) => g.room === room).length;
          return (
            <Link key={room} href={roomPath(room)} className={roomColors[room]}>
              <h2>{room}</h2>
              <span>
                {count > 0 && `${count} ${count === 1 ? "guide" : "guides"} `}
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          );
        })}
      </section>
      {guides.length > 0 && (
        <section className="wrap section">
          <p className="kicker">• Latest</p>
          <h2>Fresh From the Blog</h2>
          <GuideGrid guides={guides.slice(0, 6)} deferPhotos />
          <Link className="btn" href="/guides">
            View All Ideas
          </Link>
        </section>
      )}
      {featured && (
        <section className="feature">
          <div className="wrap">
            <Image
              unoptimized={featured.heroImage.startsWith("/images/uploads/")}
              src={featured.heroImage}
              alt={featured.heroAlt}
              width={1000}
              height={1500}
              sizes="(min-width:768px) 50vw,100vw"
            />
            <div>
              <p className="kicker">• Featured</p>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <Link className="btn" href={"/guides/" + featured.slug}>
                Read More
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
