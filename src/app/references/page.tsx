import { ReferencesSeite } from "@/components/seiten/ReferencesSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("en", "references", "/references/");

export default function Seite() {
  return <ReferencesSeite sprache="en" />;
}
