import { Startseite } from "@/components/seiten/Startseite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("de", "start", "/");

export default function Seite() {
  return <Startseite sprache="de" />;
}
