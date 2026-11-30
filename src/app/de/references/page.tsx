import { ReferencesSeite } from "@/components/seiten/ReferencesSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("de", "references", "/references/");

export default function Seite() {
  return <ReferencesSeite sprache="de" />;
}
