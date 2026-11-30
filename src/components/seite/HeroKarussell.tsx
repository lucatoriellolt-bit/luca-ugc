"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import { inhalte, videoLabel } from "@/lib/inhalte";
import { texte, type Sprache } from "@/lib/texte";
import { pfad } from "@/lib/pfad";
import { Bild } from "@/components/handy/Bild";
import { HandyRahmen, PlaySymbol } from "@/components/handy/HandyRahmen";
import { useHandyVideo } from "@/components/handy/useHandyVideo";

// Breiter Pinselschwung (public/grafik/schwung-breit.svg), inline, damit er ohne eigene Anfrage sofort da ist.
const SCHWUNG =
  "M81.1 576.5C91.4 571.8 95.0 566.1 102.2 560.8C109.3 555.6 116.6 550.3 124.0 545.1C131.4 540.0 138.8 535.0 146.4 530.0C154.0 524.9 161.7 520.0 169.4 514.9C177.1 509.8 184.9 504.8 192.6 499.4C200.3 494.0 208.0 488.5 215.7 482.7C223.4 476.9 231.1 470.9 238.9 464.8C246.7 458.7 254.5 452.3 262.6 446.0C270.7 439.7 279.0 433.4 287.6 427.0C296.1 420.6 305.0 414.3 313.9 407.5C322.8 400.7 331.9 393.9 340.8 386.4C349.8 378.9 358.6 370.9 367.6 362.5C376.6 354.1 385.4 345.0 394.9 336.2C404.4 327.4 414.0 318.3 424.6 309.6C435.1 300.9 446.4 292.7 458.0 284.1C469.5 275.4 481.7 267.1 493.8 257.7C505.8 248.3 517.7 238.2 530.0 227.8C542.4 217.4 554.7 206.2 567.8 195.2C580.8 184.2 594.7 173.5 608.6 161.8C622.5 150.1 640.1 137.1 651.2 125.1C662.3 113.2 671.3 103.1 675.2 90.2C679.1 77.4 678.9 60.7 674.6 48.1C670.3 35.4 660.3 22.0 649.4 14.3C638.5 6.6 622.4 1.5 609.1 1.8C595.8 2.0 583.9 8.1 569.5 15.8C555.2 23.5 538.1 37.5 523.0 47.9C507.8 58.3 493.3 68.8 478.8 78.4C464.2 88.0 449.4 96.5 435.6 105.4C421.7 114.3 408.1 122.9 395.4 132.0C382.8 141.0 371.1 150.6 359.5 159.7C347.9 168.8 337.0 178.0 326.0 186.5C315.0 195.1 304.1 203.1 293.6 211.0C283.1 218.9 272.6 226.3 262.8 234.1C253.0 241.8 243.7 249.6 234.8 257.4C225.9 265.2 217.7 273.3 209.5 281.0C201.3 288.8 193.6 296.6 185.7 303.9C177.9 311.3 170.3 318.3 162.6 325.1C154.9 331.8 147.3 338.2 139.8 344.4C132.3 350.7 124.9 356.7 117.7 362.7C110.5 368.8 103.5 374.7 96.8 380.7C90.0 386.7 83.5 392.7 77.0 398.7C70.6 404.6 64.4 410.6 58.1 416.4C51.8 422.2 45.6 428.0 39.2 433.5C32.9 439.0 26.6 444.2 20.0 449.4C13.5 454.6 7.4 456.5 -0.2 464.7C-7.8 472.9 -21.5 485.8 -25.7 498.6C-30.0 511.4 -29.9 528.5 -25.8 541.4C-21.6 554.2 -11.6 568.0 -0.6 575.9C10.3 583.9 26.4 589.0 40.0 589.1C53.6 589.2 70.7 581.3 81.1 576.5Z";

const PLAETZE = ["mitte", "rechts", "links"] as const;
const ANZAHL = 3;

// Choreografie eines Wechsels (ms). Das Handy, das die Mitte verlässt, startet sofort und liegt
// zunächst oben. Das neue Handy folgt 90 ms später. Nach 100 ms haben beide den grössten Abstand zueinander:
// genau dann wechselt die Reihenfolge, deshalb springt nie ein Handy sichtbar durch ein anderes.
const NACHLAUF = 90;
const TAUSCH = 100;

