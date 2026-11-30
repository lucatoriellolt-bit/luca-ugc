"use client";

import { usePathname } from "next/navigation";
import { ausPfad } from "@/lib/texte";

/** Sprache der aktuellen Seite (aus dem Pfad) und der sprachneutrale Rest des Pfads. */
export function useSprache() {
  return ausPfad(usePathname() ?? "/");
}
