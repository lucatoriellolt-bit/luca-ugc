import { WorkSeite } from "@/components/seiten/WorkSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("de", "work", "/work/");

export default function Seite() {
  return <WorkSeite sprache="de" />;
}
