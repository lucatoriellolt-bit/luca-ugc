"use client";

import type { VideoInhalt } from "@/lib/inhalte";
import { pfad } from "@/lib/pfad";
import { Bild } from "./Bild";
import { HandyRahmen, PlaySymbol } from "./HandyRahmen";
import { useHandyVideo } from "./useHandyVideo";

/** Ein Handy, das sein Video beim Tap im Handy abspielt (mit Ton). Erneuter Tap pausiert. */
export function VideoHandy({ video, sizes = "250px", wichtig = false }: { video: VideoInhalt; sizes?: string; wichtig?: boolean }) {
  const { videoProps, spielt, umschalten } = useHandyVideo(video.id, pfad(video.video));
  return (
    <button
      type="button"
      className="handy-knopf"
      onClick={umschalten}
      aria-label={`${spielt ? "Pause" : "Play"} the ${video.name} video`}
      aria-pressed={spielt}
    >
      <HandyRahmen>
        <Bild basis={video.poster} breiten={[400, 540, 720]} breite={720} hoehe={1280} sizes={sizes} alt={video.alt} wichtig={wichtig} />
        <video {...videoProps} aria-label={`${video.name} video`} />
        <PlaySymbol sichtbar={!spielt} />
      </HandyRahmen>
    </button>
  );
}
