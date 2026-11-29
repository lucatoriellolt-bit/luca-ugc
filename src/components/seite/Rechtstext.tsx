/** Rahmen für Impressum und Datenschutz (Deutsch). */
export function Rechtstext({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <div lang="de" className="seite pb-[96px] pt-[48px] min-[761px]:pt-[64px]">
      <article className="rechtstext flex max-w-[760px] flex-col gap-5">
        <h1 className="titel text-[length:var(--text-h2)]">{titel}</h1>
        {children}
      </article>
    </div>
  );
}
