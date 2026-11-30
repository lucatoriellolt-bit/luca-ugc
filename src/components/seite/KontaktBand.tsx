import Link from "next/link";
import { kontakt } from "@/lib/inhalte";
import { texte, zu, type Sprache } from "@/lib/texte";
import { Pinselkante } from "./Pinselkante";

/** Dunkler Kontakt-Abschnitt am Ende der Unterseiten (aus unterseite-work.html). */
export function KontaktBand({ sprache = "en" }: { sprache?: Sprache }) {
  const t = texte[sprache].kontakt;
  return (
    <section id="contact" className="relative bg-espresso text-butter">
      <Pinselkante farbe="espresso" />
      <div className="seite flex flex-wrap items-center justify-between gap-x-14 gap-y-7 pb-[84px] pt-[80px]">
        <div className="flex flex-col gap-3">
          <h2 className="titel text-[length:var(--text-h2)]">{t.titel}</h2>
          <p className="m-0 max-w-[460px] text-white">{t.text}</p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-[14px]">
          <a className="pill titel !bg-butter text-[19px]" href={kontakt.whatsappLink} target="_blank" rel="noopener noreferrer">
            {t.whatsapp}
          </a>
          <a className="pill titel text-[19px]" href={`mailto:${kontakt.email}`}>
            {t.email}
          </a>
          <Link className="pill titel text-[19px]" href={zu(sprache, "/contact/")}>
            {t.formular}
          </Link>
        </div>
      </div>
    </section>
  );
}
