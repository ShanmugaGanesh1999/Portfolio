import { test } from "node:test";
import assert from "node:assert/strict";
import { studies } from "../src/data/caseStudies.js";
import { PROJECT_TABS } from "../src/workspace/registry.js";
import { zohoGuides } from "../src/data/zohoGuides.js";
import { EDUCATION, TECH_STACK, PERSONAL } from "../src/data/portfolioData.js";

test("every architecture walkthrough and related study has a unique project route", () => {
  const ids = new Set(studies.map((study) => study.id));
  assert.equal(ids.size, studies.length);
  for (const id of Object.keys(PROJECT_TABS)) assert.ok(ids.has(id), id);
  for (const study of studies) {
    assert.ok(study.title && study.intro && study.sections.length, study.id);
    for (const related of study.related ?? [])
      assert.ok(ids.has(related), related);
  }
});

test("Zoho links to each ownership area", () => {
  const overview = studies.find((study) => study.id === "zoho");
  assert.deepEqual(
    new Set(overview.related),
    new Set([
      "tax-config",
      "recent-items",
      "quick-create",
      "record-validation",
      "rollup-summary",
    ]),
  );
});

test("each Zoho feature includes its own official product guide", () => {
  const { related } = studies.find((study) => study.id === "zoho");
  const urls = related.map((id) => {
    const guide = zohoGuides[id];
    assert.ok(guide.title && guide.description);
    const url = new URL(guide.href);
    assert.equal(url.origin, "https://help.zoho.com");
    assert.ok(url.pathname.startsWith("/portal/en/kb/crm/"));
    return url.href;
  });
  assert.equal(new Set(urls).size, related.length);
});

test("Anna University profile lists degree, location and GPA without graduation year", () => {
  const entry = EDUCATION.find((e) => e.institution === "Anna University");
  assert.equal(entry.degree, "Bachelor’s in Information Technology");
  assert.equal(entry.city, "Chennai");
  assert.equal(entry.gpa, "3.45");
  assert.doesNotMatch(JSON.stringify(entry), /(?:19|20)\d{2}/);
});

test("portfolio skills separate frameworks and highlight AI development", () => {
  const skills = Object.fromEntries(
    TECH_STACK.map((group) => [group.title, group.items.join(" ")]),
  );
  assert.doesNotMatch(skills.Frontend, /Next\.js|Angular/);
  assert.match(skills.Frameworks, /Next\.js/);
  assert.match(skills.AI_Engineering, /Multi-agent orchestration/);
  assert.match(skills.AI_Assisted_Development, /Claude Code .*OpenAI Codex/);
  assert.doesNotMatch(JSON.stringify([skills, studies]), /C\+\+|\bCUDA\b/i);
  assert.match(PERSONAL.phone, /^\+1\s/);
});

test("AI case studies keep the five public repositories and agent projects discoverable", () => {
  const projects = studies.filter((s) => s.ai);
  assert.deepEqual(
    projects
      .map((s) => s.repo)
      .filter(Boolean)
      .sort(),
    [
      "llm-eval-harness",
      "llm-gateway",
      "llm-guarded-agent",
      "llm-hybrid-rag",
      "llm-text-to-sql",
    ],
  );
  for (const id of ["s-stack", "code-review-agent", "jira-mcp"])
    assert.ok(projects.some((project) => project.id === id));
});
