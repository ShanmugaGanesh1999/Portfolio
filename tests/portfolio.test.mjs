import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
import { EDUCATION, EXPERIENCE, PERSONAL } from "../src/data/portfolioData.js";
import { studies } from "../src/data/caseStudies.js";

test("the main portfolio renders complete content with working section and project targets", async (t) => {
  const server = await createServer({
    configFile: false,
    esbuild: { jsx: "automatic" },
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: "custom",
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => server.close());
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  globalThis.location = new URL("https://example.org/");
  t.after(() => delete globalThis.location);
  const html = renderToStaticMarkup(createElement(App));
  assert.match(html, /<h1>Shanmuga Ganesh<\/h1>/);
  assert.match(html, /class="signature"[^>]*><span>Shanmuga <strong>Ganesh/);
  assert.ok(html.includes("©" + new Date().getFullYear()));
  assert.ok(html.includes(`href="${PERSONAL.bookingUrl}"`));
  assert.match(html, /Book a 15-minute call/);
  assert.doesNotMatch(html, /Open email draft/);
  assert.match(html, /aria-roledescription="carousel"/);
  assert.ok(html.includes(`View Cover the Codebase, 1 of ${studies.length}`));
  for (const label of ["Previous project", "Pause projects", "Next project"]) {
    assert.ok(html.includes(`aria-label="${label}"`), label);
  }
  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  for (const id of [
    "work",
    "build",
    "ai-work",
    "how-i-work",
    "expertise",
    "education",
    "contact",
  ]) {
    assert.ok(ids.has(id), id);
  }
  for (const { company } of EXPERIENCE)
    assert.ok(html.includes(company), company);
  for (const { institution, degree, gpa } of EDUCATION) {
    assert.ok(
      html.includes(institution) && html.includes(degree) && html.includes(gpa),
      institution,
    );
  }
  assert.ok(html.includes('href="' + PERSONAL.resumeUrl + '" download'));
  assert.ok(existsSync("public" + PERSONAL.resumeUrl));
  for (const [, anchor] of html.matchAll(/href="\/?#([^"]+)"/g)) {
    assert.ok(ids.has(anchor), anchor);
  }
  for (const [, slug] of html.matchAll(/href="\/projects\/([^"]+)"/g)) {
    assert.ok(
      studies.some((study) => study.id === slug),
      slug,
    );
  }
  for (const path of ["/projects", "/projects/market-data"]) {
    globalThis.location = new URL(path, "https://example.org");
    const page = renderToStaticMarkup(createElement(App));
    assert.equal(page.match(/<header /g)?.length, 1);
    assert.ok(page.includes('<header class="site-nav">'));
    if (path !== "/projects") {
      assert.ok(page.includes(`href="${path}/high-level"`));
      assert.ok(page.includes(`href="${path}/low-level"`));
    }
    const active = path === "/projects" ? "page" : "location";
    assert.ok(
      page.includes(`href="/projects" aria-current="${active}">All projects`),
    );
    assert.ok(page.includes('aria-label="Open menu"'));
  }
});