export function HeroKarussell({ sprache = "en" }: { sprache?: Sprache }) {
  const { heroVideos } = inhalte(sprache);
  const t = texte[sprache].video;
  const [aktiv, setAktiv] = useState(1);
  const [vorn, setVorn] = useState(1);
  const [zweiter, setZweiter] = useState(-1);
  const [nachzuegler, setNachzuegler] = useState(-1);
  const [takt, setTakt] = useState<"a" | "b">("a");

  const aktuelles = heroVideos[aktiv];
  const { videoProps, spielt, umschalten, zuruecksetzen } = useHandyVideo(`hero-${aktuelles.id}`, pfad(aktuelles.video));

  const knoepfe = useRef<(HTMLButtonElement | null)[]>([]);
  const tauschTimer = useRef<number | null>(null);
  const zeiger = useRef<{ x: number; y: number; id: number } | null>(null);
  const klickSperre = useRef(false);

  const wechseln = useCallback(
    (ziel: number, fokus = false) => {
      if (ziel === aktiv) return;
      zuruecksetzen(); // laufendes Video pausieren und zurücksetzen, Text blendet aus
      const bisher = aktiv;
      setVorn(bisher);
      setZweiter(ziel);
      setNachzuegler(ziel);
      setAktiv(ziel);
      setTakt((t) => (t === "a" ? "b" : "a"));
      if (tauschTimer.current) window.clearTimeout(tauschTimer.current);
      tauschTimer.current = window.setTimeout(() => {
        setVorn(ziel);
        setZweiter(bisher);
      }, TAUSCH);
      if (fokus) knoepfe.current[ziel]?.focus({ preventScroll: true });
    },
    [aktiv, zuruecksetzen],
  );

  useEffect(
    () => () => {
      if (tauschTimer.current) window.clearTimeout(tauschTimer.current);
    },
    [],
  );

  const weiter = useCallback((fokus = false) => wechseln((aktiv + 1) % ANZAHL, fokus), [aktiv, wechseln]);
  const zurueck = useCallback((fokus = false) => wechseln((aktiv + ANZAHL - 1) % ANZAHL, fokus), [aktiv, wechseln]);

  return (
    <div className="flex w-full flex-col items-center gap-[14px]">
      <div
        className="karussell"
        data-takt={takt}
        data-spielt={spielt}
        role="group"
        aria-roledescription="carousel"
        aria-label={t.karussell}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            weiter(true);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            zurueck(true);
          }
        }}
        onPointerDown={(e) => {
          zeiger.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
        }}
        onPointerUp={(e) => {
          const start = zeiger.current;
          zeiger.current = null;
          if (!start || start.id !== e.pointerId) return;
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            // Wischen: nach links holt das rechte Handy in die Mitte
            klickSperre.current = true;
            window.setTimeout(() => (klickSperre.current = false), 60);
            if (dx < 0) weiter();
            else zurueck();
          }
        }}
        onPointerCancel={() => {
          zeiger.current = null;
        }}
      >
        {/* Buttergelber Schwung und zwei Bögen, hinter den Handys */}
        <svg
          aria-hidden="true"
          viewBox="-28 -1 706 593"
          preserveAspectRatio="none"
          fill="#FBF7BA"
          className="hero-schwung pointer-events-none absolute"
          style={{ left: "-13.07%", top: "-3.17%", width: "127.96%", height: "102.37%" }}
        >
          <path d={SCHWUNG} />
        </svg>
        <img
          src={pfad("/grafik/leana-schwung-2.svg")}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute max-w-none"
          style={{ left: "-4%", top: "6%", width: "17%", transform: "rotate(-14deg)" }}
        />
        <img
          src={pfad("/grafik/leana-bogen-3.svg")}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute max-w-none"
          style={{ right: "-5%", bottom: "0%", width: "15%" }}
        />

        {heroVideos.map((video, i) => {
          const platz = PLAETZE[(i - aktiv + ANZAHL) % ANZAHL];
          const istAktiv = i === aktiv;
          return (
            <div
              key={video.id}
              className="karussell-platz"
              data-platz={platz}
              style={{
                zIndex: i === vorn ? 3 : i === zweiter ? 2 : 1,
                transitionDelay: i === nachzuegler ? `${NACHLAUF}ms` : "0ms",
              }}
            >
              <button
                type="button"
                ref={(el) => {
                  knoepfe.current[i] = el;
                }}
                className="handy-knopf"
                aria-label={istAktiv ? videoLabel(sprache, spielt ? "pause" : "play", video.name) : videoLabel(sprache, "nachVorn", video.name)}
                data-zeiger={istAktiv ? (spielt ? "pause" : "play") : "view"}
                onClick={() => {
                  if (klickSperre.current) return;
                  if (istAktiv) umschalten();
                  else wechseln(i);
                }}
              >
                <HandyRahmen>
                  <Bild
                    basis={video.poster}
                    breiten={[400, 540, 720]}
                    breite={720}
                    hoehe={1280}
                    sizes="(max-width: 760px) 44vw, 334px"
                    alt={video.alt}
                    sofort
                    wichtig={i === 1}
                  />
                  {/* Nur das mittlere Handy hat ein Video-Element; geladen wird es erst beim Tap. */}
                  {istAktiv ? <video {...videoProps} aria-label={video.name} /> : null}
                  <PlaySymbol sichtbar={istAktiv && !spielt} />
                </HandyRahmen>
              </button>
            </div>
          );
        })}
      </div>

      {/* Unter den Handys steht zunächst nichts. Erst während der Wiedergabe blendet der Text ein. */}
      <div
        aria-live="polite"
        aria-hidden={!spielt}
        className="karussell-text flex min-h-[58px] flex-col items-center gap-1 text-center"
        style={{ opacity: spielt ? 1 : 0, transform: `translateY(${spielt ? 0 : 10}px)` }}
      >
        <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="titel text-[20px]">{aktuelles.name}</span>
          <span className="rounded-full border-[1.5px] border-espresso px-[10px] py-[1px] text-[12px]">{t.specAd}</span>
        </span>
        <span className="text-[13px]">{aktuelles.zeile}</span>
      </div>
    </div>
  );
}
