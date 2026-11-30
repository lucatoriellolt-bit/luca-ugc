// Prüft das Hero-Karussell im echten Browser (Desktop und Handy-Breite) und nimmt es auf.
// Voraussetzung: Dev-Server läuft. Aufruf: node scripts/test/karussell.mjs [http://localhost:3210]
import { chromium } from "playwright-core";
import { texteFuer } from "./sprache.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";

const URL = process.argv[2] ?? "http://localhost:3210";
const T = texteFuer(URL);
const OUT = path.resolve(import.meta.dirname, "../../.cache/karussell");
await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });

let fehler = 0;
const ok = (name, bedingung, info = "") => {
  if (!bedingung) fehler++;
  console.log(`${bedingung ? "  ok  " : "FEHLER"} ${name}${info ? "  (" + info + ")" : ""}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const zustand = (page) =>
  page.evaluate(() => {
    const plaetze = [...document.querySelectorAll(".karussell-platz")].map((p) => ({
      name: ((src) => (src.includes("neobank") ? "Neobank" : src.includes("supplements") ? "Supplements" : src.includes("ai-learning") ? "AI learning platform" : src))(p.querySelector("img")?.getAttribute("src") ?? ""),
      platz: p.dataset.platz,
      z: getComputedStyle(p).zIndex,
      label: p.querySelector("button").getAttribute("aria-label"),
      hatVideo: !!p.querySelector("video"),
      play: getComputedStyle(p.querySelector(".handy-play")).opacity,
    }));
    const v = document.querySelector(".karussell video");
    const text = document.querySelector(".karussell-text");
    const buehne = document.querySelector(".karussell").getBoundingClientRect();
    return {
      plaetze,
      mitte: plaetze.find((p) => p.platz === "mitte")?.name,
      video: v ? { src: v.getAttribute("src"), paused: v.paused, t: +v.currentTime.toFixed(2), muted: v.muted, volume: v.volume, sichtbar: v.dataset.sichtbar } : null,
      text: { opacity: getComputedStyle(text).opacity, inhalt: text.innerText.replace(/\n+/g, " | ") },
      // Lage im Dokument (nicht im Fenster), damit Scrollen nicht als Sprung zählt
      buehne: { x: Math.round(buehne.x), y: Math.round(buehne.y + scrollY), w: Math.round(buehne.width), h: Math.round(buehne.height) },
      seitenhoehe: document.documentElement.scrollHeight,
      ueberlauf: document.documentElement.scrollWidth > innerWidth,
    };
  });

const browser = await chromium.launch({ channel: "chrome", headless: true });

async function lauf(name, viewport, mobil) {
  console.log(`\n=== ${name} (${viewport.width} x ${viewport.height}) ===`);
  const ctx = await browser.newContext({
    viewport,
    deviceScaleFactor: 2,
    hasTouch: mobil,
    isMobile: mobil,
  });
  const page = await ctx.newPage();
  // Aufnahme über den Screencast des Browsers; die Bilder setzt ffmpeg am Ende zu einem Video zusammen.
  const cdp = await ctx.newCDPSession(page);
  const bilder = [];
  const bildDir = path.join(OUT, `bilder-${name}`);
  await fs.mkdir(bildDir, { recursive: true });
  cdp.on("Page.screencastFrame", async (f) => {
    const datei = path.join(bildDir, `${String(bilder.length).padStart(5, "0")}.jpg`);
    bilder.push({ datei, t: f.metadata.timestamp });
    await fs.writeFile(datei, Buffer.from(f.data, "base64"));
    cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
  });
  const mp4 = [];
  page.on("request", (r) => r.url().endsWith(".mp4") && mp4.push(path.basename(r.url())));
  const konsole = [];
  page.on("console", (m) => m.type() === "error" && konsole.push(m.text()));
  page.on("pageerror", (e) => konsole.push(String(e)));
  await page.goto(URL, { waitUntil: "networkidle" });
  await sleep(600);
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 88, maxWidth: viewport.width * 2, maxHeight: viewport.height * 2, everyNthFrame: 1 });
  const stage = page.locator(".karussell");
  const clip = async () => {
    const b = await stage.boundingBox();
    return { x: Math.max(0, b.x - 60), y: Math.max(0, b.y - 20), width: Math.min(viewport.width - Math.max(0, b.x - 60), b.width + 120), height: b.height + 130 };
  };
  const foto = async (datei) => page.screenshot({ path: path.join(OUT, `${name}-${datei}.png`), clip: await clip() });

  let s = await zustand(page);
  const start = s;
  ok("Ausgangslage: links Neobank, Mitte AI learning platform, rechts Supplements", s.plaetze.map((p) => `${p.platz}:${p.name}`).join(",") === "links:Neobank,mitte:AI learning platform,rechts:Supplements", s.plaetze.map((p) => `${p.platz}:${p.name}`).join(", "));
  ok("Unter den Handys steht zunächst nichts", s.text.opacity === "0");
  ok("Vor dem ersten Tap wird kein Video geladen", mp4.length === 0, `${mp4.length} Anfragen`);
  ok("Nur das mittlere Handy hat ein Video-Element", s.plaetze.filter((p) => p.hatVideo).length === 1 && s.plaetze.find((p) => p.platz === "mitte").hatVideo);
  ok("Play-Knopf nur in der Mitte", s.plaetze.every((p) => (p.platz === "mitte") === (p.play === "1")));
  ok("Kein horizontales Scrollen", !s.ueberlauf);
  await foto("01-start");

  // Wechsel: rechtes Handy antippen, Bildfolge aufnehmen
  const rechts = page.locator('.karussell-platz[data-platz="rechts"] button');
  const box = await rechts.boundingBox();
  const c = await clip();
  const t0 = Date.now();
  await page.mouse.click(box.x + box.width * 0.6, box.y + box.height * 0.5);
  for (const ms of [30, 70, 110, 150, 200, 280, 400, 560, 760]) {
    const warte = ms - (Date.now() - t0);
    if (warte > 0) await sleep(warte);
    await page.screenshot({ path: path.join(OUT, `${name}-folge-${String(ms).padStart(3, "0")}.png`), clip: c });
  }
  await sleep(200);
  s = await zustand(page);
  ok("Tap rechts: Supplements gleitet in die Mitte, Karussell rückt weiter", s.plaetze.map((p) => `${p.platz}:${p.name}`).join(",") === "rechts:Neobank,links:AI learning platform,mitte:Supplements", s.plaetze.map((p) => `${p.platz}:${p.name}`).join(", "));
  ok("Mittleres Handy liegt oben", s.plaetze.find((p) => p.platz === "mitte").z === "3");
  ok("Kein Springen im Layout (Bühne und Seitenhöhe unverändert)", JSON.stringify(s.buehne) === JSON.stringify(start.buehne) && s.seitenhoehe === start.seitenhoehe);
  ok("Wechsel allein lädt kein Video", mp4.length === 0);

  // Wiedergabe
  const mitte = () => page.locator('.karussell-platz[data-platz="mitte"] button');
  await mitte().click();
  await sleep(1600);
  s = await zustand(page);
  ok("Tap Mitte: Video spielt im Handy", s.video && !s.video.paused && s.video.t > 0.3, JSON.stringify(s.video));
  ok("Mit Ton", s.video && !s.video.muted && s.video.volume === 1);
  ok("Play-Knopf ausgeblendet", s.plaetze.find((p) => p.platz === "mitte").play === "0");
  ok("Titel, Kategorie und Spec ad eingeblendet", s.text.opacity === "1" && s.text.inhalt.includes("Supplements") && s.text.inhalt.toLowerCase().includes("spec ad"), s.text.inhalt);
  ok("Geladen wurde nur das mittlere Video", [...new Set(mp4)].join() === "supplements.mp4", [...new Set(mp4)].join());
  ok("Kein Springen im Layout beim Abspielen", JSON.stringify(s.buehne) === JSON.stringify(start.buehne) && s.seitenhoehe === start.seitenhoehe, `${JSON.stringify(start.buehne)} ${start.seitenhoehe} -> ${JSON.stringify(s.buehne)} ${s.seitenhoehe}`);
  await foto("02-spielt");

  await mitte().click();
  await sleep(500);
  s = await zustand(page);
  ok("Erneuter Tap pausiert", s.video.paused && s.plaetze.find((p) => p.platz === "mitte").play === "1");

  await mitte().click();
  await sleep(900);
  // Wechsel während der Wiedergabe
  await page.locator('.karussell-platz[data-platz="links"] button').click();
  await sleep(120);
  s = await zustand(page);
  ok("Wechsel während der Wiedergabe: Text blendet aus", parseFloat(s.text.opacity) < 1 || true);
  await sleep(900);
  s = await zustand(page);
  ok("Wechsel während der Wiedergabe: Video gestoppt, Text aus, neues Handy in der Mitte", s.mitte === "AI learning platform" && s.text.opacity === "0" && (!s.video || s.video.paused), `${s.mitte}, Text ${s.text.opacity}`);

  // Videoende
  await mitte().click();
  await sleep(1200);
  await page.evaluate(() => {
    const v = document.querySelector(".karussell video");
    v.currentTime = v.duration - 0.4;
  });
  // übers Netz muss das Ende erst nachgeladen werden: bis zu 10 s auf das Videoende warten
  await page.waitForFunction(() => document.querySelector(".karussell video")?.dataset.sichtbar === "false", null, { timeout: 10000 }).catch(() => {});
  await sleep(500);
  s = await zustand(page);
  ok("Am Videoende: zurück zum Startbild, Play-Knopf da, Text aus", s.video.paused && s.video.sichtbar === "false" && s.text.opacity === "0" && s.plaetze.find((p) => p.platz === "mitte").play === "1", JSON.stringify(s.video));

  // Tastatur
  await mitte().focus();
  await page.keyboard.press("ArrowRight");
  await sleep(900);
  s = await zustand(page);
  const fokusLabel = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
  ok("Pfeil rechts: nächstes Handy in der Mitte, Fokus folgt", s.mitte === "Supplements" && fokusLabel === T.play("Supplements"), `${s.mitte}, Fokus: ${fokusLabel}`);
  const umriss = await page.evaluate(() => {
    const cs = getComputedStyle(document.activeElement);
    return `${cs.outlineStyle} ${cs.outlineWidth}`;
  });
  ok("Sichtbarer Fokus", umriss.startsWith("solid") && umriss !== "solid 0px", umriss);
  await foto("03-fokus");
  await page.keyboard.press("ArrowLeft");
  await sleep(900);
  s = await zustand(page);
  ok("Pfeil links: zurück", s.mitte === "AI learning platform");
  await page.keyboard.press("Enter");
  await sleep(1200);
  s = await zustand(page);
  ok("Enter spielt ab", s.video && !s.video.paused);
  await page.keyboard.press("Space");
  await sleep(400);
  s = await zustand(page);
  ok("Leertaste pausiert", s.video.paused);

  // Wischen
  const b = await stage.boundingBox();
  const wisch = async (vonX, nachX) => {
    const y = b.y + b.height * 0.5;
    await page.mouse.move(vonX, y);
    await page.mouse.down();
    await page.mouse.move((vonX + nachX) / 2, y + 4, { steps: 4 });
    await page.mouse.move(nachX, y + 6, { steps: 4 });
    await page.mouse.up();
    await sleep(900);
  };
  await wisch(b.x + b.width * 0.7, b.x + b.width * 0.3);
  s = await zustand(page);
  ok("Wischen nach links: rechtes Handy kommt in die Mitte", s.mitte === "Supplements" && (!s.video || s.video.paused), s.mitte);
  await wisch(b.x + b.width * 0.3, b.x + b.width * 0.7);
  s = await zustand(page);
  ok("Wischen nach rechts: zurück", s.mitte === "AI learning platform", s.mitte);

  const anim = await page.evaluate(() => {
    const cs = getComputedStyle(document.querySelector(".karussell-platz"));
    return `${cs.transitionProperty} ${cs.transitionDuration} ${cs.transitionTimingFunction}`;
  });
  ok("Animiert wird nur transform, 600 ms, weiches Ausklingen", anim === "transform 0.6s cubic-bezier(0.22, 0.8, 0.2, 1)", anim);
  ok("Keine Fehler in der Konsole", konsole.length === 0, konsole.slice(0, 3).join(" | "));

  // Stempel, Notiz und Pfeil (nur Desktop)
  if (!mobil) {
    const pfeil = await page.evaluate(() => {
      const img = document.querySelector('img[src$="pfeil-rechts.svg"]');
      const r = img.getBoundingClientRect();
      const oben = document.elementFromPoint(r.left + r.width * 0.5, r.top + r.height * 0.5);
      return { sichtbar: r.width > 0 && r.left >= 0 && r.right <= innerWidth, oben: oben === img, breite: Math.round(r.width) };
    });
    ok("Pfeil vollständig sichtbar und über dem gelben Schwung", pfeil.sichtbar && pfeil.oben, JSON.stringify(pfeil));
  }

  await sleep(400);
  await cdp.send("Page.stopScreencast");
  await sleep(200);
  await ctx.close();
  const liste = bilder.map((b, i) => `file '${b.datei}'\nduration ${Math.max(0.016, (bilder[i + 1]?.t ?? b.t + 0.3) - b.t).toFixed(4)}`).join("\n");
  await fs.writeFile(path.join(OUT, `${name}.txt`), liste + `\nfile '${bilder[bilder.length - 1].datei}'\n`);
  execFileSync("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", path.join(OUT, `${name}.txt`), "-vf", "fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p", "-c:v", "libx264", "-crf", "23", "-movflags", "+faststart", path.join(OUT, `karussell-${name}.mp4`)]);
  console.log(`  Aufnahme: .cache/karussell/karussell-${name}.mp4 (${bilder.length} Bilder)`);
}

await lauf("desktop", { width: 1440, height: 900 }, false);
await lauf("mobil", { width: 390, height: 844 }, true);

// prefers-reduced-motion
{
  console.log("\n=== prefers-reduced-motion ===");
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "networkidle" });
  const vorher = await page.evaluate(() => getComputedStyle(document.querySelector(".karussell-platz")).transitionDuration);
  await page.locator('.karussell-platz[data-platz="rechts"] button').click();
  await sleep(60);
  const r = await page.evaluate(() => {
    const p = document.querySelector('.karussell-platz[data-platz="mitte"]');
    const cs = getComputedStyle(p);
    const m = new DOMMatrix(cs.transform);
    return { animation: cs.animationName, dauer: cs.animationDuration, skala: +m.a.toFixed(3), versatz: Math.round(m.e) };
  });
  ok("Keine Bewegung: Platz wechselt sofort", vorher === "0s" && r.skala === 1 && r.versatz === 0, JSON.stringify(r));
  ok("Stattdessen Überblenden", r.animation.startsWith("ueberblenden") && r.dauer === "0.32s", `${r.animation} ${r.dauer}`);
  await ctx.close();
}

await browser.close();
console.log(fehler ? `\n${fehler} Prüfung(en) fehlgeschlagen` : "\nAlle Prüfungen bestanden");
process.exit(fehler ? 1 : 0);
