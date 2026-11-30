"use client";

import { useEffect } from "react";
import { texte } from "@/lib/texte";
import { useSprache } from "./sprache";

/**
 * Setzt die Sprache der Seite: lang-Attribut am Rahmen und am <html>-Element, dazu der Sprunglink.
 * (Im Export schreibt scripts/sprache-setzen.mjs lang="de" zusätzlich fest in die deutschen Seiten.)
 */
export function Sprachrahmen({ children }: { children: React.ReactNode }) {
  const { sprache } = useSprache();
  useEffect(() => {
    document.documentElement.lang = sprache;
  }, [sprache]);
  return (
    <div lang={sprache} className="w-full overflow-x-clip">
      <a href="#inhalt" className="pill titel sr-only text-[16px] focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]">
        {texte[sprache].nav.skip}
      </a>
      {children}
    </div>
  );
}
