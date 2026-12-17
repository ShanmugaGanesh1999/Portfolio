import { useState } from "react";
import { Icon } from "../components/ui";
import RecentItemsDiagram from "./RecentItemsDiagram";
import RecentItemsLLD from "./RecentItemsLLD";
import {
  PROJECT_META,
  REQUIREMENTS,
  APIS,
  DATA_MODEL,
  CONSUMER_PSEUDOCODE,
  OPTIMIZATIONS,
  BOTTLENECKS,
  SUMMARY,
} from "./recentItemsData";
import { Section, CodeBlock, DiagramView } from "./viewer/parts";

// ──────────────────────────────────────
// Tab system for data model
// ──────────────────────────────────────
function DataModelTabs() {
  const tabs = [
    { key: "postgres", label: "PostgreSQL", icon: "storage", color: "accent" },
    { key: "redis", label: "Redis", icon: "bolt", color: "keyword" },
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
// RecentItemsProject — Full project page
// ──────────────────────────────────────
export default function RecentItemsProject({ lowLevel = false }) {
  if (lowLevel) return <RecentItemsLLD />;
  return (
    <div className="design-body">
      <Section id="architecture" title="System architecture">
        <DiagramView
          technologies={PROJECT_META.tags}
          interactive={<RecentItemsDiagram />}
          staticSrc="/recent_items.png"
          staticAlt="Recent Items System Architecture"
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
              PostgreSQL with hash partitioning chosen because (1) query pattern
              is simple key-based lookups by user_id, (2) need strong
              consistency for user&apos;s own activity view, (3) 2GB active
              dataset fits in memory with indexes, (4) relational joins may be
              needed for user profile enrichment. Redis Sorted Sets provide
              O(log N) inserts and O(1) range queries for the read-heavy access
              pattern.
            </p>
          </div>
        </div>
      </Section>
      <Section id="consumer" title="Activity consumer">
        <div className="space-y-4">
          <div className="border border-border rounded-md bg-sidebar/20 p-3 space-y-2">
            <h4 className="text-xs text-func font-bold">
              Why This Component is Critical
            </h4>
            <p className="text-xs text-comment leading-relaxed">
              The Activity Consumer is the bottleneck between high-velocity
              write traffic (870 writes/sec peak) and cache consistency. It must
              deduplicate rapid repeated actions, maintain exactly 20 items per
              user in Redis, handle backpressure if PostgreSQL slows down, and
              guarantee eventual consistency between DB and cache.
            </p>
          </div>

          <div className="border border-border rounded-md bg-sidebar/20 p-3 space-y-2">
            <h4 className="text-xs text-func font-bold">Internal Workflow</h4>
            <div className="flex flex-wrap items-center gap-1 text-xs">
              {[
                "Kafka Consumer Group",
                "Batch Buffer (100ms)",
                "Deduplication (user+record)",
                "PostgreSQL Batch Insert",
                "Redis Pipeline (ZADD+ZREM)",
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
                  "Kafka Partitioning",
                  "Partition by user_id hash → guarantees all activities for a user go to same consumer (in-order processing)",
                ],
                [
                  "Consumer Group",
                  "Run 10 consumer instances (matches Kafka partition count) → 870/10 = 87 writes/sec per consumer",
                ],
                [
                  "Batch Processing",
                  "100ms window + deduplication reduces DB writes by ~60% (user clicks 'Save' 3 times → 1 DB write)",
                ],
                [
                  "Redis Pipelining",
                  "50 Redis commands in 1 network round trip → 5x throughput vs. sequential commands",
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

          <CodeBlock lang="PYTHON" title="Activity Consumer Core Logic">
            {CONSUMER_PSEUDOCODE}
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
