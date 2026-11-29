import Link from "next/link";

const karten = [
  { t: "UGC videos", s: "Ads for social media that feel real.", icon: "M10 6h20v36H10z M17 38h6" },
  { t: "Founder content", s: "You in front of the camera, for your brand.", icon: "M20 20a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M6 42c0-9 6-14 14-14s14 5 14 14" },
  { t: "Photos", s: "Photos of your product, shot on location.", icon: "M5 13h8l3-5h8l3 5h8v26H5z M20 33a7 7 0 1 0 0-14 7 7 0 0 0 0 14z" },
];

/** Die drei Leistungen aus dem Kontaktformular als Karten. */
export function Leistungen() {
  return (
    <section className="seite flex flex-col gap-10 py-[80px] min-[761px]:py-[104px]">
      <h2 className="titel text-[length:var(--text-h2)]">What you can request</h2>
      <div className="grid grid-cols-1 gap-5 min-[760px]:grid-cols-3">
        {karten.map((k) => (
          <div key={k.t} className="flex flex-col items-start gap-3 rounded-[26px] bg-white p-7">
            <svg aria-hidden="true" viewBox="0 0 40 48" width="40" height="48" fill="none" stroke="#1B0A02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={k.icon} />
            </svg>
            <h3 className="titel text-[24px]">{k.t}</h3>
            <p className="m-0 text-[15px]">{k.s}</p>
            <Link className="pill pill-dunkel titel mt-2 text-[16px]" href="/contact/">
              Request
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
