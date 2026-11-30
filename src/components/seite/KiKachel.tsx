import Link from "next/link";
import { HandyRahmen } from "@/components/handy/HandyRahmen";
import { texte, zu, type Sprache } from "@/lib/texte";
import { KiBild } from "./KiBild";

/** Einstieg am Ende von „Why UGC?“: führt auf die Unterseite „Echt statt KI“. */
export function KiKachel({ sprache }: { sprache: Sprache }) {
  const t = texte[sprache].ki;
  return (
    <section className="seite pb-[80px] min-[761px]:pb-[104px]" data-einblenden>
      <Link href={zu(sprache, "/why-ugc/real-vs-ai/")} className="ek-kachel flex flex-wrap items-center gap-x-8 gap-y-5 rounded-[26px] bg-lavendel p-5 no-underline min-[761px]:p-7">
        <span className="block w-[84px] flex-none -rotate-[4deg]">
          <HandyRahmen>
            <span className="ek-clip">
              <KiBild kennung="ek-kachel" alt={t.altKi} />
            </span>
          </HandyRahmen>
        </span>
        <span className="flex min-w-[min(240px,100%)] flex-1 flex-col items-start gap-3">
          <span className="notiz text-[28px]">{t.kachel.notiz}</span>
          <span className="titel text-[clamp(24px,2.6vw,34px)]">{t.kachel.titel}</span>
          <span className="pill pill-dunkel titel text-[19px]">{t.kachel.knopf}</span>
        </span>
      </Link>
    </section>
  );
}
