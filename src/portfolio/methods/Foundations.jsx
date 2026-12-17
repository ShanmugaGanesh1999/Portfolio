import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Box,
  Braces,
  ChevronRight,
  CircleCheck,
  CircleX,
  ClipboardCheck,
  CodeXml,
  Database,
  Eye,
  FileCode2,
  Files,
  FileText,
  Folder,
  GitPullRequest,
  History,
  Layers3,
  ListChecks,
  MessageSquare,
  Monitor,
  MousePointer2,
  Network,
  SquareTerminal,
  UserRound,
  Workflow,
  Wrench,
} from "lucide-react";
import "./foundations.css";

function Options({ items, value, select, label, styleName = "" }) {
  return (
    <div role="group" aria-label={label} className={"fd-options " + styleName}>
      {items.map((item, i) => (
        <button
          key={item}
          type="button"
          aria-pressed={i === value}
          onClick={() => select(i)}
        >
          {item}
          {styleName === "fd-list" && <ChevronRight aria-hidden size={17} />}
        </button>
      ))}
    </div>
  );
}

function Note({ children }) {
  return (
    <div className="fd-note" aria-live="polite" aria-atomic="true">
      <ArrowUpRight aria-hidden size={19} />
      <div>{children}</div>
    </div>
  );
}

const coding = {
  center: Bot,
  stages: [
    [Files, "Read"],
    [SquareTerminal, "Run"],
    [ListChecks, "Check"],
    [Workflow, "Decide"],
  ],
  steps: [
    [
      "Context",
      "Load the split function and the failing case. Leave unrelated files and tools out.",
    ],
    ["Plan", "Decide who gets the extra cent when three people split $100."],
    [
      "Verification",
      "Run the split tests. A total of $99.99 means the change still needs work.",
    ],
    [
      "Project rules",
      "Record the integer cents rule in AGENTS.md or CLAUDE.md so a later edit follows it too.",
    ],
    [
      "Tools & delegation",
      "Give a fresh reviewer the diff and a test command to check that every cent is accounted for.",
    ],
  ],
  active: [0, 3, 2, 0, 1],
};

const reviewing = {
  center: GitPullRequest,
  stages: [
    [Eye, "Walkthrough"],
    [UserRound, "Review"],
    [MessageSquare, "Record"],
    [Wrench, "Enforce"],
  ],
  steps: [
    [
      "Show the change",
      "Group the diff by behavior. A short browser recording shows the empty results screen.",
    ],
    [
      "Trace the cause",
      "A reviewer spots a failed request that looks like a successful search with zero matches.",
    ],
    [
      "Record the pattern",
      "Capture the recurring issue in the team notes. An empty catch block hides the request error.",
    ],
    [
      "Prevent a repeat",
      "Teach the error state in a skill. Enable the no-empty lint rule and test that a failed search displays a retry option.",
    ],
  ],
  active: [0, 1, 2, 3],
};

function Cycle({ data }) {
  const [selected, select] = useState(0);
  const Center = data.center;
  return (
    <>
      <div className="fd-split">
        <div className="fd-wheel">
          <svg viewBox="0 0 320 300" aria-hidden="true" fill="none">
            <circle
              stroke="#fff3"
              cx="160"
              cy="150"
              r="71"
              strokeDasharray="2 6"
            />
            <circle stroke="currentColor" cx="160" cy="150" r="105" />
            {[0, 90, 180, 270].map((a) => (
              <g key={a} transform={"rotate(" + a + " 160 150)"}>
                <path
                  d="M229 67l5 9-9 -1"
                  strokeWidth="2.5"
                  stroke="currentColor"
                />
              </g>
            ))}
            <circle className="fd-dot" fill="#ffd4bc" cx="160" cy="45" r="4" />
          </svg>
          <Center className="fd-hub" strokeWidth={1.45} aria-hidden />
          {data.stages.map((item, i) => {
            const [Icon, label] = item;
            return (
              <div
                key={label}
                className={
                  "fd-node " + (i === data.active[selected] ? "fd-on" : "")
                }
              >
                <Icon aria-hidden size={21} />
                <b>{label}</b>
              </div>
            );
          })}
        </div>
        <Options
          items={data.steps.map((s) => s[0])}
          value={selected}
          select={select}
          label="Explore the loop"
          styleName="fd-list"
        />
      </div>
      <Note>{data.steps[selected][1]}</Note>
    </>
  );
}

