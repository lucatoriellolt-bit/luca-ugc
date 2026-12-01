"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { Bild } from "@/components/handy/Bild";
import { HandyRahmen } from "@/components/handy/HandyRahmen";
import { aiLearning, matchaLand, neobank, supplements } from "@/lib/inhalte";
import { pfad } from "@/lib/pfad";
import { ohneBewegung, useImBild } from "./imBild";

const bilder = [aiLearning, neobank, supplements, matchaLand];
const herz = "M16 28 C 2 18, 1 8, 8 4 C 12 2, 15 5, 16 8 C 17 5, 20 2, 24 4 C 31 8, 30 18, 16 28 Z";

/** Handy, in dem ein Feed mit Lucas Videos durchläuft, wie beim Scrollen durch eine App. */
export function FeedHandy({ alt }: { alt: string }) {
  const { ref, da } = useImBild<HTMLDivElement>(0.4);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!da || ohneBewegung()) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % bilder.length), 2400);
    return () => window.clearInterval(t);
  }, [da]);
  return (
    <div ref={ref}>
      <HandyRahmen>
        <span className="feed" style={{ transform: `translate3d(0, ${-i * 100}%, 0)` }}>
          <Bild basis={bilder[0].poster} breiten={[400, 540, 720]} breite={720} hoehe={1280} sizes="222px" alt={alt} wichtig style={{ top: 0 }} />
          {bilder.slice(1).map((v, n) => (
            <img key={v.id} src={pfad(`${v.poster}-400.webp`)} alt="" loading="lazy" decoding="async" width={400} height={711} style={{ top: `${(n + 1) * 100}%` }} />
          ))}
        </span>
        {i > 0 ? (
          <svg key={i} className="like" viewBox="0 0 32 30" width="34" height="32" aria-hidden="true">
            <path d={herz} style={{ fill: "var(--color-butter)" }} />
          </svg>
        ) : null}
      </HandyRahmen>
    </div>
  );
}
