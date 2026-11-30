"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { HandyRahmen } from "@/components/handy/HandyRahmen";
import { pfad } from "@/lib/pfad";
import { texte, type Sprache } from "@/lib/texte";
import { ohneBewegung, useImBild } from "./imBild";
import { Pinselkante } from "./Pinselkante";

const breiten = [3, 6, 6, 9, 6];
// Standbilder der fünf Teile: Hook bis Beweis aus der Neobank-Anzeige, der Call to Action aus der Anzeige für die KI-Lernplattform.
const bilder = ["neobank-1", "neobank-2", "neobank-3", "neobank-4", "ai-learning-platform-5"];

const DAUER = 2800;

/** Zeigt an Lucas Neobank-Video, wie eine UGC-Anzeige aufgebaut ist. Läuft von selbst, die Abschnitte sind anklickbar. */
export function Anatomie({ sprache = "en" }: { sprache?: Sprache }) {
  const t = texte[sprache].why.anatomie;
  const teile = t.teile;
  const { ref, da } = useImBild<HTMLDivElement>(0.35);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!da || ohneBewegung()) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % teile.length), DAUER);
    return () => window.clearInterval(t);
  }, [da, teile.length]);
  return (
    <section className="relative bg-warmweiss">
      <Pinselkante farbe="warmweiss" />
      <div ref={ref} className="seite flex flex-wrap items-center justify-center gap-x-20 gap-y-10 py-[80px] min-[761px]:py-[96px]">
        <div className="w-[210px] flex-none">
          <HandyRahmen>
            {teile.map((a, n) => (
              <img key={a.t} className="bildwechsel" src={pfad(`/images/anatomie/${bilder[n]}.webp`)} alt={n === i ? `${t.bild} ${a.t}` : ""} loading="lazy" decoding="async" width={400} height={711} style={{ opacity: n === i ? 1 : 0 }} />
            ))}
          </HandyRahmen>
        </div>
        <div className="flex min-w-[min(280px,100%)] max-w-[560px] flex-1 flex-col gap-5">
          <h2 className="titel text-[clamp(28px,3vw,40px)]">{t.titel}</h2>
          <p className="m-0">{t.text}</p>
          <div className="flex gap-[6px]" role="tablist" aria-label={t.liste}>
            {teile.map((a, n) => (
              <button
                key={a.t}
                type="button"
                role="tab"
                aria-selected={n === i}
                aria-label={a.t}
                className="segment"
                data-fertig={n < i}
                data-laeuft={da && n === i}
                style={{ ["--breite" as string]: breiten[n], ["--dauer" as string]: `${DAUER}ms` }}
                onClick={() => setI(n)}
              />
            ))}
          </div>
          <div className="min-h-[124px]" aria-live="off">
            <span className="notiz text-[38px]">{teile[i].t}</span>
            <span className="ml-3 text-[13px]">
              {i + 1} / {teile.length}
            </span>
            <p className="m-0 pt-3">{teile[i].text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
