import { createElement, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  ClipboardCheck,
  CodeXml,
  Eye,
  FileText,
  GitMerge,
  GitPullRequest,
  KeyRound,
  Layers,
  ListChecks,
  MessageSquare,
  Monitor,
  PenTool,
  Quote,
  ScanSearch,
  Server,
  Sparkles,
  TestTubeDiagonal,
  Trophy,
  Users,
  Vote,
  Workflow,
} from "lucide-react";

const task = ["Task", ClipboardCheck],
  done = ["Done", Check],
  build = ["Build", CodeXml],
  verify = ["Verify", ScanSearch],
  review = ["Review", Users],
  merge = ["Merge", GitMerge];
const lanes = [
  ["Interface", Monitor],
  ["API", Server],
  ["Docs", FileText],
];
const patterns = [
  {
    title: "Builder + verifier",
    flow: [task, build, verify, done],
    loop: [2, 1],
    detail:
      "One agent fixes the bug. A fresh, read-only verifier runs the reproduction steps and sends failures back to the builder.",
  },
  {
    title: "Parallel lanes",
    flow: [task, lanes, merge, done],
    detail:
      "Agree on the interface, then split the UI, API and documentation across separate workspaces. Test the combined change.",
  },
  {
    title: "Best of N",
    flow: [
      task,
      [
        ["Try A", CodeXml],
        ["Try B", CodeXml],
        ["Try C", CodeXml],
      ],
      ["Tests", TestTubeDiagonal],
      ["Winner", Trophy],
    ],
    detail:
      "Compare sorting strategies on the same 100,000 items. Reject incorrect results first, then benchmark the remaining candidates.",
  },
  {
    title: "Council of models",
    flow: [
      ["Brief", PenTool],
      [
        ["Model A", Bot],
        ["Model B", Bot],
        ["Model C", Bot],
      ],
      ["Blind vote", Vote],
      ["Design", Layers],
    ],
    detail:
      "Ask different models to propose designs. Hide the authors, judge the tradeoffs against the same brief and combine the strongest ideas.",
  },
  {
    title: "Specialist reviewers",
    flow: [
      ["Diff", GitPullRequest],
      [
        ["UX", Eye],
        ["Simplicity", Sparkles],
        ["Edge cases", ListChecks],
        ["Security", KeyRound],
      ],
      ["Findings", FileText],
      ["Decision", Check],
    ],
    detail:
      "Give reviewers distinct questions about usability, complexity, edge cases and security. Merge duplicate findings before deciding what blocks release.",
  },
  {
    title: "Verbatim handoff",
    flow: [
      ["Request", MessageSquare],
      ["Exact text", Quote],
      [
        ["Worker A", Bot],
        ["Worker B", Bot],
      ],
      ["Results", GitMerge],
    ],
    detail:
      "Send each worker the original requirement, including the exact rounding rule or acceptance test. Add role-specific instructions separately.",
  },
  {
    title: "Combined team",
    flow: [
      ["Council", Users],
      ["Lanes", Workflow],
      verify,
      review,
      ["Ship", Check],
    ],
    loop: [3, 1],
    detail:
      "For a broad change, combine design proposals, independent builds, verification and specialist review. Send blockers back to the owners before shipping.",
  },
];
const choices = [
  [
    "Small edit",
    {
      title: "Single thread",
      flow: [task, build, ["Check", ListChecks], done],
      detail:
        "Keep a small, reversible edit in one session. For a spacing change, check the diff and compare the rendered page at two widths.",
    },
  ],
  ["Bug fix", patterns[0]],
  ["Independent parts", patterns[1]],
  ["Measurable target", patterns[2]],
  ["Open design question", patterns[3]],
];

