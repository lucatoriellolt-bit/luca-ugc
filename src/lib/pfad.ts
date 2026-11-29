// GitHub Pages liefert unter /<repository>/ aus. Alle Pfade zu Dateien in public/ laufen hier durch.
const basis = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function pfad(p: string): string {
  return `${basis}${p}`;
}