// Curves connect the outer lanes to the center. CSS transposes them for narrow diagrams.
function Junction({ value, reverse = false }) {
  return (
    <svg
      className={"fd-fork" + (reverse ? " fd-reverse" : "")}
      viewBox="0 0 300 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {[50, 150, 250].map((y, i) => (
        <path
          key={i}
          d={"M0 150 C165 150 135 " + y + " 300 " + y}
          vectorEffect="non-scaling-stroke"
          fill="none"
          stroke={value === i ? "currentColor" : "#71716f"}
          strokeWidth={value === i ? 2 : 1.3}
        />
      ))}
    </svg>
  );
}

const promptParts = [
  [
    MousePointer2,
    "Task",
    "Add a “Log lost package” button beside “Log delivered package”.",
  ],
  [
    FileCode2,
    "Context",
    "Inspect the click handler in script.js. Reuse the delivered package flow.",
  ],
  [
    ClipboardCheck,
    "Output",
    "Use one handler for both actions. Confirm each button logs the right status exactly once.",
  ],
];

function Inputs() {
  const [value, select] = useState(0);
  return (
    <>
      <div className="fd-brief">
        <div className="fd-lanes">
          {promptParts.map((item, i) => {
            const [Icon, label] = item;
            return (
              <button
                type="button"
                key={label}
                aria-pressed={i === value}
                onClick={() => select(i)}
              >
                <Icon aria-hidden size={18} />
                {label}
              </button>
            );
          })}
        </div>
        <Junction value={value} reverse />
        <div className="fd-sheet">
          <div className="fd-tag">
            <SquareTerminal size={16} aria-hidden /> Prompt
          </div>
          <div className="fd-quote" aria-live="polite">
            {promptParts[value][2]}
          </div>
          <div className="fd-files">
            <FileText aria-hidden size={15} /> AGENTS.md{" "}
            <History aria-hidden size={15} /> Prior chat
          </div>
        </div>
      </div>
      <div className="fd-sequence">
        {["Plan", "Edit", "Run tests", "Review diff"].map((s, i) => (
          <span key={s}>
            {i > 0 && <ArrowRight aria-hidden size={16} />}
            {s}
          </span>
        ))}
      </div>
    </>
  );
}

const budget = [
  [
    "Full history",
    [12, 26, 36, 22],
    "The prompt, project rules, earlier decisions and a long test log all compete for space.",
  ],
  [
    "Compact",
    [12, 26, 9, 22],
    "Summarize the older discussion. Recheck the exact requirements because a summary can miss details.",
  ],
  [
    "Trim output",
    [12, 26, 36, 4],
    "Keep just the failing lines from the test log. Retrieve a larger excerpt if a cause is missing.",
  ],
  [
    "Fresh task",
    [12, 26, 0, 0],
    "Start a new task with the relevant instructions and files. Bring forward only the decisions it needs.",
  ],
];

function Context() {
  const [value, select] = useState(0);
  const sizes = budget[value][1];
  return (
    <>
      <div className="fd-scope">
        <div className="fd-tag">Instruction scope</div>
        <div className="fd-sequence">
          <span>Global</span>
          <span>
            <ArrowRight aria-hidden size={16} /> Project
          </span>
          <span>
            <ArrowRight aria-hidden size={16} /> Folder
          </span>
        </div>
        <div>
          More specific AGENTS.md instructions can override broader project
          guidance on the active path.
        </div>
      </div>
      <div className="fd-meter-title">
        <div className="fd-tag">Example context</div>
        <b>{sizes.reduce((a, b) => a + b)}% used</b>
      </div>
      <div className="fd-meter" aria-hidden="true">
        {sizes.map((width, i) => (
          <div key={i} style={{ width: width + "%" }} />
        ))}
      </div>
      <div className="fd-key">
        {["Prompt & rules", "Files", "History", "Tool output"].map((s, i) => (
          <span key={s}>
            <i />
            {s} {sizes[i]}%
          </span>
        ))}
      </div>
      <Options
        items={budget.map((v) => v[0])}
        value={value}
        select={select}
        label="Compare context strategies"
      />
      <Note>{budget[value][2]}</Note>
    </>
  );
}

