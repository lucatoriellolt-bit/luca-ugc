"use client";

import { useEffect, useState } from "react";

// Weicher Seitenwechsel: Beim Wechsel auf eine andere Seite blendet der Inhalt kurz ein.
// Beim allerersten Laden passiert nichts, damit die Seite sofort steht.
let ersterAufruf = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const [weich] = useState(() => typeof window !== "undefined" && !ersterAufruf);
  useEffect(() => {
    ersterAufruf = false;
  }, []);
  return <div className={weich ? "seitenwechsel" : undefined}>{children}</div>;
}
