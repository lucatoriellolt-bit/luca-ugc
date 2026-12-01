"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { texte, zu, type Sprache } from "@/lib/texte";
import { useSprache } from "./sprache";

function Flagge({ sprache }: { sprache: Sprache }) {
  if (sprache === "de") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" width="24" height="16" className="flex-none rounded-[3px]">
        <rect width="24" height="16" fill="#FFCE00" />
        <rect width="24" height="10.67" fill="#DD0000" />
        <rect width="24" height="5.33" fill="#000" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 16" width="24" height="16" className="flex-none rounded-[3px]">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#fff" strokeWidth="3.2" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12 0 V16 M0 8 H24" stroke="#fff" strokeWidth="5.4" />
      <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="3.2" />
    </svg>
  );
}

const namen: Record<Sprache, string> = { en: "English", de: "Deutsch" };

/** Sprachumschalter: Flagge mit kleinem Pfeil, klappt die zwei Sprachen auf. Führt auf dieselbe Seite in der anderen Sprache. */
export function Sprachwahl() {
  const { sprache, rest } = useSprache();
  const [offen, setOffen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!offen) return;
    const zu = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOffen(false);
    };
    document.addEventListener("pointerdown", zu);
    document.addEventListener("keydown", zu);
    return () => {
      document.removeEventListener("pointerdown", zu);
      document.removeEventListener("keydown", zu);
    };
  }, [offen]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className="flex h-[44px] cursor-pointer items-center gap-[4px] rounded-full border-[1.5px] border-espresso/25 bg-weiss px-[8px] min-[390px]:gap-[6px] min-[390px]:px-[10px] min-[761px]:h-[48px] min-[761px]:px-3"
        aria-haspopup="true"
        aria-expanded={offen}
        aria-label={`${texte[sprache].nav.sprache}: ${namen[sprache]}`}
        onClick={() => setOffen((o) => !o)}
      >
        <Flagge sprache={sprache} />
        <svg aria-hidden="true" viewBox="0 0 12 8" width="11" height="8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200" style={{ transform: offen ? "rotate(180deg)" : "none" }}>
          <path d="M1.5 1.5 L6 6 L10.5 1.5" />
        </svg>
      </button>
      {offen ? (
        <ul className="absolute right-0 top-full z-[60] m-0 mt-2 flex min-w-[168px] list-none flex-col gap-1 karte rounded-[16px] bg-weiss p-2 shadow-[0_14px_30px_-12px_color-mix(in_srgb,var(--color-espresso)_45%,transparent)]">
          {(["en", "de"] as Sprache[]).map((s) => (
            <li key={s}>
              <Link
                href={zu(s, rest)}
                hrefLang={s}
                lang={s}
                aria-current={s === sprache ? "true" : undefined}
                className={`flex min-h-[44px] items-center gap-3 rounded-[10px] px-3 text-[15px] no-underline ${s === sprache ? "bg-butter font-bold" : "hover:bg-butter/40"}`}
                onClick={() => setOffen(false)}
              >
                <Flagge sprache={s} />
                {namen[s]}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
