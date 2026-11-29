/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Anatomie } from "@/components/seite/Anatomie";
import { Bogen } from "@/components/seite/Bogen";
import { FeedHandy } from "@/components/seite/FeedHandy";
import { Kennzahlen } from "@/components/seite/Kennzahlen";
import { KontaktBand } from "@/components/seite/KontaktBand";
import { Pinselkante } from "@/components/seite/Pinselkante";
import { pfad } from "@/lib/pfad";

// Why UGC? nach unterseite-why-ugc.html. Texte auf Deutsch, wörtlich aus dem Design.
// Der gestrichelte Platzhalter für einen Nachweis ist bewusst weggelassen (nur Text und Strich-Bündel).

export const metadata: Metadata = {
  title: "Why UGC?",
  description: "Was ist UGC, was haben Marken davon, und fünf weitere Gründe für User Generated Content.",
  alternates: { canonical: "/why-ugc/" },
};


export default function WhyUgc() {
  return (
    <div lang="de">
      <section id="top" className="seite flex flex-wrap items-center justify-center gap-x-24 gap-y-12 pb-[80px] pt-[56px] min-[761px]:pb-[96px] min-[761px]:pt-[72px]">
        <div className="flex min-w-0 max-w-[620px] flex-[999_1_420px] flex-col gap-[22px]">
          <h1 className="titel text-[length:var(--text-h2)]">Was ist überhaupt dieses UGC?</h1>
          <p className="m-0">
            UGC steht für User Generated Content, also Videos, Bilder oder Erfahrungsberichte, die nicht von der Marke selbst kommen, sondern von Creatorn erstellt werden. Dabei geht es nicht um Hochglanzwerbung, sondern um echte Geschichten, Erfahrungen und nahbaren Content, der Menschen erreicht und Vertrauen schafft.
          </p>
        </div>
        <div className="relative mx-[26px] min-w-[200px] flex-[0_1_240px]">
          <Bogen ecke="or" />
          <Bogen ecke="ul" />
          <div className="relative">
            <FeedHandy alt="Luca in einem seiner UGC-Videos, mit einem Handmikrofon" />
          </div>
        </div>
      </section>

      <section className="relative bg-lavendel">
        <Pinselkante farbe="lavendel" />
        <div className="seite flex flex-wrap items-center justify-center gap-x-16 gap-y-8 py-[80px] min-[761px]:py-[96px]">
          <img
            src={pfad("/grafik/strich-buendel.svg")}
            alt=""
            aria-hidden="true"
            loading="lazy"
            width={116}
            height={126}
            className="h-[126px] w-[116px] flex-none -scale-x-100 max-[760px]:h-[90px] max-[760px]:w-[83px] max-[760px]:self-start"
          />
          <div className="flex min-w-0 max-w-[620px] flex-[0_1_620px] flex-col gap-[22px]">
            <h2 className="titel text-[clamp(28px,3vw,40px)]">Und was haben Marken davon?</h2>
            <p className="m-0">
              UGC macht Unternehmen unabhängiger von klassischen Agenturen und liefert trotzdem hochwertigen Content: authentisch, relevant für die Zielgruppe und deutlich günstiger als große Kampagnen oder Influencer-Kooperationen. UGC bringt Gesichter, echte Erlebnisse und verschiedene Perspektiven in deine Markenkommunikation.
            </p>
          </div>
        </div>
      </section>

      <Anatomie />

      <section className="relative">
        <Pinselkante farbe="greige" />
        <div className="seite flex flex-col gap-[52px] py-[80px] min-[761px]:py-[104px]">
          <h2 className="titel max-w-[760px] text-[length:var(--text-h2)]">Hier sind 5 weitere Gründe für UGC</h2>
          <Kennzahlen />
        </div>
      </section>

      <div lang="en">
        <KontaktBand />
      </div>
    </div>
  );
}
