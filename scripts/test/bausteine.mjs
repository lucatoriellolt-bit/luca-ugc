// Prüft die ergänzten Bausteine: Status, Untertitel-Titel, Ablauf, Laufband, Stapel, Kennzahlen, Feed,
// Anatomie, Filter, FAQ, Mauszeiger. Aufruf: node scripts/test/bausteine.mjs [http://localhost:3210]
import { chromium } from "playwright-core";
const URL = (process.argv[2] ?? "http://localhost:3210").replace(/\/$/, "");
let fehler = 0;
const ok = (n, b, i = "") => { if (!b) fehler++; console.log(`${b ? "  ok  " : "FEHLER"} ${n}${i ? "  (" + i + ")" : ""}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ channel: "chrome", headless: true });
const durchscrollen = (page) => page.evaluate(async () => {
  document.documentElement.style.scrollBehavior = "auto";
  for (let y = 0; y < document.documentElement.scrollHeight; y += 300) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 140)); }
});

for (const [name, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobil", { width: 390, height: 844 }]]) {
  console.log(`\n=== ${name} ===`);
  // Handybreite als echtes Touch-Gerät, damit die Maus-Abfrage wie auf einem Handy ausfällt
  const ctx = await browser.newContext({ viewport, ...(name === "mobil" ? { isMobile: true, hasTouch: true } : {}) });
  const page = await ctx.newPage();
  const fehlerKonsole = [];
  page.on("console", (m) => m.type() === "error" && fehlerKonsole.push(m.text().slice(0, 140)));
  page.on("pageerror", (e) => fehlerKonsole.push(String(e).slice(0, 140)));

  // ---- Startseite ----
  await page.goto(URL + "/", { waitUntil: "networkidle" });
  await sleep(400);
  const status = await page.locator("#top").getByText(/Zurich · \d\d:\d\d/).count();
  ok("Status zeigt die Ortszeit in Zürich", status === 1);
  ok("Überschrift bleibt eine einzige h1 mit vollem Text", (await page.locator("h1").innerText()).replace(/\s+/g, " ").toLowerCase() === "i create stories around products.");
  const markiert = await page.waitForFunction(() => !!document.querySelector('h1 .wort[data-an="true"]'), null, { timeout: 4000 }).then(() => true).catch(() => false);
  ok("Überschrift wird Wort für Wort markiert", markiert);
  await sleep(3200);
  ok("Danach steht die Überschrift ruhig", (await page.locator('h1 .wort[data-an="true"]').count()) === 0);
  if (name === "desktop") {
    const ring = await page.evaluate(() => getComputedStyle(document.querySelector(".stempel-ring")).animationName);
    ok("Stempelring dreht sich", ring === "drehen", ring);
    const handy = page.locator('.karussell-platz[data-platz="mitte"] button');
    const b = await handy.boundingBox();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.move(b.x + b.width / 2 + 4, b.y + b.height / 2 + 4);
    await sleep(250);
    const z = await page.evaluate(() => { const e = document.querySelector(".mauszeiger"); return { an: e.dataset.an, text: e.textContent, cursor: getComputedStyle(document.querySelector(".handy-knopf")).cursor }; });
    ok("Eigener Mauszeiger über dem Handy", z.an === "true" && z.text === "play" && z.cursor === "none", JSON.stringify(z));
    await page.mouse.move(40, 300);
    await sleep(200);
    ok("Mauszeiger verschwindet neben dem Handy", (await page.evaluate(() => document.querySelector(".mauszeiger").dataset.an)) === "false");
  } else {
    ok("Kein eigener Mauszeiger auf dem Handy", !(await page.evaluate(() => document.documentElement.classList.contains("zeiger-aktiv"))));
  }
  ok("Handys schweben, Schwung malt sich", await page.evaluate(() => getComputedStyle(document.querySelector(".karussell-platz .handy-knopf > .handy")).animationName === "schweben" && getComputedStyle(document.querySelector(".hero-schwung")).animationName === "malen"));
  const gestapelt = await page.evaluate(() => [...document.querySelectorAll("#orte-raster > *")].filter((k) => k.style.transform.includes("rotate")).length);
  ok("Ortsbilder liegen zuerst als Stapel", gestapelt === 8, `${gestapelt} von 8`);
  await durchscrollen(page);
  await sleep(1800);
  const nach = await page.evaluate(() => ({
    stapel: [...document.querySelectorAll("#orte-raster > *")].filter((k) => getComputedStyle(k).transform !== "none").length,
    schritte: [...document.querySelectorAll(".aufbau")].map((e) => getComputedStyle(e).opacity).join(),
    pfeile: [...document.querySelectorAll(".zeichnen path")].map((e) => getComputedStyle(e).strokeDashoffset).filter((v) => v !== "0px" && v !== "0").length,
    laufband: getComputedStyle(document.querySelector(".laufband")).animationName,
    ueberlauf: document.documentElement.scrollWidth > innerWidth,
  }));
  ok("Nach dem Scrollen stehen die Ortsbilder im Raster", nach.stapel === 0, `${nach.stapel} noch verschoben`);
  ok("Ablauf: alle vier Schritte sichtbar, Pfeile und Kringel gezeichnet", nach.schritte === "1,1,1,1" && nach.pfeile === 0, `${nach.schritte} / offene Linien ${nach.pfeile}`);
  ok("Laufband läuft", nach.laufband === "laufband");
  ok("Kein horizontales Scrollen", !nach.ueberlauf);

  // ---- Why UGC ----
  await page.goto(URL + "/why-ugc/", { waitUntil: "networkidle" });
  const feedVorher = await page.evaluate(() => document.querySelector(".feed").style.transform);
  await sleep(2900);
  const feedNachher = await page.evaluate(() => document.querySelector(".feed").style.transform);
  ok("Feed im Handy läuft weiter", feedVorher !== feedNachher, `${feedVorher} -> ${feedNachher}`);
  await page.locator("h2", { hasText: "So ist eine UGC-Anzeige aufgebaut" }).scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 300));
  await sleep(600);
  const teil1 = await page.locator('[role="tab"][aria-selected="true"]').getAttribute("aria-label");
  await sleep(3100);
  const teil2 = await page.locator('[role="tab"][aria-selected="true"]').getAttribute("aria-label");
  ok("Anatomie läuft von selbst weiter", teil1 !== teil2, `${teil1} -> ${teil2}`);
  await page.getByRole("tab", { name: "Beweis" }).click();
  ok("Anatomie: Abschnitt anklickbar", (await page.locator('[role="tab"][aria-selected="true"]').getAttribute("aria-label")) === "Beweis" && (await page.getByText("Zeigen statt behaupten").count()) === 1);
  await durchscrollen(page);
  await sleep(1700);
  const zahlen = await page.evaluate(() => ({
    werte: [...document.querySelectorAll(".marker")].map((e) => e.textContent).join(" "),
    torte: getComputedStyle(document.querySelector(".torte")).getPropertyValue("--anteil").trim(),
    balken: [...document.querySelectorAll(".balken")].filter((e) => getComputedStyle(e).transform !== "matrix(1, 0, 0, 1, 0, 0)" && getComputedStyle(e).transform !== "none").length,
    punkte: [...document.querySelectorAll('.punktfeld i[data-an="true"]')].filter((e) => getComputedStyle(e).backgroundColor === "rgb(27, 10, 2)").length,
  }));
  ok("Kennzahlen: Zahlen hochgezählt", zahlen.werte === "92% 8x 50% 50% >2x", zahlen.werte);
  ok("Kennzahlen: 92 Punkte, Balken und Torte aufgebaut", zahlen.punkte === 92 && zahlen.balken === 0 && zahlen.torte === "50", JSON.stringify(zahlen));

  // ---- Work ----
  await page.goto(URL + "/work/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Interview", exact: true }).click();
  await sleep(500);
  const gefiltert = await page.evaluate(() => [...document.querySelectorAll(".filter-ziel")].map((f) => `${f.querySelector(".titel").textContent}:${f.dataset.aus}`).join(" "));
  ok("Filter „Interview“ hebt nur das passende Video hervor", gefiltert === "Neobank:true Supplements:true AI learning platform:false", gefiltert);
  await page.getByRole("button", { name: "All", exact: true }).click();
  ok("Filter „All“ zeigt wieder alle", (await page.locator('.filter-ziel[data-aus="true"]').count()) === 0);
  ok("Format steht an jedem Video", (await page.locator(".filter-ziel .bg-butter").count()) === 4);

  // ---- About, Contact ----
  await page.goto(URL + "/about/", { waitUntil: "networkidle" });
  ok("About: drei Leistungen mit Anfrage-Knopf", (await page.getByRole("link", { name: "Request", exact: true }).count()) === 3);
  await page.goto(URL + "/contact/", { waitUntil: "networkidle" });
  const erste = page.getByRole("button", { name: "What can I request?" });
  const zweite = page.getByRole("button", { name: "Where are you based?" });
  ok("FAQ: erste Frage ist offen", (await erste.getAttribute("aria-expanded")) === "true");
  await zweite.click();
  await sleep(400);
  ok("FAQ: Klick öffnet die Frage und schliesst die andere", (await zweite.getAttribute("aria-expanded")) === "true" && (await erste.getAttribute("aria-expanded")) === "false" && (await page.getByText("Zurich and Southern Germany. Available worldwide.").isVisible()));
  ok("Keine Fehler in der Konsole", fehlerKonsole.length === 0, fehlerKonsole.slice(0, 2).join(" | "));
  await ctx.close();
}

for (const [titel, optionen] of [["ohne JavaScript", { javaScriptEnabled: false }], ["prefers-reduced-motion", { reducedMotion: "reduce" }]]) {
  console.log(`\n=== ${titel} ===`);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...optionen });
  const page = await ctx.newPage();
  for (const s of ["/", "/why-ugc/"]) {
    await page.goto(URL + s, { waitUntil: "load" });
    await sleep(500);
    const r = await page.evaluate(() => {
      const unsichtbar = [...document.querySelectorAll(".aufbau, .herz, .punktfeld i[data-an='true'], #orte-raster > *")].filter((e) => { const c = getComputedStyle(e); return c.opacity === "0" || (e.matches("#orte-raster > *") && c.transform !== "none") || (e.matches(".punktfeld i") && c.backgroundColor !== "rgb(27, 10, 2)"); }).length;
      const linien = [...document.querySelectorAll(".zeichnen path")].filter((e) => !["0px", "0", "none"].includes(getComputedStyle(e).strokeDashoffset)).length;
      const balken = [...document.querySelectorAll(".balken")].filter((e) => getComputedStyle(e).transform.startsWith("matrix(1, 0, 0, 0")).length;
      return { unsichtbar, linien, balken };
    });
    ok(`${s} alles sichtbar`, r.unsichtbar === 0 && r.linien === 0 && r.balken === 0, JSON.stringify(r));
  }
  await ctx.close();
}
await browser.close();
console.log(fehler ? `\n${fehler} Prüfung(en) fehlgeschlagen` : "\nAlle Prüfungen bestanden");
process.exit(fehler ? 1 : 0);
