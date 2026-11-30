import { Rechtstext } from "@/components/seite/Rechtstext";
import { kontakt } from "@/lib/inhalte";
import { texte, type Sprache } from "@/lib/texte";

// Datenschutz: beschreibt, was die Website technisch wirklich tut.

export function DatenschutzSeite({ sprache }: { sprache: Sprache }) {
  const t = texte[sprache].datenschutz;
  const post = <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>;
  return (
    <Rechtstext titel={t.titel}>
      <p>
        <strong>{t.verantwortlich}</strong>
        <br />
        Luca Toriello
        <br />
        Obermumpferstrasse 71
        <br />
        4325 Schupfart
        <br />
        {t.land}
        <br />
        {t.emailLabel}: {post}
      </p>
      {t.abschnitte.map((a) => (
        <section key={a.h} className="contents">
          <h2>{a.h}</h2>
          {a.abs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {"liste" in a && a.liste ? (
            <ul>
              {a.liste.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          ) : null}
          {"nach" in a && a.nach ? (
            <>
              <p>
                {a.nach[0]} {post}.
              </p>
              <p>{a.nach[1]}</p>
            </>
          ) : null}
        </section>
      ))}
    </Rechtstext>
  );
}
