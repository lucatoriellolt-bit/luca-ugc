import Link from "next/link";
import { texte, zu, type Sprache } from "@/lib/texte";

const icons = ["M10 6h20v36H10z M17 38h6", "M20 20a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M6 42c0-9 6-14 14-14s14 5 14 14", "M5 13h8l3-5h8l3 5h8v26H5z M20 33a7 7 0 1 0 0-14 7 7 0 0 0 0 14z"];

/** Die drei Leistungen aus dem Kontaktformular als Karten. */
export function Leistungen({ sprache = "en" }: { sprache?: Sprache }) {
  const t = texte[sprache].leistungen;
  return (
    <section className="seite flex flex-col gap-10 py-[80px] min-[761px]:py-[104px]">
      <h2 className="titel text-[length:var(--text-h2)]">{t.titel}</h2>
      <div className="grid grid-cols-1 gap-5 min-[760px]:grid-cols-3">
        {t.karten.map((k, i) => (
          <div key={k.t} className="karte flex flex-col items-start gap-3 rounded-[26px] bg-weiss p-7">
            <svg aria-hidden="true" viewBox="0 0 40 48" width="40" height="48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={icons[i]} />
            </svg>
            <h3 className="titel text-[24px]">{k.t}</h3>
            <p className="m-0 text-[15px]">{k.s}</p>
            <Link className="pill pill-dunkel titel mt-2 text-[16px]" href={zu(sprache, "/contact/")}>
              {t.anfragen}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
