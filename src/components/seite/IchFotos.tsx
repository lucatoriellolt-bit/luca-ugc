/* eslint-disable @next/next/no-img-element */
import { Bild } from "@/components/handy/Bild";
import { pfad } from "@/lib/pfad";

/** Zwei Fotos als Postkarten: gross das Sofa-Foto, klein das Porträt, dazu „That’s me“ und das Strich-Bündel. */
export function IchFotos({ sofort = false }: { sofort?: boolean }) {
  return (
    <div className="relative min-h-[680px]">
      <img
        src={pfad("/grafik/strich-buendel.svg")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={110}
        height={120}
        className="absolute left-[3%] top-[200px] h-[120px] w-[110px]"
      />
      <div className="postkarte absolute right-0 top-0 box-border w-[66%] rotate-2">
        <Bild
          basis="/images/ich/sofa"
          breiten={[480, 960]}
          breite={960}
          hoehe={1707}
          sizes="(max-width: 760px) 60vw, 360px"
          alt="Luca on the sofa with his camera"
          className="block h-[540px] w-full object-cover object-[50%_15%]"
          wichtig={sofort}
        />
      </div>
      <div className="postkarte absolute bottom-0 left-[3%] box-border w-[37%] -rotate-[5deg]">
        <Bild
          basis="/images/ich/portrait"
          breiten={[320, 640]}
          breite={640}
          hoehe={1249}
          sizes="(max-width: 760px) 34vw, 200px"
          alt="Luca looking into the camera"
          className="block h-[290px] w-full object-cover object-[50%_45%]"
        />
      </div>
      <div className="absolute left-[2%] top-6 flex -rotate-[16deg] flex-col items-center gap-[2px]">
        <span className="notiz whitespace-nowrap text-[38px]">That’s me</span>
        <img src={pfad("/grafik/pfeil-schwung.svg")} alt="" aria-hidden="true" width={74} height={70} loading="lazy" />
      </div>
    </div>
  );
}
