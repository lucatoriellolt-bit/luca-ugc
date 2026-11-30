"use client";

import Link from "next/link";
import { texte, zu } from "@/lib/texte";
import { useSprache } from "./sprache";

export function Fusszeile() {
  const { sprache } = useSprache();
  const t = texte[sprache].fuss;
  return (
    <footer className="seite flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pb-[30px] pt-[26px] text-[14px] max-[760px]:pb-[96px]">
      <span>© 2026 Luca Toriello</span>
      <div className="flex flex-wrap gap-x-7">
        <Link href={zu(sprache, "/impressum/")} className="py-3 underline">
          {t.impressum}
        </Link>
        <Link href={zu(sprache, "/datenschutz/")} className="py-3 underline">
          {t.datenschutz}
        </Link>
      </div>
    </footer>
  );
}
