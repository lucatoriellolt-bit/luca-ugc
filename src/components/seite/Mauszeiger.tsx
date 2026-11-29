"use client";

import { useEffect, useRef } from "react";

/** Buttergelber Punkt, der der Maus über den Handys folgt (nur an Geräten mit Maus). */
export function Mauszeiger() {
  const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("zeiger-aktiv");
    const bewegen = (e: PointerEvent) => {
      const knopf = e.pointerType === "mouse" ? (e.target as Element | null)?.closest?.(".handy-knopf") : null;
      if (!knopf) {
        el.dataset.an = "false";
        return;
      }
      const label = knopf.getAttribute("aria-label") ?? "";
      el.textContent = label.startsWith("Pause") ? "pause" : label.startsWith("Play") ? "play" : "view";
      el.style.setProperty("--x", `${e.clientX}px`);
      el.style.setProperty("--y", `${e.clientY}px`);
      el.dataset.an = "true";
    };
    const weg = () => (el.dataset.an = "false");
    window.addEventListener("pointermove", bewegen, { passive: true });
    window.addEventListener("pointerdown", bewegen, { passive: true });
    window.addEventListener("scroll", weg, { passive: true });
    document.addEventListener("pointerleave", weg);
    return () => {
      document.documentElement.classList.remove("zeiger-aktiv");
      window.removeEventListener("pointermove", bewegen);
      window.removeEventListener("pointerdown", bewegen);
      window.removeEventListener("scroll", weg);
      document.removeEventListener("pointerleave", weg);
    };
  }, []);
  return <span ref={ref} className="mauszeiger" aria-hidden="true" data-an="false" />;
}
