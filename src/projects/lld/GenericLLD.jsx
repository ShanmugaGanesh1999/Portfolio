// ============================================================
// GENERIC LLD — one parameterized Low-Level Design page that
// replaces the seven project *LLD.jsx viewers. All content
// comes from the existing *LLDData.js files (unchanged contracts):
//   PROBLEM_SCOPE, KEY_APIS, UML_CLASSES, UML_RELATIONSHIPS,
//   CODE_FILES, COMPLEXITY, FOLLOW_UPS, DESIGN_PATTERNS,
//   SOLID_PRINCIPLE
// ============================================================

import { useState } from "react";
import { Icon } from "../../components/ui";

import { Box, ChevronRight, ArrowRight, FileCode2 } from "lucide-react";
import { Section, CodeBlock } from "../viewer/parts";

function ClassBrowser({ classes, relationships, files, onOpen }) {
  const [current, select] = useState(classes[0]);
  const file = Object.keys(files).find(
    (name) =>
      name.split(".")[0] === current.name ||
      files[name].code
        .split("\n")
        .some((line) => line.match(/^class (\w+)/)?.[1] === current.name),
  );
  function link(name) {
    const cls = classes.find((c) => c.name === name);
    return cls && cls !== current ? (
      <button onClick={() => select(cls)}>{name}</button>
    ) : (
      <span>{name}</span>
    );
  }
  const relations = relationships.filter((r) =>
    [r.from, r.to].includes(current.name),
  );
  return (
    <>
      <p className="design-intro">
        Select a class to see its fields, methods and relationships. Open the
        linked source file to read the example implementation.
      </p>
      <div className="class-browser">
        <div className="class-menu" role="group" aria-label="Classes">
          {classes.map((cls) => (
            <button
              aria-pressed={current === cls}
              key={cls.name}
              onClick={() => select(cls)}
            >
              <Box size={17} />
              {cls.name}
              <ChevronRight size={15} />
            </button>
          ))}
        </div>
        <div className="class-detail" aria-live="polite">
          <small>{current.stereotype || "Class"}</small>
          <h3>{current.name}</h3>
          {["fields", "methods"].map(
            (key) =>
              current[key].length > 0 && (
                <div key={key}>
                  <h4>{key}</h4>
                  {current[key].map(({ name, visibility }, i) => (
                    <code key={i}>
                      <b>{visibility}</b>
                      {name}
                    </code>
                  ))}
                </div>
              ),
          )}
          {relations.length > 0 && (
            <div>
              <h4>Relationships</h4>
              {relations.map(({ from, to, label }, i) => (
                <div className="relation" key={i}>
                  {link(from)} <i>{label}</i>
                  <ArrowRight size={15} /> {link(to)}
                </div>
              ))}
            </div>
          )}
          {file && (
            <a className="source" href="#lld-code" onClick={() => onOpen(file)}>
              <FileCode2 size={17} />
              {file}
            </a>
          )}
        </div>
      </div>
    </>
  );
}

/**
 * GenericLLD — full LLD page.
 *
 * @param {Object} data          LLD data bundle from *LLDData.js
 * @param {string} spaceTitle    Space complexity section heading
 * @param {string} spaceCols     Grid classes for the space section
 * @param {string} entitiesCols  Grid classes for core entities
 * @param {boolean} concurrencyStacked  Stacked list layout (vs grid)
 * @param {string} concurrencyTitle     Concurrency section heading
 * @param {string} apisHeading   API section heading
 */
