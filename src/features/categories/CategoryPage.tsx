import { pinterest, roomColors, type Room } from "../../config/rooms";
import { websiteGuides } from "../../lib/content/guides";
import { Breadcrumb } from "../../components/ui/Breadcrumb";
import { GuideGrid } from "../../components/ui/GuideGrid";
const descriptions: Record<Room, string> = {
  "Living Room":
    "Explore jewel tones, teal velvet, and gallery walls for a maximalist living room.",
  Bedroom:
    "Find bedroom ideas in pink, teal, and mustard, from layered bedding to bold walls.",
  Nursery:
    "Explore circus stripes, vintage-inspired details, and playful nursery palettes.",
  "Striped Ceilings":
    "Bring pattern overhead with striped ceiling ideas for the bedroom and beyond.",
  Wallpaper:
    "Explore dark florals, botanical prints, and bold wallpaper for rooms of every size.",
};
export async function CategoryPage({ room }: { room?: Room }) {
  const guides = (await websiteGuides()).filter(
    (g) => !room || g.room === room,
  );
  return (
    <main>
      <Breadcrumb current={room ?? "Guides"} />
      <section className={room ? roomColors[room] : "bg-cream text-primary"}>
        <div className="wrap section">
          <h1>
            {room
              ? room === "Living Room"
                ? "Maximalist Living Room Ideas"
                : (room === "Striped Ceilings" ? "Striped Ceiling" : room) +
                  " Ideas"
              : "All Guides"}
          </h1>
          {room && <p className="category-intro">{descriptions[room]}</p>}
        </div>
      </section>
      <div className="wrap section">
        {guides.length > 0 && <GuideGrid guides={guides} />}
        {!room && guides.length === 0 && (
          <p>No guides have been published yet.</p>
        )}
        <a className="text-link" href={pinterest}>
          {room
            ? "More ideas on Pinterest →"
            : "Explore FunHaus room ideas on Pinterest →"}
        </a>
      </div>
    </main>
  );
}
