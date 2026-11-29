"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const EREIGNIS = "ugc:video-spielt";

/**
 * Steuert ein Video im Handy.
 * - Das <video> hat anfangs keine Quelle: geladen wird erst beim ersten Tap.
 * - play() läuft direkt im Tap (nötig für Ton auf iOS).
 * - Startet ein anderes Video auf der Seite, pausiert dieses.
 */
export function useHandyVideo(id: string, quelle: string) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [spielt, setSpielt] = useState(false);
  const [sichtbar, setSichtbar] = useState(false);

  const zuruecksetzen = useCallback(() => {
    const v = ref.current;
    if (v) {
      v.pause();
      if (v.readyState > 0) v.currentTime = 0;
    }
    setSpielt(false);
    setSichtbar(false);
  }, []);

  const umschalten = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    if (!v.getAttribute("src")) {
      v.src = quelle;
      v.load();
    }
    if (v.paused) {
      window.dispatchEvent(new CustomEvent(EREIGNIS, { detail: id }));
      v.play().catch(() => setSpielt(false));
    } else {
      v.pause();
    }
  }, [id, quelle]);

  useEffect(() => {
    const beiAnderem = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) ref.current?.pause();
    };
    window.addEventListener(EREIGNIS, beiAnderem);
    return () => window.removeEventListener(EREIGNIS, beiAnderem);
  }, [id]);

  const videoProps = {
    ref,
    playsInline: true,
    preload: "none" as const,
    className: "handy-video",
    "data-sichtbar": sichtbar,
    onPlaying: () => {
      setSpielt(true);
      setSichtbar(true);
    },
    onPause: () => setSpielt(false),
    onEnded: zuruecksetzen,
  };

  return { videoProps, spielt, sichtbar, umschalten, zuruecksetzen };
}
