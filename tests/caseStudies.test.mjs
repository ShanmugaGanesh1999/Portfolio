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
  assert.equal(entry.city, "Chennai, India");
  assert.equal(entry.gpa, "3.45");
  assert.doesNotMatch(JSON.stringify(entry), /(?:19|20)\d{2}/);
});

test("portfolio skills separate frameworks and highlight AI development", () => {
  const skills = Object.fromEntries(
    TECH_STACK.map((group) => [group.title, group.items.join(" ")]),
  );
  assert.match(skills.Frontend, /React .*Angular .*Tailwind CSS/);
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

test("all projects have a complete design walkthrough", async () => {
  const { designExamples } = await import("../src/data/designExamples.js");
  assert.deepEqual(
    new Set([...Object.keys(PROJECT_TABS), ...Object.keys(designExamples)]),
    new Set(studies.map((s) => s.id)),
  );
  for (const [id, design] of Object.entries(designExamples)) {
    assert.equal(new Set(design.flow.map(([name]) => name)).size, 4, id);
    assert.ok(
      design.flow.every(([name, body]) => name && body),
      id,
    );
    assert.ok(
      design.decision &&
        design.check &&
        design.rule &&
        Object.keys(design.example).length,
      id,
    );
  }
});

test("rollup summary points at field configuration and skills cover the current toolkit", () => {
  assert.equal(
    new URL(zohoGuides["rollup-summary"].href).hash,
    "#Configuring_a_rollup_field",
  );
  assert.equal(EDUCATION[0].degree, "Masters in Computer Science");
  const tools = TECH_STACK.flatMap((g) =>
    g.items.flatMap((t) => t.split(" / ")),
  );
  for (const tool of [
    "Go",
    "LangChain",
    "FastMCP",
    "Grok",
    "Gemini",
    "Antigravity",
    "Spring",
    "REST API",
    "GraphQL API",
    "Drizzle ORM",
    "AWS Glue",
    "Amazon Kinesis",
    "Apache Flink",
    "Terraform",
    "Jenkins",
    "Microsoft Entra ID",
  ])
    assert.ok(tools.includes(tool), tool);
  assert.ok(!tools.includes("Rust"));
});

test("every illustrative design has distinct components, operating constraints and contrasting outcomes", async () => {
  const { designExamples } = await import("../src/data/designExamples.js");
  const { designDetails } = await import("../src/data/designDetails.js");
  assert.deepEqual(
    new Set(Object.keys(designDetails)),
    new Set(Object.keys(designExamples)),
  );
  for (const [id, d] of Object.entries(designDetails)) {
    for (const key of [
      "goal",
      "store",
      "scale",
      "recover",
      "api",
      "result",
      "lock",
      "cost",
      "variant",
      "outcome",
    ])
      assert.ok(d[key]?.length > 10, id + " " + key);
    assert.match(d.api, /^(GET|POST|PUT) \//);
    assert.equal(new Set(d.classes.map(([name]) => name)).size, 3);
    d.classes.forEach(([name, fields, methods, link], i) => {
      assert.ok(name && fields && methods.includes("("), id);
      if (i < 2) assert.ok(link, id);
    });
  }
});
