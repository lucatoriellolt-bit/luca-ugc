import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const adresse = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lucatoriellolt-bit.github.io/luca-ugc").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work/", "/references/", "/why-ugc/", "/about/", "/contact/"].map((p) => ({
    url: `${adresse}${p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
