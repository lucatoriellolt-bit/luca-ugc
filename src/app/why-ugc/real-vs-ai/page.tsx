import { EchtStattKiSeite } from "@/components/seiten/EchtStattKiSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("en", "echtStattKi", "/why-ugc/real-vs-ai/");

export default function Seite() {
  return <EchtStattKiSeite sprache="en" />;
}
