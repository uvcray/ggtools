import { readFile } from "node:fs/promises";

const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
const packageJson = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
const headers = config.headers?.flatMap((entry) => entry.headers || []) || [];
const headerMap = new Map(headers.map(({ key, value }) => [key.toLowerCase(), value]));
const required = [
  ["x-content-type-options", "nosniff"],
  ["x-frame-options", "DENY"],
  ["referrer-policy", "strict-origin-when-cross-origin"],
  ["strict-transport-security", "max-age=31536000"],
  ["content-security-policy", "default-src 'self'"],
  ["permissions-policy", "camera=(self)"],
  ["cross-origin-opener-policy", "same-origin"],
  ["cross-origin-resource-policy", "same-origin"],
  ["origin-agent-cluster", "?1"],
];
const errors = [];

for (const [name, expected] of required) {
  const value = headerMap.get(name);
  if (!value || !value.includes(expected)) errors.push("Missing or weak security header: " + name);
}
const csp = headerMap.get("content-security-policy") || "";
for (const directive of [
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "worker-src 'self' blob:",
]) {
  if (!csp.includes(directive)) errors.push("CSP directive missing: " + directive);
}
if (/connect-src[^;]*\*/.test(csp)) errors.push("CSP connect-src must not allow wildcard origins.");
if (packageJson.scripts?.["security:audit"] !== "node scripts/security-audit.mjs") {
  errors.push("Security audit script is not registered in package.json.");
}

if (errors.length) {
  for (const error of errors) process.stderr.write("FAIL: " + error + "\n");
  process.exitCode = 1;
} else {
  process.stdout.write(
    "Security configuration checks passed. Dependency advisories are checked separately with npm audit.\n",
  );
}
