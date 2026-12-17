import test from "node:test";
import assert from "node:assert/strict";
import { methods } from "../src/data/methods.js";
import { studies } from "../src/data/caseStudies.js";
import { buildMessages } from "../worker/index.js";

test("Each workflow diagram has a unique link and belongs to one guide", () => {
  const guides = new Set(methods.map((m) => m.id));
  assert.equal(guides.size, methods.length);
  const figures = methods.flatMap((m) => m.sections.map((s) => s.id));
  assert.equal(figures.length, 19);
  assert.equal(new Set(figures).size, figures.length);
  for (const id of [...figures, ...guides]) assert.match(id, /^[a-z-]+$/);
});

test("Each guide connects its examples to real project routes and named references", () => {
  const projects = new Set(studies.map((s) => s.id));
  const talks = new Set();
  for (const guide of methods) {
    assert.ok(
      guide.projects.length && guide.sources.length && guide.sections.length,
    );
    for (const id of guide.projects) assert.ok(projects.has(id), id);
    for (const { speaker, title, url } of guide.sources) {
      assert.ok(speaker && title);
      const link = new URL(url);
      assert.equal(link.protocol, "https:");
      if (link.hostname === "www.youtube.com")
        talks.add(link.searchParams.get("v"));
    }
  }
  assert.equal(talks.size, 8);
});

test("Portfolio assistant can locate a workflow and distinguish examples from project work", () => {
  const [system] = buildMessages({
    query: "Tell me about agent orchestration",
  });
  assert.match(system.content, /\/how-i-work\/orchestration/);
  assert.match(system.content, /educational examples/);
});
