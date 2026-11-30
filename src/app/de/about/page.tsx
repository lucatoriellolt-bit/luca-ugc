import { AboutSeite } from "@/components/seiten/AboutSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("de", "about", "/about/");

export default function Seite() {
  return <AboutSeite sprache="de" />;
}
