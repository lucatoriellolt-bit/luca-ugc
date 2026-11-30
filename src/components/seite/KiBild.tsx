import "./echt-statt-ki.css";

/** Gezeichnetes KI-Gesicht: zu glatt, zu symmetrisch, rote Augen, zu viele Zähne, sechs Finger. */
export function KiBild({ kennung, alt }: { kennung: string; alt: string }) {
  const figur = `${kennung}-figur`;
  const zaehne = [68, 74, 80, 86, 92, 98, 104, 110];
  const finger = [0, 1, 2, 3, 4, 5];
  return (
    <svg viewBox="0 0 180 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt}>
      <defs>
        <linearGradient id={`${kennung}-hg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2b63" />
          <stop offset="0.55" stopColor="#1d1430" />
          <stop offset="1" stopColor="#0c070f" />
        </linearGradient>
        <radialGradient id={`${kennung}-licht`} cx="0.5" cy="0.42" r="0.6">
          <stop offset="0" stopColor="#7c6cf0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7c6cf0" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${kennung}-zeilen`} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1.2" fill="#000" opacity="0.2" />
        </pattern>
        <clipPath id={`${kennung}-streifen-1`}>
          <rect x="0" y="146" width="180" height="20" />
        </clipPath>
        <clipPath id={`${kennung}-streifen-2`}>
          <rect x="0" y="190" width="180" height="26" />
        </clipPath>
        <g id={figur}>
          {/* Schultern und Hals */}
          <path d="M14 320 C 16 268, 50 250, 90 250 C 130 250, 164 268, 166 320 Z" fill="#0b0910" />
          <path d="M62 262 C 74 276, 106 276, 118 262" fill="none" stroke="#2a2340" strokeWidth="3" strokeLinecap="round" />
          <rect x="76" y="212" width="28" height="46" rx="11" fill="#b4badb" />
          {/* Kopf: glatt und vollkommen symmetrisch */}
          <path d="M52 134 C 52 90, 128 90, 128 134 L126 178 C 124 208, 104 228, 90 228 C 76 228, 56 208, 54 178 Z" fill="#d2d7f0" />
          <path d="M90 100 L90 228" stroke="#c3c9e8" strokeWidth="1" />
          {/* Haar wie aus einem Guss */}
          <path d="M47 142 C 36 86, 74 62, 92 64 C 122 60, 146 90, 133 142 C 130 118, 116 106, 90 106 C 64 106, 50 118, 47 142 Z" fill="#14080a" />
          <path d="M64 84 C 78 72, 104 72, 118 84" fill="none" stroke="#3d2a33" strokeWidth="2.4" strokeLinecap="round" />
          {/* Brauen: nach innen gezogen */}
          <path d="M58 138 L84 149" stroke="#14080a" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M122 138 L96 149" stroke="#14080a" strokeWidth="5.5" strokeLinecap="round" />
          {/* Augen */}
          <ellipse cx="73" cy="160" rx="10.5" ry="6.6" fill="#12070c" />
          <ellipse cx="107" cy="160" rx="10.5" ry="6.6" fill="#12070c" />
          <circle cx="73" cy="160" r="4.8" fill="#ff3b3b" />
          <circle cx="107" cy="160" r="4.8" fill="#ff3b3b" />
          <circle cx="74.4" cy="158.6" r="1.3" fill="#fff" />
          <circle cx="108.4" cy="158.6" r="1.3" fill="#fff" />
          {/* Nase */}
          <path d="M90 166 L86 186 L94 186" fill="none" stroke="#9aa1c8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Grinsen mit zu vielen Zähnen */}
          <path d="M60 194 C 72 218, 108 218, 120 194 C 104 201, 76 201, 60 194 Z" fill="#fff" stroke="#14080a" strokeWidth="2.6" strokeLinejoin="round" />
          {zaehne.map((x) => (
            <path key={x} d={`M${x} ${199} L${x} ${x < 74 || x > 104 ? 205 : 210}`} stroke="#14080a" strokeWidth="1.3" />
          ))}
        </g>
      </defs>

      <rect width="180" height="320" fill={`url(#${kennung}-hg)`} />
      <rect width="180" height="320" fill={`url(#${kennung}-licht)`} />
      {/* Raster im Hintergrund */}
      <g stroke="#8f84ff" strokeOpacity="0.16" strokeWidth="1">
        <path d="M0 60 H180 M0 120 H180 M0 180 H180 M0 240 H180 M0 300 H180" />
        <path d="M30 0 V320 M90 0 V320 M150 0 V320" />
      </g>

      <use href={`#${figur}`} />
      <circle className="ek-glut" cx="73" cy="160" r="15" fill="#ff3b3b" opacity="0.3" />
      <circle className="ek-glut" cx="107" cy="160" r="15" fill="#ff3b3b" opacity="0.3" />

      {/* Störungen: zwei Streifen der Figur springen zur Seite */}
      <g clipPath={`url(#${kennung}-streifen-1)`}>
        <g className="ek-riss" data-nr="1">
          <use href={`#${figur}`} />
        </g>
      </g>
      <g clipPath={`url(#${kennung}-streifen-2)`}>
        <g className="ek-riss" data-nr="2">
          <use href={`#${figur}`} />
        </g>
      </g>
      <rect className="ek-balken" x="0" y="144" width="180" height="2.4" fill="#5ff3ff" />
      <rect className="ek-balken" x="0" y="166" width="180" height="1.6" fill="#ff3b3b" />

      {/* Hand mit sechs Fingern */}
      <g className="ek-hand">
        <rect x="126" y="246" width="38" height="34" rx="12" fill="#d2d7f0" />
        {finger.map((n) => (
          <rect key={n} x={126.4 + n * 6.4} y={n === 0 || n === 5 ? 224 : n === 2 || n === 3 ? 212 : 217} width="5" height="38" rx="2.5" fill="#d2d7f0" stroke="#b4badb" strokeWidth="0.8" />
        ))}
        <rect x="116" y="252" width="16" height="6" rx="3" fill="#d2d7f0" transform="rotate(-28 124 255)" />
      </g>

      <rect width="180" height="320" fill={`url(#${kennung}-zeilen)`} />
    </svg>
  );
}
