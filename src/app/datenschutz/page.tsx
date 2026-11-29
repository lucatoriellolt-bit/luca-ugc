import type { Metadata } from "next";
import { Rechtstext } from "@/components/seite/Rechtstext";
import { kontakt } from "@/lib/inhalte";

// Datenschutz: Struktur und Entwurf entlang dessen, was die Website technisch wirklich tut.

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung der Website von Luca Toriello.",
  alternates: { canonical: "/datenschutz/" },
  robots: { index: false, follow: true },
};

export default function Datenschutz() {
  return (
    <Rechtstext titel="Datenschutz">
      <p>Diese Erklärung beschreibt, welche personenbezogenen Daten beim Besuch dieser Website verarbeitet werden.</p>

      <h2>1. Verantwortlicher</h2>
      <p>
        Luca Toriello
        <br />
        Obermumpferstrasse 71
        <br />
        4325 Schupfart
        <br />
        Schweiz
        <br />
        E-Mail: <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>
      </p>

      <h2>2. Hosting</h2>
      <p>
        Diese Website wird als statische Seite bei GitHub Pages gehostet (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). Beim Aufruf verarbeitet GitHub technisch notwendige Daten, insbesondere die IP-Adresse, Datum und Uhrzeit des Zugriffs sowie Angaben zum Browser, um die Seite auszuliefern und die Sicherheit des Dienstes zu gewährleisten. Dabei können Daten in die USA übermittelt werden.
      </p>
      <p>Rechtsgrundlage ist mein berechtigtes Interesse an einer sicheren und zuverlässigen Bereitstellung der Website (Art. 6 Abs. 1 lit. f DSGVO).</p>

      <h2>3. Kontaktformular</h2>
      <p>
        Wenn du das Kontaktformular nutzt, werden die eingegebenen Daten (Name, E-Mail-Adresse, Marke oder Unternehmen, Art der Anfrage, Nachricht) über den Formular-Dienst Web3Forms (web3forms.com) an meine E-Mail-Adresse übermittelt. Web3Forms verarbeitet die Daten dabei, um die Nachricht zuzustellen. Dabei können Daten auf Servern ausserhalb der Schweiz und der EU verarbeitet werden. Es gelten zusätzlich die Datenschutzbestimmungen von Web3Forms.
      </p>
      <p>
        Ich verwende diese Daten ausschliesslich, um deine Anfrage zu beantworten. Rechtsgrundlage ist die Anbahnung eines Vertrags auf deine Anfrage hin (Art. 6 Abs. 1 lit. b DSGVO). Die Daten werden gelöscht, sobald sie für die Bearbeitung nicht mehr nötig sind und keine gesetzlichen Aufbewahrungspflichten bestehen.
      </p>

      <h2>4. Kontakt per E-Mail, Telefon und WhatsApp</h2>
      <p>
        Wenn du mir per E-Mail, Telefon oder WhatsApp schreibst, verarbeite ich deine Angaben, um die Anfrage zu beantworten. Der WhatsApp-Link auf dieser Website öffnet WhatsApp (WhatsApp Ireland Limited). Erst dann gelten die Datenschutzbestimmungen von WhatsApp. Beim blossen Besuch dieser Website werden keine Daten an WhatsApp übertragen.
      </p>

      <h2>5. Videos, Bilder und Schriften</h2>
      <p>
        Alle Videos, Bilder und Schriften liegen auf dieser Website selbst. Es werden keine Inhalte von Drittanbietern wie YouTube, Instagram, TikTok oder Google Fonts eingebunden. Videos werden erst geladen, wenn du sie antippst.
      </p>

      <h2>6. Cookies und Analyse</h2>
      <p>Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Dienste.</p>

      <h2>7. Links zu anderen Websites</h2>
      <p>Wenn du einem Link zu einer externen Website folgst (zum Beispiel matchaland.ch), gelten dort die Datenschutzbestimmungen des jeweiligen Betreibers.</p>

      <h2>8. Deine Rechte</h2>
      <p>Du hast das Recht auf:</p>
      <ul>
        <li>Auskunft über die zu dir gespeicherten Daten</li>
        <li>Berichtigung unrichtiger Daten</li>
        <li>Löschung oder Einschränkung der Verarbeitung</li>
        <li>Datenübertragbarkeit</li>
        <li>Widerspruch gegen die Verarbeitung</li>
        <li>Beschwerde bei einer Datenschutz-Aufsichtsbehörde</li>
      </ul>
      <p>
        Schreib mir dafür an <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>.
      </p>
      <p>Zuständige Aufsichtsbehörde in der Schweiz ist der Eidgenössische Datenschutz- und Öffentlichkeitsbeauftragte (EDÖB).</p>

      <h2>9. Stand</h2>
      <p>November 2026</p>
    </Rechtstext>
  );
}
