/** Sichtbar markierter Platzhalter für Inhalte, die Luca noch liefert. Vor der Veröffentlichung darf keiner übrig sein. */
export function Offen({ children }: { children: React.ReactNode }) {
  return <span data-todo="true">{children}</span>;
}
