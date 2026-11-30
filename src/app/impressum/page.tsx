import { ImpressumSeite } from "@/components/seiten/ImpressumSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("en", "impressum", "/impressum/");

export default function Seite() {
  return <ImpressumSeite sprache="en" />;
}
