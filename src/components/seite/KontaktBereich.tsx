import { kontakt } from "@/lib/inhalte";
import { texte, type Sprache } from "@/lib/texte";
import { Kontaktformular } from "./Kontaktformular";
import { Pinselkante } from "./Pinselkante";

/** „Let’s work together“ auf Lavendel: Text, WhatsApp und E-mail, Kontaktdaten, rechts das Formular. */
export function KontaktBereich({ alsSeitentitel = false, sprache = "en" }: { alsSeitentitel?: boolean; sprache?: Sprache }) {
  const t = texte[sprache].kontakt;
  const Titel = alsSeitentitel ? "h1" : "h2";
  return (
    <section id="contact" className="relative bg-lavendel">
      {alsSeitentitel ? null : <Pinselkante farbe="lavendel" />}
      <Pinselkante farbe="lavendel" seite="unten" />
      <div className="seite grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-start gap-x-[72px] gap-y-14 py-[80px] min-[761px]:py-[104px]">
        <div className="flex flex-col items-start gap-[22px]">
          <Titel className="titel text-[length:var(--text-h2)]">{t.titel}</Titel>
          <p className="m-0 max-w-[460px]">{t.text}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-[14px]">
            <a className="pill pill-dunkel titel text-[19px]" href={kontakt.whatsappLink} target="_blank" rel="noopener noreferrer">
              {t.whatsapp}
            </a>
            <a className="pill titel text-[19px]" href={`mailto:${kontakt.email}`}>
              {t.email}
            </a>
          </div>
          <p className="m-0 text-[15px]">
            <a className="inline-block py-1 hover:text-espresso-weich" href={`mailto:${kontakt.email}`}>
              {kontakt.email}
            </a>
            <br />
            CH{" "}
            <a className="inline-block py-1 hover:text-espresso-weich" href={kontakt.telefonChLink}>
              {kontakt.telefonCh}
            </a>
            <br />
            DE{" "}
            <a className="inline-block py-1 hover:text-espresso-weich" href={kontakt.telefonDeLink}>
              {kontakt.telefonDe}
            </a>
          </p>
        </div>
        <Kontaktformular sprache={sprache} />
      </div>
    </section>
  );
}
