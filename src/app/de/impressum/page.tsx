import { ImpressumSeite } from "@/components/seiten/ImpressumSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("de", "impressum", "/impressum/");

export default function Seite() {
  return <ImpressumSeite sprache="de" />;
}
