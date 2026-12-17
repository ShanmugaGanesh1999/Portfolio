import { useState } from "react";
import { Icon } from "../components/ui";
import AccessMgmtDiagram from "./AccessMgmtDiagram";
import AccessMgmtLLD from "./AccessMgmtLLD";
import {
  PROJECT_META,
  REQUIREMENTS,
  APIS,
  DATA_MODEL,
  AUTHZ_PSEUDOCODE,
  OPTIMIZATIONS,
  BOTTLENECKS,
  SUMMARY,
} from "./accessMgmtData";
import { Section, CodeBlock, DiagramView } from "./viewer/parts";

// ──────────────────────────────────────
// Tab system for data model
// ──────────────────────────────────────
function DataModelTabs() {
  const tabs = [
    { key: "users", label: "Users", icon: "person", color: "accent" },
    { key: "policies", label: "Policies", icon: "shield", color: "keyword" },
    { key: "userRoles", label: "User Roles", icon: "group", color: "func" },
    { key: "redis", label: "Redis / Cache", icon: "bolt", color: "keyword" },
  ];
  const [active, setActive] = useState("users");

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
// AccessMgmtProject — Full project page
// ──────────────────────────────────────
export default function AccessMgmtProject({ lowLevel = false }) {
  if (lowLevel) return <AccessMgmtLLD />;
  return (
    <div className="design-body">
      <Section id="architecture" title="System architecture">
        <DiagramView
          technologies={PROJECT_META.tags}
          interactive={<AccessMgmtDiagram />}
          staticSrc="/access_service_mgmt.png"
          staticAlt="Campus IAM Platform Architecture"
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
                  <CodeBlock lang="HTTP" title="Request">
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
              PostgreSQL chosen over Cassandra because (1) access patterns
              require complex JOINs (user → roles → policies) unsuitable for
              wide-column stores, (2) strong consistency is mandatory for
              revocations (cannot allow access after role removal), and (3)
              &lt;10 QPS write load doesn&apos;t require horizontal write
              scaling.
            </p>
          </div>
        </div>
      </Section>
      <Section id="authz-deep-dive" title="Authorization service">
        <div className="space-y-4">
          <div className="border border-border rounded-md bg-sidebar/20 p-3 space-y-2">
            <h4 className="text-xs text-func font-bold">
              Why This Component is Critical
            </h4>
            <p className="text-xs text-comment leading-relaxed">
              The Authorization Service (Policy Decision Point) is the most
              architecturally complex component because it must evaluate RBAC +
              ABAC policies (role membership + time/location conditions) in
              &lt;200ms, handle 95% of campus access checks (door swipes
              dominate traffic), and scale cache invalidation without stale
              denials (security risk).
            </p>
          </div>

          <div className="border border-border rounded-md bg-sidebar/20 p-3 space-y-2">
            <h4 className="text-xs text-func font-bold">
              Cache Strategy (L1 + L2)
            </h4>
            <div className="flex flex-wrap items-center gap-1 text-xs">
              {[
                "Request In",
                "L1 Caffeine (60s)",
                "L2 Redis (5min)",
                "DB: Users + Roles",
                "DB: Policies",
                "ABAC Eval",
                "Cache + Return",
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
            <h4 className="text-xs text-func font-bold">Scaling Mechanisms</h4>
            <ul className="text-xs text-comment leading-relaxed space-y-1">
              {[
                [
                  "Cache Warming",
                  "K8s CronJob pre-populates Redis with common (user, resource) pairs using access logs — avoids latency spikes at 8am class start",
                ],
                [
                  "Read Replicas",
                  "PostgreSQL read replicas handle policy queries; writes (policy updates) go to primary — complex JOINs benefit from relational model",
                ],
                [
                  "Graceful Degradation",
                  "On Redis failure, serve from PostgreSQL with circuit breaker — fail open after 3 consecutive DB timeouts to prevent campus lockout",
                ],
                [
                  "Kafka Invalidation",
                  "PolicyChanged events trigger targeted cache eviction — no TTL-based stale denials for security-critical policy updates",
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

          <CodeBlock
            lang="PYTHON"
            title="Authorization Service Core Logic (PDP)"
          >
            {AUTHZ_PSEUDOCODE}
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
