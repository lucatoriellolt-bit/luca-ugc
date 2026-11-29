"use client";

import { useEffect, useState } from "react";
import { ohneBewegung } from "./imBild";

/**
 * Überschrift, die einmal Wort für Wort markiert wird, so wie die Untertitel in den Videos.
 * Danach steht sie ruhig. Der Text selbst bleibt eine normale Überschrift.
 */
export function UntertitelTitel({ text, className }: { text: string; className?: string }) {
  const worte = text.split(" ");
  const [an, setAn] = useState(-1);
  useEffect(() => {
    if (ohneBewegung()) return;
    let i = 0;
    let takt = 0;
    const start = window.setTimeout(() => {
      setAn(0);
      takt = window.setInterval(() => {
        i += 1;
        setAn(i < worte.length ? i : -1);
        if (i >= worte.length) window.clearInterval(takt);
      }, 400);
    }, 700);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(takt);
    };
  }, [worte.length]);
  return (
    <h1 className={className}>
      {worte.map((w, n) => (
        <span key={n}>
          <span className="wort" data-an={n === an}>
            {w}
          </span>
          {n < worte.length - 1 ? " " : ""}
        </span>
      ))}
    </h1>
  );
}
