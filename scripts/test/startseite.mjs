// Prüft die übrigen Handys und das Kontaktformular der Startseite.
// Aufruf: node scripts/test/startseite.mjs [http://localhost:3210]
import { chromium } from "playwright-core";
const URL = process.argv[2] ?? "http://localhost:3210";
let fehler = 0;
const ok = (n, b, i = "") => { if (!b) fehler++; console.log(`${b ? "  ok  " : "FEHLER"} ${n}${i ? "  (" + i + ")" : ""}`); };
const browser = await chromium.launch({ channel: "chrome", headless: true });
for (const [name, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobil", { width: 390, height: 844 }]]) {
  console.log(`\n=== ${name} ===`);
  const page = await browser.newPage({ viewport });
  const mp4 = [];
  page.on("request", (r) => r.url().endsWith(".mp4") && mp4.push(r.url().split("/").pop()));
  await page.goto(URL, { waitUntil: "networkidle" });
  const spielt = (sel) => page.evaluate((s) => { const v = document.querySelector(s + " video"); return !!v && !v.paused && v.currentTime > 0.2 && !v.muted; }, sel);
  ok("Beim Laden wird kein Video angefragt", mp4.length === 0);
  const matcha = page.getByRole("button", { name: "Play the Matcha Land video" });
  await matcha.scrollIntoViewIfNeeded();
  await matcha.click();
  await page.waitForTimeout(1500);
  ok("Matcha Land spielt im Handy, mit Ton", await spielt("#matcha"));
  ok("Beschriftung wechselt auf Pause", (await page.getByRole("button", { name: "Pause the Matcha Land video" }).count()) === 1);
  const neo = page.locator("#work").getByRole("button", { name: "Play the Neobank video" });
  await neo.scrollIntoViewIfNeeded();
  await neo.click();
  await page.waitForTimeout(1500);
  ok("Neobank (This could be your next ad) spielt", await spielt("#work figure:nth-of-type(1)"));
  ok("Das vorherige Video pausiert automatisch", !(await spielt("#matcha")));
  await page.locator("#work").getByRole("button", { name: "Pause the Neobank video" }).click();
  await page.waitForTimeout(400);
  ok("Erneuter Tap pausiert", !(await spielt("#work figure:nth-of-type(1)")));
  ok("Geladen wurden nur die angetippten Videos", [...new Set(mp4)].sort().join() === "matcha-land.mp4,neobank.mp4", [...new Set(mp4)].join());

  // Formular
  const form = page.locator("#contact form");
  await form.scrollIntoViewIfNeeded();
  await form.getByRole("button", { name: "Send request" }).click();
  ok("Leeres Formular wird nicht gesendet (Pflichtfelder)", await form.evaluate((f) => !f.checkValidity()));
  await form.getByLabel("Name").fill("Test Person");
  await form.getByLabel("E-mail").fill("test@example.com");
  await form.getByLabel("Message").fill("Hello");
  await form.getByRole("button", { name: "Send request" }).click();
  ok("Ohne Datenschutz-Häkchen wird nicht gesendet", await form.evaluate((f) => !f.checkValidity()));
  await form.getByRole("checkbox", { name: /I agree/ }).check();
  // Der Formular-Dienst wird im Test nie wirklich angesprochen: die Antwort wird simuliert.
  let gesendet = null;
  let antwortErfolg = false;
  await page.route("**/api.web3forms.com/**", async (route) => {
    gesendet = route.request().postData() ?? "";
    await route.fulfill({ status: antwortErfolg ? 200 : 500, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ success: antwortErfolg }) });
  });
  await form.getByRole("button", { name: "Send request" }).click();
  await page.waitForTimeout(700);
  const alarm = await page.locator('#contact [role="alert"]').innerText().catch(() => "");
  ok("Dienst antwortet mit Fehler: Fehlermeldung im Seitendesign mit E-Mail und WhatsApp", alarm.includes("didn’t go through") && alarm.includes("WhatsApp"), alarm.replace(/\s+/g, " ").slice(0, 80));
  ok("Gesendet werden Name, E-Mail, Marke, Art, Nachricht und der Schlüssel, aber weder Honeypot noch Häkchen", !!gesendet && ["name=\"name\"", "name=\"email\"", "name=\"brand\"", "name=\"type\"", "name=\"message\"", "name=\"access_key\""].every((f) => gesendet.includes(f)) && !gesendet.includes("botcheck") && !gesendet.includes("privacy"));
  antwortErfolg = true;
  await form.getByRole("button", { name: "Send request" }).click();
  await page.waitForTimeout(700);
  const dank = await page.locator('#contact [role="status"]').innerText().catch(() => "");
  ok("Dienst antwortet mit Erfolg: Dankesmeldung im Seitendesign", dank.includes("Thank you") && dank.includes("on its way"), dank.replace(/\s+/g, " ").slice(0, 60));
  await page.getByRole("button", { name: "Send another" }).click();
  ok("Honeypot-Feld ist für Menschen unsichtbar", await page.evaluate(() => { const r = document.querySelector('input[name="botcheck"]').getBoundingClientRect(); return r.right < 0; }));
  ok("Schwebender WhatsApp-Knopf nur auf dem Handy", (await page.getByRole("link", { name: "Chat with Luca on WhatsApp" }).isVisible()) === (name === "mobil"));
  ok("Kein horizontales Scrollen", await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.close();
}
await browser.close();
console.log(fehler ? `\n${fehler} Prüfung(en) fehlgeschlagen` : "\nAlle Prüfungen bestanden");
process.exit(fehler ? 1 : 0);
