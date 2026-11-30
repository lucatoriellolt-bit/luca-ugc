import "./muster.css";

export type MusterSeite = "work" | "references" | "why-ugc" | "about" | "contact";

/** Rahmen um eine Unterseite: legt große, selbst gezeichnete Formen hinter die Abschnitte (siehe muster.css). */
export function Muster({ seite, children }: { seite: MusterSeite; children: React.ReactNode }) {
  return (
    <div className="muster" data-seite={seite}>
      {children}
    </div>
  );
}
