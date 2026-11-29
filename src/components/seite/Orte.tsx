/* eslint-disable @next/next/no-img-element */
import { Bild } from "@/components/handy/Bild";
import { pfad } from "@/lib/pfad";
import { Auffaechern } from "./Auffaechern";

// Reihenfolge wie im Design; die Bildausschnitte sind schon in die Dateien gerechnet.
const orte = [
  { kuerzel: "a", alt: "Luca at a lake in front of the Alps" },
  { kuerzel: "h", alt: "Calm interior with plants and warm light" },
  { kuerzel: "c", alt: "Pool under palm trees by the sea" },
  { kuerzel: "j", alt: "Hiker above a turquoise mountain lake" },
  { kuerzel: "g", alt: "Breakfast table with croissants and flowers" },
  { kuerzel: "d", alt: "Forest lake under a blue sky" },
  { kuerzel: "b", alt: "Luca standing at a mirror-still mountain lake" },
  { kuerzel: "i", alt: "Autumn tree at a mountain lake" },
];

/** „Your next ad could be shot here.“ mit acht Postkarten, 4 x 2 (auf dem Handy 2 x 4). */
export function Orte() {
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
          <h2 className="titel text-[length:var(--text-h2)]">Your next ad could be shot here.</h2>
          <p className="m-0">Choose your character. From calm interiors to the Swiss Alps, your brand can become part of different worlds.</p>
        </div>
        <div id="orte-raster" className="grid grid-cols-2 gap-x-3 gap-y-4 min-[761px]:grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] min-[761px]:gap-x-6 min-[761px]:gap-y-[30px]">
          {orte.map((o) => (
            <div key={o.kuerzel} className="postkarte box-border max-[760px]:!p-[6px] max-[760px]:!pb-[22px]">
              <Bild
                basis={`/images/orte/loc-${o.kuerzel}`}
                breiten={[360, 720]}
                breite={720}
                hoehe={900}
                sizes="(max-width: 760px) 44vw, 270px"
                alt={o.alt}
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
