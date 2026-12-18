import { mkdir, writeFile } from "node:fs/promises";
import { studies } from "../src/data/caseStudies.js";
import { methods } from "../src/data/methods.js";
import { designDetails } from "../src/data/designDetails.js";
import { designExamples } from "../src/data/designExamples.js";
import {
  ABOUT,
  EXPERIENCE,
  EDUCATION,
  PERSONAL,
  TECH_STACK,
} from "../src/data/portfolioData.js";

// Explicit public fields only. No filesystem crawl, private notes, raw code or environment values.
const docs = [];
function add(name, href, topics, summary, details = []) {
  docs.push({ name, href, topics, summary, details });
}
add(
  "About Shanmuga",
  "/#about",
  "introduce background profile about summary bio overview who shanmuga ganesh location based cleveland",
  ABOUT.paragraphs[0] + " Based in " + PERSONAL.location + ".",
  ABOUT.paragraphs.slice(1),
);
add(
  "Career",
  "/#experience",
  "career experience jobs employment employers tenure years worked roles leadership teams managed",
  PERSONAL.role + " with 8+ years of experience.",
  EXPERIENCE.map((j) => [j.company, j.title, j.period].join(" · ")),
);
add(
  "Current work",
  "/#experience",
  "currently current latest now today present working",
  EXPERIENCE.filter((j) => j.period.endsWith("PRES"))
    .map((j) => j.title + " at " + j.company)
    .join(". ") + ".",
);
add(
  "Education",
  "/#education",
  "education degrees masters coursework college school gpa study studied graduate university bachelors",
  EDUCATION.map((e) =>
    [e.degree, e.institution, e.city, "GPA " + e.gpa].join(", "),
  ).join(". ") + ".",
);
add(
  "Contact",
  "/#contact",
  "contact email phone meeting schedule hire booking book available availability reach consulting linkedin resume cv",
  PERSONAL.status +
    " " +
    PERSONAL.email +
    " · " +
    PERSONAL.phone +
    ". Book a 15-minute Google Meet on weekdays via Contact.",
);
add(
  "Technical skills",
  "/#expertise",
  "technical skills technologies stack programming languages tools frameworks skills.json",
  PERSONAL.focus,
  TECH_STACK.map(
    (g) => g.title.replaceAll("_", " ") + ": " + g.items.join(", "),
  ),
);
add(
  "Projects",
  "/projects",
  "projects portfolio built build software achievements impact",
  "Selected projects include Cover the Codebase, Fish Furniture OS, market data aggregation and Zoho CRM.",
  studies.map((s) => s.title + " — " + s.area),
);
add(
  "AI engineering",
  "/#ai-work",
  "agent agents llm artificial intelligence generative automation ai",
  "Shanmuga builds AI agents, retrieval systems and tools for developers.",
  studies.filter((s) => s.ai).map((s) => s.title + " — " + s.intro),
);
for (const job of EXPERIENCE) {
  add(
    job.company,
    "/#experience",
    job.company + " " + job.tags.join(" "),
    job.title +
      " · " +
      job.period +
      " · " +
      job.location +
      ". " +
      job.description.map((line) => line.text || line)[0],
    job.description.slice(1).map((line) => line.text || line),
  );
}
const walkthroughs = {
  "market-data": "marketData",
  "tax-config": "taxConfig",
  "recent-items": "recentItems",
  "record-validation": "validation",
  "rollup-summary": "rollupSummary",
  "ml-lead-scoring": "mlLeadScoring",
  "access-mgmt": "accessMgmt",
};
for (const s of studies) {
  add(
    s.title,
    "/projects/" + s.id,
    s.id + " " + s.area + " " + s.company,
    s.intro,
    s.sections.map(([title, body]) => title + ". " + body),
  );
  const design = designExamples[s.id];
  const details = designDetails[s.id];
  let high, low;
  if (design) {
    high = [
      design.decision,
      details.goal,
      details.store,
      details.scale,
      details.recover,
      ...design.flow.map(([name, body]) => name + ". " + body),
    ];
    low = [
      design.rule,
      details.lock,
      details.cost,
      design.check,
      details.variant + ". " + details.outcome,
      ...details.classes.map(([name, fields, methods]) =>
        [name, fields, methods].join(" · "),
      ),
    ];
  } else {
    const module = walkthroughs[s.id];
    const { SUMMARY, REQUIREMENTS } = await import(
      "../src/projects/" + module + "Data.js"
    );
    const { LLD_META, UML_CLASSES, KEY_APIS } = await import(
      "../src/projects/" + module + "LLDData.js"
    );
    high = [
      SUMMARY,
      ...REQUIREMENTS.functional.map((req) => req.detail).filter(Boolean),
    ];
    low = [
      LLD_META.subtitle +
        ". Classes include " +
        UML_CLASSES.map((c) => c.name).join(", ") +
        ".",
      ...KEY_APIS.map((api) => api.description).filter(Boolean),
    ];
  }
  for (const [level, content] of [
    ["high-level", high],
    ["low-level", low],
  ]) {
    add(
      s.title + " · " + level + " design",
      "/projects/" + s.id + "/" + level,
      s.id + " " + s.title,
      "Illustrative design. " + content[0],
      content.slice(1),
    );
  }
}
for (const m of methods) {
  add(
    "How I work · " + m.title,
    "/how-i-work/" + m.id,
    m.id + " workflow " + m.title,
    m.intro,
    m.sections.map((s) => [s.title, s.body, s.note].filter(Boolean).join(" ")),
  );
}
await mkdir("worker/generated", { recursive: true });
await writeFile(
  "worker/generated/context.js",
  "export default " + JSON.stringify(docs) + ";\n",
);
