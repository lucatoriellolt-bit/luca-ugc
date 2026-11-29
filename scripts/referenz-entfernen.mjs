// Läuft nach "next build". Stellt sicher, dass nichts von der internen Referenz
// (Leanas Seite, ihre Fotos, extrahierte Schriften) im Export landet.
// 1. löscht out/_referenz
// 2. vergleicht jede Datei in out/ per Prüfsumme mit allem unter public/_referenz und referenz/
//    und bricht mit Fehler ab, wenn eine Referenzdatei unter anderem Namen exportiert wurde.
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "out");

async function walk(dir) {
  const res = [];
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return res;
  }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) res.push(...(await walk(p)));
    else if (e.isFile()) res.push(p);
  }
  return res;
}
const hash = async (f) => crypto.createHash("sha1").update(await fs.readFile(f)).digest("hex");

await fs.rm(path.join(OUT, "_referenz"), { recursive: true, force: true });

const verboten = new Map();
for (const dir of [path.join(ROOT, "public/_referenz"), path.join(ROOT, "referenz")]) {
  for (const f of await walk(dir)) {
    if (/\.(json|html|md)$/.test(f)) continue;
    verboten.set(await hash(f), path.relative(ROOT, f));
  }
}

// Bewusste Ausnahme: drei frei gezeichnete Pinselstriche, die mit Einverständnis verwendet werden.
// Alles andere bleibt gesperrt.
const freigegeben = new Set(["grafik/leana-bogen-1.svg", "grafik/leana-bogen-3.svg", "grafik/leana-schwung-2.svg"]);

const treffer = [];
for (const f of await walk(OUT)) {
  const rel = path.relative(OUT, f);
  if (rel.split(path.sep).some((s) => s.toLowerCase().includes("referenz"))) treffer.push(`${rel} (Pfad enthält "referenz")`);
  const h = await hash(f);
  if (verboten.has(h) && !freigegeben.has(rel.split(path.sep).join("/"))) treffer.push(`${rel} == ${verboten.get(h)}`);
}

if (treffer.length) {
  console.error("FEHLER: Referenzmaterial im Export gefunden:\n  " + treffer.join("\n  "));
  process.exit(1);
}
console.log(`Export sauber: keine Referenzdateien in out/ (${verboten.size} Referenzdateien geprüft, ${freigegeben.size} freigegebene Pinselstriche von Leana ausgenommen).`);
