#!/usr/bin/env node
/**
 * Serves the static build (out/) on http://localhost:3961 (or PORT), for checking pages and taking pictures. Local use
 * only: a production host serves out/ itself. Folder addresses get their index.html; anything else missing gets 404.html.
 */
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { headersFor, parseHeaders } from "./headers.mjs";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const PORT = Number(process.env.PORT ?? 3961);
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".ico": "image/x-icon", ".yml": "text/yaml" };

/** The file a request path maps to inside out/, or null when there is none (never a path outside out/). */
export function fileFor(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  let file = path.join(OUT, clean);
  if (!file.startsWith(OUT)) return null;
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html");
  return existsSync(file) ? file : null;
}

// The headers Cloudflare Pages would add, from out/_headers, so local checks see the same policies.
const RULES = existsSync(path.join(OUT, "_headers")) ? parseHeaders(readFileSync(path.join(OUT, "_headers"), "utf8")) : [];

createServer((req, res) => {
  const file = fileFor(req.url ?? "/");
  const status = file ? 200 : 404;
  const served = file ?? path.join(OUT, "404.html");
  const extra = Object.fromEntries(headersFor(RULES, (req.url ?? "/").split("?")[0]));
  res.writeHead(status, { ...extra, "content-type": TYPES[path.extname(served)] ?? "application/octet-stream" });
  createReadStream(served).pipe(res);
}).listen(PORT, () => console.log(`Serving out/ on http://localhost:${PORT}`));
