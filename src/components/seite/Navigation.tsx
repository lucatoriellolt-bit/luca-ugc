"use client";

import Link from "next/link";
import { texte, zu } from "@/lib/texte";
import { useSprache } from "./sprache";
import { Sprachwahl } from "./Sprachwahl";

/**
 * Navigation, auf allen Seiten gleich: warmweisse Leiste mit feiner Trennlinie zum Inhalt.
 * Die aktive Seite trägt einen Unterstrich, der beim Seitenwechsel mitwandert.
 * Rechts der Sprachumschalter und Contact. Auf schmalen Bildschirmen stehen die Links in einer Zeile darunter.
 */
export function Navigation() {
  const { sprache, rest } = useSprache();
  const t = texte[sprache].nav;
  // Unterseiten zählen zu ihrer Hauptseite (z. B. /why-ugc/real-vs-ai/ zu Why UGC?).
  const aktiv = (href: string) => rest.startsWith(href);
  const links = [
    { name: t.work, href: "/work/" },
    { name: t.references, href: "/references/" },
    { name: t.whyUgc, href: "/why-ugc/" },
    { name: t.about, href: "/about/" },
  ];

  return (
    <div className="relative z-[40] border-b-2 border-espresso/10 bg-warmweiss">
      <nav
        aria-label={t.haupt}
        className="seite flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pb-[10px] pt-[14px] min-[761px]:gap-x-5 min-[761px]:gap-y-3 min-[1100px]:gap-x-8 min-[761px]:pb-[16px] min-[761px]:pt-[16px]"
      >
        <Link href={zu(sprache, "/")} className="flex items-baseline gap-[6px] no-underline min-[390px]:gap-2 min-[440px]:gap-3" title={t.home} aria-current={rest === "/" ? "page" : undefined}>
          <span className="display text-[clamp(24px,7.2vw,28px)] leading-none min-[440px]:text-[34px]">ugc</span>{" "}
          <span className="titel whitespace-nowrap text-[clamp(10px,3.1vw,12px)] !tracking-[0.08em] min-[390px]:!tracking-[0.12em] min-[440px]:text-[15px] min-[440px]:!tracking-[0.16em] min-[761px]:!tracking-[0.14em] min-[1100px]:text-[18px] min-[1100px]:!tracking-[0.2em]">
            by Luca Toriello
          </span>
        </Link>
        <div className="order-2 flex items-center gap-2 min-[761px]:order-3 min-[761px]:gap-3">
          <Sprachwahl />
          <Link
            href={zu(sprache, "/contact/")}
            aria-current={aktiv("/contact/") ? "page" : undefined}
            className="nav-contact pill pill-dunkel titel !min-h-[44px] !px-[clamp(10px,3.6vw,16px)] text-[clamp(13px,3.8vw,15px)] min-[761px]:!min-h-[48px] min-[761px]:!px-5 min-[761px]:text-[16px] min-[1100px]:!px-7 min-[1100px]:text-[18px]"
          >
            {t.contact}
          </Link>
        </div>
        <ul className="order-3 m-0 flex w-full list-none items-center justify-between gap-x-3 p-0 min-[761px]:order-2 min-[761px]:ml-auto min-[761px]:w-auto min-[761px]:justify-start min-[761px]:gap-x-4 min-[1100px]:gap-x-7">
          {links.map((n) => (
            <li key={n.href}>
              <Link
                href={zu(sprache, n.href)}
                aria-current={aktiv(n.href) ? "page" : undefined}
                className="nav-link titel block whitespace-nowrap py-3 text-[clamp(11.5px,3.8vw,15px)] !tracking-[0.12em] no-underline min-[761px]:text-[16px] min-[1100px]:text-[18px] min-[1100px]:!tracking-[0.2em]"
              >
                {n.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
