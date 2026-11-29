/* eslint-disable @next/next/no-img-element */
import { pfad } from "@/lib/pfad";

const lagen = {
  ol: { datei: "leana-bogen-1", style: { left: -30, top: -26 } },
  or: { datei: "leana-bogen-1", style: { right: -30, top: -26, transform: "scaleX(-1)" } },
  ur: { datei: "leana-bogen-3", style: { right: -34, bottom: -26 } },
  ul: { datei: "leana-bogen-3", style: { left: -34, bottom: -26, transform: "scaleX(-1)" } },
} as const;

export type Ecke = keyof typeof lagen;

/** Buttergelber Pinselbogen von Leana an einer Handy-Ecke. Der Elternblock braucht position: relative. */
export function Bogen({ ecke }: { ecke: Ecke }) {
  const lage = lagen[ecke];
  return (
    <img
      src={pfad(`/grafik/${lage.datei}.svg`)}
      alt=""
      aria-hidden="true"
      loading="lazy"
      width={92}
      height={ecke === "ol" || ecke === "or" ? 99 : 86}
      className="pointer-events-none absolute z-[1] h-auto w-[92px] max-w-none"
      style={lage.style}
    />
  );
}
