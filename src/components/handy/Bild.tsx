/* eslint-disable @next/next/no-img-element */
import { pfad } from "@/lib/pfad";

type Props = {
  /** Pfad ohne Grössen-Endung, z. B. /images/poster/neobank */
  basis: string;
  /** vorhandene Breiten, aufsteigend, z. B. [400, 720] */
  breiten: number[];
  /** tatsächliche Pixelmasse der grössten Variante (verhindert Layout-Sprünge) */
  breite: number;
  hoehe: number;
  sizes: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  /** nicht verzögert laden (oberhalb der Falz) */
  sofort?: boolean;
  /** das wichtigste Bild der Seite: wird zuerst geladen */
  wichtig?: boolean;
};

/** Statisch exportierbares, responsives WebP-Bild. */
export function Bild({ basis, breiten, breite, hoehe, sizes, alt, className, style, sofort, wichtig }: Props) {
  const gross = breiten[breiten.length - 1];
  return (
    <img
      src={pfad(`${basis}-${gross}.webp`)}
      srcSet={breiten.map((b) => `${pfad(`${basis}-${b}.webp`)} ${b}w`).join(", ")}
      sizes={sizes}
      width={breite}
      height={hoehe}
      alt={alt}
      className={className}
      style={style}
      loading={sofort || wichtig ? "eager" : "lazy"}
      fetchPriority={wichtig ? "high" : undefined}
      decoding="async"
      draggable={false}
    />
  );
}
