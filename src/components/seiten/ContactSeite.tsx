import { Faq } from "@/components/seite/Faq";
import { KontaktBereich } from "@/components/seite/KontaktBereich";
import type { Sprache } from "@/lib/texte";

export function ContactSeite({ sprache }: { sprache: Sprache }) {
  return (
    <>
      <KontaktBereich alsSeitentitel sprache={sprache} />
      <Faq sprache={sprache} />
    </>
  );
}