// One column per stage. Arrays of nodes fan out into parallel work and rejoin.
function Routing({ pattern, extra }) {
  const columns = pattern.flow.map((node) =>
    Array.isArray(node[0]) ? node : [node],
  );
  if (extra) {
    if (pattern.flow.at(-1) === done) columns.splice(-1, 0, [review]);
    else columns.push([review]);
  }
  const height = Math.max(
    230,
    Math.max(...columns.map((c) => c.length)) * 82 + 18,
  );
  const width = Math.max(536, columns.length * 124);
  const positions = columns.map((col, i) =>
    col.map(([label, Icon], j) => ({
      x: ((i + 0.5) * width) / columns.length,
      y: height / 2 + (j - (col.length - 1) / 2) * 82 - 6,
      label,
      Icon,
      active: i === 0 || i === columns.length - 1,
    })),
  );
  const lines = positions.slice(1).flatMap((group, i) =>
    group.flatMap(({ x, y }) =>
      positions[i].map((from) => {
        const mid = (x + from.x) / 2;
        return (
          "M" +
          (from.x + 22) +
          " " +
          from.y +
          " C" +
          mid +
          " " +
          from.y +
          " " +
          mid +
          " " +
          y +
          " " +
          (x - 27) +
          " " +
          y
        );
      }),
    ),
  );
  const [start, end] = pattern.loop || [];
  const from = positions[start]?.[0],
    to = positions[end]?.[0];
  return (
    <svg
      className="route-art"
      viewBox={"0 0 " + width + " " + height}
      role="img"
      aria-label={
        columns.map((group) => group.map((n) => n[0]).join(", ")).join(" → ") +
        (from ? ", findings return to " + to.label : "")
      }
    >
      {lines.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="#ff7147" strokeWidth="1.8" fill="none" />
          <circle
            r="3.8"
            fill="#ffdec9"
            style={{
              offsetPath: 'path("' + d + '")',
              animationDelay: i * -0.55 + "s",
            }}
          />
        </g>
      ))}
      {from && (
        <g>
          <path
            d={
              "M" +
              from.x +
              " " +
              (from.y - 22) +
              "v-24q0 -18 -18 -18H" +
              (to.x + 18) +
              "q-18 0 -18 18v20l-5 -6m5 6 5 -6"
            }
            fill="none"
            stroke="#bfbfbb"
            strokeWidth="1.5"
          />
          <text
            x={(from.x + to.x) / 2}
            y={from.y - 74}
            fill="#c9c9c5"
            fontSize="16"
          >
            Revise
          </text>
        </g>
      )}
      {positions.flat().map(({ x, y, label, Icon, active }, i) => (
        <g key={i} transform={"translate(" + x + " " + y + ")"}>
          {i > 0 && (
            <path
              d="M-32 -5l6 5 -6 5"
              stroke="#ff7147"
              strokeWidth="1.8"
              fill="none"
            />
          )}
          {active && <circle r="26" stroke="#ff714790" fill="none" />}
          <circle
            r="21"
            stroke={active ? "#ff7447" : "#9c9c99"}
            fill={active ? "#ff6335" : "#282826"}
          />
          {createElement(Icon, {
            x: -11,
            y: -11,
            size: 22,
            strokeWidth: 1.7,
            color: active ? "#111" : "white",
          })}
          <text y="46" fill="white" fontSize="18" fontWeight="540">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function Orchestration({ id, overview = false }) {
  const chooser = id === "chooser";
  const items = chooser ? choices : patterns.map((p) => [p.title, p]);
  const [selected, setSelected] = useState(chooser ? 2 : 0);
  const [large, setLarge] = useState(false);
  const pattern = items[selected][1];
  return (
    <div className="route-demo">
      <div className="route-options">
        <div
          role="group"
          aria-label={chooser ? "Choose a task" : "Choose a pattern"}
        >
          {items.map(([name], i) => (
            <button
              key={name}
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              {name}
              <ArrowRight size={18} />
            </button>
          ))}
        </div>
        {chooser && (
          <label>
            <input
              type="checkbox"
              checked={large}
              onChange={(e) => setLarge(e.target.checked)}
            />
            Large change
          </label>
        )}
      </div>
      <div className="route-result" aria-live="polite" aria-atomic="true">
        <div className="route-name">
          {pattern.title}
          {large ? " + review" : ""}
        </div>
        <Routing key={pattern.title + large} pattern={pattern} extra={large} />
        <p>
          {pattern.detail}{" "}
          {large && "Add specialist review before the final decision."}
        </p>
        {overview && (
          <a href="/how-i-work/orchestration#patterns">
            Explore all seven patterns <ArrowUpRight size={18} />
          </a>
        )}
      </div>
    </div>
  );
}
