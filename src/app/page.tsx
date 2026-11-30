import { Startseite } from "@/components/seiten/Startseite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("en", "start", "/");

export default function Seite() {
  return <Startseite sprache="en" />;
}
