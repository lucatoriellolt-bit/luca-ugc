import { ContactSeite } from "@/components/seiten/ContactSeite";
import { seitenMeta } from "@/lib/meta";

export const metadata = seitenMeta("en", "contact", "/contact/");

export default function Seite() {
  return <ContactSeite sprache="en" />;
}