const checks = [
  [
    History,
    "Existing behavior",
    "Characterization test",
    "The original discount still applies after refactoring. Check the total against a known good receipt.",
  ],
  [
    Braces,
    "New rule",
    "Spec test",
    "The new coupon rounds the final total up. Confirm the test catches a one-cent difference before implementing the change.",
  ],
];

function Safety() {
  const [value, select] = useState(0);
  return (
    <>
      <div className="fd-decision">
        <div className="fd-tag">What needs testing?</div>
        <svg viewBox="0 0 100 40" aria-hidden="true" preserveAspectRatio="none">
          {[25, 75].map((x, i) => (
            <path
              key={x}
              d={
                "M50 0 V12 Q50 20 " +
                (x === 25 ? 47 : 53) +
                " 20 H" +
                x +
                " V40"
              }
              fill="none"
              stroke={value === i ? "currentColor" : "#71716f"}
              vectorEffect="non-scaling-stroke"
              strokeWidth="1.5"
            />
          ))}
        </svg>
        <div>
          {checks.map((item, i) => {
            const [Icon, label, test] = item;
            return (
              <button
                type="button"
                key={label}
                onClick={() => select(i)}
                aria-pressed={value === i}
              >
                <Icon size={24} aria-hidden />
                <span>{label}</span>
                <b>{test}</b>
              </button>
            );
          })}
        </div>
      </div>
      <div className="fd-sequence">
        <span>Run tests</span>
        <span>
          <ArrowRight size={17} aria-hidden />
          Check UI
        </span>
        <span>
          <ArrowRight size={17} aria-hidden />
          Inspect diff
        </span>
      </div>
      <Note>{checks[value][3]}</Note>
    </>
  );
}

const paths = [
  [
    "Characterization",
    "Existing checkout",
    [
      ["Choose a case", "A $100 order with an existing 10% coupon shows $90."],
      [
        "See it pass",
        "Record $90 as the expected result and run the test against the current checkout.",
      ],
      [
        "Document it",
        "Add the pricing rule and the test command to the relevant project instructions.",
      ],
      [
        "Refactor",
        "Move the calculation behind a single pricing function. Keep the original assertion intact.",
      ],
      [
        "Run again",
        "A $90 total preserves this case. If the test fails, fix the refactor or roll back the change.",
      ],
    ],
  ],
  [
    "Test-driven",
    "New coupon",
    [
      [
        "Define the rule",
        "SMILE15 takes 15% off the total. Round the result up to the next cent if needed.",
      ],
      [
        "See it fail",
        "Write a test that expects $235.43 from $276.97. Check that the missing discount causes the failure.",
      ],
      [
        "Check the test",
        "$276.97 × 0.85 gives $235.4245. Confirm the agreed rule takes that up to $235.43.",
      ],
      [
        "Implement",
        "Use integer cents and round up once after applying the discount.",
      ],
      [
        "Run again",
        "Verify the $235.43 total, test invalid codes and run the full suite. Refactor while the checks stay green.",
      ],
    ],
  ],
];

