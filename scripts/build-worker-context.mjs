import { studies, independent } from "../src/data/caseStudies.js";
import { methods } from "../src/data/methods.js";
import { DOCUMENTS } from "../src/workspace/documents.js";
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
const docs = await Promise.all(
  (await readdir("docs"))
    .filter((f) => f.endsWith(".md"))
    .map(async (name) => ({
      name,
      content: await readFile(`docs/${name}`, "utf8"),
    })),
);
for (const study of studies) {
  docs.push({
    name: study.title,
    content: [study.company, study.intro, ...study.sections.flat()].join("\n"),
  });
}
for (const guide of methods) {
  docs.push({
    name: "How I work · " + guide.title,
    content: [
      "/how-i-work/" + guide.id,
      guide.intro,
      "The following are educational examples. Only the linked project case studies document project experience.",
      ...guide.sections.map(({ title, body, note }) =>
        [title, body, note].join("\n"),
      ),
      ...guide.projects.map((id) => "/projects/" + id),
    ].join("\n"),
  });
}
docs.push({
  name: "Independent projects",
  content: independent.map((p) => p.join(" ")).join("\n"),
});
await mkdir("worker/generated", { recursive: true });
await writeFile(
  "worker/generated/context.js",
  `export default ${JSON.stringify([...DOCUMENTS.map((d) => ({ name: d.title, id: d.id, content: d.content })), ...docs])};\n`,
);
