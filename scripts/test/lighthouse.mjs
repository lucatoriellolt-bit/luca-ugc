// Misst Lighthouse für alle Seiten des Exports (mobil) und die Startseite zusätzlich am Desktop.
// Voraussetzung: node scripts/vorschau-export.mjs /luca-ugc 4174 h2 läuft (HTTP/2 und gzip, wie GitHub Pages).
// Aufruf: node scripts/test/lighthouse.mjs [https://localhost:4174/luca-ugc]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const URL = (process.argv[2] ?? "https://localhost:4174/luca-ugc").replace(/\/$/, "");
const OUT = path.resolve(import.meta.dirname, "../../.cache/lighthouse");
fs.mkdirSync(OUT, { recursive: true });
const env = { ...process.env, CHROME_PATH: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" };
const laeufe = [["", "desktop"], ...["", "work", "references", "why-ugc", "about", "contact", "impressum", "datenschutz", "de", "de/work", "de/why-ugc", "why-ugc/real-vs-ai", "de/why-ugc/real-vs-ai", "de/contact", "de/impressum"].map((s) => [s, "mobil"])];
let zuNiedrig = 0;
for (const [seite, modus] of laeufe) {
  const datei = path.join(OUT, `${(seite || "start").replaceAll("/", "-")}-${modus}.json`);
  const args = ["--yes", "lighthouse@12", `${URL}/${seite ? seite + "/" : ""}`, "--quiet", "--chrome-flags=--headless=new --ignore-certificate-errors", "--only-categories=performance,accessibility,best-practices,seo", "--output=json", `--output-path=${datei}`];
  if (modus === "desktop") args.push("--preset=desktop");
  execFileSync("npx", args, { env, stdio: ["ignore", "ignore", "ignore"] });
  const r = JSON.parse(fs.readFileSync(datei, "utf8"));
  const w = Object.fromEntries(Object.entries(r.categories).map(([k, v]) => [k, Math.round(v.score * 100)]));
  if (w.performance < 90 || w.accessibility < 90) zuNiedrig++;
  const schwach = [];
  for (const c of [r.categories.accessibility, r.categories["best-practices"], r.categories.seo]) for (const a of c.auditRefs) if (r.audits[a.id].score === 0) schwach.push(a.id);
  console.log(`${modus.padEnd(7)} /${seite.padEnd(26)} Performance ${w.performance}  Accessibility ${w.accessibility}  Best Practices ${w["best-practices"]}  SEO ${w.seo}  |  LCP ${r.audits["largest-contentful-paint"].displayValue}  CLS ${r.audits["cumulative-layout-shift"].displayValue}  TBT ${r.audits["total-blocking-time"].displayValue}${schwach.length ? "  |  " + schwach.join(", ") : ""}`);
}
console.log(zuNiedrig ? `\n${zuNiedrig} Lauf/Läufe unter 90` : "\nAlle Läufe: Performance und Accessibility mindestens 90");
process.exit(zuNiedrig ? 1 : 0);
