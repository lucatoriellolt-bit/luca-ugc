import type { ReactNode } from "react";

/** Eigener Handy-Rahmen (CSS). Der Inhalt füllt den Bildschirm. */
export function HandyRahmen({ children }: { children: ReactNode }) {
  return (
    <span className="handy">
      <span aria-hidden="true" className="handy-taste" style={{ left: "-1.1cqw", top: "15.5%", height: "3.4%" }} />
      <span aria-hidden="true" className="handy-taste" style={{ left: "-1.1cqw", top: "22.5%", height: "6.4%" }} />
      <span aria-hidden="true" className="handy-taste" style={{ left: "-1.1cqw", top: "30.5%", height: "6.4%" }} />
      <span aria-hidden="true" className="handy-taste" style={{ right: "-1.1cqw", top: "25%", height: "10%" }} />
      <span className="handy-koerper">
        <span className="handy-blende">
          <span className="handy-schirm">{children}</span>
        </span>
      </span>
      <span aria-hidden="true" className="handy-notch" />
    </span>
  );
}

export function PlaySymbol({ sichtbar }: { sichtbar: boolean }) {
  return (
    <span aria-hidden="true" className="handy-play" style={{ opacity: sichtbar ? 1 : 0 }}>
      <svg viewBox="0 0 24 24">
        <path d="M7 4 L20 12 L7 20 Z" fill="#fff" />
      </svg>
    </span>
  );
}
