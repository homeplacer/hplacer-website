import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const read = (path) => readFileSync(path, "utf8");

function loadMetadata() {
  const { outputText } = ts.transpileModule(read("src/lib/metadata.ts"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const testModule = { exports: {} };
  new Function("require", "module", "exports", outputText)(
    (name) => {
      assert.equal(name, "./site");
      return { site: { name: "Home Placer", blurb: "New homes on land." } };
    },
    testModule,
    testModule.exports,
  );
  return testModule.exports.pageMetadata;
}

test("pages without their own social image keep the shared Home Placer card", () => {
  const pageMetadata = loadMetadata();
  const meta = pageMetadata({
    title: "Contact",
    description: "Talk to Home Placer.",
    alternates: { canonical: "/contact" },
  });
  assert.equal(meta.openGraph.images[0].url, "/opengraph-image");
  assert.equal(meta.openGraph.images[0].width, 1200);
  assert.equal(meta.openGraph.title, "Contact");
  assert.equal(meta.openGraph.url, "/contact");
  assert.deepEqual(meta.twitter.images, meta.openGraph.images);
  assert.equal(meta.twitter.card, "summary_large_image");
});

test("a page that already names a photo keeps that photo on both cards", () => {
  const pageMetadata = loadMetadata();
  const photo = "https://hplacer.com/models/example/01.jpg";
  const meta = pageMetadata({
    title: "Example",
    description: "A model.",
    openGraph: { images: [photo] },
  });
  assert.deepEqual(meta.openGraph.images, [photo]);
  assert.deepEqual(meta.twitter.images, [photo]);
});

test("mobile pages can scroll the footer clear of the contact dock without changing desktop spacing", () => {
  const footer = read("src/components/site-footer.tsx");
  const layout = read("src/app/layout.tsx");
  const bar = read("src/components/contact-bar.tsx");
  assert.match(footer, /pb-\[calc\(11rem\+env\(safe-area-inset-bottom\)\)\]/);
  assert.match(footer, /md:pb-20/);
  assert.match(layout, /pb-\[calc\(11rem\+env\(safe-area-inset-bottom\)\)\] md:pb-20/);
  assert.match(bar, /hidden min-h-12/);
  assert.match(bar, /md:inline-flex/);
  assert.doesNotMatch(bar, /z-\[60\] inline-flex/);
});

test("replaced county resources point at the live official pages", () => {
  const page = read("src/app/buyer-resources/page.tsx");
  assert.match(page, /https:\/\/www\.gtcounty\.org\/Faq\.aspx\?QID=408/);
  assert.match(page, /https:\/\/www\.brunswickcountync\.gov\/191\/Manufactured-Homes-Checklist/);
  assert.doesNotMatch(page, /Mobile-Home-Permit-Application-PDF/);
  assert.doesNotMatch(page, /Manufactured-Homes-Brochure-2022-PDF/);
  assert.match(page, /How to obtain a mobile home permit/);
  assert.match(page, /Manufactured homes setup checklist/);
});
