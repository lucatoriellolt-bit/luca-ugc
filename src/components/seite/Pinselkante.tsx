// Feste Klassennamen, damit Tailwind sie findet; die Farben selbst stehen als Tokens in globals.css.
const fuellung = { lavendel: "fill-lavendel", warmweiss: "fill-warmweiss", greige: "fill-greige", band: "fill-band" } as const;
type Farbe = keyof typeof fuellung;

/**
 * Gemalte Kante statt einer geraden Linie zwischen zwei Farbflächen.
 * Sitzt oben oder unten an einem Abschnitt (der braucht position: relative) und trägt dessen Farbe.
 */
export function Pinselkante({ farbe, seite = "oben" }: { farbe: Farbe; seite?: "oben" | "unten" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      className={`${fuellung[farbe]} pointer-events-none absolute left-0 z-[1] block h-[22px] w-full min-[761px]:h-[30px] ${seite === "oben" ? "top-[1px] -translate-y-full" : "bottom-[1px] translate-y-full -scale-y-100"}`}
    >
      <path d="M0 22 C 70 8, 150 30, 240 18 C 330 6, 400 28, 490 16 C 580 6, 660 30, 760 18 C 850 8, 930 28, 1020 16 C 1090 8, 1150 24, 1200 14 L1200 40 L0 40 Z" />
    </svg>
  );
}
