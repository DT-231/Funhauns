import Image from "next/image";
import Link from "next/link";
import { roomNames, roomPath, pinterest } from "../../config/rooms";
import { websiteGuides } from "../../lib/content/guides";
import { Announcement, Menu } from "./Controls";

function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label="FunHaus home">
      <Image
        src="/icon.png"
        alt=""
        width={32}
        height={32}
        unoptimized
        className="brand-mark"
      />
      <span>Fun</span>Haus
    </Link>
  );
}
function RoomLinks() {
  return roomNames.map((room) => (
    <Link key={room} href={roomPath(room)}>
      {room}
    </Link>
  ));
}
function Navigation() {
  return (
    <>
      <RoomLinks />
      <Link href="/about">About</Link>
      <a className="btn" href="#newsletter">
        Subscribe
      </a>
    </>
  );
}
export function Header() {
  return (
    <>
      <Announcement />
      <header className="masthead">
        <div className="wrap">
          <Wordmark />
          <nav aria-label="Main">
            <Navigation />
          </nav>
          <Menu>
            <Navigation />
          </Menu>
        </div>
      </header>
    </>
  );
}
export async function Footer() {
  const latest = (await websiteGuides()).slice(0, 4);
  return (
    <footer>
      <section id="newsletter" className="newsletter">
        <div className="wrap">
          <h2>Get one bold room idea in your inbox, every week.</h2>
          <p>Newsletter signup is currently closed.</p>
        </div>
      </section>
      <div className="footer-main">
        <div className="wrap footer-cols">
          <div>
            <Wordmark />
            <p>Maximalist home decor, room by room.</p>
            <a href={pinterest}>Pinterest ↗</a>
          </div>
          <div>
            <h2>Browse by Room</h2>
            <RoomLinks />
          </div>
          <div>
            <h2>Guides</h2>
            <Link href="/guides">All Guides</Link>
            {latest.map((g) => (
              <Link key={g.slug} href={"/guides/" + g.slug}>
                {g.title}
              </Link>
            ))}
          </div>
          <div>
            <h2>FunHaus</h2>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/disclosure">Affiliate Disclosure</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap">
          © 2026 FunHaus Decor Ideas. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
