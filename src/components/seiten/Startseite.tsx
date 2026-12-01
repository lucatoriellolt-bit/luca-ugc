/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Bild } from "@/components/handy/Bild";
import { VideoHandy } from "@/components/handy/VideoHandy";
import { Ablauf } from "@/components/seite/Ablauf";
import { Bogen } from "@/components/seite/Bogen";
import { HeroKarussell } from "@/components/seite/HeroKarussell";
import { IchFotos } from "@/components/seite/IchFotos";
import { KontaktBereich } from "@/components/seite/KontaktBereich";
import { Kringel } from "@/components/seite/Kringel";
import { Laufband } from "@/components/seite/Laufband";
import { Orte } from "@/components/seite/Orte";
import { Pinselkante } from "@/components/seite/Pinselkante";
import { UntertitelTitel } from "@/components/seite/UntertitelTitel";
import { inhalte } from "@/lib/inhalte";
import { pfad } from "@/lib/pfad";
import { texte, zu, type Sprache } from "@/lib/texte";

// Startseite nach startseite-D.html. Texte wörtlich aus dem Design.

const h2 = "titel text-[length:var(--text-h2)]";
const abschnitt = "py-[80px] min-[761px]:py-[104px]";

const ecken = ["ol", "or", "ur"] as const;

export function Startseite({ sprache }: { sprache: Sprache }) {
  const t = texte[sprache];
  const { matchaLand, specAds } = inhalte(sprache);
  return (
    <>
      {/* 2. Hero */}
      <header id="top" className="seite flex flex-wrap items-center gap-x-14 gap-y-10 pb-6 pt-5 min-[761px]:pt-7">
        <div className="relative z-[5] flex min-w-0 max-w-[420px] flex-[1_1_300px] flex-col items-start gap-[18px]">
          <span className="notiz text-[36px]">{t.start.hallo}</span>
          <UntertitelTitel className="titel text-[length:var(--text-h1)]" text={t.start.h1} />
          <p className="m-0 text-[15px]">{t.start.lead}</p>
          <div className="flex flex-wrap gap-x-[14px] gap-y-3 pt-1">
            <a className="pill pill-dunkel titel text-[18px]" href="#contact">
              {t.start.anfragen}
            </a>
            <a className="pill titel text-[18px]" href="#work">
              {t.start.arbeiten}
            </a>
          </div>
          {/* Stempel, Notiz und Pfeil: liegen über dem gelben Schwung (z-index des Blocks), der Pfeil bleibt immer ganz sichtbar */}
          <div className="flex items-center gap-4 pt-[14px] max-[760px]:hidden">
            <svg role="img" aria-label={t.start.stempel} viewBox="0 0 140 140" className="h-[118px] w-[118px] flex-none -rotate-12">
              <circle cx="70" cy="70" r="68" style={{ fill: "var(--color-butter)" }} />
              <g className="stempel-ring">
                <path id="stempel-kreis" d="M18 70 a 52 52 0 1 1 104 0 a 52 52 0 1 1 -104 0" fill="none" />
                <text style={{ fill: "var(--color-espresso)", fontFamily: "var(--font-mono)", fontSize: "11.5px", letterSpacing: "1.5px", textTransform: "uppercase" }}>
                  <textPath href="#stempel-kreis">ugc creator · social media marketing ·</textPath>
                </text>
              </g>
              <text x="70" y="84" textAnchor="middle" style={{ fill: "var(--color-espresso)", fontFamily: "var(--font-display)", fontSize: "44px" }}>
                ugc
              </text>
            </svg>
            <span className="notiz -rotate-3 whitespace-nowrap text-[30px]">{t.start.tipp}</span>
            <img src={pfad("/grafik/pfeil-rechts.svg")} alt="" aria-hidden="true" width={92} height={40} className="flex-none" />
          </div>
        </div>
        <div className="hero-buehne mx-auto min-w-0 max-w-[760px] flex-[2_1_560px]">
          <HeroKarussell sprache={sprache} />
        </div>
      </header>

      {/* 3. Lavendel-Band */}
      <section className="relative bg-lavendel">
        <Pinselkante farbe="lavendel" />
        <Pinselkante farbe="lavendel" seite="unten" />
        <div className="seite flex flex-wrap items-center justify-center gap-x-9 gap-y-[18px] pb-[34px] pt-[30px]">
          <p className="m-0 max-w-[270px] text-[17px]">
            {t.start.band.vor} <Kringel>{t.start.band.wort}</Kringel>
            {t.start.band.nach === "?" ? "?" : ` ${t.start.band.nach}`}
          </p>
          <img src={pfad("/grafik/pfeil-rechts-flach.svg")} alt="" aria-hidden="true" width={92} height={34} className="max-[760px]:hidden" />
          <div className="flex flex-wrap justify-center gap-x-[18px] gap-y-[14px]">
            <Link className="pill titel text-[19px]" href={zu(sprache, "/work/")}>
              {t.start.pills[0]}
            </Link>
            <a className="pill titel text-[19px]" href="#matcha">
              {t.start.pills[1]}
            </a>
            <a className="pill titel text-[19px]" href="#about">
              {t.start.pills[2]}
            </a>
          </div>
        </div>
      </section>

      {/* 4. Why work with me? */}
      <section id="about" className={`seite grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] items-center gap-x-[72px] gap-y-14 ${abschnitt}`}>
        <div className="flex flex-col gap-[22px]">
          <h2 className={h2}>{t.start.warum.titel}</h2>
          {t.start.warum.punkte.map((p) => (
            <p key={p.fett} className="m-0">
              <strong>{p.fett}</strong>
              {p.text ? (
                <>
                  <br />
                  {p.text}
                </>
              ) : null}
            </p>
          ))}
          <div className="flex flex-col gap-[10px] pt-[6px]">
            <div className="flex items-center gap-4">
              <svg aria-hidden="true" width="34" height="40" viewBox="0 0 34 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-none">
                <path d="M17 26 C 9 17, 7 13, 7 10 A10 10 0 0 1 27 10 C 27 13, 25 17, 17 26 Z" />
                <circle cx="17" cy="10" r="3.4" />
                <ellipse cx="17" cy="33" rx="12" ry="4.5" />
              </svg>
              <span className="titel text-[21px]">{t.start.warum.ort}</span>
            </div>
            <div className="flex items-center gap-4">
              <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-none">
                <path d="M4 21 L30 6 L23 29 L17 20 Z" />
                <path d="M17 20 L30 6" />
              </svg>
              <span className="titel text-[21px]">{t.start.warum.weltweit}</span>
            </div>
          </div>
        </div>
        <IchFotos sprache={sprache} />
      </section>

      {/* 5. Trusted by Matcha Land */}
      <section id="matcha" className="relative bg-warmweiss">
        <Pinselkante farbe="warmweiss" />
        <Pinselkante farbe="warmweiss" seite="unten" />
        <div className={`seite flex flex-col gap-11 ${abschnitt}`}>
          <h2 className={h2}>{t.start.matchaTitel}</h2>
          <div className="flex flex-wrap items-center justify-center gap-x-[88px] gap-y-14">
            <div className="relative mx-[26px] min-w-[220px] flex-[0_1_270px]">
              <Bogen ecke="ol" />
              <Bogen ecke="ur" />
              <div className="relative">
                <VideoHandy video={matchaLand} sprache={sprache} />
              </div>
            </div>
            <div className="flex min-w-0 flex-[999_1_420px] flex-col items-start gap-[22px]">
              <Bild
                basis="/images/matcha/matcha-wide"
                breiten={[720, 1440]}
                breite={1440}
                hoehe={756}
                sizes="(max-width: 760px) 92vw, 720px"
                alt={t.matcha.altBild}
                className="block aspect-[1.9] w-full max-w-[720px] rounded-[22px] object-cover"
              />
              <p className="m-0 max-w-[640px]">
                <strong>{t.matcha.fett}</strong>
                <br />
                {t.matcha.text}
              </p>
              <div className="flex flex-wrap items-center gap-x-[18px] gap-y-[14px]">
                <Link className="pill pill-dunkel titel text-[19px]" href={zu(sprache, "/references/")}>
                  {t.matcha.caseStudy}
                </Link>
                <a href="https://matchaland.ch/" className="px-1 py-3 underline hover:text-espresso-weich" target="_blank" rel="noopener noreferrer">
                  matchaland.ch
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. This could be your next ad */}
      <section id="work" className={`seite flex flex-col items-center gap-[52px] ${abschnitt}`}>
        <h2 className={`${h2} text-center`}>{t.start.nextTitel}</h2>
        <div className="grid w-full max-w-[1060px] grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-[72px] gap-y-14">
          {specAds.map((video, i) => (
            <figure key={video.id} className="m-0 flex flex-col items-center gap-[22px]">
              <div className="relative w-full max-w-[270px]">
                <Bogen ecke={ecken[i]} />
                <div className="relative">
                  <VideoHandy video={video} sprache={sprache} />
                </div>
              </div>
              <figcaption className="flex flex-col items-center gap-1 text-center">
                <span className="titel text-[23px]">{video.name}</span>
                <span className="text-[14px]">{video.zeile}</span>
                <span className="mt-[6px] rounded-full border-[1.5px] border-espresso px-3 py-[2px] text-[13px]">{t.video.specAd}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link className="pill titel text-[19px]" href={zu(sprache, "/work/")}>
          {t.start.alle}
        </Link>
      </section>

      {/* 7. Your next ad could be shot here. */}
      <Orte sprache={sprache} />

      {/* So läuft es ab, danach ein Laufband */}
      <Ablauf sprache={sprache} />
      <Laufband sprache={sprache} />

      {/* 8. Let’s work together */}
      <KontaktBereich sprache={sprache} />
    </>
  );
}
