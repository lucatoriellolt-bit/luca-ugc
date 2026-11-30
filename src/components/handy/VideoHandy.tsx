"use client";

import { videoLabel, type VideoInhalt } from "@/lib/inhalte";
import type { Sprache } from "@/lib/texte";
import { pfad } from "@/lib/pfad";
import { Bild } from "./Bild";
import { HandyRahmen, PlaySymbol } from "./HandyRahmen";
import { useHandyVideo } from "./useHandyVideo";

/** Ein Handy, das sein Video beim Tap im Handy abspielt (mit Ton). Erneuter Tap pausiert. */
export function VideoHandy({ video, sizes = "250px", wichtig = false, sprache = "en" }: { video: VideoInhalt; sizes?: string; wichtig?: boolean; sprache?: Sprache }) {
  const { videoProps, spielt, umschalten } = useHandyVideo(video.id, pfad(video.video));
  return (
    <button
      type="button"
      className="handy-knopf"
      onClick={umschalten}
      aria-label={videoLabel(sprache, spielt ? "pause" : "play", video.name)}
      data-zeiger={spielt ? "pause" : "play"}
      aria-pressed={spielt}
    >
      <HandyRahmen>
        <Bild basis={video.poster} breiten={[400, 540, 720]} breite={720} hoehe={1280} sizes={sizes} alt={video.alt} wichtig={wichtig} />
        <video {...videoProps} aria-label={video.name} />
        <PlaySymbol sichtbar={!spielt} />
      </HandyRahmen>
    </button>
  );
}
