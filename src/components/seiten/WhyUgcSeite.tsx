/* eslint-disable @next/next/no-img-element */
import { Anatomie } from "@/components/seite/Anatomie";
import { Bogen } from "@/components/seite/Bogen";
import { FeedHandy } from "@/components/seite/FeedHandy";
import { Kennzahlen } from "@/components/seite/Kennzahlen";
import { KontaktBand } from "@/components/seite/KontaktBand";
import { Pinselkante } from "@/components/seite/Pinselkante";
import { pfad } from "@/lib/pfad";
import { KiKachel } from "@/components/seite/KiKachel";
import { texte, type Sprache } from "@/lib/texte";
import { Muster } from "@/components/seite/Muster";

// Why UGC? nach unterseite-why-ugc.html. Texte auf Deutsch, wörtlich aus dem Design.
// Der gestrichelte Platzhalter für einen Nachweis ist bewusst weggelassen (nur Text und Strich-Bündel).

export function WhyUgcSeite({ sprache }: { sprache: Sprache }) {
  const t = texte[sprache].why;
  return (
    <Muster seite="why-ugc">
      <section id="top" className="seite flex flex-wrap items-center justify-center gap-x-24 gap-y-12 pb-[80px] pt-[56px] min-[761px]:pb-[96px] min-[761px]:pt-[72px]">
        <div className="flex min-w-0 max-w-[620px] flex-[999_1_420px] flex-col gap-[22px]">
          <h1 className="titel text-[length:var(--text-h2)]">{t.h1}</h1>
          <p className="m-0">
            {t.text1}
          </p>
        </div>
        <div className="relative mx-[26px] min-w-[200px] flex-[0_1_240px]">
          <Bogen ecke="or" />
          <Bogen ecke="ul" />
          <div className="relative">
            <FeedHandy alt={t.feedAlt} />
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
            <h2 className="titel text-[clamp(28px,3vw,40px)]">{t.h2}</h2>
            <p className="m-0">
              {t.text2}
            </p>
          </div>
        </div>
      </section>

      <Anatomie sprache={sprache} />

      <section className="relative">
        <Pinselkante farbe="greige" />
        <div className="seite flex flex-col gap-[52px] py-[80px] min-[761px]:py-[104px]">
          <h2 className="titel max-w-[760px] text-[length:var(--text-h2)]">{t.gruende}</h2>
          <Kennzahlen sprache={sprache} />
        </div>
      </section>

      <KiKachel sprache={sprache} />

      <KontaktBand sprache={sprache} />
    </Muster>
  );
}
