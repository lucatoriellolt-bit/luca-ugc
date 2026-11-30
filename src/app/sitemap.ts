import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const adresse = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lucatoriellolt-bit.github.io/luca-ugc").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const seiten = ["/", "/work/", "/references/", "/why-ugc/", "/why-ugc/real-vs-ai/", "/about/", "/contact/"];
  return ["", "/de"].flatMap((vor) =>
    seiten.map((p) => ({
      url: `${adresse}${vor}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.7,
      alternates: { languages: { en: `${adresse}${p}`, de: `${adresse}/de${p}` } },
    })),
  );
}
