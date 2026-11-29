import type { Metadata } from "next";
import { Rechtstext } from "@/components/seite/Rechtstext";
import { kontakt } from "@/lib/inhalte";


export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum von Luca Toriello, UGC Creator.",
  alternates: { canonical: "/impressum/" },
  robots: { index: false, follow: true },
};

export default function Impressum() {
  return (
    <Rechtstext titel="Impressum">
      <h2>Anbieter</h2>
      <p>
        Luca Toriello
        <br />
        UGC Creator
        <br />
        Obermumpferstrasse 71
        <br />
        4325 Schupfart
        <br />
        Schweiz
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>
        <br />
        Telefon Schweiz: <a href={kontakt.telefonChLink}>{kontakt.telefonCh}</a>
        <br />
        Telefon Deutschland / WhatsApp: <a href={kontakt.telefonDeLink}>{kontakt.telefonDe}</a>
      </p>

      <h2>Verantwortlich für den Inhalt</h2>
      <p>Luca Toriello, Anschrift wie oben.</p>

      <h2>Hinweis zu den gezeigten Arbeiten</h2>
      <p>
        Die mit „Spec ad“ gekennzeichneten Videos sind freie Arbeiten ohne Auftrag. Sie zeigen, wie eine Anzeige für eine Marke dieser Branche aussehen könnte. Die Arbeit für Matcha Land ist eine Kundenarbeit.
      </p>

      <h2>Urheberrecht</h2>
      <p>Die Inhalte dieser Website (Texte, Fotos, Videos, Grafiken) sind urheberrechtlich geschützt. Eine Verwendung ist nur mit meiner vorherigen Zustimmung erlaubt.</p>

      <h2>Links zu anderen Websites</h2>
      <p>Diese Website enthält Links zu externen Websites. Für deren Inhalte sind die jeweiligen Betreiber verantwortlich.</p>
    </Rechtstext>
  );
}
