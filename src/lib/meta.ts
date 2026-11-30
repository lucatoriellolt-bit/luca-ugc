import type { Metadata } from "next";
import { texte, zu, type Sprache } from "./texte";

export type Seite = "start" | "work" | "references" | "whyUgc" | "echtStattKi" | "about" | "contact" | "impressum" | "datenschutz";

const ogAlt: Record<Sprache, string> = {
  en: "ugc by Luca Toriello: three phones with UGC videos",
  de: "ugc by Luca Toriello: drei Handys mit UGC-Videos",
};

/** Metadaten einer Seite in der gewählten Sprache, mit Verweis auf die andere Sprachfassung. */
export function seitenMeta(sprache: Sprache, seite: Seite, rest: string): Metadata {
  const m = texte[sprache].meta;
  const s = m[seite];
  const recht = seite === "impressum" || seite === "datenschutz";
  return {
    title: seite === "start" ? { absolute: s.titel } : s.titel,
    description: s.beschreibung,
    alternates: {
      canonical: zu(sprache, rest),
      languages: { en: rest, de: zu("de", rest), "x-default": rest },
    },
    openGraph: {
      type: "website",
      siteName: "ugc by Luca Toriello",
      title: "Luca Toriello – UGC Creator",
      description: m.og,
      locale: sprache === "de" ? "de_DE" : "en_US",
      alternateLocale: sprache === "de" ? "en_US" : "de_DE",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: ogAlt[sprache] }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Luca Toriello – UGC Creator",
      description: m.og,
      images: ["/og.jpg"],
    },
    ...(recht ? { robots: { index: false, follow: true } } : {}),
  };
}
