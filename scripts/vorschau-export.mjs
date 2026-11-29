// Liefert den statischen Export (out/) so aus wie GitHub Pages: unter /<repository>/.
// Aufruf: NEXT_PUBLIC_BASE_PATH=/luca-ugc npm run build && node scripts/vorschau-export.mjs /luca-ugc 4173
// Mit "h2" als drittem Argument: HTTPS mit HTTP/2 und selbst signiertem Zertifikat (wie GitHub Pages HTTP/2 spricht),
// für eine faire Lighthouse-Messung: node scripts/vorschau-export.mjs /luca-ugc 4174 h2
import http from "node:http";
import http2 from "node:http2";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const [basis = "", port = "4173", modus = ""] = process.argv.slice(2);
const OUT = path.resolve(import.meta.dirname, "../out");
const typen = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".mp4": "video/mp4", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain", ".ico": "image/x-icon", ".json": "application/json" };

const bedienen = (req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (basis && !p.startsWith(basis)) {
      res.writeHead(404).end("ausserhalb des Basispfads");
      return;
    }
    p = p.slice(basis.length) || "/";
    let datei = path.join(OUT, p);
    if (!datei.startsWith(OUT)) return res.writeHead(403).end();
    if (fs.existsSync(datei) && fs.statSync(datei).isDirectory()) datei = path.join(datei, "index.html");
    if (!fs.existsSync(datei)) {
      res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
      return fs.createReadStream(path.join(OUT, "404.html")).pipe(res);
    }
    const groesse = fs.statSync(datei).size;
    const kopf = { "content-type": typen[path.extname(datei)] ?? "application/octet-stream", "accept-ranges": "bytes", "cache-control": "max-age=600" };
    const bereich = /bytes=(\d+)-(\d*)/.exec(req.headers.range ?? "");
    if (bereich) {
      const von = +bereich[1];
      const bis = bereich[2] ? +bereich[2] : groesse - 1;
      res.writeHead(206, { ...kopf, "content-range": `bytes ${von}-${bis}/${groesse}`, "content-length": bis - von + 1 });
      return fs.createReadStream(datei, { start: von, end: bis }).pipe(res);
    }
    // Textdateien komprimiert ausliefern, wie GitHub Pages es tut
    if (/\.(html|js|css|svg|txt|xml|json)$/.test(datei) && /gzip/.test(req.headers["accept-encoding"] ?? "")) {
      res.writeHead(200, { ...kopf, "content-encoding": "gzip", vary: "accept-encoding" });
      return fs.createReadStream(datei).pipe(zlib.createGzip()).pipe(res);
    }
    res.writeHead(200, { ...kopf, "content-length": groesse });
    fs.createReadStream(datei).pipe(res);
};

if (modus === "h2") {
  const dir = path.resolve(import.meta.dirname, "../.cache/zertifikat");
  if (!fs.existsSync(path.join(dir, "cert.pem"))) {
    fs.mkdirSync(dir, { recursive: true });
    execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "30", "-subj", "/CN=localhost", "-keyout", path.join(dir, "key.pem"), "-out", path.join(dir, "cert.pem")], { stdio: "ignore" });
  }
  http2
    .createSecureServer({ key: fs.readFileSync(path.join(dir, "key.pem")), cert: fs.readFileSync(path.join(dir, "cert.pem")), allowHTTP1: true }, bedienen)
    .listen(+port, () => console.log(`Export unter https://localhost:${port}${basis}/ (HTTP/2)`));
} else {
  http.createServer(bedienen).listen(+port, () => console.log(`Export unter http://localhost:${port}${basis}/`));
}
