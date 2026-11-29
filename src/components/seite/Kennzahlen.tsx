"use client";

import { useEffect, useState } from "react";
import { ohneBewegung, useImBild } from "./imBild";

function useZaehler(ziel: number, aktiv: boolean, dauer = 1100) {
  const [wert, setWert] = useState(ziel);
  useEffect(() => {
    if (!aktiv || ohneBewegung()) return;
    let bild = 0;
    const start = performance.now();
    const schritt = (jetzt: number) => {
      const t = Math.min(1, (jetzt - start) / dauer);
      setWert(Math.round(ziel * (1 - Math.pow(1 - t, 3))));
      if (t < 1) bild = requestAnimationFrame(schritt);
    };
    bild = requestAnimationFrame(schritt);
    return () => cancelAnimationFrame(bild);
  }, [ziel, aktiv, dauer]);
  return wert;
}

const herz = "M16 28 C 2 18, 1 8, 8 4 C 12 2, 15 5, 16 8 C 17 5, 20 2, 24 4 C 31 8, 30 18, 16 28 Z";
const zahl = "notiz marker text-[52px] min-[761px]:text-[60px]";
const text = "m-0 pt-2 text-[15px]";

/** Die fünf Kennzahlen als kleine Diagramme, die sich beim Scrollen aufbauen. Texte wörtlich aus dem Design. */
export function Kennzahlen() {
  const { ref, attrs, da } = useImBild<HTMLDivElement>(0.2);
  const a = useZaehler(92, da);
  const b = useZaehler(8, da, 900);
  const c = useZaehler(50, da);
  return (
    <div ref={ref} {...attrs} className="grid grid-cols-[repeat(auto-fit,minmax(min(330px,100%),1fr))] gap-x-14 gap-y-12">
      <div className="flex items-center gap-5">
        <div className="punktfeld" aria-hidden="true">
          {Array.from({ length: 100 }, (_, i) => (
            <i key={i} data-an={i < 92} style={{ transitionDelay: `${i * 11}ms` }} />
          ))}
        </div>
        <div>
          <span className={zahl}>{a}%</span>
          <p className={text}>der Konsument*innen vertrauen Empfehlungen von echten Menschen mehr als klassischer Werbung.</p>
        </div>
      </div>
      <div className="flex items-end gap-5">
        <div className="flex h-[120px] w-[132px] flex-none items-end justify-center gap-3" aria-hidden="true">
          <div className="balken" data-hell="true" style={{ height: "12.5%" }} />
          <div className="balken" style={{ height: "100%", transitionDelay: "250ms" }} />
        </div>
        <div>
          <span className={zahl}>{b}x</span>
          <p className={text}>höhere Klickrate bei Anzeigen mit UGC.</p>
        </div>
      </div>
      <div className="flex items-center gap-5">
        <div className="flex w-[132px] flex-none justify-center" aria-hidden="true">
          <div className="torte" />
        </div>
        <div>
          <span className={zahl}>{c}%</span>
          <p className={text}>sagen, dass UGC-Inhalte ihre Kaufentscheidung beeinflussen.</p>
        </div>
      </div>
      <div className="flex items-end gap-5">
        <div className="flex h-[120px] w-[132px] flex-none items-end justify-center gap-3" aria-hidden="true">
          <div className="balken" data-hell="true" style={{ height: "100%" }} />
          <div className="balken" style={{ height: "50%", transitionDelay: "250ms" }} />
        </div>
        <div>
          <span className={zahl}>{c}%</span>
          <p className={text}>geringerer CPC im Vergleich zu klassischen Kampagnen.</p>
        </div>
      </div>
      <div className="flex items-center gap-5">
        <div className="flex w-[132px] flex-none flex-wrap items-center justify-center gap-2" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <svg key={i} className="herz" viewBox="0 0 32 30" width={i === 0 ? 34 : 44} height={i === 0 ? 32 : 42} style={{ animationDelay: `${300 + i * 260}ms` }}>
              <path d={herz} fill={i === 0 ? "rgb(27 10 2 / 0.25)" : "#1B0A02"} />
            </svg>
          ))}
        </div>
        <div>
          <span className={zahl}>&gt;2x</span>
          <p className={text}>mehr Engagement erzielen UGC-Beiträge im Vergleich zu Markeninhalten.</p>
        </div>
      </div>
    </div>
  );
}
