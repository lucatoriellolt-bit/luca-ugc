"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { VideoHandy } from "@/components/handy/VideoHandy";
import { inhalte } from "@/lib/inhalte";
import { texte, zu, type Sprache } from "@/lib/texte";
import { pfad } from "@/lib/pfad";
import { Bogen, type Ecke } from "./Bogen";

const ecken: Ecke[] = ["ol", "ur", "or"];
const formate = ["Talking head", "Split-screen", "Interview"];

/** Die drei Spec Ads mit Format-Filter und dem freien Platz „your product here“. */
export function SpecAdsRaster({ sprache = "en" }: { sprache?: Sprache }) {
  const t = texte[sprache];
  const { specAds } = inhalte(sprache);
  const [filter, setFilter] = useState("");
  const chips = [{ wert: "", label: t.work.alleChip }, ...formate.map((f) => ({ wert: f, label: f }))];
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t.work.filter}>
        {chips.map((c) => (
          <button key={c.label} type="button" className="filter-chip" aria-pressed={filter === c.wert} onClick={() => setFilter(c.wert)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] items-start gap-x-10 gap-y-14">
        {specAds.map((video, i) => (
          <figure key={video.id} className="filter-ziel m-0 flex flex-col items-center gap-[22px]" data-aus={filter !== "" && !video.formate.includes(filter)}>
            <div className="relative w-full max-w-[250px]">
              <Bogen ecke={ecken[i]} />
              <div className="relative">
                <VideoHandy video={video} sizes="232px" sprache={sprache} />
              </div>
            </div>
            <figcaption className="flex max-w-[270px] flex-col items-center gap-[6px] text-center">
              <span className="titel text-[23px]">{video.name}</span>
              <span className="text-[14px] font-bold">{video.kurz}</span>
              <span className="text-[14px]">{video.beschreibung}</span>
              <span className="mt-[6px] flex flex-wrap justify-center gap-2">
                {video.formate.map((f) => (
                  <span key={f} className="rounded-full bg-butter px-3 py-[2px] text-[13px]">
                    {f}
                  </span>
                ))}
                <span className="rounded-full border-[1.5px] border-espresso px-3 py-[2px] text-[13px]">{t.video.specAd}</span>
              </span>
            </figcaption>
          </figure>
        ))}
        <div className="flex flex-col items-center gap-[22px]">
          <div className="box-border flex aspect-[9/18.5] w-full max-w-[250px] flex-col items-center justify-center gap-[18px] rounded-[42px] border-[2.5px] border-dashed border-espresso p-6 text-center">
            <span className="notiz text-[40px] !leading-[1.05]">{t.work.produkt}</span>
            <img src={pfad("/grafik/pfeil-runter.svg")} alt="" aria-hidden="true" width={60} height={64} loading="lazy" />
            <Link className="pill pill-dunkel titel !px-5 text-[18px]" href={zu(sprache, "/contact/")}>
              {t.work.anfragen}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
