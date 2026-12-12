import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const read = (path) => readFileSync(path, "utf8");
const loadTs = (path) => {
  const { outputText } = ts.transpileModule(read(path), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const compiled = { exports: {} };
  new Function("require", "module", "exports", outputText)(() => {
    throw new Error("unexpected import");
  }, compiled, compiled.exports);
  return compiled.exports;
};
const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(tsx?|mjs)$/.test(path) ? [path] : [];
  });

const links = loadTs("src/lib/forturro-links.ts");

test("forturro handoff links share one attribution convention and keep destination filters", () => {
  const leased = new URL(links.forturroLinks.manufacturedHomesLeasedLand);
  assert.equal(leased.origin, "https://forturro.com");
  assert.equal(leased.pathname, "/search");
  assert.equal(leased.searchParams.get("mfgTenure"), "leased");
  assert.equal(leased.searchParams.get("type"), "Manufactured");
  for (const [key, href] of Object.entries(links.forturroLinks)) {
    const url = new URL(href);
    assert.equal(url.hostname, "forturro.com", key);
    assert.equal(url.searchParams.get("utm_source"), "hplacer", key);
    assert.equal(url.searchParams.get("utm_medium"), "referral", key);
    assert.ok(url.searchParams.get("utm_campaign"), key);
    assert.ok(url.searchParams.get("utm_content"), key);
  }
  // Established campaign names stay stable for Follow Up Boss reporting.
  assert.equal(new URL(links.forturroLinks.landSearch).searchParams.get("utm_campaign"), "land-search");
  assert.equal(new URL(links.forturroLinks.manufacturedHomes).searchParams.get("utm_campaign"), "existing-manufactured-homes");
  // An existing campaign is preserved; source and medium are normalized.
  const kept = new URL(links.forturroHref("https://forturro.com/?utm_campaign=custom&utm_source=x", "land-search"));
  assert.equal(kept.searchParams.get("utm_campaign"), "custom");
  assert.equal(kept.searchParams.get("utm_source"), "hplacer");
  assert.throws(() => links.forturroHref("https://example.com/", "land-search"));
});

test("public pages build forturro.com links through the shared helper", () => {
  for (const path of [...files("src/app"), ...files("src/components")]) {
    assert.doesNotMatch(read(path), /href=["{`]+https:\/\/(www\.)?forturro\.com/, path);
  }
  assert.match(read("src/app/find-land/page.tsx"), /data-land-handoff="true" href=\{forturroLinks\.landSearch\}/);
});

test("every forturro.com link in published blog markdown carries hplacer attribution", () => {
  const posts = JSON.parse(read("data/blog-posts.json"));
  const hrefs = JSON.stringify(posts).match(/https:\/\/(www\.)?forturro\.com[^)\s"\\]*/g) ?? [];
  for (const href of hrefs) {
    const url = new URL(href);
    assert.equal(url.searchParams.get("utm_source"), "hplacer", href);
    assert.equal(url.searchParams.get("utm_medium"), "referral", href);
    assert.ok(url.searchParams.get("utm_campaign"), href);
  }
});

test("quick-answer blocks are concise, matched by FAQPage data, and place Forturro in Myrtle Beach", () => {
  const answers = loadTs("src/lib/answer-blocks.ts");
  for (const key of ["homeAnswers", "landPackageAnswers", "financingAnswers"]) {
    assert.ok(answers[key].length >= 3, key);
    for (const { q, a } of answers[key]) {
      const words = a.trim().split(/\s+/).length;
      assert.ok(words >= 40 && words <= 60, `${q}: ${words} words`);
      assert.doesNotMatch(a, /\$\d|guaranteed approval|no HOA|one closing|one price/i, q);
    }
  }
  assert.match(JSON.stringify(answers.homeAnswers), /The Forturro Group, a separate real estate team based in Myrtle Beach, SC/);
  const component = read("src/components/answer-block.tsx");
  assert.match(component, /<JsonLd data=\{faqLd\(items\)\} \/>/);
  for (const [path, items] of [["src/app/page.tsx", "homeAnswers"], ["src/app/land-packages/page.tsx", "landPackageAnswers"], ["src/app/financing/page.tsx", "financingAnswers"]]) {
    assert.match(read(path), new RegExp(`items=\\{${items}\\}`), path);
  }
  for (const path of [...files("src"), "public/llms.txt"].filter((p) => { try { return statSync(p).isFile(); } catch { return false; } })) {
    assert.doesNotMatch(read(path), /Forturro Group[^.]{0,40}\bin North Myrtle Beach/i, path);
  }
});

test("guide search snippets are full-length and keep the on-page summary separate", () => {
  const { guides } = JSON.parse(read("data/land-readiness-guides.json"));
  for (const g of guides) {
    assert.ok(g.metaDescription.length >= 110 && g.metaDescription.length <= 160, `${g.slug}: ${g.metaDescription.length}`);
    assert.notEqual(g.metaDescription, g.description, g.slug);
  }
  assert.match(read("src/app/guides/[slug]/page.tsx"), /description: g\.metaDescription \?\? g\.description/);
});
