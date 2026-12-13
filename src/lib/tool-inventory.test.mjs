import test from "node:test";
import assert from "node:assert/strict";
import { pdfTools } from "../config/pdf-tools.ts";
import { imageTools } from "../config/image-tools.ts";
import { textTools } from "../config/text-tools.ts";
import { calculatorTools } from "../config/calculator-tools.ts";
import { developerTools } from "../config/developer-tools.ts";

const groups = [
  ["PDF", pdfTools, 11],
  ["Images", imageTools, 7],
  ["Text", textTools, 3],
  ["Calculators", calculatorTools, 11],
  ["Developer", developerTools, 8],
];

test("the product inventory remains exactly 40 tools in the approved category mix", () => {
  assert.deepEqual(groups.map(([name, tools]) => [name, tools.length]), [
    ["PDF", 11], ["Images", 7], ["Text", 3], ["Calculators", 11], ["Developer", 8],
  ]);
  assert.equal(groups.reduce((sum, [, tools]) => sum + tools.length, 0), 40);
});

test("every tool slug is unique and every locale has a title and description", () => {
  const all = groups.flatMap(([, tools]) => tools);
  const slugs = all.map((tool) => tool.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const tool of all) {
    assert.match(tool.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    for (const locale of ["en", "tr", "ru"]) {
      assert.ok(tool.title[locale], `${tool.slug} is missing ${locale} title`);
      assert.ok(tool.description[locale], `${tool.slug} is missing ${locale} description`);
    }
  }
});

test("every PDF and image tool has a non-empty route slug", () => {
  for (const tool of [...pdfTools, ...imageTools]) assert.ok(tool.slug.trim().length > 0);
});
