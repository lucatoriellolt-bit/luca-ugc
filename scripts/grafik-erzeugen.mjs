// Erzeugt Lucas eigene Pinsel-Grafiken als SVG (public/grafik/).
// Eigene Zeichnungen: Mittellinien aus der Design-Vorlage, daraus ein Pinselstrich mit
// leicht unregelmässiger Breite und runden Enden. Keine Canva-Elemente.
// Aufruf: node scripts/grafik-erzeugen.mjs
import fs from "node:fs/promises";
import path from "node:path";

// Zielordner: public/grafik, zum Vergleichen auch ein anderer Ordner als erstes Argument.
const OUT = path.resolve(process.argv[2] ?? path.join(import.meta.dirname, "../public/grafik"));
// Farben (seit 2026-12-01; der vorige Stil mit Butter und Espresso steht im Git-Tag stil-original).
// Jede Datei hat einen festen Einsatzort, deshalb trägt sie die Farbe, die dort passt.
const BUTTER = "#F1C436"; // Akzent: Pinselbündel, Wellen
const FORM_AUF_BLAU = "#DDD4C4"; // breiter Schwung im Kopf von Work (blauer Abschnitt)
const LINIE = "#5C88CD"; // Pfeile auf der Grundfläche
const LINIE_AUF_BLAU = "#131D36"; // Pfeil im blauen Band der Startseite

function zufall(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Kubische Bézier-Segmente abtasten: segs = [[p0, c1, c2, p1], ...]
function abtasten(segs, proSegment = 40) {
  const pts = [];
  segs.forEach(([p0, c1, c2, p1], si) => {
    for (let i = si === 0 ? 0 : 1; i <= proSegment; i++) {
      const u = i / proSegment;
      const m = 1 - u;
      pts.push([
        m * m * m * p0[0] + 3 * m * m * u * c1[0] + 3 * m * u * u * c2[0] + u * u * u * p1[0],
        m * m * m * p0[1] + 3 * m * m * u * c1[1] + 3 * m * u * u * c2[1] + u * u * u * p1[1],
      ]);
    }
  });
  // nach Bogenlänge parametrisieren
  let len = 0;
  const t = [0];
  for (let i = 1; i < pts.length; i++) {
    len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    t.push(len);
  }
  return pts.map((p, i) => ({ p, t: t[i] / len }));
}

const linie = (a, b) => [[a, [a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3], [a[0] + ((b[0] - a[0]) * 2) / 3, a[1] + ((b[1] - a[1]) * 2) / 3], b]];

// Geschlossene, weiche Kurve durch Punkte (Catmull-Rom nach Bézier)
function weich(pts) {
  const n = pts.length;
  const f = (v) => v.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + "Z";
}

// Pinselstrich: Mittellinie + Breitenfunktion -> Umrisspfad
function pinsel(segs, breite, { seed = 1, unruhe = 0.05, schritt = 3 } = {}) {
  const rnd = zufall(seed);
  const ph = [rnd(), rnd(), rnd(), rnd()].map((v) => v * Math.PI * 2);
  const fr = [1.1 + rnd() * 1.1, 2.6 + rnd() * 2.2, 1.0 + rnd() * 1.3, 2.4 + rnd() * 2.4];
  const nL = (t) => unruhe * (0.6 * Math.sin(Math.PI * 2 * fr[0] * t + ph[0]) + 0.4 * Math.sin(Math.PI * 2 * fr[1] * t + ph[1]));
  const nR = (t) => unruhe * (0.6 * Math.sin(Math.PI * 2 * fr[2] * t + ph[2]) + 0.4 * Math.sin(Math.PI * 2 * fr[3] * t + ph[3]));
  const all = abtasten(segs);
  const s = all.filter((_, i) => i % schritt === 0 || i === all.length - 1);
  const L = [];
  const R = [];
  s.forEach(({ p, t }, i) => {
    const a = s[Math.max(0, i - 1)].p;
    const b = s[Math.min(s.length - 1, i + 1)].p;
    const tl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / tl;
    const ny = (b[0] - a[0]) / tl;
    const h = breite(t) / 2;
    L.push([p[0] + nx * h * (1 + nL(t)), p[1] + ny * h * (1 + nL(t))]);
    R.push([p[0] - nx * h * (1 + nR(t)), p[1] - ny * h * (1 + nR(t))]);
  });
  // Runde Kappe: Halbkreis von der einen Seite zur anderen, immer nach aussen gewölbt
  const kappe = (mitte, von, nach, aussen) => {
    const r = (Math.hypot(von[0] - mitte[0], von[1] - mitte[1]) + Math.hypot(nach[0] - mitte[0], nach[1] - mitte[1])) / 2;
    const a0 = Math.atan2(von[1] - mitte[1], von[0] - mitte[0]);
    const dreh = Math.cos(a0 + Math.PI / 2) * aussen[0] + Math.sin(a0 + Math.PI / 2) * aussen[1] > 0 ? 1 : -1;
    return [0.2, 0.4, 0.6, 0.8].map((k) => [mitte[0] + Math.cos(a0 + dreh * Math.PI * k) * r, mitte[1] + Math.sin(a0 + dreh * Math.PI * k) * r]);
  };
  const richtung = (a, b) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  };
  const ende = s[s.length - 1].p;
  const start = s[0].p;
  const Rr = [...R].reverse();
  const pts = [
    ...L,
    ...kappe(ende, L[L.length - 1], Rr[0], richtung(s[s.length - 2].p, ende)),
    ...Rr,
    ...kappe(start, Rr[Rr.length - 1], L[0], richtung(s[1].p, start)),
  ];
  return { d: weich(pts), pts };
}

