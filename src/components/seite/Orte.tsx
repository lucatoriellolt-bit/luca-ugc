/* eslint-disable @next/next/no-img-element */
import { Bild } from "@/components/handy/Bild";
import { pfad } from "@/lib/pfad";
import { texte, type Sprache } from "@/lib/texte";
import { Auffaechern } from "./Auffaechern";

// Reihenfolge wie im Design; die Bildausschnitte sind schon in die Dateien gerechnet.
const kuerzel = ["a", "h", "c", "j", "g", "d", "b", "i"];

/** „Your next ad could be shot here.“ mit acht Postkarten, 4 x 2 (auf dem Handy 2 x 4). */
export function Orte({ sprache = "en" }: { sprache?: Sprache }) {
  const t = texte[sprache].orte;
  return (
    <section className="relative border-t-2 border-espresso/10">
      <img
        src={pfad("/grafik/wellen.svg")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={420}
        height={200}
        className="absolute right-[3%] top-[34px] h-[200px] w-[420px] max-[760px]:hidden"
      />
      <div className="seite relative flex flex-col gap-11 pb-[88px] pt-[80px] min-[761px]:pb-[116px] min-[761px]:pt-[104px]">
        <div className="flex max-w-[640px] flex-col gap-[14px]">
          <h2 className="titel text-[length:var(--text-h2)]">{t.titel}</h2>
          <p className="m-0">{t.text}</p>
        </div>
        <div id="orte-raster" className="grid grid-cols-2 gap-x-3 gap-y-4 min-[761px]:grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] min-[761px]:gap-x-6 min-[761px]:gap-y-[30px]">
          {kuerzel.map((k, i) => (
            <div key={k} className="postkarte box-border max-[760px]:!p-[6px] max-[760px]:!pb-[22px]">
              <Bild
                basis={`/images/orte/loc-${k}`}
                breiten={[360, 720]}
                breite={720}
                hoehe={900}
                sizes="(max-width: 760px) 44vw, 270px"
                alt={t.alts[i]}
                className="block aspect-[4/5] h-auto w-full object-cover"
              />
            </div>
          ))}
        </div>
        <Auffaechern zielId="orte-raster" />
      </div>
    </section>
  );
}
