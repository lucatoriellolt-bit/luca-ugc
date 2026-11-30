"use client";

import { texte, type Sprache } from "@/lib/texte";
import { useImBild } from "./imBild";
import { Pinselkante } from "./Pinselkante";
import { Zeichenpfeil } from "./Zeichenpfeil";


/** So läuft es ab: vier Schritte, die Pfeile zeichnen sich beim Scrollen. */
export function Ablauf({ sprache = "en" }: { sprache?: Sprache }) {
  const t = texte[sprache].ablauf;
  const schritte = t.schritte;
  const { ref, attrs } = useImBild<HTMLDivElement>(0.25);
  return (
    <section className="relative bg-warmweiss">
      <Pinselkante farbe="warmweiss" />
      <div className="seite flex flex-col gap-12 py-[80px] min-[761px]:py-[104px]">
        <h2 className="titel text-[length:var(--text-h2)]">{t.titel}</h2>
        <div ref={ref} {...attrs} className="grid grid-cols-1 gap-x-4 gap-y-8 min-[900px]:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] min-[900px]:items-start">
          {schritte.map((s, i) => (
            <div key={s.t} className="contents">
              <div className="aufbau flex flex-col gap-2" style={{ transitionDelay: `${i * 240}ms` }}>
                <span className="notiz text-[44px]">0{i + 1}</span>
                <h3 className="titel text-[21px]">{s.t}</h3>
                <p className="m-0 max-w-[300px] text-[15px]">{s.s}</p>
              </div>
              {i < schritte.length - 1 ? (
                <Zeichenpfeil
                  className="hidden w-[88px] self-center text-espresso min-[900px]:block"
                  d={i % 2 ? "M6 18 C 30 44, 62 46, 90 30" : "M6 40 C 28 12, 60 10, 90 26"}
                  kopf={i % 2 ? "M76 22 L91 30 L80 42" : "M77 14 L91 26 L75 34"}
                  verzug={i * 240 + 250}
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
