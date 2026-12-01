import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navigation } from "@/components/seite/Navigation";
import { Fusszeile } from "@/components/seite/Fusszeile";
import { Mauszeiger } from "@/components/seite/Mauszeiger";
import { ScrollEffekte } from "@/components/seite/ScrollEffekte";
import { Sprachrahmen } from "@/components/seite/Sprachrahmen";
import { WhatsAppKnopf } from "@/components/seite/WhatsAppKnopf";

// Alle Schriften liegen lokal in src/fonts (SIL OFL, Permanent Marker Apache 2.0; Lizenztexte daneben).
const firaCode = localFont({
  variable: "--font-fira-code",
  display: "swap",
  src: [
    { path: "../fonts/fira-code-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/fira-code-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
});

// Titel: Unbounded (extrafett). Die Schrift läuft sehr breit; size-adjust verkleinert sie auf das Maß, auf das die Seite abgestimmt ist.
const unbounded = localFont({
  variable: "--font-unbounded",
  display: "swap",
  src: "../fonts/unbounded-latin-800-normal.woff2",
  weight: "800",
  declarations: [{ prop: "size-adjust", value: "70%" }],
});

// Randnotizen: Permanent Marker (Apache 2.0), ebenfalls in der Größe angeglichen.
const permanentMarker = localFont({
  variable: "--font-permanent-marker",
  display: "swap",
  src: "../fonts/permanent-marker-latin-400-normal.woff2",
  weight: "400",
  declarations: [{ prop: "size-adjust", value: "72%" }],
});

const caprasimo = localFont({
  variable: "--font-caprasimo",
  display: "swap",
  // Zuschnitt auf die Buchstaben u, g, c: mehr setzt die Seite in dieser Schrift nicht (2 KB statt 21 KB).
  // Die vollständige Datei liegt daneben, falls später mehr Text in Caprasimo stehen soll.
  src: "../fonts/caprasimo-ugc.woff2",
  weight: "400",
});

// Öffentliche Adresse der Seite, inklusive Unterpfad bei GitHub Pages.
const adresse = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lucatoriellolt-bit.github.io/luca-ugc").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(`${adresse}/`),
  title: {
    default: "Luca Toriello – UGC Creator in Zurich & Southern Germany",
    template: "%s · Luca Toriello, UGC Creator",
  },
  description: "UGC creator based in Zurich and Southern Germany. I create stories around products: UGC ads, founder content and photos, in German and English.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "ugc by Luca Toriello",
    title: "Luca Toriello – UGC Creator",
    description: "I create stories around products. UGC creator based in Zurich and Southern Germany. Content in German and English.",
    locale: "en_US",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "ugc by Luca Toriello: three phones with UGC videos" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luca Toriello – UGC Creator",
    description: "I create stories around products. UGC creator based in Zurich and Southern Germany.",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#DDD4C4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${firaCode.variable} ${unbounded.variable} ${permanentMarker.variable} ${caprasimo.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Sprachrahmen>
          <Navigation />
          <main id="inhalt">{children}</main>
          <Fusszeile />
        </Sprachrahmen>
        <WhatsAppKnopf />
        <ScrollEffekte />
        <Mauszeiger />
      </body>
    </html>
  );
}
