"use client";

import { useState } from "react";

// Nur Antworten, die schon an anderer Stelle der Seite stehen.
const fragen = [
  { f: "What can I request?", a: "UGC videos, founder content and photos." },
  { f: "Which languages do you shoot in?", a: "German and English, with multilingual localization for brands looking to reach audiences across Europe and beyond." },
  { f: "Where are you based?", a: "Zurich and Southern Germany. Available worldwide." },
  { f: "How fast do you reply?", a: "Within a day, by e-mail, WhatsApp or the form." },
  { f: "Who scripts and edits the videos?", a: "I do. My spec ads are scripted, shot & edited by me." },
];

export function Faq() {
  const [offen, setOffen] = useState(0);
  return (
    <section className="seite flex flex-col gap-8 py-[80px] min-[761px]:py-[104px]">
      <h2 className="titel text-[length:var(--text-h2)]">Good to know</h2>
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
