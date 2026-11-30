"use client";

import { useState } from "react";
import { texte, type Sprache } from "@/lib/texte";

// Nur Antworten, die schon an anderer Stelle der Seite stehen (siehe texte.ts).

export function Faq({ sprache = "en" }: { sprache?: Sprache }) {
  const t = texte[sprache].faq;
  const fragen = t.fragen;
  const [offen, setOffen] = useState(0);
  return (
    <section className="seite flex flex-col gap-8 py-[80px] min-[761px]:py-[104px]">
      <h2 className="titel text-[length:var(--text-h2)]">{t.titel}</h2>
      <div className="flex max-w-[760px] flex-col">
        {fragen.map((q, i) => (
          <div key={q.f} className="border-b-2 border-espresso/10">
            <h3 className="m-0">
              <button
                type="button"
                className="titel flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent py-3 text-left text-[19px]"
                aria-expanded={offen === i}
                aria-controls={`faq-${i}`}
                onClick={() => setOffen(offen === i ? -1 : i)}
              >
                {q.f}
                <span aria-hidden="true" className="notiz text-[28px] transition-transform duration-300" style={{ transform: offen === i ? "rotate(45deg)" : "none" }}>
                  +
                </span>
              </button>
            </h3>
            <div id={`faq-${i}`} className="faq-antwort" data-offen={offen === i} inert={offen !== i}>
              <p className="m-0 overflow-hidden">
                <span className="block pb-5">{q.a}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
