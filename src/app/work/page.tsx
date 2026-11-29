/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { VideoHandy } from "@/components/handy/VideoHandy";
import { Bogen, type Ecke } from "@/components/seite/Bogen";
import { KontaktBand } from "@/components/seite/KontaktBand";
import { matchaLand, specAds } from "@/lib/inhalte";
import { pfad } from "@/lib/pfad";

// Work nach unterseite-work.html. Texte wörtlich aus dem Design.

export const metadata: Metadata = {
  title: "Work",
  description: "UGC ads by Luca Toriello: Matcha Land, Neobank, Supplements and an AI learning platform. Tap a phone to watch.",
  alternates: { canonical: "/work/" },
};

const ecken: Ecke[] = ["ol", "ur", "or"];

export default function Work() {
  return (
    <>
      <header id="top" className="bg-lavendel">
        <div className="seite flex flex-wrap items-end justify-between gap-x-14 gap-y-4 pb-[60px] pt-[64px]">
          <h1 className="titel text-[length:var(--text-seite)]">My work</h1>
          <p className="m-0 max-w-[460px]">Tap a phone to watch.</p>
        </div>
      </header>

      {/* Kundenarbeit: Matcha Land */}
      <section id="matcha" className="bg-warmweiss">
        <div className="seite flex flex-wrap items-center justify-center gap-x-20 gap-y-12 py-[80px] min-[761px]:py-[96px]">
          <div className="relative mx-[26px] min-w-[200px] flex-[0_1_250px]">
            <Bogen ecke="ol" />
            <Bogen ecke="ur" />
            <div className="relative">
              <VideoHandy video={matchaLand} sizes="232px" wichtig />
            </div>
          </div>
          <div className="flex min-w-0 max-w-[640px] flex-[999_1_420px] flex-col items-start gap-5">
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
      </section>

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

      <KontaktBand />
    </>
  );
}
