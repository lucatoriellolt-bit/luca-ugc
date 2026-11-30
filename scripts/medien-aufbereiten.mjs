// Bereitet Lucas Fotos fürs Web auf. Die Originale auf dem Schreibtisch werden nur gelesen, nie verändert.
// Aufruf: node scripts/medien-aufbereiten.mjs
// Videos und Startbilder: siehe scripts/videos-aufbereiten.sh
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public/images");
const CACHE = path.join(ROOT, ".cache/medien");
const DESK = path.join(os.homedir(), "Desktop");
const ICH = path.join(DESK, "ME - Bilder Website/Das bin ich");
const ORTE = path.join(DESK, "ME - Bilder Website/Next shot could be here");

await fs.mkdir(CACHE, { recursive: true });

// HEIC kann sharp nicht lesen: mit sips (macOS) verlustarm nach JPEG wandeln, in den Cache.
function lesbar(src) {
  if (!/\.heic$/i.test(src)) return src;
  const ziel = path.join(CACHE, path.basename(src).replace(/\.heic$/i, ".jpg"));
  execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "100", src, "--out", ziel], { stdio: "ignore" });
  return ziel;
}

// Ausschnitt wie CSS object-fit: cover mit object-position (px, py in 0..1)
async function cover(src, seitenverhaeltnis, px, py) {
  const bild = sharp(lesbar(src)).rotate();
  const { data, info } = await bild.toBuffer({ resolveWithObject: true });
  let { width: w, height: h } = info;
  let left = 0,
    top = 0,
    cw = w,
    ch = h;
  if (w / h > seitenverhaeltnis) {
    cw = Math.round(h * seitenverhaeltnis);
    left = Math.round((w - cw) * px);
  } else {
    ch = Math.round(w / seitenverhaeltnis);
    top = Math.round((h - ch) * py);
  }
  return sharp(data).extract({ left, top, width: cw, height: ch });
}

async function schreiben(pipeline, ordner, name, breiten, qualitaet = 78) {
  await fs.mkdir(path.join(OUT, ordner), { recursive: true });
  const buf = await pipeline.toBuffer();
  for (const b of breiten) {
    const ziel = path.join(OUT, ordner, `${name}-${b}.webp`);
    const info = await sharp(buf).resize({ width: b, withoutEnlargement: true }).webp({ quality: qualitaet, effort: 6 }).toFile(ziel);
    console.log(`${ordner}/${name}-${b}.webp`, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
  }
}

// ---- Das bin ich ----
// Sofa (grosses Foto): 7 px schwarze Balken oben und unten entfernen.
await schreiben(sharp(path.join(ICH, "IMG_4547.jpg")).rotate().extract({ left: 0, top: 7, width: 1179, height: 2096 }), "ich", "sofa", [480, 960]);
// Porträt (kleines Foto): oben das Symbol (bis y=150) und unten den Untertitel (ab y=2450) wegschneiden; Kinn bleibt ganz im Bild.
await schreiben(sharp(path.join(ICH, "IMG_9693.PNG")).extract({ left: 0, top: 150, width: 1179, height: 2300 }), "ich", "portrait", [320, 640]);

// ---- Your next ad could be shot here: 8 Bilder, Reihenfolge und Ausschnitt wie in startseite-D.html ----
const orte = [
  ["a", "IMG_0911.heic", 0.5, 0.3],
  ["h", "Leana_08.jpg", 0.5, 0.5],
  ["c", "IMG_1494.HEIC", 0.5, 0.5],
  ["j", "a1005cc8-62b0-4c22-8ab2-cfc49fac621a.JPG", 0.5, 0.8],
  ["g", "Leana_03.jpg", 0.5, 0.5],
  ["d", "IMG_4447.JPG", 0.5, 0.7],
  ["b", "IMG_1395.heic", 0.5, 0.75],
  ["i", "Leana_09.jpg", 0.5, 0.5],
];
for (const [kuerzel, datei, px, py] of orte) {
  await schreiben(await cover(path.join(ORTE, datei), 4 / 5, px, py), "orte", `loc-${kuerzel}`, [360, 720]);
}

// ---- Matcha Land: Querformat-Bild ----
// Quelle ist die bereinigte Fassung der Vorlage (Bildfläche 2348 x 1232, Schriftzug „by Luca Toriello“, ohne Werbetext).
// Sie liegt lokal in quellen/ und wird nicht veröffentlicht.
const matchaFlaeche = await sharp(path.resolve(import.meta.dirname, "../quellen/matcha-wide-bereinigt.png")).toBuffer();
await schreiben(sharp(matchaFlaeche), "matcha", "matcha-wide", [720, 1440], 80);

// ---- Startbilder der Videos (aus public/images/poster/*.jpg, von videos-aufbereiten.sh gezogen) ----
const posterDir = path.join(CACHE, "poster");
for (const name of ["neobank", "supplements", "ai-learning-platform", "matcha-land"]) {
  await schreiben(sharp(path.join(posterDir, `${name}.jpg`)), "poster", name, [400, 540, 720], 80);
}
