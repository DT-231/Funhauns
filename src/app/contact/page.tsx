import { pinterest } from "../../config/rooms";
export const metadata = { title: "Contact | FunHaus" };
export default function Page() {
  return (
    <main className="reading section prose">
      <h1>Contact FunHaus</h1>
      <p>
        Message submissions are currently closed. You can find FunHaus on{" "}
        <a href={pinterest}>Pinterest</a>.
      </p>
    </main>
  );
}
