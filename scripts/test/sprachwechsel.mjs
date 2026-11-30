// Prüft den Sprachumschalter und dass WhatsApp einen neuen Tab öffnet.
// Aufruf: node scripts/test/sprachwechsel.mjs [http://localhost:3210]  (auch gegen den Export: https://localhost:4174/luca-ugc)
import { chromium } from "playwright-core";
const URL = (process.argv[2] ?? "http://localhost:3210").replace(/\/$/, "");
let fehler = 0;
const ok = (n, b, i = "") => { if (!b) fehler++; console.log(`${b ? "  ok  " : "FEHLER"} ${n}${i ? "  (" + i + ")" : ""}`); };
const browser = await chromium.launch({ channel: "chrome", headless: true });
for (const [name, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobil", { width: 390, height: 844 }]]) {
  console.log(`=== ${name} ===`);
  const ctx = await browser.newContext({ viewport, ignoreHTTPSErrors: true });
  const page = await ctx.newPage();
  const konsole = [];
  page.on("console", (m) => m.type() === "error" && konsole.push(m.text().slice(0, 160)));
  page.on("pageerror", (e) => konsole.push(String(e).slice(0, 160)));
  await page.goto(URL + "/work/", { waitUntil: "networkidle" });
  const lage = async () => page.evaluate(() => ({ lang: document.documentElement.lang, h1: document.querySelector("h1")?.innerText.replace(/\s+/g, " "), pfad: location.pathname, nav: document.querySelector("nav")?.getAttribute("aria-label") }));
  let l = await lage();
  ok("Start auf Englisch", l.lang === "en" && l.h1.toLowerCase() === "my work", JSON.stringify(l));
  const knopf = page.getByRole("button", { name: /Language: English/ });
  ok("Umschalter steht in der Leiste neben Contact", await knopf.isVisible());
  await knopf.click();
  await page.getByRole("link", { name: "Deutsch" }).click();
  await page.waitForURL("**/de/work/");
  await page.waitForTimeout(600);
  l = await lage();
  ok("Wechsel auf Deutsch: gleiche Seite, alles deutsch", l.lang === "de" && l.h1.toLowerCase() === "meine arbeiten" && l.nav === "Hauptnavigation", JSON.stringify(l));
  // innerhalb der deutschen Fassung bleiben
  await page.getByRole("navigation", { name: "Hauptnavigation" }).getByRole("link", { name: "Über mich", exact: true }).click();
  await page.waitForURL("**/de/about/");
  await page.waitForTimeout(400);
  l = await lage();
  ok("Navigation bleibt in der deutschen Fassung", l.lang === "de" && l.h1.toLowerCase() === "über mich", JSON.stringify(l));
  await page.getByRole("button", { name: /Sprache: Deutsch/ }).click();
  await page.keyboard.press("Escape");
  ok("Escape schliesst die Auswahl", (await page.getByRole("link", { name: "English" }).count()) === 0);
  await page.getByRole("button", { name: /Sprache: Deutsch/ }).click();
  await page.getByRole("link", { name: "English" }).click();
  await page.waitForURL((u) => u.pathname.endsWith("/about/") && !u.pathname.includes("/de/"));
  await page.waitForTimeout(600);
  l = await lage();
  ok("Zurück auf Englisch: gleiche Seite", l.lang === "en" && l.h1.toLowerCase() === "about me", JSON.stringify(l));
  // direkt geladene deutsche Seite
  await page.goto(URL + "/de/contact/", { waitUntil: "networkidle" });
  l = await lage();
  ok("Deutsche Seite direkt geladen", l.lang === "de" && l.h1.toLowerCase() === "lass uns zusammenarbeiten", JSON.stringify(l));
  // WhatsApp öffnet einen neuen Tab, die Website bleibt offen
  await ctx.route(/wa\.me|whatsapp\.com/, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<title>WhatsApp</title>" }));
  const [neu] = await Promise.all([ctx.waitForEvent("page"), page.locator("#contact").getByRole("link", { name: "WhatsApp", exact: true }).first().click()]);
  await neu.waitForLoadState().catch(() => {});
  ok("WhatsApp öffnet einen neuen Tab", /wa\.me|whatsapp/.test(neu.url()), neu.url());
  ok("Die Website bleibt im ersten Tab offen", page.url().endsWith("/de/contact/") && ctx.pages().length === 2, `${page.url()} · ${ctx.pages().length} Tabs`);
  ok("Keine Fehler in der Konsole", konsole.length === 0, konsole.slice(0, 2).join(" | "));
  await ctx.close();
}
await browser.close();
console.log(fehler ? `\n${fehler} Problem(e)` : "\nSprachwechsel in Ordnung");
process.exit(fehler ? 1 : 0);
