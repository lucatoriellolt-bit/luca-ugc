import type { Metadata } from "next";
import Link from "next/link";
import { IchFotos } from "@/components/seite/IchFotos";
import { KontaktBand } from "@/components/seite/KontaktBand";
import { Leistungen } from "@/components/seite/Leistungen";
import { Pinselkante } from "@/components/seite/Pinselkante";

// About: „Why work with me?“, Equipment, Sprachen, Standorte. Die Ortsbilder stehen auf Work und der Startseite.
// Es steht nur drin, was aus der Design-Vorlage bekannt ist. Alles Weitere ist als Platzhalter markiert.

export const metadata: Metadata = {
  title: "About",
  description: "Luca Toriello, UGC creator based in Zurich and Southern Germany. Content in German and English, available worldwide.",
  alternates: { canonical: "/about/" },
};

const h2 = "titel text-[length:var(--text-h2)]";

export default function About() {
  return (
    <>
      <header id="top" className="seite grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] items-center gap-x-[72px] gap-y-14 pb-[80px] pt-[40px] min-[761px]:pb-[104px] min-[761px]:pt-[64px]">
        <div className="flex flex-col items-start gap-[22px]">
          <span className="notiz text-[36px]">Hi, I’m Luca.</span>
          <h1 className="titel text-[length:var(--text-seite)]">About me</h1>
          <p className="m-0 max-w-[520px]">
            I create stories around products. UGC creator based in Zurich and Southern Germany, with content in German and English. My spec ads are scripted, shot &amp; edited by me.
          </p>
          <div className="flex flex-wrap gap-x-[14px] gap-y-3 pt-1">
            <Link className="pill pill-dunkel titel text-[18px]" href="/contact/">
              Request a video
            </Link>
            <Link className="pill titel text-[18px]" href="/work/">
              See my work
            </Link>
          </div>
        </div>
        <IchFotos sofort />
      </header>

      <section className="relative bg-warmweiss">
        <Pinselkante farbe="warmweiss" />
        <Pinselkante farbe="warmweiss" seite="unten" />
        <div className="seite flex flex-col gap-12 py-[80px] min-[761px]:py-[104px]">
          <h2 className={h2}>Why work with me?</h2>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-14 gap-y-11 p-0">
            <li className="flex flex-col gap-3">
              <span className="notiz text-[30px]">01</span>
              <p className="m-0">
                <strong>A background in Advertising &amp; Communications</strong>
                <br />
                with a bachelor’s thesis dedicated entirely to UGC
              </p>
            </li>
            <li className="flex flex-col gap-3">
              <span className="notiz text-[30px]">02</span>
              <p className="m-0">
                <strong>3+ years of experience</strong>
                <br />
                across social media marketing, graphic design &amp; web design
              </p>
            </li>
            <li className="flex flex-col gap-3">
              <span className="notiz text-[30px]">03</span>
              <p className="m-0">
                <strong>A strong eye for aesthetics, storytelling &amp; detail</strong>
                <br />
                My spec ads are scripted, shot &amp; edited by me, from the hook to the last cut.
              </p>
            </li>
            <li className="flex flex-col gap-3">
              <span className="notiz text-[30px]">04</span>
              <p className="m-0">
                <strong>Professional equipment</strong>
                <br />
                for high-quality, cinematic productions when needed
              </p>
            </li>
            <li className="flex flex-col gap-3">
              <span className="notiz text-[30px]">05</span>
              <p className="m-0">
                <strong>Content in German &amp; English</strong>
                <br />
                with multilingual localization for brands looking to reach audiences across Europe and beyond.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <Leistungen />

      <section className="seite grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-14 gap-y-12 pb-[80px] min-[761px]:pb-[104px]">
        <article className="flex flex-col gap-4">
          <h2 className="titel text-[clamp(28px,3vw,40px)]">Equipment</h2>
          <p className="m-0">Professional equipment for high-quality, cinematic productions when needed.</p>
        </article>
        <article className="flex flex-col gap-4">
          <h2 className="titel text-[clamp(28px,3vw,40px)]">Languages</h2>
          <p className="m-0">
            <strong>German &amp; English.</strong>
            <br />
            Multilingual localization for brands looking to reach audiences across Europe and beyond.
          </p>
        </article>
        <article className="flex flex-col gap-4">
          <h2 className="titel text-[clamp(28px,3vw,40px)]">Locations</h2>
          <div className="flex flex-col gap-[10px]">
            <div className="flex items-center gap-4">
              <svg aria-hidden="true" width="34" height="40" viewBox="0 0 34 40" fill="none" stroke="#1B0A02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-none">
                <path d="M17 26 C 9 17, 7 13, 7 10 A10 10 0 0 1 27 10 C 27 13, 25 17, 17 26 Z" />
                <circle cx="17" cy="10" r="3.4" />
                <ellipse cx="17" cy="33" rx="12" ry="4.5" />
              </svg>
              <span className="titel text-[21px]">Zurich · Southern Germany</span>
            </div>
            <div className="flex items-center gap-4">
              <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="#1B0A02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-none">
                <path d="M4 21 L30 6 L23 29 L17 20 Z" />
                <path d="M17 20 L30 6" />
              </svg>
              <span className="titel text-[21px]">Available worldwide</span>
            </div>
          </div>
        </article>
      </section>

      <KontaktBand />
    </>
  );
}
