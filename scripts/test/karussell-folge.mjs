// Hält die Karussell-Animation an festen Zeitpunkten an und prüft die Choreografie:
// Beim Tausch der Reihenfolge (100 ms) dürfen sich das gehende und das kommende Handy nicht berühren.
// Aufruf: node scripts/test/karussell-folge.mjs [url] [breite] [hoehe] [links|rechts]
import { chromium } from "playwright-core";
import path from "node:path";
import fs from "node:fs/promises";

const [url = "http://localhost:3210", w = "1440", h = "900", seite = "rechts"] = process.argv.slice(2);
const OUT = path.resolve(import.meta.dirname, "../../.cache/karussell");
await fs.mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(500);

// Klick auslösen und im selben Bild alle Übergänge anhalten
await page.evaluate(async (seite) => {
  const plaetze = [...document.querySelectorAll(".karussell-platz")];
  const kommend = plaetze.find((p) => p.dataset.platz === seite);
  const gehend = plaetze.find((p) => p.dataset.platz === "mitte");
  const reisend = plaetze.find((p) => p !== kommend && p !== gehend);
  kommend.dataset.rolle = "kommend";
  gehend.dataset.rolle = "gehend";
  reisend.dataset.rolle = "reisend";
  kommend.querySelector("button").click();
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  document.getAnimations().forEach((a) => a.pause());
}, seite);
await page.waitForTimeout(400); // der Tausch der Reihenfolge (Timer, 100 ms) ist jetzt sicher durch

const stage = await page.locator(".karussell").boundingBox();
const clip = { x: Math.max(0, stage.x - 50), y: Math.max(0, stage.y - 20), width: Math.min(+w - Math.max(0, stage.x - 50), stage.width + 100), height: stage.height + 40 };
let fehler = 0;
console.log(`Wechsel: Handy ${seite} angetippt, ${w} px`);
for (const t of [0, 40, 80, 100, 120, 140, 160, 200, 260, 340, 450, 690]) {
  const m = await page.evaluate((t) => {
    document.getAnimations().forEach((a) => (a.currentTime = t));
    const q = (r) => document.querySelector(`[data-rolle="${r}"]`);
    // vor dem Tausch liegt das gehende Handy oben, danach das kommende
    q("gehend").style.zIndex = t < 100 ? "3" : "2";
    q("kommend").style.zIndex = t < 100 ? "2" : "3";
    q("reisend").style.zIndex = "1";
    // Ecken der gedrehten Handy-Körper
    const ecken = (r) => {
      const el = q(r).querySelector(".handy-koerper");
      const b = el.getBoundingClientRect();
      const mat = new DOMMatrix(getComputedStyle(q(r)).transform);
      const ww = el.offsetWidth * Math.hypot(mat.a, mat.b);
      const hh = el.offsetHeight * Math.hypot(mat.c, mat.d);
      const a = Math.atan2(mat.b, mat.a);
      const cx = b.left + b.width / 2;
      const cy = b.top + b.height / 2;
      return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => [cx + (sx * ww) / 2 * Math.cos(a) - (sy * hh) / 2 * Math.sin(a), cy + (sx * ww) / 2 * Math.sin(a) + (sy * hh) / 2 * Math.cos(a)]);
    };
    // Trennachsen-Test für zwei gedrehte Rechtecke: grösster Abstand über alle Achsen (>0 = berühren sich nicht)
    const A = ecken("gehend");
    const B = ecken("kommend");
    let abstand = -Infinity;
    for (const P of [A, B]) {
      for (let i = 0; i < 4; i++) {
        const [x1, y1] = P[i];
        const [x2, y2] = P[(i + 1) % 4];
        const nx = y2 - y1;
        const ny = x1 - x2;
        const l = Math.hypot(nx, ny);
        const pa = A.map(([x, y]) => (x * nx + y * ny) / l);
        const pb = B.map(([x, y]) => (x * nx + y * ny) / l);
        abstand = Math.max(abstand, Math.min(...pb) - Math.max(...pa), Math.min(...pa) - Math.max(...pb));
      }
    }
    return { abstand: +abstand.toFixed(1), breite: document.querySelector(".karussell").offsetWidth };
  }, t);
  const imFenster = t >= 80 && t <= 140;
  if (imFenster && m.abstand <= 0) fehler++;
  console.log(`  t=${String(t).padStart(3)} ms  Abstand gehend/kommend: ${String(m.abstand).padStart(7)} px ${imFenster ? (m.abstand > 0 ? "(Tauschfenster: frei)" : "(Tauschfenster: BERÜHRUNG)") : ""}`);
  await page.screenshot({ path: path.join(OUT, `halt-${w}-${seite}-${String(t).padStart(3, "0")}.png`), clip });
}
await browser.close();
console.log(fehler ? "FEHLER: Handys berühren sich im Tauschfenster" : "ok: im Tauschfenster (80 bis 140 ms) berühren sich die Handys nicht");
process.exit(fehler ? 1 : 0);
