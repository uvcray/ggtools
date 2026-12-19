import { readFile } from "node:fs/promises";
const locales = ["en", "tr"];
const messages = Object.fromEntries(
  await Promise.all(
    locales.map(async (locale) => [
      locale,
      JSON.parse(
        await readFile(new URL("../src/messages/" + locale + ".json", import.meta.url), "utf8"),
      ),
    ]),
  ),
);
const flatten = (value, prefix = "") =>
  Object.entries(value).flatMap(([key, child]) => {
    const path = prefix ? prefix + "." + key : key;
    return child && typeof child === "object" && !Array.isArray(child)
      ? flatten(child, path)
      : [path];
  });
const reference = new Set(flatten(messages.en)),
  errors = [];
for (const locale of locales.slice(1)) {
  const keys = new Set(flatten(messages[locale]));
  for (const key of reference) if (!keys.has(key)) errors.push(locale + ".json is missing " + key);
  for (const key of keys)
    if (!reference.has(key)) errors.push(locale + ".json has an extra key " + key);
}
if (errors.length) {
  for (const error of errors) process.stderr.write("FAIL: " + error + "\n");
  process.exitCode = 1;
} else process.stdout.write("Translation keys are aligned across: " + locales.join(", ") + ".\n");
