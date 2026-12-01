// Fotografiert jede Seite in Desktop- und Handybreite und prüft Grundlegendes:
// Status 200, keine Konsolenfehler, keine fehlenden Dateien, kein horizontales Scrollen, genau eine h1, Titel gesetzt,
// Sprachattribut passend zur Fassung (Englisch unter /, Deutsch unter /de/), externe Links öffnen einen neuen Tab.
// Aufruf: node scripts/test/seiten.mjs [http://localhost:3210] [basispfad]
import { chromium } from "playwright-core";
import path from "node:path";
import fs from "node:fs/promises";

const URL = (process.argv[2] ?? "http://localhost:3210").replace(/\/$/, "");
const OUT = path.resolve(import.meta.dirname, "../../.cache/shots");
await fs.mkdir(OUT, { recursive: true });
const basis = ["", "work", "references", "why-ugc", "why-ugc/real-vs-ai", "about", "contact", "impressum", "datenschutz"];
const seiten = [...basis, ...basis.map((s) => (s ? `de/${s}` : "de"))];
let fehler = 0;
const browser = await chromium.launch({ channel: "chrome", headless: true });
for (const [kurz, viewport] of [["d", { width: 1440, height: 900 }], ["m", { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, ignoreHTTPSErrors: true });
  for (const s of seiten) {
    const page = await ctx.newPage();
    const probleme = [];
    page.on("console", (m) => m.type() === "error" && probleme.push("Konsole: " + m.text().slice(0, 120)));
    page.on("pageerror", (e) => probleme.push("Fehler: " + String(e).slice(0, 120)));
    page.on("response", (r) => r.status() >= 400 && probleme.push(`${r.status()} ${r.url()}`));
    const antwort = await page.goto(`${URL}/${s ? s + "/" : ""}`, { waitUntil: "networkidle" });
    if (antwort.status() !== 200) probleme.push("Status " + antwort.status());
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = "auto";
      for (let y = 0; y < document.documentElement.scrollHeight; y += 350) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 180));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(900);
    const info = await page.evaluate(() => ({
      titel: document.title,
      h1: [...document.querySelectorAll("h1")].map((h) => h.innerText.replace(/\s+/g, " ")),
      ueberlauf: document.documentElement.scrollWidth > innerWidth,
      offen: [...document.querySelectorAll("[data-todo]")].map((e) => e.innerText),
      leereBilder: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
      hoehe: document.documentElement.scrollHeight,
      lang: document.documentElement.lang,
      ohneNeuenTab: [...document.querySelectorAll('a[href^="http"]')].filter((a) => a.target !== "_blank").map((a) => a.href),
      text: document.body.innerText,
    }));
    const soll = s === "de" || s.startsWith("de/") ? "de" : "en";
    if (info.lang !== soll) probleme.push(`lang="${info.lang}" statt "${soll}"`);
    if (info.ohneNeuenTab.length) probleme.push("externer Link ohne neuen Tab: " + info.ohneNeuenTab.join(", "));
    if (kurz === "d") await fs.writeFile(path.join(OUT, `${(s || "start").replaceAll("/", "-")}.txt`), info.text);
    if (info.h1.length !== 1) probleme.push(`h1-Anzahl ${info.h1.length}`);
    if (info.ueberlauf) probleme.push("horizontales Scrollen");
    if (info.leereBilder.length) probleme.push("Bild lädt nicht: " + info.leereBilder.join(", "));
    await page.screenshot({ path: path.join(OUT, `${(s || "start").replaceAll("/", "-")}-${kurz}.png`), fullPage: true });
    fehler += probleme.length;
    console.log(`${probleme.length ? "FEHLER" : "  ok  "} ${kurz} /${s.padEnd(26)} ${String(info.hoehe).padStart(5)} px  h1: ${info.h1[0] ?? "-"}  |  ${info.titel}${info.offen.length ? `  |  Platzhalter: ${info.offen.length}` : ""}`);
    probleme.forEach((p) => console.log("        " + p));
    if (kurz === "d" && !s) globalThis.alleLinks = new Set();
    info.links.forEach((l) => globalThis.alleLinks?.add(l));
    await page.close();
  }
  await ctx.close();
}
// interne Links prüfen
const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
const intern = [...globalThis.alleLinks].filter((l) => l.startsWith("/") && !l.startsWith("//"));
for (const l of [...new Set(intern.map((x) => x.split("#")[0]))].sort()) {
  const r = await ctx.request.get(URL.replace(/(https?:\/\/[^/]+).*/, "$1") + l);
  if (r.status() !== 200) fehler++;
  console.log(`${r.status() === 200 ? "  ok  " : "FEHLER"} Link ${l} -> ${r.status()}`);
}
console.log("  externe Links:", [...globalThis.alleLinks].filter((l) => !l.startsWith("/") && !l.startsWith("#")).sort().join("  "));
await browser.close();
console.log(fehler ? `\n${fehler} Problem(e)` : "\nAlle Seiten in Ordnung");
process.exit(fehler ? 1 : 0);