function Testing() {
  const [[side, step], select] = useState([1, 2]);
  return (
    <>
      <div className="fd-tests">
        {paths.map(([label, subtitle, steps], i) => (
          <div key={label}>
            <b>{label}</b>
            <div>{subtitle}</div>
            <div className="fd-steps">
              {steps.map(([s], j) => (
                <button
                  type="button"
                  key={s}
                  aria-pressed={side === i && step === j}
                  onClick={() => select([i, j])}
                >
                  <span>
                    {j === 1 ? (
                      i === 1 ? (
                        <CircleX aria-label="Fail" size={16} />
                      ) : (
                        <CircleCheck aria-label="Pass" size={16} />
                      )
                    ) : (
                      j + 1
                    )}
                  </span>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Note>
        <b>
          {paths[side][1]} · {paths[side][2][step][0]}
        </b>{" "}
        {paths[side][2][step][1]}
      </Note>
    </>
  );
}

const layers = [
  [Monitor, "UI", "Enter code", "Show expiry", "Show uses"],
  [CodeXml, "API", "Apply 10%", "Check date", "Check count"],
  [Database, "Data", "Save total", "End date", "Use count"],
];

function Slices() {
  const [mode, select] = useState(0);
  return (
    <>
      <Options
        items={["Vertical slice", "Horizontal layer"]}
        value={mode}
        select={select}
        label="Direction of the first change"
      />
      <table
        className="fd-layers"
        aria-label={
          mode
            ? "First change covers the user interface row"
            : "First change covers the coupon column"
        }
      >
        <thead>
          <tr>
            <td />
            {["Coupon", "Expiry", "Limits"].map((s) => (
              <th scope="col" key={s}>
                {s}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {layers.map((item, row) => {
            const [Icon, label, ...cells] = item;
            return (
              <tr key={label}>
                <th scope="row">
                  <Icon aria-hidden size={18} />
                  {label}
                </th>
                {cells.map((s, col) => (
                  <td
                    key={s}
                    className={(mode ? row : col) === 0 ? "fd-active" : ""}
                  >
                    {s}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
      <Note>
        {mode === 0
          ? "One code works from input to saved total. Test it in the browser before adding expiry dates or usage limits."
          : "All three interface changes are visible. The first end-to-end check must wait for the API and storage changes."}
      </Note>
    </>
  );
}

const workflow = [
  [
    MessageSquare,
    "Idea",
    "Human",
    "A shopper wants to use a coupon at checkout.",
  ],
  [
    UserRound,
    "Interview",
    "Together",
    "Can a shopper stack discounts? Which total is eligible? Resolve each question before planning.",
  ],
  [
    FileText,
    "Brief",
    "Together",
    "Write the product requirements, including acceptance criteria and deferred features.",
  ],
  [
    Layers3,
    "Tickets",
    "Together",
    "Make one coupon work end to end. Mark expiry and usage limits as dependent on that first slice.",
  ],
  [
    Bot,
    "Build",
    "Agent",
    "Take one ready ticket in a fresh session. Run a failing test, implement the smallest change and rerun the checks. Stop at the agreed budget.",
  ],
  [
    ClipboardCheck,
    "QA",
    "Human",
    "Try the checkout, inspect the diff and file follow-up tickets. Retire the temporary plan once it no longer describes current behavior.",
  ],
];

function WorkflowSteps() {
  const [selected, select] = useState(0);
  return (
    <>
      <div className="fd-track">
        {workflow.map((item, i) => {
          const [Icon, label, owner] = item;
          return (
            <button
              key={label}
              type="button"
              onClick={() => select(i)}
              aria-pressed={selected === i}
            >
              <span className="fd-tag">0{i + 1}</span>
              <span className="fd-marker">
                <Icon size={21} aria-hidden />
              </span>
              <b>{label}</b>
              <span>{owner}</span>
            </button>
          );
        })}
      </div>
      <Note>{workflow[selected][3]}</Note>
    </>
  );
}

const workers = [
  [
    "Browser",
    "Measure time to the first usable screen. Capture a trace and show the change in a recording.",
  ],
  [
    "API",
    "Compare response times for the same requests and dataset before proposing a server change.",
  ],
  [
    "Storage",
    "Check query plans against a test dataset. Report the slowest queries and their callers.",
  ],
];

function Workstream() {
  const [selected, select] = useState(0);
  return (
    <>
      <div className="fd-shared">
        <Folder size={18} aria-hidden />
        Shared plan · benchmarks · findings
      </div>
      <div className="fd-network">
        <div>
          <Network size={25} aria-hidden />
          Orchestrator<span>Faster loads</span>
        </div>
        <Junction value={selected} />
        <div className="fd-lanes">
          {workers.map(([label], i) => (
            <button
              type="button"
              key={label}
              aria-pressed={i === selected}
              onClick={() => select(i)}
            >
              <Box size={18} aria-hidden />
              {label}
            </button>
          ))}
        </div>
        <Junction value={selected} reverse />
        <div>
          <GitPullRequest size={25} aria-hidden />
          Pull requests<span>Review results</span>
        </div>
      </div>
      <Note>
        <b>{workers[selected][0]} sandbox</b> {workers[selected][1]}
      </Note>
    </>
  );
}

function Loop() {
  return <Cycle data={coding} />;
}
function Review() {
  return <Cycle data={reviewing} />;
}
const figures = {
  loop: Loop,
  inputs: Inputs,
  safety: Safety,
  slices: Slices,
  workflow: WorkflowSteps,
  workstream: Workstream,
  review: Review,
  context: Context,
  testing: Testing,
};

export default function Foundations({ id }) {
  const Figure = figures[id];
  return Figure ? (
    <div className="fd-figure">
      <div className="fd-canvas">
        <Figure />
      </div>
    </div>
  ) : null;
}
