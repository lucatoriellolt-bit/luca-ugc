/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Bild } from "@/components/handy/Bild";
import { HandyRahmen } from "@/components/handy/HandyRahmen";
import { Bogen } from "@/components/seite/Bogen";
import { KontaktBand } from "@/components/seite/KontaktBand";
import { aiLearning } from "@/lib/inhalte";
import { pfad } from "@/lib/pfad";

// Why UGC? nach unterseite-why-ugc.html. Texte auf Deutsch, wörtlich aus dem Design.
// Der gestrichelte Platzhalter für einen Nachweis ist bewusst weggelassen (nur Text und Strich-Bündel).

export const metadata: Metadata = {
  title: "Why UGC?",
  description: "Was ist UGC, was haben Marken davon, und fünf weitere Gründe für User Generated Content.",
  alternates: { canonical: "/why-ugc/" },
};

const gruende = [
  { zahl: "92%", text: "der Konsument*innen vertrauen Empfehlungen von echten Menschen mehr als klassischer Werbung." },
  { zahl: "8x", text: "höhere Klickrate bei Anzeigen mit UGC." },
  { zahl: "50%", text: "sagen, dass UGC-Inhalte ihre Kaufentscheidung beeinflussen." },
  { zahl: "50%", text: "geringerer CPC im Vergleich zu klassischen Kampagnen." },
  { zahl: ">2x", text: "mehr Engagement erzielen UGC-Beiträge im Vergleich zu Markeninhalten." },
];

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
            <HandyRahmen>
              <Bild
                basis={aiLearning.poster}
                breiten={[400, 540, 720]}
                breite={720}
                hoehe={1280}
                sizes="222px"
                alt="Luca in einem seiner UGC-Videos, mit einem Handmikrofon"
                wichtig
              />
            </HandyRahmen>
          </div>
        </div>
      </section>

      <section className="bg-lavendel">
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

      <section className="seite flex flex-col gap-[52px] py-[80px] min-[761px]:py-[104px]">
        <h2 className="titel max-w-[760px] text-[length:var(--text-h2)]">Hier sind 5 weitere Gründe für UGC</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-14 gap-y-11">
          {gruende.map((g, i) => (
            <div key={i} className="flex items-start gap-5">
              <span
                className="notiz min-w-[108px] flex-none px-[0.12em] text-[56px] min-[761px]:text-[64px]"
                style={{ background: "linear-gradient(to top, #FBF7BA 46%, rgba(251,247,186,0) 46%)" }}
              >
                {g.zahl}
              </span>
              <p className="m-0 pt-[6px] text-[15px]">{g.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div lang="en">
        <KontaktBand />
      </div>
    </div>
  );
}
