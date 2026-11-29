/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { VideoHandy } from "@/components/handy/VideoHandy";
import { Bogen, type Ecke } from "@/components/seite/Bogen";
import { KontaktBand } from "@/components/seite/KontaktBand";
import { Orte } from "@/components/seite/Orte";
import { matchaLand, specAds } from "@/lib/inhalte";
import { pfad } from "@/lib/pfad";

// Work: Texte aus unterseite-work.html. Der Kopf ist neu aufgebaut: Seitentitel und Matcha Land teilen sich einen Abschnitt.

export const metadata: Metadata = {
  title: "Work",
  description: "UGC ads by Luca Toriello: Matcha Land, Neobank, Supplements and an AI learning platform.",
  alternates: { canonical: "/work/" },
};

const ecken: Ecke[] = ["ol", "ur", "or"];

export default function Work() {
  return (
    <>
      {/* Seitentitel und Kundenarbeit Matcha Land in einem Abschnitt: links Titel und Text, rechts das Handy gross */}
      <header id="top" className="bg-lavendel">
        <div className="seite grid grid-cols-1 items-center gap-x-[72px] gap-y-10 pb-[72px] pt-[48px] min-[900px]:grid-cols-[minmax(0,1fr)_auto] min-[900px]:gap-y-9 min-[900px]:pb-[96px] min-[900px]:pt-[80px]">
          <h1 className="titel text-[length:var(--text-seite)] min-[900px]:col-start-1 min-[900px]:row-start-1 min-[900px]:self-end">My work</h1>

          <div
            id="matcha"
            className="relative mx-auto w-[min(290px,70vw)] min-[900px]:col-start-2 min-[900px]:row-span-2 min-[900px]:row-start-1 min-[900px]:mx-[70px] min-[900px]:w-[clamp(280px,25vw,340px)]"
          >
            <img
              src={pfad("/grafik/schwung-breit.svg")}
              alt=""
              aria-hidden="true"
              width={706}
              height={593}
              className="pointer-events-none absolute left-[-48%] top-[14%] h-auto w-[196%] max-w-none"
            />
            <Bogen ecke="ol" />
            <Bogen ecke="ur" />
            <div className="relative">
              <VideoHandy video={matchaLand} sizes="(max-width: 899px) 66vw, 320px" wichtig />
            </div>
          </div>

          <div className="flex max-w-[600px] flex-col items-start gap-5 min-[900px]:col-start-1 min-[900px]:row-start-2 min-[900px]:self-start">
            <span className="rounded-full bg-espresso px-[14px] py-1 text-[13px] font-bold text-butter">Client work</span>
            <h2 className="titel text-[length:var(--text-h2)]">Matcha Land</h2>
            <p className="m-0">
              <strong>Podcast-style ad, 68 seconds.</strong>
              <br />
              Leana and I sat down at the mic and talked matcha vs. coffee: 4–6 hours of energy without the caffeine crash. Filmed as a real conversation, cut into an ad.
            </p>
            <div className="flex flex-wrap items-center gap-x-[18px] gap-y-[14px]">
              <Link className="pill pill-dunkel titel text-[19px]" href="/references/">
                Read the case study
              </Link>
              <a href="https://matchaland.ch/" className="px-1 py-3 underline hover:text-espresso-weich" rel="noopener">
                matchaland.ch
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Drei Spec Ads und ein freier Platz */}
      <section id="work" className="seite flex flex-col gap-14 py-[80px] min-[761px]:py-[104px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-[14px]">
          <h2 className="titel text-[length:var(--text-h2)]">This could be your next ad</h2>
          <span className="notiz text-[30px] !leading-[1.1] min-[761px]:text-[36px]">scripted, shot &amp; edited by me</span>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] items-start gap-x-10 gap-y-14">
          {specAds.map((video, i) => (
            <figure key={video.id} className="m-0 flex flex-col items-center gap-[22px]">
              <div className="relative w-full max-w-[250px]">
                <Bogen ecke={ecken[i]} />
                <div className="relative">
                  <VideoHandy video={video} sizes="232px" />
                </div>
              </div>
              <figcaption className="flex max-w-[270px] flex-col items-center gap-[6px] text-center">
                <span className="titel text-[23px]">{video.name}</span>
                <span className="text-[14px] font-bold">{video.kurz}</span>
                <span className="text-[14px]">{video.beschreibung}</span>
                <span className="mt-[6px] rounded-full border-[1.5px] border-espresso px-3 py-[2px] text-[13px]">Spec ad</span>
              </figcaption>
            </figure>
          ))}
          <div className="flex flex-col items-center gap-[22px]">
            <div className="box-border flex aspect-[9/18.5] w-full max-w-[250px] flex-col items-center justify-center gap-[18px] rounded-[42px] border-[2.5px] border-dashed border-espresso p-6 text-center">
              <span className="notiz text-[40px] !leading-[1.05]">your product here</span>
              <img src={pfad("/grafik/pfeil-runter.svg")} alt="" aria-hidden="true" width={60} height={64} loading="lazy" />
              <Link className="pill pill-dunkel titel !px-5 text-[18px]" href="/contact/">
                Request a video
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Orte, an denen gedreht werden kann */}
      <Orte />

      <KontaktBand />
    </>
  );
}
