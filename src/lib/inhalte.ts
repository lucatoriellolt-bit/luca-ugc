// Inhalte, die auf mehreren Seiten vorkommen. Die Texte dazu stehen in texte.ts.
import { texte, type Sprache, type Texte } from "./texte";

export type VideoInhalt = {
  id: string;
  name: string;
  /** Kategorie und Machart, Startseite */
  zeile: string;
  /** Kategorie und Länge, Work-Seite */
  kurz: string;
  /** Beschreibung, Work-Seite */
  beschreibung: string;
  /** Formate, für den Filter auf Work */
  formate: string[];
  alt: string;
  video: string;
  poster: string;
  specAd: boolean;
};

type VideoId = keyof Texte["videos"];

const basis: Record<VideoId, { formate: string[]; specAd: boolean }> = {
  neobank: { formate: ["Talking head"], specAd: true },
  supplements: { formate: ["Split-screen", "Talking head"], specAd: true },
  "ai-learning-platform": { formate: ["Interview"], specAd: true },
  "matcha-land": { formate: ["Podcast"], specAd: false },
};

/** Videos mit den Texten der gewählten Sprache. */
export function inhalte(sprache: Sprache) {
  const v = (id: VideoId): VideoInhalt => ({ id, ...basis[id], ...texte[sprache].videos[id], video: `/videos/${id}.mp4`, poster: `/images/poster/${id}` });
  const neobank = v("neobank");
  const supplements = v("supplements");
  const aiLearning = v("ai-learning-platform");
  const matchaLand = v("matcha-land");
  return {
    neobank,
    supplements,
    aiLearning,
    matchaLand,
    /** Hero-Karussell: links Neobank, Mitte AI learning platform, rechts Supplements */
    heroVideos: [neobank, aiLearning, supplements],
    /** „This could be your next ad“ */
    specAds: [neobank, supplements, aiLearning],
  };
}

// Englische Fassung als direkte Exporte (für Stellen ohne Sprachwahl)
export const { neobank, supplements, aiLearning, matchaLand, heroVideos, specAds } = inhalte("en");

/** Beschriftung eines Video-Knopfs, z. B. „Play the Neobank video“ bzw. „Video abspielen: Neobank“. */
export function videoLabel(sprache: Sprache, art: "play" | "pause" | "nachVorn", name: string): string {
  const t = texte[sprache].video;
  return `${t[art]} ${name} ${art === "nachVorn" ? t.nachVornEnde : t.video}`.trim();
}

export const kontakt = {
  email: "luca.toriellolt@gmail.com",
  // WhatsApp läuft über die deutsche Nummer.
  whatsappLink: "https://wa.me/491782789605",
  telefonCh: "+41 77 506 2846",
  telefonChLink: "tel:+41775062846",
  telefonDe: "+49 178 2789 605",
  telefonDeLink: "tel:+491782789605",
};
