"use client";

import { useEffect } from "react";
import { ohneBewegung } from "./imBild";

/**
 * Lässt die Postkarten eines Rasters erst als Stapel in der Mitte liegen und fächert sie auf,
 * sobald das Raster ins Bild kommt. Ohne JavaScript oder bei reduzierter Bewegung stehen sie sofort im Raster.
 */
export function Auffaechern({ zielId }: { zielId: string }) {
  useEffect(() => {
    const raster = document.getElementById(zielId);
    if (!raster || ohneBewegung() || !("IntersectionObserver" in window)) return;
    const karten = Array.from(raster.children) as HTMLElement[];
    const r = raster.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) return; // schon im Bild: nichts tun
    const mitteX = r.left + r.width / 2;
    const mitteY = r.top + Math.min(r.height, 520) / 2;
    const drehung = [-9, 6, -4, 8, 5, -7, 3, -5];
    karten.forEach((k, i) => {
      const b = k.getBoundingClientRect();
      k.classList.add("stapel-karte");
      k.style.transition = "none";
      k.style.transform = `translate3d(${mitteX - (b.left + b.width / 2)}px, ${mitteY - (b.top + b.height / 2)}px, 0) rotate(${drehung[i % drehung.length]}deg) scale(0.92)`;
      k.style.zIndex = String(karten.length - i);
    });
    const beobachter = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        beobachter.disconnect();
        karten.forEach((k, i) => {
          k.style.transition = "";
          k.style.transitionDelay = `${i * 70}ms`;
          k.style.transform = "";
        });
        window.setTimeout(() => karten.forEach((k) => (k.style.zIndex = "")), 1600);
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0.05 },
    );
    beobachter.observe(raster);
    return () => {
      beobachter.disconnect();
      karten.forEach((k) => {
        k.style.transform = "";
        k.style.transition = "";
        k.style.transitionDelay = "";
        k.style.zIndex = "";
      });
    };
  }, [zielId]);
  return null;
}