export default function GenericLLD({
  data,
  spaceTitle = "Space Complexity",
  spaceCols = "sm:grid-cols-2",
  entitiesCols = "sm:grid-cols-2",
  concurrencyStacked = false,
  concurrencyTitle = "Concurrency",
  apisHeading = "Key APIs",
}) {
  const {
    PROBLEM_SCOPE,
    KEY_APIS,
    UML_CLASSES,
    UML_RELATIONSHIPS,
    CODE_FILES,
    COMPLEXITY,
    FOLLOW_UPS,
    DESIGN_PATTERNS,
    SOLID_PRINCIPLE,
  } = data;

  // ── Code file tabs (internal state) ──
  const [activeFile, setActiveFile] = useState(Object.keys(CODE_FILES)[0]);
  const file = CODE_FILES[activeFile] ?? Object.values(CODE_FILES)[0];

  // ── Follow-up accordion (internal state) ──
  const [expandedFaq, setExpandedFaq] = useState(null);

  return (
    <div className="design-body">
      <Section id="lld-uml" title="Class explorer">
        <ClassBrowser
          classes={UML_CLASSES}
          relationships={UML_RELATIONSHIPS}
          files={CODE_FILES}
          onOpen={setActiveFile}
        />
      </Section>
      <Section id="lld-code" title="Implementation">
        <div className="file-select">
          <select
            aria-label="Implementation file"
            value={activeFile}
            onChange={(e) => setActiveFile(e.target.value)}
          >
            {Object.keys(CODE_FILES).map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
          <p>{file.description}</p>
        </div>
        <CodeBlock key={activeFile} title={file.path} lang={file.lang}>
          {file.code}
        </CodeBlock>
      </Section>
      <Section id="lld-scope" title="Problem scope">
        <div className="space-y-4">
          <h3 className="text-sm text-variable font-bold">Core Requirements</h3>
          <div className="space-y-2">
            {PROBLEM_SCOPE.coreRequirements.map((req, i) => (
              <div
                key={i}
                className="border border-border rounded-md p-4 bg-sidebar/20"
              >
                <div className="flex items-start gap-2">
                  <span className="text-success text-xs font-bold shrink-0">
                    [{i + 1}]
                  </span>
                  <div>
                    <span className="text-accent text-xs font-bold">
                      {req.title}
                    </span>
                    <p className="text-xs text-comment mt-1 leading-relaxed">
                      {req.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-sm text-variable font-bold pt-2">
            Critical Assumptions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PROBLEM_SCOPE.assumptions.map((a) => (
              <div
                key={a.label}
                className="border border-border rounded-md p-4 bg-sidebar/20"
              >
                <div className="text-xs text-keyword font-bold mb-1">
                  {a.label}
                </div>
                <p className="text-xs text-comment leading-relaxed">
                  {a.detail}
                </p>
              </div>
            ))}
          </div>

          <h3 className="text-sm text-variable font-bold pt-2">
            Core Entities
          </h3>
          <div className={`grid grid-cols-1 ${entitiesCols} gap-2`}>
            {PROBLEM_SCOPE.coreEntities.map((e) => (
              <div
                key={e.name}
                className="border rounded-md p-4 bg-sidebar/20"
                style={{ borderColor: `var(--color-${e.color})` }}
              >
                <div
                  className="text-xs font-bold font-mono mb-1"
                  style={{ color: `var(--color-${e.color})` }}
                >
                  {e.name}
                </div>
                <p className="text-[11px] text-comment leading-relaxed">
                  {e.description}
                </p>
              </div>
            ))}
          </div>

          <h3 className="text-sm text-variable font-bold pt-2">
            {apisHeading}
          </h3>
          <div className="space-y-2">
            {KEY_APIS.map((api) => (
              <div
                key={api.signature}
                className="border border-border rounded-md p-3 bg-sidebar/20 flex items-start gap-3"
              >
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded border shrink-0"
                  style={{
                    color: `var(--color-${api.color})`,
                    borderColor: `color-mix(in srgb, var(--color-${api.color}) 30%, transparent)`,
                    backgroundColor: `color-mix(in srgb, var(--color-${api.color}) 10%, transparent)`,
                  }}
                >
                  {api.method}
                </span>
                <div>
                  <code className="text-xs text-text font-mono">
                    {api.signature}
                  </code>
                  <p className="text-[11px] text-comment mt-0.5">
                    {api.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="lld-complexity" title="Complexity analysis">
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="text-xs text-variable font-bold flex items-center gap-2">
              <Icon name="timer" size="text-[14px]" className="text-accent" />
              Time Complexity
            </h4>
            <div className="space-y-1.5">
              {COMPLEXITY.time.map((item) => (
                <div
                  key={item.method}
                  className="border border-border rounded-md p-3 bg-sidebar/20 flex items-start gap-3"
                >
                  <span className="text-func font-mono text-xs font-bold shrink-0 bg-func/10 px-1.5 py-0.5 rounded border border-func/20">
                    {item.complexity}
                  </span>
                  <div>
                    <span className="text-xs text-accent font-bold font-mono">
                      {item.method}()
                    </span>
                    <p className="text-[11px] text-comment mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs text-variable font-bold flex items-center gap-2">
              <Icon name="memory" size="text-[14px]" className="text-keyword" />
              {spaceTitle}
            </h4>
            <div className={`grid grid-cols-1 ${spaceCols} gap-2`}>
              {COMPLEXITY.space.map((item) => (
                <div
                  key={item.component}
                  className="border border-border rounded-md p-3 bg-sidebar/20"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-keyword font-bold">
                      {item.component}
                    </span>
                    <span className="text-xs font-mono text-func font-bold bg-func/10 px-1.5 py-0.5 rounded border border-func/20">
                      {item.complexity}
                    </span>
                  </div>
                  <p className="text-[11px] text-comment">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs text-variable font-bold flex items-center gap-2">
              <Icon name="sync" size="text-[14px]" className="text-success" />
              {concurrencyTitle}
            </h4>
            {concurrencyStacked ? (
              <div className="space-y-2">
                {COMPLEXITY.concurrency.map((item) => (
                  <div
                    key={item.label}
                    className="border border-border rounded-md p-3 bg-sidebar/20"
                  >
                    <span className="text-xs text-success font-bold font-mono">
                      {item.label}
                    </span>
                    <p className="text-[11px] text-comment mt-1">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {COMPLEXITY.concurrency.map((item) => (
                  <div
                    key={item.label}
                    className="border border-border rounded-md p-3 bg-sidebar/20"
                  >
                    <span className="text-xs text-success font-bold">
                      {item.label}
                    </span>
                    <p className="text-[11px] text-comment mt-1">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Section>
      <Section id="lld-followups" title="Follow-up questions">
        <div className="space-y-2">
          {FOLLOW_UPS.map((faq, i) => (
            <div
              key={i}
              className="border border-border rounded-md overflow-hidden transition-all"
            >
              <button
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                aria-expanded={expandedFaq === i}
                className="w-full text-left px-4 py-3 flex items-start gap-2 hover:bg-border/20 transition-colors"
              >
                <span className="text-accent font-bold text-xs shrink-0 mt-0.5">
                  Q{i + 1}
                </span>
                <span className="text-xs text-text leading-relaxed flex-1">
                  {faq.question}
                </span>
                <Icon
                  name={expandedFaq === i ? "expand_more" : "chevron_right"}
                  size="text-sm"
                  className="text-comment shrink-0 mt-0.5"
                />
              </button>
              {expandedFaq === i && (
                <div
                  className="px-4 pb-3 animate-fade-in-up"
                  style={{ animationDuration: "0.2s" }}
                >
                  <div className="border-l-2 border-success/40 pl-3 ml-5">
                    <p className="text-[11px] text-comment leading-relaxed">
                      <span className="text-success font-bold">A:</span>{" "}
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>
      <Section id="lld-justification" title="Design decisions">
        <div className="space-y-4">
          <h3 className="text-sm text-variable font-bold">
            Design Patterns Used
          </h3>
          <div className="space-y-2">
            {DESIGN_PATTERNS.map((dp) => (
              <div
                key={dp.pattern}
                className="border border-border rounded-md p-4 bg-sidebar/20"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-func font-bold">
                    {dp.pattern}
                  </span>
                  <span className="text-[10px] text-comment font-mono bg-border/30 px-1.5 py-0.5 rounded">
                    {dp.location}
                  </span>
                </div>
                <p className="text-xs text-comment leading-relaxed">
                  {dp.detail}
                </p>
              </div>
            ))}
          </div>

          <h3 className="text-sm text-variable font-bold pt-2">
            SOLID Principle
          </h3>
          <div className="border-l-4 border-accent/40 pl-4 bg-sidebar/20 p-4 rounded-r-md">
            <div className="text-xs text-accent font-bold mb-1">
              {SOLID_PRINCIPLE.principle}
            </div>
            <p className="text-xs text-comment leading-relaxed">
              {SOLID_PRINCIPLE.detail}
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