function rahmen(listen, rand = 2) {
  const xs = listen.flatMap((l) => l.pts.map((p) => p[0]));
  const ys = listen.flatMap((l) => l.pts.map((p) => p[1]));
  const x = Math.floor(Math.min(...xs) - rand);
  const y = Math.floor(Math.min(...ys) - rand);
  return { x, y, w: Math.ceil(Math.max(...xs) + rand) - x, h: Math.ceil(Math.max(...ys) + rand) - y };
}

async function svg(name, striche, farbe, viewBox) {
  const vb = viewBox ?? rahmen(striche);
  const inhalt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" fill="${farbe}">${striche.map((s) => `<path d="${s.d}"/>`).join("")}</svg>\n`;
  await fs.writeFile(path.join(OUT, name), inhalt);
  console.log(name.padEnd(26), `viewBox ${vb.x} ${vb.y} ${vb.w} ${vb.h}`, `${(inhalt.length / 1024).toFixed(1)} KB`);
  return vb;
}

const bogen = (a, b, c) => (t) => a + (b - a) * Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 0.8 * 1 + (c - a) * t * 0; // Bauch in der Mitte
const spitz = (a, b) => (t) => a + (b - a) * t;

await fs.mkdir(OUT, { recursive: true });

// 1. Breiter Schwung hinter dem Karussell (Design: 640 x 614, Linie 150 breit)
{
  const s = pinsel([[[40, 520], [180, 420], [300, 300], [610, 70]]], (t) => 128 + 34 * Math.sin(Math.PI * (0.12 + 0.8 * t)), { seed: 11, unruhe: 0.045, schritt: 2 });
  const vb = await svg("schwung-breit.svg", [s], FORM_AUF_BLAU);
  // Platzierung relativ zur Bühne (Design: left -8%, top -3%, width 116%, height 106%)
  const pos = { left: -8 + (vb.x / 640) * 116, top: -3 + (vb.y / 614) * 106, width: (vb.w / 640) * 116, height: (vb.h / 614) * 106 };
  console.log("  -> Bühne:", Object.entries(pos).map(([k, v]) => `${k} ${v.toFixed(2)}%`).join(", "));
}

