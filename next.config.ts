import type { NextConfig } from "next";

const istEntwicklung = process.env.NODE_ENV === "development";

// GitHub Pages liefert die Seite unter /<repository>/ aus. Für eine eigene Domain leer lassen.
// Beispiel: NEXT_PUBLIC_BASE_PATH=/luca-ugc npm run build
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // Die interne Referenz (Leanas Seite) liegt in Dateien mit der Endung .ref.tsx.
  // Diese Endung gilt nur im Entwicklungsmodus als Seite; im Export existieren die Routen nicht.
  pageExtensions: istEntwicklung ? ["tsx", "ts", "ref.tsx"] : ["tsx", "ts"],
};

export default nextConfig;
