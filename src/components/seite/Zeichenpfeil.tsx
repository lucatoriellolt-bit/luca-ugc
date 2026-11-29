/** Handgezeichneter Pfeil, der sich zeichnet, sobald der Elternblock [data-da] trägt. */
export function Zeichenpfeil({ d, kopf, className, verzug = 0 }: { d: string; kopf: string; className?: string; verzug?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 60" className={`zeichnen ${className ?? ""}`} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} pathLength={1} style={{ transitionDelay: `${verzug}ms` }} />
      <path d={kopf} pathLength={1} style={{ transitionDelay: `${verzug + 500}ms` }} />
    </svg>
  );
}
