import type { Metadata } from "next";
import { Bild } from "@/components/handy/Bild";
import { VideoHandy } from "@/components/handy/VideoHandy";
import { Bogen } from "@/components/seite/Bogen";
import { KontaktBand } from "@/components/seite/KontaktBand";
import { Pinselkante } from "@/components/seite/Pinselkante";
import { matchaLand } from "@/lib/inhalte";

// References: Case Study Matcha Land. Aufgabe und Umsetzung beschreiben nur, was im Video zu sehen ist.

export const metadata: Metadata = {
  title: "References: Matcha Land",
  description: "Case study: a podcast-style ad for Matcha Land. 68 seconds, filmed as a real conversation about matcha vs. coffee.",
  alternates: { canonical: "/references/" },
};

const eckdaten = [
  ["Client", "Matcha Land"],
  ["Format", "Podcast-style ad"],
  ["Length", "68 seconds"],
  ["Language", "German"],
];

export default function References() {
  return (
    <>
      <header id="top" className="bg-lavendel">
        <div className="seite flex flex-wrap items-end justify-between gap-x-14 gap-y-5 pb-[60px] pt-[64px]">
          <div className="flex flex-col items-start gap-4">
            <span className="rounded-full bg-espresso px-[14px] py-1 text-[13px] font-bold text-butter">Client work</span>
            <h1 className="titel text-[length:var(--text-seite)]">Matcha Land</h1>
          </div>
          <p className="m-0 max-w-[460px]">
            <strong>Podcast-style ad, 68 seconds.</strong> Filmed as a real conversation, cut into an ad for{" "}
            <a href="https://matchaland.ch/" className="underline hover:text-espresso-weich" rel="noopener">
              matchaland.ch
            </a>
            .
          </p>
        </div>
      </header>

      <section id="matcha" className="relative bg-warmweiss">
        <Pinselkante farbe="warmweiss" seite="unten" />
        <div className="seite flex flex-wrap items-center justify-center gap-x-[88px] gap-y-14 py-[80px] min-[761px]:py-[96px]">
          <div className="relative mx-[26px] min-w-[220px] flex-[0_1_270px]">
            <Bogen ecke="ol" />
            <Bogen ecke="ur" />
            <div className="relative">
              <VideoHandy video={matchaLand} wichtig />
            </div>
          </div>
          <div className="flex min-w-0 flex-[999_1_420px] flex-col items-start gap-[22px]">
            <Bild
              basis="/images/matcha/matcha-wide"
              breiten={[720, 1440]}
              breite={1440}
              hoehe={756}
              sizes="(max-width: 760px) 92vw, 720px"
              alt="Leana and Luca recording the Matcha Land podcast ad"
              className="block aspect-[1.9] w-full max-w-[720px] rounded-[22px] object-cover"
              sofort
            />
            <dl className="m-0 grid w-full max-w-[720px] grid-cols-2 gap-x-6 gap-y-4 min-[600px]:grid-cols-4">
              {eckdaten.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1">
                  <dt className="text-[13px]">{k}</dt>
                  <dd className="titel m-0 text-[19px] !tracking-[0.12em]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="seite flex flex-col gap-12 py-[80px] min-[761px]:py-[104px]">
        <h2 className="titel text-[length:var(--text-h2)]">The case study</h2>
        <div className="grid max-w-[920px] grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-14 gap-y-12">
          <article className="flex flex-col gap-4">
            <span className="notiz text-[30px]">01</span>
            <h3 className="titel text-[26px]">The task</h3>
            <p className="m-0">
              Show why matcha can take the place of the daily coffee: 4–6 hours of energy without the caffeine crash. And make it feel like a conversation people actually listen to, not like a commercial.
            </p>
          </article>
          <article className="flex flex-col gap-4">
            <span className="notiz text-[30px]">02</span>
            <h3 className="titel text-[26px]">What we made</h3>
            <p className="m-0">
              Two mics, one table, a glass of matcha. Leana and I sat down and talked matcha vs. coffee the way friends would. Filmed as a real conversation, then cut into a 68-second ad with captions, product close-ups and a simple chart of the caffeine curve.
            </p>
          </article>
        </div>
        <p className="m-0">
          <a href="https://matchaland.ch/" className="pill titel text-[19px]" rel="noopener">
            Visit matchaland.ch
          </a>
        </p>
      </section>

      <KontaktBand />
    </>
  );
}
