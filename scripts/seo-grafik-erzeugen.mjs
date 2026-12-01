// Erzeugt Favicon (der „ugc“-Stempel) und das Open-Graph-Bild aus den lokalen Schriften und Lucas Startbildern.
// Aufruf: node scripts/seo-grafik-erzeugen.mjs
import { chromium } from "playwright-core";
import path from "node:path";
import fs from "node:fs/promises";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");

// Farben (seit 2026-12-01; der vorige Stil steht im Git-Tag stil-original)
const GRUND = "#DDD4C4"; // Warm Travertine
const BLAU = "#5C88CD"; // Cornflower String
const AKZENT = "#F1C436"; // Mellow Citron
const SCHRIFT = "#131D36"; // Dunkelblau
const f = (p) => "file://" + path.join(ROOT, p);
const schriften = `
@font-face{font-family:titel;font-weight:800;src:url('${f("src/fonts/unbounded-latin-800-normal.woff2")}')}
@font-face{font-family:display;src:url('${f("src/fonts/caprasimo-latin-400-normal.woff2")}')}
@font-face{font-family:mono;src:url('${f("src/fonts/fira-code-latin-400-normal.woff2")}')}`;

const stempel = (groesse, drehung = -12) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" width="${groesse}" height="${groesse}" style="transform:rotate(${drehung}deg);display:block">
  <circle cx="70" cy="70" r="68" fill="${AKZENT}"/>
  <path id="k" d="M18 70 a 52 52 0 1 1 104 0 a 52 52 0 1 1 -104 0" fill="none"/>
  <text fill="${SCHRIFT}" style="font-family:mono;font-size:11.5px;letter-spacing:1.5px;text-transform:uppercase"><textPath href="#k">ugc creator · social media marketing ·</textPath></text>
  <text x="70" y="84" text-anchor="middle" fill="${SCHRIFT}" style="font-family:display;font-size:44px">ugc</text>
</svg>`;

// Für kleine Grössen (Browser-Tab): nur Kreis und „ugc“, damit es lesbar bleibt
const stempelKlein = (groesse) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" width="${groesse}" height="${groesse}" style="display:block">
  <circle cx="70" cy="70" r="68" fill="${AKZENT}"/>
  <text x="70" y="92" text-anchor="middle" fill="${SCHRIFT}" style="font-family:display;font-size:66px">ugc</text>
</svg>`;

const browser = await chromium.launch({ channel: "chrome", headless: true });
const bild = async (html, w, h, ziel, transparent) => {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  // als Datei laden, damit lokale Schriften und Bilder (file://) erlaubt sind
  const tmp = path.join(ROOT, ".cache/seo-grafik.html");
  await fs.mkdir(path.dirname(tmp), { recursive: true });
  await fs.writeFile(tmp, `<!doctype html><meta charset="utf-8"><style>${schriften}html,body{margin:0;background:${transparent ? "transparent" : GRUND}}</style>${html}`);
  await page.goto("file://" + tmp, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const buf = await page.screenshot({ omitBackground: transparent, type: "png" });
  await page.close();
  if (ziel.endsWith(".jpg")) await sharp(buf).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(ROOT, ziel));
  else await sharp(buf).png({ compressionLevel: 9, palette: true }).toFile(path.join(ROOT, ziel));
  const st = await fs.stat(path.join(ROOT, ziel));
  console.log(ziel, `${w}x${h}`, `${Math.round(st.size / 1024)} KB`);
};

// Favicon für Browser-Tabs (vereinfachter Stempel) und grosses Icon (voller Stempel)
await bild(stempelKlein(96), 96, 96, "src/app/icon.png", true);
await bild(`<div style="width:180px;height:180px;display:flex;align-items:center;justify-content:center">${stempel(160)}</div>`, 180, 180, "src/app/apple-icon.png", false);
await bild(stempel(512), 512, 512, "public/stempel-512.png", true);

// Open-Graph-Bild 1200 x 630. Der breite Schwung liegt hier auf der Grundfläche und wird deshalb blau.
const schwung = "data:image/svg+xml," + encodeURIComponent((await fs.readFile(path.join(ROOT, "public/grafik/schwung-breit.svg"), "utf8")).replace(/#DDD4C4/gi, BLAU));
const handy = (poster, stil) => `
<div style="position:absolute;${stil};aspect-ratio:9/18.5;border-radius:44px;background:#0e0e0e;padding:9px;box-sizing:border-box;box-shadow:0 0 0 3px #8f8a85,0 30px 44px -22px rgba(19,29,54,.5)">
  <img src="${f(`public/images/poster/${poster}-720.webp`)}" style="width:100%;height:100%;object-fit:cover;border-radius:36px;display:block">
  <div style="position:absolute;top:9px;left:50%;transform:translateX(-50%);width:40%;height:20px;background:#0e0e0e;border-radius:0 0 14px 14px"></div>
</div>`;
await bild(
  `<div style="position:relative;width:1200px;height:630px;overflow:hidden;color:${SCHRIFT}">
    <img src="${schwung}" style="position:absolute;left:520px;top:20px;width:760px;height:620px">
    ${handy("neobank", "left:600px;top:120px;width:215px;transform:rotate(-7deg)")}
    ${handy("supplements", "left:935px;top:120px;width:215px;transform:rotate(7deg)")}
    ${handy("ai-learning-platform", "left:735px;top:40px;width:280px")}
    <div style="position:absolute;left:72px;top:64px;display:flex;align-items:baseline;gap:16px">
      <span style="font-family:display;font-size:64px;line-height:1">ugc</span>
      <span style="font-family:titel;font-weight:800;font-size:21px;letter-spacing:-.01em">by Luca Toriello</span>
    </div>
    <div style="position:absolute;left:72px;top:232px;width:500px;font-family:titel;font-weight:800;font-size:44px;letter-spacing:-.02em;line-height:1.15">I create stories around products.</div>
    <div style="position:absolute;left:72px;top:470px;width:470px;font-family:mono;font-size:23px;line-height:1.5">UGC creator based in Zurich and Southern Germany.</div>
  </div>`,
  1200,
  630,
  "public/og.jpg",
  false,
);
await browser.close();
