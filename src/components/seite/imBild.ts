"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Meldet, sobald ein Element ins Bild kommt, und ob JavaScript bereit ist.
 * Die Stile blenden Inhalte erst aus, wenn [data-bereit] gesetzt ist: ohne JavaScript bleibt alles sichtbar.
 */
export function useImBild<T extends HTMLElement>(schwelle = 0.3) {
  const ref = useRef<T | null>(null);
  const [bereit, setBereit] = useState(false);
  const [da, setDa] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setDa(true);
      return;
    }
    setBereit(true);
    const b = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setDa(true);
          b.disconnect();
        }
      },
      { threshold: schwelle },
    );
    b.observe(el);
    return () => b.disconnect();
  }, [schwelle]);
  return { ref, attrs: { "data-bereit": bereit, "data-da": da }, da } as const;
}

export const ohneBewegung = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
