import { Rechtstext } from "@/components/seite/Rechtstext";
import { kontakt } from "@/lib/inhalte";
import { texte, type Sprache } from "@/lib/texte";

// Öffentliche Adresse der Website, ohne Protokoll, für die Zeile „Website“.
const adresse = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lucatoriellolt-bit.github.io/luca-ugc").replace(/\/$/, "");

export function ImpressumSeite({ sprache }: { sprache: Sprache }) {
  const t = texte[sprache].impressum;
  return (
    <Rechtstext titel={t.titel}>
      <p>{t.angaben}</p>
      {t.abschnitte.map((a) => (
        <section key={a.h} className="contents">
          <h2>{a.h}</h2>
          {"labels" in a && a.labels ? (
            <p>
              {a.labels[0]}: <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>
              <br />
              {a.labels[1]}: <a href={kontakt.telefonChLink}>{kontakt.telefonCh}</a>
              <br />
              {a.labels[2]}: <a href={kontakt.telefonDeLink}>{kontakt.telefonDe}</a>
              <br />
              {a.labels[3]}: {adresse.replace(/^https?:\/\//, "")}
            </p>
          ) : (
            <p>
              {(a.zeilen ?? []).map((z, i) => (
                <span key={z}>
                  {i > 0 ? <br /> : null}
                  {z}
                </span>
              ))}
            </p>
          )}
        </section>
      ))}
    </Rechtstext>
  );
}
