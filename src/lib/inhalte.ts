// Inhalte, die auf mehreren Seiten vorkommen. Texte wörtlich aus der Design-Vorlage.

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

const video = (id: string) => `/videos/${id}.mp4`;
const poster = (id: string) => `/images/poster/${id}`;

export const neobank: VideoInhalt = {
  id: "neobank",
  name: "Neobank",
  zeile: "Fintech · talking head + app screens",
  kurz: "Fintech · 30 sec",
  beschreibung: "Talking head with app screens, animated captions and a top-down hook.",
  formate: ["Talking head"],
  alt: "Neobank spec ad: Luca leaning into the frame, smiling",
  video: video("neobank"),
  poster: poster("neobank"),
  specAd: true,
};

export const supplements: VideoInhalt = {
  id: "supplements",
  name: "Supplements",
  zeile: "Health · talking head + product b-roll",
  kurz: "Health · 63 sec",
  beschreibung: "Split-screen hook, talking head and product b-roll.",
  formate: ["Split-screen", "Talking head"],
  alt: "Supplements spec ad: split screen, Luca with a cold and talking to camera",
  video: video("supplements"),
  poster: poster("supplements"),
  specAd: true,
};

export const aiLearning: VideoInhalt = {
  id: "ai-learning-platform",
  name: "AI learning platform",
  zeile: "Apps & AI · interview-style talking head",
  kurz: "Apps & AI · 43 sec",
  beschreibung: "Interview-style talking head with a handheld mic and stock b-roll.",
  formate: ["Interview"],
  alt: "AI learning platform spec ad: Luca with a handheld microphone",
  video: video("ai-learning-platform"),
  poster: poster("ai-learning-platform"),
  specAd: true,
};

export const matchaLand: VideoInhalt = {
  id: "matcha-land",
  name: "Matcha Land",
  zeile: "Client work · podcast-style ad",
  kurz: "Client work · 68 sec",
  beschreibung: "Podcast-style ad, 68 seconds.",
  formate: ["Podcast"],
  alt: "Matcha Land podcast ad: Luca with a glass of matcha",
  video: video("matcha-land"),
  poster: poster("matcha-land"),
  specAd: false,
};

/** Hero-Karussell: links Neobank, Mitte AI learning platform, rechts Supplements */
export const heroVideos = [neobank, aiLearning, supplements];
/** „This could be your next ad“ */
export const specAds = [neobank, supplements, aiLearning];

export const kontakt = {
  email: "luca.toriellolt@gmail.com",
  // WhatsApp läuft über die deutsche Nummer.
  whatsappLink: "https://wa.me/491782789605",
  telefonCh: "+41 77 506 2846",
  telefonChLink: "tel:+41775062846",
  telefonDe: "+49 178 2789 605",
  telefonDeLink: "tel:+491782789605",
};

export const navigation = [
  { name: "Work", href: "/work/" },
  { name: "References", href: "/references/" },
  { name: "Why UGC?", href: "/why-ugc/" },
  { name: "About", href: "/about/" },
];
