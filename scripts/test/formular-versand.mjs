// Schickt EINE echte Testnachricht über das Kontaktformular (landet in Lucas Postfach).
// Nur bewusst von Hand ausführen. Aufruf: node scripts/test/formular-versand.mjs [http://localhost:3210]
import { chromium } from "playwright-core";
const URL = (process.argv[2] ?? "http://localhost:3210").replace(/\/$/, "");
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const antworten = [];
page.on("response", async (r) => {
  if (r.url().includes("api.web3forms.com")) antworten.push(`${r.status()} ${(await r.text().catch(() => "")).slice(0, 200)}`);
});
page.on("request", (r) => r.url().includes("web3forms") && antworten.push(`Anfrage ${r.method()}`));
page.on("requestfailed", (r) => r.url().includes("web3forms") && antworten.push(`Anfrage fehlgeschlagen: ${r.failure()?.errorText}`));
page.on("console", (m) => m.type() === "error" && antworten.push(`Konsole: ${m.text().slice(0, 160)}`));
await page.goto(`${URL}/contact/`, { waitUntil: "networkidle" });
const form = page.locator("#contact form");
await form.getByLabel("Name").fill("Website-Test");
await form.getByLabel("E-mail").fill("test@example.com");
await form.getByLabel("Brand or company").fill("Testlauf");
await form.getByLabel("What do you need?").selectOption("Something else");
await form.getByLabel("Message").fill("Testnachricht vom Einrichten des Kontaktformulars. Kann gelöscht werden.");
await form.getByRole("checkbox", { name: /I agree/ }).check();
await form.getByRole("button", { name: "Send request" }).click();
await page.waitForTimeout(6000);
const erfolg = await page.locator('#contact [role="status"]').innerText().catch(() => "");
const fehler = await page.locator('#contact [role="alert"]').innerText().catch(() => "");
console.log("Antwort des Dienstes:", antworten.join(" | ") || "(keine)");
console.log(erfolg ? "ERFOLG auf der Seite: " + erfolg.replace(/\s+/g, " ") : "FEHLER auf der Seite: " + fehler.replace(/\s+/g, " "));
await page.screenshot({ path: ".cache/shots/formular-test.png" });
await browser.close();
process.exit(erfolg ? 0 : 1);
