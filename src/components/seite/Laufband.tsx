/* eslint-disable @next/next/no-img-element */
import { pfad } from "@/lib/pfad";
import { texte, type Sprache } from "@/lib/texte";


/** Laufband zwischen zwei Abschnitten. Hält an, wenn die Maus darüber liegt. */
export function Laufband({ sprache = "en" }: { sprache?: Sprache }) {
  const teile = texte[sprache].laufband;
  const reihe = (versteckt: boolean) => (
    <span className="flex flex-none items-center" aria-hidden={versteckt || undefined}>
      {teile.map((t) => (
        <span key={t} className="flex items-center">
          <span className="titel px-6 text-[20px] min-[761px]:text-[24px]">{t}</span>
          <img src={pfad("/grafik/strich-buendel.svg")} alt="" width={28} height={30} loading="lazy" className="h-[30px] w-[28px]" />
        </span>
      ))}
    </span>
  );
  return (
    <div className="relative z-[2] overflow-hidden border-b-2 border-espresso bg-band py-4">
      <div className="laufband">
        {reihe(false)}
        {reihe(true)}
      </div>
    </div>
  );
}
