import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

const root = resolve("out");
const port = Number(process.env.PORT || 4173);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".woff": "font/woff",
  ".woff2": "font/woff2", ".ico": "image/x-icon"
};
const deploymentConfig = JSON.parse(await readFile(resolve("vercel.json"), "utf8"));
const headerRules = deploymentConfig.headers ?? [];

function headersForPath(pathname) {
  const headers = {};
  for (const rule of headerRules) {
    const pattern = new RegExp("^" + rule.source
      .split("(.*)")
      .map((part) => part.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\    const pattern = "^" + rule.source
      .replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&")
      .replace(/\\\\\(\\\\\.\\\\\*\\\\\)/g, ".*") + "$";"))
      .join(".*") + "$");
    if (!pattern.test(pathname)) continue;
    for (const header of rule.headers ?? []) headers[header.key.toLowerCase()] = header.value;
  }
  return headers;
}

async function resolveFile(pathname) {
  const decoded = decodeURIComponent(pathname);
  const base = resolve(root, "." + decoded);
  if (base !== root && !base.startsWith(root + sep)) return null;
  const candidates = [base, base + ".html", resolve(base, "index.html")];
  for (const candidate of candidates) {
    try {
      const info = await stat(candidate);
      if (info.isFile()) return candidate;
    } catch {}
  }
  return null;
}

createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url || "/", "http://localhost").pathname;
    for (const [name, value] of Object.entries(headersForPath(pathname))) response.setHeader(name, value);
    const file = await resolveFile(pathname);
    if (!file) {
      response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }
    response.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    response.end(await readFile(file));
  } catch {
    response.writeHead(400, { "content-type": "text/plain; charset=utf-8" });
    response.end("Bad request");
  }
}).listen(port, "127.0.0.1", () => {
  process.stdout.write("Static test server listening on http://127.0.0.1:" + port + "\\n");
});
