"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/inhalte";

/**
 * Navigation, auf allen Seiten gleich: warmweisse Leiste mit feiner Trennlinie zum Inhalt.
 * Die aktive Seite trägt einen Unterstrich, der beim Seitenwechsel mitwandert.
 * Auf schmalen Bildschirmen stehen Logo und Contact oben, die Links in einer Zeile darunter.
 */
export function Navigation() {
  const pfad = (usePathname() ?? "/").replace(/\/$/, "") || "/";
  const aktiv = (href: string) => pfad === href.replace(/\/$/, "");

  return (
    <div className="border-b-2 border-espresso/10 bg-warmweiss">
      <nav
        aria-label="Main"
        className="seite flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pb-[10px] pt-[14px] min-[761px]:gap-x-8 min-[761px]:gap-y-3 min-[761px]:pb-[16px] min-[761px]:pt-[16px]"
      >
        <Link href="/" className="flex items-baseline gap-2 no-underline min-[400px]:gap-3" title="Home" aria-current={pfad === "/" ? "page" : undefined}>
          <span className="display text-[30px] leading-none min-[400px]:text-[34px]">ugc</span>{" "}
          <span className="titel text-[14px] !tracking-[0.16em] min-[400px]:text-[16px] min-[761px]:text-[18px] min-[761px]:!tracking-[0.2em]">
            by Luca Toriello
          </span>
        </Link>
        <Link
          href="/contact/"
          aria-current={aktiv("/contact/") ? "page" : undefined}
          className="nav-contact pill pill-dunkel titel order-2 !min-h-[44px] !px-4 text-[15px] min-[761px]:order-3 min-[761px]:!min-h-[48px] min-[761px]:!px-7 min-[761px]:text-[18px]"
        >
          Contact
        </Link>
        <ul className="order-3 m-0 flex w-full list-none items-center justify-between gap-x-3 p-0 min-[761px]:order-2 min-[761px]:ml-auto min-[761px]:w-auto min-[761px]:justify-start min-[761px]:gap-x-7">
          {navigation.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={aktiv(n.href) ? "page" : undefined}
                className="nav-link titel block py-3 text-[15px] !tracking-[0.12em] no-underline min-[761px]:text-[18px] min-[761px]:!tracking-[0.2em]"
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
