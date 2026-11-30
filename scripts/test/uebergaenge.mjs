// Prüft das Einblenden beim Scrollen und den weichen Seitenwechsel und nimmt einen Scroll-Durchlauf auf.
// Aufruf: node scripts/test/uebergaenge.mjs [http://localhost:3210]
import { chromium } from "playwright-core";
import { texteFuer } from "./sprache.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";

const URL = (process.argv[2] ?? "http://localhost:3210").replace(/\/$/, "");
const T = texteFuer(URL);
const OUT = path.resolve(import.meta.dirname, "../../.cache/uebergaenge");
await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(path.join(OUT, "bilder"), { recursive: true });
let fehler = 0;
const ok = (n, b, i = "") => { if (!b) fehler++; console.log(`${b ? "  ok  " : "FEHLER"} ${n}${i ? "  (" + i + ")" : ""}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ channel: "chrome", headless: true });

const zaehlen = (page) => page.evaluate(() => ({
  wartet: document.querySelectorAll('[data-einblenden="wartet"]').length,
  da: document.querySelectorAll('[data-einblenden="da"]').length,
  heroUnberuehrt: !document.querySelector("#top [data-einblenden], #top[data-einblenden]"),
  hoehe: document.documentElement.scrollHeight,
  unsichtbar: [...document.querySelectorAll("[data-einblenden]")].filter((e) => getComputedStyle(e).opacity !== "1").length,
}));

for (const [name, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobil", { width: 390, height: 844 }]]) {
  console.log(`\n=== ${name} ===`);
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(URL + "/", { waitUntil: "networkidle" });
  await sleep(500);
  const start = await zaehlen(page);
  ok("Beim Laden warten die Inhalte unterhalb des ersten Bildschirms", start.wartet > 5, `${start.wartet} Blöcke`);
  ok("Der erste Bildschirm (Hero) bleibt unberührt", start.heroUnberuehrt);

  // Aufnahme eines Scroll-Durchlaufs (nur Desktop)
  const bilder = [];
  let cdp;
  if (name === "desktop") {
    cdp = await ctx.newCDPSession(page);
    cdp.on("Page.screencastFrame", async (f) => {
      const datei = path.join(OUT, "bilder", `${String(bilder.length).padStart(5, "0")}.jpg`);
      bilder.push({ datei, t: f.metadata.timestamp });
      await fs.writeFile(datei, Buffer.from(f.data, "base64"));
      cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
    });
    await cdp.send("Page.startScreencast", { format: "jpeg", quality: 85, maxWidth: 1440, maxHeight: 900, everyNthFrame: 1 });
  }
  await page.mouse.move(viewport.width / 2, viewport.height / 2);
  for (let y = 0; y < start.hoehe; y += 90) {
    await page.mouse.wheel(0, 90);
    await sleep(28);
  }
  await sleep(1400);
  if (cdp) {
    await cdp.send("Page.stopScreencast");
    await sleep(200);
    const liste = bilder.map((b, i) => `file '${b.datei}'\nduration ${Math.max(0.016, (bilder[i + 1]?.t ?? b.t + 0.3) - b.t).toFixed(4)}`).join("\n");
    await fs.writeFile(path.join(OUT, "liste.txt"), liste + `\nfile '${bilder[bilder.length - 1].datei}'\n`);
    execFileSync("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", path.join(OUT, "liste.txt"), "-vf", "fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p", "-c:v", "libx264", "-crf", "24", "-movflags", "+faststart", path.join(OUT, "scrollen-desktop.mp4")]);
    console.log(`  Aufnahme: .cache/uebergaenge/scrollen-desktop.mp4 (${bilder.length} Bilder)`);
  }
  const ende = await zaehlen(page);
  ok("Nach dem Scrollen ist alles eingeblendet", ende.wartet === 0 && ende.unsichtbar === 0 && ende.da === start.wartet, `${ende.da} eingeblendet, ${ende.wartet} wartend`);
  ok("Kein Springen im Layout (Seitenhöhe unverändert)", ende.hoehe === start.hoehe, `${start.hoehe} -> ${ende.hoehe}`);
  const anim = await page.evaluate(() => getComputedStyle(document.querySelector("[data-einblenden]")).transitionProperty);
  ok("Bewegt werden nur opacity und transform", anim === "opacity, transform", anim);

  // Seitenwechsel
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole("navigation", { name: T.navHaupt }).getByRole("link", { name: T.navWork, exact: true }).click();
  await page.waitForURL("**/work/");
  await sleep(120);
  const wechsel = await page.evaluate(() => {
    const e = document.querySelector("main .seitenwechsel");
    return e ? getComputedStyle(e).animationName : "";
  });
  ok("Seitenwechsel blendet weich ein", wechsel === "seitenwechsel", wechsel || "keine Animation");
  await sleep(700);
  ok("Nach dem Wechsel ist die Seite voll sichtbar", await page.evaluate(() => getComputedStyle(document.querySelector("main > div")).opacity === "1"));
  await ctx.close();
}

{
  console.log("\n=== prefers-reduced-motion ===");
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(URL + "/", { waitUntil: "networkidle" });
  await sleep(400);
  const z = await zaehlen(page);
  ok("Ohne Bewegung: nichts wird versteckt", z.wartet === 0 && z.unsichtbar === 0);
  await ctx.close();
}
{
  console.log("\n=== ohne JavaScript ===");
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(URL + "/", { waitUntil: "load" });
  const sichtbar = await page.locator("#contact h2").isVisible();
  ok("Ohne JavaScript ist der ganze Inhalt sichtbar", sichtbar);
  await ctx.close();
}
await browser.close();
console.log(fehler ? `\n${fehler} Prüfung(en) fehlgeschlagen` : "\nAlle Prüfungen bestanden");
process.exit(fehler ? 1 : 0);
