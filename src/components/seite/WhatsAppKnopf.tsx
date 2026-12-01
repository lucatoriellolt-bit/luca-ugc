"use client";

import { kontakt } from "@/lib/inhalte";
import { texte } from "@/lib/texte";
import { useSprache } from "./sprache";

/** Schwebender WhatsApp-Knopf, nur auf dem Handy (bis 760 px). */
export function WhatsAppKnopf() {
  const { sprache } = useSprache();
  return (
    <a
      href={kontakt.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={texte[sprache].whatsapp}
      className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-knopf text-espresso shadow-[0_10px_24px_-8px_color-mix(in_srgb,var(--color-espresso)_60%,transparent)] ring-[1.5px] ring-espresso min-[761px]:hidden"
    >
      <svg aria-hidden="true" viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 4.5a11.5 11.5 0 0 0-9.9 17.3L4.5 27.5l5.9-1.5A11.5 11.5 0 1 0 16 4.5Z" />
        <path d="M12.4 10.5c-.7.1-1.2.6-1.4 1.3-.4 1.7.4 3.8 2.2 5.7s4 3 5.8 2.8c.7-.1 1.3-.6 1.5-1.3l.2-.9-2.3-1.3-1.2 1c-1.3-.5-2.5-1.7-3.2-3.1l1-1.2-1.2-2.7z" fill="currentColor" stroke="none" />
      </svg>
    </a>
  );
}
