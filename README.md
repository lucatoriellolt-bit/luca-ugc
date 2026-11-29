# ugc by Luca Toriello

Die persönliche Website von Luca Toriello, UGC Creator in Zürich und Süddeutschland. Statischer Next.js-Export für GitHub Pages.

## Seiten

Startseite, Work, References (Matcha Land), Why UGC?, About, Contact, Impressum, Datenschutz.

## Entwickeln

```bash
npm install
npm run dev
```

Voraussetzung: Node.js 24 oder neuer.

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver |
| `npm run check` | Lint, Typen, Build und Prüfung des Exports |
| `node scripts/test/karussell.mjs` | Hero-Karussell im Browser prüfen (Dev-Server auf Port 3210) |
| `node scripts/test/seiten.mjs` | alle Seiten in Desktop- und Handybreite prüfen |
| `node scripts/test/lighthouse.mjs` | Lighthouse messen (vorher `node scripts/vorschau-export.mjs /luca-ugc 4174 h2`) |

## Einstellungen

| Variable | Bedeutung |
|---|---|
| `NEXT_PUBLIC_BASE_PATH` | Unterpfad bei GitHub Pages, z. B. `/luca-ugc`. Für eine eigene Domain leer lassen. |
| `NEXT_PUBLIC_SITE_URL` | Öffentliche Adresse der Seite, für Metadaten und Sitemap. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Zugangsschlüssel von web3forms.com für das Kontaktformular. |

Lokal in `.env.local`, auf GitHub als Repository-Variable `WEB3FORMS_KEY`.

## Veröffentlichen

Der Workflow `.github/workflows/pages.yml` baut und veröffentlicht bei jedem Push auf `main`. Im Repository unter Settings > Pages als Quelle „GitHub Actions“ wählen.

## Gestaltung

Farben, Schriften, Radien, Schatten und Abstände stehen als Tokens in `src/app/globals.css`.

## Rechte

Texte, Fotos, Videos und Grafiken: © Luca Toriello, alle Rechte vorbehalten.
Schriften in `src/fonts`: SIL Open Font License, Lizenztexte liegen daneben.
Das technische Grundgerüst stammt aus dem Template „ai-website-cloner-template“ (MIT, siehe `LIZENZ-TEMPLATE.txt`).
