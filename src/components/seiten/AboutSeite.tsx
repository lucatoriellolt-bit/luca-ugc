import Link from "next/link";
import { IchFotos } from "@/components/seite/IchFotos";
import { KontaktBand } from "@/components/seite/KontaktBand";
import { Leistungen } from "@/components/seite/Leistungen";
import { Pinselkante } from "@/components/seite/Pinselkante";
import { texte, zu, type Sprache } from "@/lib/texte";
import { Muster } from "@/components/seite/Muster";

// About: „Why work with me?“, Equipment, Sprachen, Standorte. Die Ortsbilder stehen auf Work und der Startseite.
// Es steht nur drin, was aus der Design-Vorlage bekannt ist. Alles Weitere ist als Platzhalter markiert.

const h2 = "titel text-[length:var(--text-h2)]";

export function AboutSeite({ sprache }: { sprache: Sprache }) {
  const t = texte[sprache];
  const punkte = t.start.warum.punkte.map((p, i) => (i === 2 ? { ...p, text: t.about.punkt3 } : p));
  return (
    <Muster seite="about">
      <header id="top" className="seite grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] items-center gap-x-[72px] gap-y-14 pb-[80px] pt-[40px] min-[761px]:pb-[104px] min-[761px]:pt-[64px]">
        <div className="flex flex-col items-start gap-[22px]">
          <span className="notiz text-[36px]">{t.start.hallo}</span>
          <h1 className="titel text-[length:var(--text-seite)]">{t.about.titel}</h1>
          <p className="m-0 max-w-[520px]">
            {t.about.intro}
          </p>
          <div className="flex flex-wrap gap-x-[14px] gap-y-3 pt-1">
            <Link className="pill pill-dunkel titel text-[18px]" href={zu(sprache, "/contact/")}>
              {t.start.anfragen}
            </Link>
            <Link className="pill titel text-[18px]" href={zu(sprache, "/work/")}>
              {t.start.arbeiten}
            </Link>
          </div>
        </div>
        <IchFotos sofort sprache={sprache} />
      </header>

      <section className="relative bg-warmweiss">
        <Pinselkante farbe="warmweiss" />
        <Pinselkante farbe="warmweiss" seite="unten" />
        <div className="seite flex flex-col gap-12 py-[80px] min-[761px]:py-[104px]">
          <h2 className={h2}>{t.start.warum.titel}</h2>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-14 gap-y-11 p-0">
            {punkte.map((p, i) => (
              <li key={p.fett} className="flex flex-col gap-3">
                <span className="notiz text-[30px]">0{i + 1}</span>
                <p className="m-0">
                  <strong>{p.fett}</strong>
                  {p.text ? (
                    <>
                      <br />
                      {p.text}
                    </>
                  ) : null}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Leistungen sprache={sprache} />

      <section className="seite grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-14 gap-y-12 pb-[80px] min-[761px]:pb-[104px]">
        <article className="flex flex-col gap-4">
          <h2 className="titel text-[clamp(28px,3vw,40px)]">{t.about.equipment}</h2>
          <p className="m-0">{t.about.equipmentText}</p>
        </article>
        <article className="flex flex-col gap-4">
          <h2 className="titel text-[clamp(28px,3vw,40px)]">{t.about.sprachen}</h2>
          <p className="m-0">
            <strong>{t.about.sprachenFett}</strong>
            <br />
            {t.about.sprachenText}
          </p>
        </article>
        <article className="flex flex-col gap-4">
          <h2 className="titel text-[clamp(28px,3vw,40px)]">{t.about.standorte}</h2>
          <div className="flex flex-col gap-[10px]">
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
        </article>
      </section>

      <KontaktBand sprache={sprache} />
    </Muster>
  );
}
