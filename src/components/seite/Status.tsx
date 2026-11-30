"use client";

import { useEffect, useState } from "react";
import { texte, type Sprache } from "@/lib/texte";

/** Kleiner Status mit der echten Ortszeit in Zürich. */
export function Status({ sprache = "en" }: { sprache?: Sprache }) {
  const t = texte[sprache].status;
  const [zeit, setZeit] = useState("");
  useEffect(() => {
    const lesen = () => setZeit(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Zurich" }).format(new Date()));
    lesen();
    const t = window.setInterval(lesen, 20000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <p className="m-0 flex flex-nowrap items-center gap-x-2 text-[12px] min-[400px]:text-[13px] min-[761px]:gap-x-3">
      <span className="flex items-center gap-[10px] whitespace-nowrap rounded-full bg-white px-[12px] py-[6px] shadow-[var(--shadow-pill)] min-[761px]:px-[14px]">
        <span className="status-punkt" aria-hidden="true" />
        {t.offen}
      </span>
      <span className="whitespace-nowrap rounded-full border-[1.5px] border-espresso px-[12px] py-[5px] min-[761px]:px-[14px]" suppressHydrationWarning>
        {t.ort} · <span className="inline-block min-w-[5ch]">{zeit || "--:--"}</span>
      </span>
    </p>
  );
}
