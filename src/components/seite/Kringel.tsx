"use client";

import { useImBild } from "./imBild";

/** Ein Wort, das ein Pinselkringel umrandet, sobald es ins Bild kommt. */
export function Kringel({ children, farbe = "var(--color-butter)" }: { children: React.ReactNode; farbe?: string }) {
  const { ref, attrs } = useImBild<HTMLSpanElement>(0.9);
  return (
    <span ref={ref} {...attrs} className="relative inline-block px-[0.12em]">
      <svg aria-hidden="true" viewBox="0 0 120 60" preserveAspectRatio="none" className="zeichnen absolute left-[-14%] top-[-24%] h-[148%] w-[128%]" fill="none" style={{ stroke: farbe }} strokeWidth="6" strokeLinecap="round">
        <path d="M14 34 C 8 12, 48 4, 78 8 C 108 12, 116 30, 104 44 C 88 58, 34 58, 16 44 C 8 36, 14 22, 30 16" pathLength={1} style={{ transitionDelay: "350ms", transitionDuration: "1100ms" }} />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}
