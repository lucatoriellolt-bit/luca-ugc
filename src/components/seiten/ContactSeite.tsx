import { Faq } from "@/components/seite/Faq";
import { KontaktBereich } from "@/components/seite/KontaktBereich";
import type { Sprache } from "@/lib/texte";
import { Muster } from "@/components/seite/Muster";

export function ContactSeite({ sprache }: { sprache: Sprache }) {
  return (
    <Muster seite="contact">
      <KontaktBereich alsSeitentitel sprache={sprache} />
      <Faq sprache={sprache} />
    </Muster>
  );
}
