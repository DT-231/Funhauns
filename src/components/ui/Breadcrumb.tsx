import Link from "next/link";
export function Breadcrumb({
  current,
  guide = false,
}: {
  current: string;
  guide?: boolean;
}) {
  return (
    <nav className="wrap crumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link> /{" "}
      {guide && (
        <>
          <Link href="/guides">Guides</Link> /{" "}
        </>
      )}
      <span aria-current="page">{current}</span>
    </nav>
  );
}
