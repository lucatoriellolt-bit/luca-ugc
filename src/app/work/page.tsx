import { WorkSeite } from "@/components/seiten/WorkSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("en", "work", "/work/");

export default function Seite() {
  return <WorkSeite sprache="en" />;
}
