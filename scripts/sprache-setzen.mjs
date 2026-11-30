// Setzt in der deutschen Fassung des Exports (out/de/) das Sprachattribut der Seite auf Deutsch.
// Die Website hat ein gemeinsames Grundgerüst; Next.js schreibt deshalb überall lang="en".
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const wurzel = join(process.cwd(), "out", "de");
if (!existsSync(wurzel)) {
  console.error("sprache-setzen: out/de fehlt");
  process.exit(1);
}

let anzahl = 0;
const gehe = (ordner) => {
  for (const e of readdirSync(ordner, { withFileTypes: true })) {
    const p = join(ordner, e.name);
    if (e.isDirectory()) gehe(p);
    else if (e.name.endsWith(".html")) {
      const alt = readFileSync(p, "utf8");
      const neu = alt.replace(/<html([^>]*?)\slang="en"/, '<html$1 lang="de"');
      if (neu === alt) {
        console.error(`sprache-setzen: kein lang="en" in ${p}`);
        process.exit(1);
      }
      writeFileSync(p, neu);
      anzahl += 1;
    }
  }
};
gehe(wurzel);
console.log(`sprache-setzen: ${anzahl} deutsche Seiten auf lang="de" gesetzt`);
