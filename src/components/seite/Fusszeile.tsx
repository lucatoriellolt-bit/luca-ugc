import Link from "next/link";

export function Fusszeile() {
  return (
    <footer className="seite flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pb-[30px] pt-[26px] text-[14px] max-[760px]:pb-[96px]">
      <span>© 2026 Luca Toriello</span>
      <div className="flex flex-wrap gap-x-7">
        <Link href="/why-ugc/" className="py-3 underline">
          Why UGC?
        </Link>
        <Link href="/impressum/" className="py-3 underline">
          Impressum
        </Link>
        <Link href="/datenschutz/" className="py-3 underline">
          Datenschutz
        </Link>
      </div>
    </footer>
  );
}
