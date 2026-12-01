// Erzeugt src/components/seite/muster.css: große Hintergrundformen für die Unterseiten.
// Die Formen sind selbst gezeichnet und liegen als SVG-Data-URI in der CSS-Datei; ihre Platzierung steht in scripts/muster-regeln.css.
// Aufruf: node scripts/muster-erzeugen.mjs
import { readFileSync, writeFileSync } from "node:fs";

// Farben (seit 2026-12-01). Die Namen in den Regeln (butter, lavendel, warm) stammen aus dem ersten Stil; heute
// bekommt jede Form die Farbe der Fläche, auf der sie liegt: blau auf der Grundfläche, hell auf den blauen Abschnitten.
// Der vorige Stil steht im Git-Tag stil-original.
const farben = { butter: true, lavendel: true, warm: true };
const aufGrund = { flaeche: "#5C88CD", linie: "#5C88CD" };
const aufAbschnitt = { flaeche: "#DDD4C4", linie: "#131D36" };

// Eigene Formen. Jede hat eine Fläche und optional eine lose, leicht versetzte Kontur (wie mit dem Stift nachgezogen).
const formen = {
  // Bohne: Fläche mit Bucht
  bohne: { box: "0 0 1100 900", pfad: "M212 250C300 70 560 10 780 96C990 178 1090 380 1040 580C996 756 850 850 700 800C590 762 540 660 450 650C350 640 320 760 230 820C120 892 10 800 6 650C2 500 140 396 212 250Z", kontur: "translate(-26 30) rotate(-4 550 450) scale(.97)" },
  // Bohne gespiegelt (für die rechte Seite)
  bohne2: { box: "0 0 1100 900", spiegel: 1100, pfad: "M212 250C300 70 560 10 780 96C990 178 1090 380 1040 580C996 756 850 850 700 800C590 762 540 660 450 650C350 640 320 760 230 820C120 892 10 800 6 650C2 500 140 396 212 250Z", kontur: "translate(-26 30) rotate(-4 550 450) scale(.97)" },
  // Band: breiter Pinselzug in S-Form
  band: { box: "0 0 700 1500", strich: "M520 100C600 420 110 470 130 800C148 1090 560 1120 500 1400", breite: 170 },
  // Bogen-Band: breiter Zug, der quer läuft
  zug: { box: "0 0 1500 620", strich: "M100 470C330 150 620 100 800 300C960 478 1180 520 1400 180", breite: 150 },
  // derselbe Zug aufrecht: steigt von unten nach oben
  steig: { box: "0 0 620 1500", strich: "M470 1400C150 1170 100 880 300 700C478 540 520 320 180 100", breite: 150 },
};

const uri = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, "%27").replace(/"/g, "%22")}")`;

function bild(name, farbe, mitKontur, linie) {
  const f = formen[name];
  const k = "kontur" in f && mitKontur ? `<path transform='${f.kontur}' d='${f.pfad}' fill='none' stroke='${linie}' stroke-opacity='.55' stroke-width='3.2' stroke-linecap='round'/>` : "";
  const flaeche = f.pfad ? `<path d='${f.pfad}' fill='${farbe}'/>` : `<path d='${f.strich}' fill='none' stroke='${farbe}' stroke-width='${f.breite}' stroke-linecap='round'/>`;
  const faden = f.strich && mitKontur ? `<path transform='translate(18 -10)' d='${f.strich}' fill='none' stroke='${linie}' stroke-opacity='.5' stroke-width='3.2' stroke-linecap='round'/>` : "";
  // overflow sichtbar, damit die versetzte Kontur nicht am Rand der Zeichenfläche abgeschnitten wird
  const innen = f.spiegel ? `<g transform='translate(${f.spiegel} 0) scale(-1 1)'>${flaeche}${k}${faden}</g>` : `${flaeche}${k}${faden}`;
  return uri(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${f.box}' overflow='visible'>${innen}</svg>`);
}

const regeln = readFileSync(new URL("./muster-regeln.css", import.meta.url), "utf8");
// Nur die Formen aufnehmen, die in den Regeln vorkommen.
const benutzt = [...new Set([...regeln.matchAll(/var\(--muster-([a-z0-9]+)-([a-z]+)(-k)?\)/g)].map((m) => m.slice(1, 4).map((t) => t ?? "").join("|")))].sort();

let css = `/* Hintergrundmuster der Unterseiten. Erzeugt mit scripts/muster-erzeugen.mjs, nicht von Hand ändern
   (Platzierung: scripts/muster-regeln.css). Die Formen sind selbst gezeichnet.

   So funktioniert es:
   - Der Rahmen .muster bildet eine eigene Ebene. Die Hintergrundfarbe jedes Abschnitts wandert in ::before (Ebene -2),
     die Formen liegen in ::after (Ebene -1) und dürfen über die Abschnittsgrenze hinausragen.
     So läuft eine Form sauber von einem Abschnitt in den nächsten, immer hinter dem Inhalt.
   - Die gemalten Kanten zwischen den Abschnitten rücken ebenfalls auf Ebene -2, sonst schnitten sie die Formen durch.
   - Das Kontakt-Band (.bg-band) bleibt unverändert und deckt die Formen ab. */

.muster {
  position: relative;
  z-index: 0;
  overflow: clip;
  --muster-e: 420px; /* so weit reicht die Formen-Ebene über den Abschnitt hinaus */
`;
for (const eintrag of benutzt) {
  const [name, fn, k] = eintrag.split("|");
  if (!formen[name] || !farben[fn]) throw new Error(`Unbekannte Form oder Farbe: ${eintrag}`);
  css += `  --muster-${name}-${fn}${k}: ${bild(name, aufGrund.flaeche, k === "-k", aufGrund.linie)};\n`;
}
css += `}
/* Auf den blauen Abschnitten tragen die Formen die Farbe der Grundfläche */
.muster > .bg-lavendel {
`;
for (const eintrag of benutzt) {
  const [name, fn, k] = eintrag.split("|");
  css += `  --muster-${name}-${fn}${k}: ${bild(name, aufAbschnitt.flaeche, k === "-k", aufAbschnitt.linie)};\n`;
}
css += `}
`;
css += regeln;
const ziel = new URL("../src/components/seite/muster.css", import.meta.url);
writeFileSync(ziel, css);
console.log(`muster.css geschrieben: ${benutzt.length} Formen, ${css.length} Zeichen`);