// 2. Strich-Bündel (Design: 120 x 130, vier Striche, 15 breit), zum Zentrum hin schmaler
await svg(
  "strich-buendel.svg",
  [
    pinsel([[[20, 12], [22, 26], [28, 40], [34, 52]]], spitz(16, 9), { seed: 21, unruhe: 0.07 }),
    pinsel([[[70, 30], [66, 44], [58, 58], [50, 70]]], spitz(16, 9), { seed: 22, unruhe: 0.07 }),
    pinsel([[[104, 74], [90, 78], [76, 86], [62, 92]]], spitz(16, 9), { seed: 23, unruhe: 0.07 }),
    pinsel([[[96, 116], [84, 117], [70, 116], [58, 114]]], spitz(15, 9), { seed: 24, unruhe: 0.07 }),
  ],
  BUTTER,
  { x: 0, y: 0, w: 120, h: 130 },
);

// 3. Pfeile (Espresso), feiner Strich mit leichtem An- und Abschwellen
const pfeil = (koerper, kopfA, spitze, kopfB, st, seed) => [
  pinsel(koerper, (t) => st * (0.7 + 0.45 * Math.sin(Math.PI * (0.15 + 0.7 * t))), { seed, unruhe: 0.09, schritt: 2 }),
  pinsel(linie(kopfA, spitze), spitz(st * 0.75, st * 1.05), { seed: seed + 1, unruhe: 0.08, schritt: 4 }),
  pinsel(linie(spitze, kopfB), spitz(st * 1.05, st * 0.7), { seed: seed + 2, unruhe: 0.08, schritt: 4 }),
];
// Hero „tap a phone“ (Design: 92 x 40)
await svg("pfeil-rechts.svg", pfeil([[[3, 30], [26, 8], [54, 4], [86, 14]]], [74, 4], [87, 14], [72, 23], 2.6, 31), LINIE, { x: 0, y: 0, w: 92, h: 40 });
// Lavendel-Band (Design: 92 x 34)
await svg("pfeil-rechts-flach.svg", pfeil([[[3, 26], [26, 6], [54, 4], [86, 14]]], [74, 5], [87, 14], [72, 22], 2.6, 41), LINIE_AUF_BLAU, { x: 0, y: 0, w: 92, h: 34 });
// „That’s me“ (Design: 74 x 70)
await svg("pfeil-schwung.svg", pfeil([[[10, 4], [4, 30], [22, 52], [62, 58]]], [48, 46], [63, 58], [46, 66], 2.8, 51), LINIE, { x: 0, y: 0, w: 74, h: 70 });
// Work-Seite „your product here“ (Design: 60 x 64)
await svg("pfeil-runter.svg", pfeil([[[30, 4], [22, 22], [26, 40], [30, 58]]], [18, 46], [30, 59], [42, 45], 2.8, 61), LINIE, { x: 0, y: 0, w: 60, h: 64 });

// 4. Wellenlinie (Design: 420 x 200, Linien 9 breit)
await svg(
  "wellen.svg",
  [
    pinsel(
      [
        [[10, 150], [60, 40], [140, 40], [150, 110]],
        [[150, 110], [158, 170], [230, 170], [250, 100]],
        [[250, 100], [268, 40], [340, 30], [410, 90]],
      ],
      (t) => 9 + 1.6 * Math.sin(Math.PI * 3 * t),
      { seed: 71, unruhe: 0.06, schritt: 2 },
    ),
    pinsel([[[60, 180], [120, 120], [200, 190], [280, 150]]], (t) => 8.5 + 1.4 * Math.sin(Math.PI * 2 * t), { seed: 72, unruhe: 0.06, schritt: 2 }),
  ],
  BUTTER,
  { x: 0, y: 0, w: 420, h: 200 },
);

void bogen;
