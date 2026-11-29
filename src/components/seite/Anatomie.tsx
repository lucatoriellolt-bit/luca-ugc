"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { HandyRahmen } from "@/components/handy/HandyRahmen";
import { pfad } from "@/lib/pfad";
import { ohneBewegung, useImBild } from "./imBild";
import { Pinselkante } from "./Pinselkante";

const teile = [
  { t: "Hook", text: "Eine ungewohnte Perspektive von oben und eine konkrete Zahl. Der Daumen bleibt stehen.", breite: 3 },
  { t: "Problem", text: "Eine Situation, die die Zielgruppe von sich selbst kennt.", breite: 6 },
  { t: "Lösung", text: "Der Wechsel wird erzählt, wie man es einem Freund erzählt.", breite: 6 },
  { t: "Beweis", text: "Die App im Bild. Zeigen statt behaupten.", breite: 9 },
  { t: "Call to action", text: "Eine klare, lockere Aufforderung zum Ausprobieren.", breite: 6 },
];
const DAUER = 2800;

/** Zeigt an Lucas Neobank-Video, wie eine UGC-Anzeige aufgebaut ist. Läuft von selbst, die Abschnitte sind anklickbar. */
export function Anatomie() {
  const { ref, da } = useImBild<HTMLDivElement>(0.35);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!da || ohneBewegung()) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % teile.length), DAUER);
    return () => window.clearInterval(t);
  }, [da]);
  return (
    <section className="relative bg-warmweiss">
      <Pinselkante farbe="warmweiss" />
      <div ref={ref} className="seite flex flex-wrap items-center justify-center gap-x-20 gap-y-10 py-[80px] min-[761px]:py-[96px]">
        <div className="w-[210px] flex-none">
          <HandyRahmen>
            {teile.map((a, n) => (
              <img key={a.t} className="bildwechsel" src={pfad(`/images/anatomie/neobank-${n + 1}.webp`)} alt={n === i ? `Standbild aus dem Abschnitt ${a.t}` : ""} loading="lazy" decoding="async" width={400} height={711} style={{ opacity: n === i ? 1 : 0 }} />
            ))}
          </HandyRahmen>
        </div>
        <div className="flex min-w-[min(280px,100%)] max-w-[560px] flex-1 flex-col gap-5">
          <h2 className="titel text-[clamp(28px,3vw,40px)]">So ist eine UGC-Anzeige aufgebaut</h2>
          <p className="m-0">Am Beispiel meiner Neobank-Anzeige. Fünf Teile, jeder hat eine Aufgabe.</p>
          <div className="flex gap-[6px]" role="tablist" aria-label="Teile der Anzeige">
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
                style={{ ["--breite" as string]: a.breite, ["--dauer" as string]: `${DAUER}ms` }}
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
