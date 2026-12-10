import { Header, Footer } from "../components/layout/Shell";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "../styles/globals.css";

const playfair = localFont({
  src: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2",
  variable: "--font-playfair",
  preload: false,
  weight: "400 900",
  display: "swap",
});

const instrument = localFont({
  src: "../../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2",
  variable: "--font-instrument",
  preload: false,
  weight: "400 700",
  display: "swap",
});

const spline = localFont({
  src: "../../node_modules/@fontsource-variable/spline-sans-mono/files/spline-sans-mono-latin-wght-normal.woff2",
  variable: "--font-spline",
  preload: false,
  weight: "300 700",
  display: "swap",
});

export const metadata = { title: "FunHaus" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-US"
      className={[playfair.variable, instrument.variable, spline.variable].join(
        " ",
      )}
    >
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
