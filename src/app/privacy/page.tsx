import Link from "next/link";
export const metadata = { title: "Privacy Policy | FunHaus" };
export default function Page() {
  return (
    <main className="reading section prose">
      <h1>Privacy Policy</h1>
      <h2>Browsing FunHaus</h2>
      <p>
        You can read FunHaus without an account. The site currently runs without
        analytics or advertising cookies.
      </p>
      <h2>Your browser preferences</h2>
      <p>
        When you dismiss the announcement, your browser stores that choice for
        the current tab’s session. Fonts and article images are served by this
        site.
      </p>
      <h2>Messages and email</h2>
      <p>
        Contact and newsletter submissions are currently closed. Those features
        do not collect names, messages, or email addresses.
      </p>
      <h2>External links</h2>
      <p>
        Following a Pinterest link takes you to Pinterest, where its privacy
        policy applies. See our <Link href="/contact">contact page</Link> for
        available ways to reach FunHaus.
      </p>
    </main>
  );
}
