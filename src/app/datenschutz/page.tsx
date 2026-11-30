import { DatenschutzSeite } from "@/components/seiten/DatenschutzSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("en", "datenschutz", "/datenschutz/");

export default function Seite() {
  return <DatenschutzSeite sprache="en" />;
}
