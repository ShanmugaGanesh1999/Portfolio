import { useState } from "react";
import { Icon } from "../components/ui";
import TaxConfigDiagram from "./TaxConfigDiagram";
import TaxConfigLLD from "./TaxConfigLLD";
import {
  PROJECT_META,
  REQUIREMENTS,
  APIS,
  DATA_MODEL,
  ENGINE_PSEUDOCODE,
  OPTIMIZATIONS,
  BOTTLENECKS,
  SUMMARY,
} from "./taxConfigData";
import { Section, CodeBlock, DiagramView } from "./viewer/parts";

// ──────────────────────────────────────
// Data Model Tabs
// ──────────────────────────────────────
function DataModelTabs() {
  const tabs = [
    { key: "postgres", label: "PostgreSQL", icon: "storage", color: "accent" },
    { key: "dynamodb", label: "DynamoDB", icon: "bolt", color: "variable" },
    { key: "redis", label: "Redis", icon: "cached", color: "keyword" },
    { key: "kafka", label: "Kafka", icon: "stream", color: "success" },
  ];
  const [active, setActive] = useState("postgres");

  return (
    <div className="border border-border rounded-md overflow-hidden">
      <div className="flex border-b border-border bg-sidebar/50 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs border-b-2 transition-all whitespace-nowrap ${
              active === tab.key
                ? "border-current text-text bg-border/20"
                : "border-transparent text-comment hover:text-text"
            }`}
            style={
              active === tab.key ? { color: `var(--color-${tab.color})` } : {}
            }
          >
            <Icon name={tab.icon} size="text-[14px]" />
            {tab.label}
          </button>
        ))}
      </div>
      <CodeBlock lang={active === "postgres" ? "SQL" : "Schema"}>
        {DATA_MODEL[active]}
      </CodeBlock>
    </div>
  );
}

// ──────────────────────────────────────
// TaxConfigProject — Full project page
// ──────────────────────────────────────
export default function TaxConfigProject({ lowLevel = false }) {
  if (lowLevel) return <TaxConfigLLD />;
  return (
    <div className="design-body">
      <Section id="architecture" title="System architecture">
        <DiagramView
          technologies={PROJECT_META.tags}
          interactive={<TaxConfigDiagram />}
          staticSrc="/tax_customization.png"
          staticAlt="Tax Configuration System Architecture"
        />
      </Section>
      <Section id="requirements" title="Requirements">
        <div className="space-y-4">
          <h3 className="text-sm text-variable font-bold">
            Functional Requirements
          </h3>
          <div className="space-y-2">
            {REQUIREMENTS.functional.map((req, i) => (
              <div
                key={i}
                className="border border-border rounded-md p-3 sm:p-4 bg-sidebar/20"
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
            Non-Functional Requirements
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {REQUIREMENTS.nonFunctional.map((nfr) => (
              <div
                key={nfr.label}
                className="border border-border rounded-md p-3 sm:p-4 bg-sidebar/20"
              >
                <div className="text-xs text-keyword font-bold mb-1">
                  {nfr.label}
                </div>
                <p className="text-xs text-comment leading-relaxed">
                  {nfr.value}
                </p>
              </div>
            ))}
          </div>

          <h3 className="text-sm text-variable font-bold pt-2">
            Scale Estimates
          </h3>
          <CodeBlock lang="CALC" title="Back-of-the-envelope estimates">
            {REQUIREMENTS.scaleEstimates}
          </CodeBlock>
        </div>
      </Section>
      <Section id="api" title="API & data model">
        <div className="space-y-4">
          {APIS.map((api) => (
            <div key={api.title} className="space-y-2">
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded ${
                    api.method === "POST"
                      ? "bg-success/15 text-success border border-success/30"
                      : api.method === "PUT"
                        ? "bg-variable/15 text-variable border border-variable/30"
                        : "bg-accent/15 text-accent border border-accent/30"
                  }`}
                >
                  {api.method}
                </span>
                <span className="text-xs text-text font-bold">{api.title}</span>
              </div>
              <div className="text-xs text-comment font-mono bg-border/20 px-2 py-1 rounded border border-border inline-block">
                {api.endpoint}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {api.request && (
                  <CodeBlock lang="JSON" title="Request">
                    {api.request}
                  </CodeBlock>
                )}
                <CodeBlock lang="JSON" title="Response">
                  {api.response}
                </CodeBlock>
              </div>
            </div>
          ))}

          <h3 className="text-sm text-variable font-bold pt-4">Data Model</h3>
          <DataModelTabs />

          <div className="border-l-2 border-accent/40 pl-3 mt-3">
            <p className="text-xs text-comment leading-relaxed italic">
              <span className="text-accent font-bold not-italic">
                DB Choice:
              </span>{" "}
              PostgreSQL chosen for tax configurations because relational
              guarantees (ACID) are critical for financial accuracy, and
              transactional updates to tax rates require strong consistency;
              DynamoDB for API version mappings achieves sub-10ms reads for
              backward compatibility routing without burdening the primary
              database.
            </p>
          </div>
        </div>
      </Section>
      <Section id="engine" title="Tax calculation engine">
        <div className="space-y-4">
          <div className="border border-border rounded-md bg-sidebar/20 p-3 space-y-2">
            <h4 className="text-xs text-func font-bold">Internal Workflow</h4>
            <div className="flex flex-wrap items-center gap-1 text-xs">
              {[
                "Request Routing",
                "API Version Check",
                "Config Retrieval (Redis/PG)",
                "Calculation Engine",
                "Compound Tax Handling",
                "Cache Result",
                "Async Audit Log",
              ].map((step, i, arr) => (
                <span key={i} className="flex items-center gap-1">
                  <span className="px-2 py-0.5 rounded border border-border text-comment bg-border/20">
                    {step}
                  </span>
                  {i < arr.length - 1 && (
                    <span className="text-success">→</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-border rounded-md bg-sidebar/20 p-3 space-y-2">
            <h4 className="text-xs text-func font-bold">Scaling Strategy</h4>
            <ul className="text-xs text-comment leading-relaxed space-y-1">
              {[
                [
                  "Horizontal Scaling",
                  "Stateless service with 10 replicas behind ALB; calculation logic is CPU-bound, linear scaling",
                ],
                [
                  "Two-Tier Cache",
                  "Redis L1 for configs (30s TTL) and calculation results (5min TTL); reduces DB load by 95%",
                ],
                [
                  "Tenant Partitioning",
                  "Configs sharded by org_id in PostgreSQL; DynamoDB auto-scales for API version lookups",
                ],
                [
                  "Async Processing",
                  "Kafka decouples audit logging (1-2s delay acceptable) from the calculation critical path",
                ],
              ].map(([label, desc]) => (
                <li key={label} className="flex gap-2">
                  <span className="text-accent shrink-0">▸</span>
                  <span>
                    <span className="text-variable font-bold">{label}:</span>{" "}
                    {desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <CodeBlock lang="PYTHON" title="Tax Calculation Engine — Core Logic">
            {ENGINE_PSEUDOCODE}
          </CodeBlock>

          <h3 className="text-sm text-variable font-bold pt-2">
            Key Optimizations
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {OPTIMIZATIONS.map((opt) => (
              <div
                key={opt.title}
                className="border border-border rounded-md p-4 bg-sidebar/20 flex gap-3"
              >
                <span className="text-lg shrink-0">{opt.icon}</span>
                <div>
                  <div className="text-xs text-accent font-bold">
                    {opt.title}
                  </div>
                  <p className="text-xs text-comment mt-1 leading-relaxed">
                    {opt.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section id="tradeoffs" title="Trade-offs">
        <div className="space-y-4">
          <div className="border border-keyword/30 rounded-md p-4 bg-keyword/5 space-y-2">
            <h4 className="text-xs text-keyword font-bold">
              ⚠ Single Point of Failure: {BOTTLENECKS.spof.title}
            </h4>
            <p className="text-xs text-comment leading-relaxed">
              {BOTTLENECKS.spof.problem}
            </p>
            <div className="text-xs text-variable font-bold pt-1">
              Mitigations:
            </div>
            <ul className="text-xs text-comment leading-relaxed space-y-1">
              {BOTTLENECKS.spof.mitigations.map((m, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-success shrink-0">▸</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-func/30 rounded-md p-4 bg-func/5 space-y-2">
            <h4 className="text-xs text-func font-bold">
              ⚖ Trade-off: {BOTTLENECKS.tradeoff.title}
            </h4>
            <div className="text-xs text-success font-bold">
              Decision: {BOTTLENECKS.tradeoff.decision}
            </div>
            <ol className="text-xs text-comment leading-relaxed space-y-1 list-none">
              {BOTTLENECKS.tradeoff.rationale.map((r, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-accent shrink-0">▸</span>
                  <span>{r}</span>
                </li>
              ))}
            </ol>
            <div className="border-l-2 border-keyword/40 pl-3 mt-2">
              <p className="text-xs text-comment italic">
                <span className="text-keyword font-bold not-italic">
                  Rejected Alternative:
                </span>{" "}
                {BOTTLENECKS.tradeoff.rejected}
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section id="summary" title="Summary">
        <p>{SUMMARY}</p>
      </Section>
    </div>
  );
}
