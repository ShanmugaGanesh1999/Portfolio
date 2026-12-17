import { useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  Bot,
  Box,
  Braces,
  Check,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Cloud,
  CodeXml,
  FileSearch,
  GitPullRequest,
  KeyRound,
  Layers,
  ListChecks,
  MessageSquare,
  MessagesSquare,
  Monitor,
  RotateCcw,
  Scan,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  Terminal,
  TestTubeDiagonal,
  Users,
} from "lucide-react";
import "./delivery.css";

function Switch({ label, options, active, onSelect }) {
  return (
    <div className="dv-switch" role="group" aria-label={label}>
      {options.map((item, i) => (
        <button
          key={item}
          aria-pressed={active === i}
          onClick={() => onSelect(i)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function Trace({ children, icon = ArrowRight }) {
  const Icon = icon;
  return (
    <div className="dv-trace" role="status">
      <Icon size={20} />
      <div>{children}</div>
    </div>
  );
}

function ReturnPath({ children }) {
  return (
    <div className="dv-return">
      <ArrowLeft size={15} />
      <span>{children}</span>
    </div>
  );
}

const integrations = [
  [
    "Playwright",
    Monitor,
    "Check the cart",
    "Inspect page",
    "Cart snapshot",
    "The total is missing. Inspect the failed request and check the page again.",
  ],
  [
    "GitHub",
    GitPullRequest,
    "Check a PR",
    "List checks",
    "All checks pass",
    "Report the passing checks and link the review. Merging is a separate decision.",
  ],
  [
    "Jira",
    FileSearch,
    "Find a ticket",
    "Search issues",
    "Two matches",
    "Compare acceptance criteria with the diff. Ask the owner if the match is still unclear.",
  ],
];

function Mcp() {
  const [tool, select] = useState(0);
  const [name, Icon, goal, action, response, result] = integrations[tool];
  return (
    <>
      <Switch
        label="Select a tool integration"
        options={integrations.map((entry) => entry[0])}
        active={tool}
        onSelect={select}
      />
      <div className="dv-mcp" key={tool}>
        <div className="dv-node">
          <MessageSquare />
          <small>Request</small>
          {goal}
        </div>
        <ArrowRight />
        <div className="dv-node">
          <Bot />
          <small>Agent</small>
          {action}
        </div>
        <div className="dv-wire">
          MCP
          <ArrowRight />
        </div>
        <div className="dv-node">
          <Icon />
          <small>{name} server</small>
          {response}
        </div>
        <ReturnPath>Return result to agent</ReturnPath>
      </div>
      <Trace icon={CircleHelp}>
        <b>Enough evidence? </b>
        {result}
      </Trace>
    </>
  );
}

const safeguards = [
  [
    GitPullRequest,
    "Prepare the PR",
    ["Component map", "Decision records", "PR template"],
    "Show the intent, cleanup and affected components. Explain how to reverse the change.",
  ],
  [
    ClipboardCheck,
    "Verify the change",
    ["Repeatable checks", "Code review", "Risk assessment"],
    "Run the same checks locally and in CI. Escalate changes to identity, billing or stored data for human review.",
  ],
  [
    ShieldCheck,
    "Limit the impact",
    ["Feature flags", "Health checks", "Tested restores"],
    "A flag can stop a rollout. Restoring deleted data takes a backup that someone has tested.",
  ],
];

function Pillars() {
  const [step, select] = useState(0);
  return (
    <>
      <div className="dv-pillars">
        {safeguards.map((entry, i) => {
          const [Icon, title, items] = entry;
          return (
            <button
              key={title}
              aria-pressed={step === i}
              onClick={() => select(i)}
            >
              <Icon size={32} />
              <strong>{title}</strong>
              {items.map((item) => (
                <span key={item}>
                  <Check size={15} />
                  {item}
                </span>
              ))}
            </button>
          );
        })}
      </div>
      <Trace>{safeguards[step][3]}</Trace>
    </>
  );
}

const release = [
  [
    Target,
    "Define",
    "Agree on the outcome, the acceptable risk and the signal that would justify a rollback.",
  ],
  [
    CodeXml,
    "Build",
    "Reuse existing components. Open a pull request with a small diff and a test that demonstrates the change.",
  ],
  [
    ListChecks,
    "Verify",
    "Run the release checks. Resolve findings from automated and human review before merging.",
  ],
  [
    Activity,
    "Roll out",
    "Expose the change to a small group. Compare errors and latency with the previous release before expanding.",
  ],
  [
    MessagesSquare,
    "Observe",
    "Turn a reproducible error into a ticket. Record workflow friction and bring product questions back to the owner.",
  ],
];

function Release() {
  const [step, select] = useState(0);
  return (
    <>
      <div className="dv-release">
        {release.map((entry, i) => {
          const [Icon, title] = entry;
          return (
            <button
              key={title}
              onClick={() => select(i)}
              aria-pressed={i === step}
            >
              <span>
                <Icon size={25} />
              </span>
              {title}
              {i < release.length - 1 && <ArrowRight size={16} />}
            </button>
          );
        })}
        <ReturnPath>Feedback shapes the next goal</ReturnPath>
      </div>
      <Trace icon={RotateCcw}>
        <b>{step + 1} / 5 &nbsp;</b>
        {release[step][2]}
      </Trace>
    </>
  );
}

function Pressure() {
  const [passed, select] = useState(0);
  return (
    <>
      <Switch
        label="Change the CI result"
        options={["Test failed", "Checks passed"]}
        active={passed}
        onSelect={select}
      />
      <div className="dv-pressure" key={passed}>
        <div>
          <strong>Forward pressure</strong>Bug reports
          <br />
          Incident alerts
          <br />
          Feature requests
        </div>
        <ArrowRight />
        <div className="dv-node">
          <GitPullRequest />
          <small>Pull request</small>
          {passed ? "Ready for review" : "Needs a fix"}
        </div>
        {passed ? <ArrowRight /> : <ArrowLeft />}
        <div>
          <strong>Backpressure</strong>Lint rules
          <br />
          Browser tests
          <br />
          Code review
        </div>
      </div>
      {passed ? (
        <Trace icon={Check}>
          Check the user experience and rollback plan before a staged rollout.
          Production feedback goes back into the queue.
        </Trace>
      ) : (
        <Trace icon={RotateCcw}>
          The browser test caught a broken form. Return the failure to the
          agent, fix the code and rerun the test.
        </Trace>
      )}
    </>
  );
}

function Estimate({ name, unit, value, max, step, onChange }) {
  return (
    <label className="dv-estimate">
      <span>{name}</span>
      <b>
        {value}
        {unit}
      </b>
      <input
        type="range"
        min="0"
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={value + unit}
      />
    </label>
  );
}

const toHours = (n) => Number(n.toFixed(2)) + " h";

function Planning() {
  const [risk, setRisk] = useState(50);
  const [cost, setCost] = useState(12);
  const [hours, setHours] = useState(2);
  const expected = (risk * cost) / 100;
  const residual = (h) => expected / 2 ** h;
  const ceiling = Math.max(1, 2 ** Math.ceil(Math.log2(expected)));
  const y = (h) => 100 * (1 - residual(h) / ceiling);
  const x = (h) => (100 * h) / 6;
  const points = Array.from(
    { length: 61 },
    (_, i) => x(i / 10) + "," + y(i / 10),
  ).join(" ");
  return (
    <>
      <div className="dv-plan">
        <div>
          <Estimate
            name="Chance of rework"
            unit="%"
            max={100}
            step={5}
            value={risk}
            onChange={setRisk}
          />
          <Estimate
            name="Cost of a rewrite"
            unit=" h"
            max={40}
            step={1}
            value={cost}
            onChange={setCost}
          />
          <Estimate
            name="Planning time"
            unit=" h"
            max={6}
            step={0.5}
            value={hours}
            onChange={setHours}
          />
        </div>
        <div>
          <div className="dv-axis">
            Expected rework <strong>{toHours(residual(hours))}</strong>
          </div>
          <div className="dv-curve">
            <div className="dv-ticks" aria-hidden="true">
              <div>{toHours(ceiling)}</div>
              <div>{toHours(ceiling / 2)}</div>
              <div>0 h</div>
            </div>
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon
                points={"0,100 " + points + " 100,100"}
                fill="#ff501d1f"
              />
              <polyline
                points={points}
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <span style={{ left: x(hours) + "%", top: y(hours) + "%" }} />
          </div>
          <div className="dv-axis">
            0 h<span>Time spent planning</span>6 h
          </div>
        </div>
      </div>
      <Trace icon={SlidersHorizontal}>
        <b>{toHours(hours + residual(hours))} with planning</b> vs.{" "}
        {toHours(expected)} without it, counting time spent planning and
        expected rework. This example assumes each planning hour halves the
        remaining risk.
      </Trace>
    </>
  );
}

const stack = [
  [
    Users,
    "Verification",
    "Own",
    "Pick the outcomes that matter. Define product rules, acceptance tests and the quality of the user experience.",
  ],
  [
    SlidersHorizontal,
    "Control plane",
    "Buy or build",
    "Coordinate issues, specifications, permissions and review policies in one place.",
  ],
  [
    Braces,
    "Agent harness",
    "Buy or build",
    "Connect the model to tools, skills and context. Decide which actions require permission.",
  ],
  [
    Terminal,
    "Development setup",
    "Own",
    "Keep dependencies, seed data, previews and test commands reproducible across environments.",
  ],
  [
    Cloud,
    "Infrastructure",
    "Buy or build",
    "Provide isolated compute for each run. Choose managed sandboxes or operate the machines yourself.",
  ],
];

function Stack() {
  const [active, select] = useState(0);
  return (
    <>
      <div className="dv-stack">
        {stack.map((entry, i) => {
          const [Icon, name, choice] = entry;
          return (
            <button
              key={name}
              onClick={() => select(i)}
              aria-pressed={i === active}
            >
              <Icon size={22} />
              <strong>{name}</strong>
              <span>{choice}</span>
              <ChevronRight size={17} />
            </button>
          );
        })}
      </div>
      <Trace icon={Layers}>{stack[active][3]}</Trace>
    </>
  );
}

const runs = [
  [
    Box,
    "Tools",
    "Read a file",
    "File content",
    "The model requests an action by name. The harness checks the arguments, runs the registered tool and returns its output.",
  ],
  [
    Scan,
    "Context",
    "Inspect logs",
    "Relevant lines",
    "Limit long outputs and summarize earlier turns. Caching can reduce repeated processing, but cached text still occupies context.",
  ],
  [
    KeyRound,
    "Permissions",
    "Publish",
    "Approval needed",
    "Pause before a consequential action. If approval is denied, return the decision to the model without running the command.",
  ],
  [
    TestTubeDiagonal,
    "Budget",
    "Run tests",
    "Step limit reached",
    "Stop when the step or token budget runs out. Report the last verified state and what remains untested.",
  ],
];

function Harness() {
  const [active, select] = useState(0);
  const [Icon, , action, outcome, description] = runs[active];
  return (
    <>
      <Switch
        label="Explore the harness"
        options={runs.map((item) => item[1])}
        active={active}
        onSelect={select}
      />
      <div className="dv-session" key={active}>
        <small>Session loop</small>
        <span>Prompt</span>
        <ArrowRight size={18} />
        <div className="dv-inner">
          <small>Agent loop</small>
          <div>
            <Bot />
            Model
          </div>
          <div>
            <span>{action}</span>
            <ArrowRightLeft size={28} />
            <span>{outcome}</span>
          </div>
          <div>
            <Icon />
            Harness
          </div>
        </div>
        <ArrowRight size={18} />
        <span>{active === 2 ? "Pause" : active === 3 ? "Stop" : "Answer"}</span>
      </div>
      <Trace icon={Icon}>{description}</Trace>
    </>
  );
}

const handoffs = [
  [
    "Inventory",
    "List the 15 routes, their owners and the clients that call them.",
  ],
  [
    "Contract",
    "Agree on one example request and response. Record compatibility requirements.",
  ],
  [
    "Baseline",
    "Run the old contract tests and capture the results before editing any routes.",
  ],
  [
    "Routes 1–5",
    "Migrate the first five routes. Record any unexpected dependencies.",
  ],
  [
    "First check",
    "Run integration tests on the first group and pass the findings to the next phase.",
  ],
  ["Routes 6–10", "Apply the verified pattern to the next group of routes."],
  [
    "Second check",
    "Compare the next five responses with the contract and check the first group again.",
  ],
  ["Routes 11–15", "Finish the remaining routes and list any exceptions."],
  [
    "Regression",
    "Check whether clients on the old version can still use the migrated routes.",
  ],
  [
    "Handoff",
    "Verify all routes together. Send the lead agent the results, remaining risks and rollback steps.",
  ],
];

function Phases() {
  const [phase, select] = useState(3);
  return (
    <>
      <div className="dv-phases">
        <strong>One session</strong>
        <span>120 steps</span>
        <div className="dv-long" />
        <strong>Fresh contexts</strong>
        <span>10 × 12 steps</span>
        <div className="dv-short">
          {handoffs.map(([name], i) => (
            <button
              aria-label={"Phase " + (i + 1) + ", " + name}
              key={name}
              aria-pressed={i === phase}
              onClick={() => select(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <ArrowDown size={18} style={{ marginLeft: phase * 10 + 5 + "%" }} />
      </div>
      <Trace icon={ClipboardCheck}>
        <b>{handoffs[phase][0]}. </b>
        {handoffs[phase][1]}
      </Trace>
    </>
  );
}

const figures = {
  mcp: Mcp,
  pillars: Pillars,
  release: Release,
  pressure: Pressure,
  planning: Planning,
  stack: Stack,
  harness: Harness,
  phases: Phases,
};

export default function Delivery({ id }) {
  const Figure = figures[id];
  return Figure ? (
    <div className="dv-figure">
      <Figure />
    </div>
  ) : null;
}
