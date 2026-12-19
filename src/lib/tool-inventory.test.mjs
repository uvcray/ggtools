import test from "node:test";
import assert from "node:assert/strict";
import { pdfTools } from "../config/pdf-tools.ts";
import { imageTools } from "../config/image-tools.ts";
import { textTools } from "../config/text-tools.ts";
import { calculatorTools } from "../config/calculator-tools.ts";
import { developerTools } from "../config/developer-tools.ts";
const groups = [
  ["PDF", pdfTools, 9],
  ["Images", imageTools, 9],
  ["Text", textTools, 4],
  ["Calculators", calculatorTools, 8],
  ["Developer", developerTools, 11],
];
test("the revised inventory contains 41 tools in the approved category mix", () => {
  assert.deepEqual(
    groups.map(([name, tools]) => [name, tools.length]),
    [
      ["PDF", 9],
      ["Images", 9],
      ["Text", 4],
      ["Calculators", 8],
      ["Developer", 11],
    ],
  );
  assert.equal(
    groups.reduce((sum, [, tools]) => sum + tools.length, 0),
    41,
  );
});
test("every tool slug is unique and has English and Turkish metadata", () => {
  const all = groups.flatMap(([, tools]) => tools),
    slugs = all.map((tool) => tool.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const tool of all) {
    assert.match(tool.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    for (const locale of ["en", "tr"]) {
      assert.ok(tool.title[locale], `${tool.slug} is missing ${locale} title`);
      assert.ok(tool.description[locale], `${tool.slug} is missing ${locale} description`);
    }
  }
});
