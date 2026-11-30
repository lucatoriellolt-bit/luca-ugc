"use client";

import Link from "next/link";
import { Bild } from "@/components/handy/Bild";
import { HandyRahmen } from "@/components/handy/HandyRahmen";
import { useImBild } from "@/components/seite/imBild";
import { KontaktBand } from "@/components/seite/KontaktBand";
import { Kringel } from "@/components/seite/Kringel";
import { Pinselkante } from "@/components/seite/Pinselkante";
import { KiBild } from "@/components/seite/KiBild";
import { Zeichenpfeil } from "@/components/seite/Zeichenpfeil";
import { texte, zu, type Sprache } from "@/lib/texte";

// Unterseite von „Why UGC?“: Warum Luca noch selbst vor der Kamera steht.

const herz = "M16 28 C 2 18, 1 8, 8 4 C 12 2, 15 5, 16 8 C 17 5, 20 2, 24 4 C 31 8, 30 18, 16 28 Z";

/** Zwei Handys im Vergleich: links Luca (wird zu Ende geschaut), rechts die KI-Anzeige (wird weggewischt). */
function Vergleich({ sprache }: { sprache: Sprache }) {
  const t = texte[sprache].ki;
  return (
    <div className="ek-buehne">
      <svg aria-hidden="true" viewBox="0 0 600 520" className="ek-fleck left-[-18%] top-[-6%] h-[112%] w-[136%]" preserveAspectRatio="none">
        <path
          d="M96 250 C 60 120, 190 30, 330 52 C 470 30, 580 130, 548 262 C 590 390, 470 492, 330 470 C 200 500, 70 400, 96 250 Z"
          fill="#FBF7BA"
        />
      </svg>

      <div className="ek-platz" data-art="echt">
        <div className="ek-geraet">
          <HandyRahmen>
            <Bild basis="/images/poster/neobank" breiten={[400, 540, 720]} breite={720} hoehe={1280} sizes="(max-width: 760px) 42vw, 250px" alt={t.altEcht} wichtig />
            {[0, 1, 2].map((n) => (
              <svg key={n} className="ek-herz" viewBox="0 0 32 30" width="30" height="28" aria-hidden="true">
                <path d={herz} fill="#FBF7BA" />
              </svg>
            ))}
            <span className="ek-leiste" aria-hidden="true">
              <i />
            </span>
          </HandyRahmen>
        </div>
        <div className="ek-schild">
          <span className="titel text-[26px] min-[761px]:text-[32px]">
            <Kringel>{t.echt}</Kringel>
          </span>
          <span className="text-[13px] min-[761px]:text-[14px]">{t.echtText}</span>
        </div>
      </div>

      <span className="ek-gegen notiz text-[24px] min-[761px]:text-[30px]" aria-hidden="true">
        vs.
      </span>

      <div className="ek-platz" data-art="ki">
        <div className="ek-geraet">
          <HandyRahmen>
            <span className="ek-grund" aria-hidden="true" />
            <span className="ek-clip">
              <KiBild kennung="ek-buehne" alt={t.altKi} />
              <span className="ek-marke" aria-hidden="true">
                <svg viewBox="0 0 12 12" width="9" height="9">
                  <path d="M6 0 L7.4 4.6 L12 6 L7.4 7.4 L6 12 L4.6 7.4 L0 6 L4.6 4.6 Z" fill="#fff" />
                </svg>
                {t.marke}
              </span>
              {/* Kauderwelsch-Untertitel, wie KI-Bilder ihn oft schreiben */}
              <span className="ek-untertitel" aria-hidden="true">
                <span>{t.kauderwelsch[0]}</span>
                <span>{t.kauderwelsch[1]}</span>
                <b>{t.kauderwelsch[2]}</b>
              </span>
            </span>
            <span className="ek-daumen" aria-hidden="true" />
            <span className="ek-leiste" aria-hidden="true">
              <i />
            </span>
          </HandyRahmen>
        </div>
        <div className="ek-schild">
          <span className="titel text-[26px] min-[761px]:text-[32px]">{t.ki}</span>
          <span className="text-[13px] min-[761px]:text-[14px]">{t.kiText}</span>
        </div>
      </div>
    </div>
  );
}

