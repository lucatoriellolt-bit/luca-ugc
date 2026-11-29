// Prüft, dass Handys und Beschriftung im Hero ohne Scrollen ins Fenster passen (typische Laptop-Fenster).
// Aufruf: node scripts/test/hero-passt.mjs [http://localhost:3210]
import { chromium } from "playwright-core";
import path from "node:path";
const URL = (process.argv[2] ?? "http://localhost:3210").replace(/\/$/, "");
const OUT = path.resolve(import.meta.dirname, "../../.cache/shots");
let fehler = 0;
const browser = await chromium.launch({ channel: "chrome", headless: true });
for (const [w, h] of [[1000, 650], [1100, 700], [1280, 720], [1366, 768], [1440, 900], [1512, 860], [1920, 1080]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(URL + "/", { waitUntil: "networkidle" });
  await page.locator('.karussell-platz[data-platz="mitte"] button').click();
  await page.waitForTimeout(1500);
  const m = await page.evaluate(() => {
    const text = document.querySelector(".karussell-text").getBoundingClientRect();
    const buehne = document.querySelector(".karussell").getBoundingClientRect();
    const handy = document.querySelector('.karussell-platz[data-platz="mitte"] .handy').getBoundingClientRect();
    return { textUnten: Math.round(text.bottom), buehne: Math.round(buehne.width), handy: Math.round(handy.width), opacity: getComputedStyle(document.querySelector(".karussell-text")).opacity, scroll: Math.round(scrollY) };
  });
  const passt = m.textUnten <= h && m.scroll === 0 && m.opacity === "1";
  if (!passt) fehler++;
  console.log(`${passt ? "  ok  " : "FEHLER"} ${w} x ${h}: Beschriftung endet bei ${m.textUnten} px von ${h} px, Bühne ${m.buehne} px, mittleres Handy ${m.handy} px breit`);
  if (w === 1000) await page.screenshot({ path: path.join(OUT, "hero-1000x650.png") });
  await page.close();
}
await browser.close();
console.log(fehler ? `\n${fehler} Fenstergrösse(n): Beschriftung passt nicht` : "\nIn allen Fenstergrössen ohne Scrollen sichtbar");
process.exit(fehler ? 1 : 0);
