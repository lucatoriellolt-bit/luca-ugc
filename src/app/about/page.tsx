import { AboutSeite } from "@/components/seiten/AboutSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("en", "about", "/about/");

export default function Seite() {
  return <AboutSeite sprache="en" />;
}
