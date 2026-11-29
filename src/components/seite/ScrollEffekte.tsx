"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Dezentes Einblenden beim Scrollen: Die Inhalte eines Abschnitts steigen leicht auf und blenden ein,
 * sobald sie ins Bild kommen. Hintergründe bleiben stehen, es bewegt sich nur der Inhalt.
 * - Was beim Laden schon sichtbar ist, bleibt unberührt (kein Flackern, kein Einfluss auf die Ladezeit).
 * - Ohne JavaScript oder bei „Bewegung reduzieren“ ist alles sofort sichtbar.
 */
export function ScrollEffekte() {
  const pfad = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ziele: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("main section, main header").forEach((abschnitt) => {
      const rahmen = abschnitt.matches(".seite") ? abschnitt : abschnitt.querySelector<HTMLElement>(":scope > .seite");
      if (!rahmen) return;
      Array.from(rahmen.children).forEach((kind, i) => {
        if (!(kind instanceof HTMLElement)) return;
        if (getComputedStyle(kind).position === "absolute") return;
        if (kind.getBoundingClientRect().top < window.innerHeight * 0.92) return; // schon im Bild
        kind.dataset.einblenden = "wartet";
        kind.style.transitionDelay = `${Math.min(i, 3) * 90}ms`;
        ziele.push(kind);
      });
    });

    const beobachter = new IntersectionObserver(
      (eintraege) => {
        for (const e of eintraege) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.einblenden = "da";
          beobachter.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.04 },
    );
    ziele.forEach((z) => beobachter.observe(z));

    return () => {
      beobachter.disconnect();
      ziele.forEach((z) => {
        delete z.dataset.einblenden;
        z.style.transitionDelay = "";
      });
    };
  }, [pfad]);

  return null;
}
