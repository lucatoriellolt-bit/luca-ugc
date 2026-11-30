import { WhyUgcSeite } from "@/components/seiten/WhyUgcSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("en", "whyUgc", "/why-ugc/");

export default function Seite() {
  return <WhyUgcSeite sprache="en" />;
}