// Welche Zeile der Übersicht bei KI liegt und welche echt bleibt (Reihenfolge wie in texte.ki.schalter).
const seiten = ["echt", "ki", "ki", "echt", "echt"] as const;

function Gruende({ sprache }: { sprache: Sprache }) {
  const t = texte[sprache].ki;
  const { ref, attrs } = useImBild<HTMLDivElement>(0.2);
  return (
    <section className="seite flex flex-col gap-12 py-[80px] min-[761px]:py-[104px]">
      <div className="flex max-w-[760px] flex-col gap-4">
        <h2 className="titel text-[length:var(--text-h2)]">{t.meinung}</h2>
        <p className="m-0">{t.meinungText}</p>
      </div>
      <div ref={ref} {...attrs} className="grid grid-cols-1 items-start gap-x-14 gap-y-12 min-[1000px]:grid-cols-[minmax(0,1fr)_300px]">
        <ol className="m-0 grid list-none grid-cols-1 gap-6 p-0 min-[761px]:grid-cols-2">
          {t.gruende.map((g, i) => (
            <li key={g.titel} className="ek-karte aufbau" style={{ transitionDelay: `${i * 140}ms` }}>
              <span className="notiz text-[30px]">0{i + 1}</span>
              <h3 className="titel text-[24px] !tracking-[0.14em]">{g.titel}</h3>
              <p className="m-0">{g.text}</p>
            </li>
          ))}
          <li className="ek-karte aufbau min-[761px]:col-span-2" style={{ transitionDelay: "280ms" }}>
            <span className="notiz text-[30px]">03</span>
            <h3 className="titel text-[24px] !tracking-[0.14em]">{t.studien.titel}</h3>
            <p className="m-0">{t.studien.vor}</p>
            <p className="m-0 flex flex-wrap items-center gap-x-3 gap-y-3">
              {t.studien.woerter.map((w) => (
                <span key={w} className="ek-stempel">
                  {w}
                </span>
              ))}
            </p>
            <p className="m-0">{t.studien.nach}</p>
          </li>
        </ol>

        {/* Luca selbst, als Postkarte */}
        <div className="relative mx-auto w-[min(250px,70vw)] pt-[76px] min-[1000px]:mx-0 min-[1000px]:w-full min-[1000px]:pt-14">
          <div className="absolute left-[-10px] top-0 z-[2] flex -rotate-[8deg] items-end gap-2 min-[1000px]:left-[-34px]">
            <span className="notiz whitespace-nowrap text-[30px]">{t.notiz}</span>
            <Zeichenpfeil d="M8 12 C 34 4, 66 14, 84 44" kopf="M70 40 L85 46 L88 30" className="h-[38px] w-[62px] translate-y-[14px]" verzug={300} />
          </div>
          <div className="postkarte box-border rotate-[3deg]">
            <Bild
              basis="/images/ich/portrait"
              breiten={[320, 640]}
              breite={640}
              hoehe={1249}
              sizes="(max-width: 999px) 66vw, 280px"
              alt={texte[sprache].ich.portrait}
              className="block h-[340px] w-full object-cover object-[50%_40%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Mischung({ sprache }: { sprache: Sprache }) {
  const t = texte[sprache].ki;
  const { ref, attrs } = useImBild<HTMLDivElement>(0.35);
  return (
    <section className="relative bg-warmweiss">
      <Pinselkante farbe="warmweiss" />
      <div className="seite grid grid-cols-1 items-center gap-x-20 gap-y-10 py-[80px] min-[900px]:grid-cols-2 min-[900px]:py-[104px]">
        <div className="flex max-w-[520px] flex-col gap-5">
          <h2 className="titel text-[length:var(--text-h2)]">{t.mischung}</h2>
          <p className="m-0">{t.mischungText}</p>
          <p className="m-0">
            {t.bleibt.vor} <span className="marker">{t.bleibt.wort}</span>
            {t.bleibt.nach}
          </p>
        </div>
        <div ref={ref} {...attrs} className="rounded-[26px] bg-greige px-6 py-3 min-[761px]:px-8">
          {t.schalter.map((name, n) => (
            <div key={name} className="ek-zeile">
              <span className="titel text-[20px] !tracking-[0.12em] min-[761px]:text-[22px]">{name}</span>
              <span className="ek-schalter" data-seite={seiten[n]} role="img" aria-label={seiten[n] === "ki" ? t.hilftKi : t.bleibtEcht}>
                <i className="ek-knopf" aria-hidden="true" />
                <span data-an={seiten[n] === "ki"} aria-hidden="true">
                  {t.ki}
                </span>
                <span data-an={seiten[n] === "echt"} aria-hidden="true">
                  {t.echt}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Brief({ sprache }: { sprache: Sprache }) {
  const t = texte[sprache].ki.brief;
  const { ref, attrs } = useImBild<HTMLDivElement>(0.4);
  return (
    <section className="relative bg-lavendel">
      <Pinselkante farbe="lavendel" />
      <div className="seite flex justify-center py-[88px] min-[761px]:py-[112px]">
        <div ref={ref} {...attrs} className="ek-brief flex flex-col gap-5">
          <span className="ek-klebe" aria-hidden="true" />
          <h2 className="titel text-[clamp(28px,3vw,40px)]">{t.titel}</h2>
          <p className="m-0">
            {t.vor}{" "}
            <Link href={zu(sprache, "/contact/")} className="underline">
              {t.link}
            </Link>{" "}
            {t.nach}
          </p>
          <p className="m-0">{t.text2}</p>
          <div className="flex items-end gap-3 pt-1">
            <span className="notiz text-[40px]">Luca</span>
            <svg aria-hidden="true" viewBox="0 0 120 30" className="ek-unterschrift mb-[2px] h-[22px] w-[96px]" fill="none" stroke="#1B0A02" strokeWidth="2.6" strokeLinecap="round">
              <path d="M4 18 C 22 6, 34 26, 52 14 C 68 4, 80 24, 96 12 C 104 6, 112 12, 116 16" pathLength={1} />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EchtStattKiSeite({ sprache }: { sprache: Sprache }) {
  const t = texte[sprache];
  return (
    <>
      {/* Kopf: Frage, kurze Antwort und der Vergleich */}
      <header id="top" className="relative bg-lavendel">
        <Pinselkante farbe="lavendel" seite="unten" />
        <div className="seite grid grid-cols-1 items-center gap-x-16 gap-y-12 pb-[76px] pt-[44px] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,560px)] min-[900px]:pb-[104px] min-[900px]:pt-[72px]">
          <div className="flex max-w-[600px] flex-col items-start gap-6">
            <p className="m-0 flex flex-wrap items-center gap-x-2 text-[14px]">
              <Link href={zu(sprache, "/why-ugc/")} className="py-2 underline">
                {t.nav.whyUgc}
              </Link>
              <span aria-hidden="true">›</span>
              <span>{t.ki.pfad}</span>
            </p>
            <h1 className="titel text-[clamp(38px,4.8vw,68px)]">
              {t.ki.h1.vor} <Kringel>{t.ki.h1.wort}</Kringel>
              {t.ki.h1.nach}
            </h1>
            <p className="m-0 max-w-[520px]">{t.ki.lead}</p>
            <Link className="pill pill-dunkel titel text-[19px]" href={zu(sprache, "/contact/")}>
              {t.start.anfragen}
            </Link>
          </div>
          <Vergleich sprache={sprache} />
        </div>
      </header>

      <Gruende sprache={sprache} />
      <Mischung sprache={sprache} />
      <Brief sprache={sprache} />
      <KontaktBand sprache={sprache} />
    </>
  );
}
