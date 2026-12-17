import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  CodeXml,
  FileCheck2,
  TestTubeDiagonal,
  GitPullRequest,
  UserCheck,
  Bot,
  Play,
  BookOpen,
  Search,
  ScanText,
  ListOrdered,
  MessagesSquare,
  GitPullRequestArrow,
  ShieldCheck,
  ClipboardCheck,
  GitMerge,
  AlertCircle,
  FileText,
} from "lucide-react";
import { aiProjects } from "../data/aiProjects";

const paths = {
  "s-stack": [
    [ClipboardList, "Spec"],
    [CodeXml, "Build"],
    [TestTubeDiagonal, "Test"],
    [FileText, "Document"],
    [UserCheck, "Review"],
    [GitPullRequest, "Pull request"],
  ],
  "guarded-agent": [
    [MessagesSquare, "Request"],
    [Bot, "Agent"],
    [ClipboardList, "Proposal"],
    [UserCheck, "Review"],
    [Play, "Approved"],
    [ShieldCheck, "Declined"],
  ],
  "code-review-agent": [
    [GitPullRequestArrow, "Open PR"],
    [Bot, "AI review"],
    [FileCheck2, "Standards"],
    [AlertCircle, "Issues"],
    [ClipboardCheck, "Checks"],
    [GitMerge, "Merge"],
  ],
  "hybrid-rag": [
    [MessagesSquare, "Question"],
    [Search, "Keyword"],
    [ScanText, "Vector"],
    [ListOrdered, "Rerank"],
    [BookOpen, "Sources"],
    [FileCheck2, "Answer"],
  ],
};
const layouts = {
  "s-stack": [
    [
      [62, 180],
      [226, 66],
      [226, 180],
      [226, 294],
      [389, 180],
      [538, 180],
    ],
    [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 4],
      [2, 4],
      [3, 4],
      [4, 5],
    ],
  ],
  "guarded-agent": [
    [
      [58, 180],
      [174, 180],
      [290, 180],
      [406, 180],
      [540, 99],
      [540, 261],
    ],
    [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [3, 5],
    ],
  ],
  "code-review-agent": [
    [
      [62, 180],
      [172, 180],
      [307, 99],
      [307, 261],
      [429, 180],
      [540, 180],
    ],
    [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 4],
      [4, 5],
    ],
  ],
  "hybrid-rag": [
    [
      [62, 180],
      [190, 99],
      [190, 261],
      [322, 180],
      [428, 180],
      [540, 180],
    ],
    [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [4, 5],
    ],
  ],
};

export function AgentFlow({ id }) {
  const nodes = paths[id];
  if (!nodes) return null;
  const [positions, edges] = layouts[id];
  return (
    <div className="agent-art" aria-hidden="true">
      <svg viewBox="0 0 600 384">
        {edges.map(([start, end], i) => {
          const [x, y] = positions[start],
            [u, v] = positions[end],
            mid = (x + u) / 2;
          const d = `M${x} ${y}C${mid} ${y} ${mid} ${v} ${u} ${v}`;
          return (
            <g key={i}>
              <path d={d} stroke="#ff6a3c" strokeWidth="1.6" fill="none" />
              <circle
                r="4"
                fill="#ffd6b4"
                className="signal"
                style={{
                  offsetPath: 'path("' + d + '")',
                  animationDelay: (start === 0 ? 0 : -1.4 - i * 0.14) + "s",
                }}
              />
            </g>
          );
        })}
        {nodes.map((node, i) => {
          const [Icon, label] = node;
          const [x, y] = positions[i];
          const featured = i === 0 || i === nodes.length - 1;
          return (
            <g key={label} transform={"translate(" + x + " " + y + ")"}>
              {featured && (
                <circle
                  r="38"
                  fill="#191918"
                  stroke="#ff6a3c"
                  strokeOpacity=".5"
                />
              )}
              <circle
                r="30"
                stroke={featured ? "#ff6435" : "#888885"}
                fill={featured ? "#ff6435" : "#262625"}
              />
              <Icon
                x="-13"
                y="-13"
                size={26}
                strokeWidth={1.6}
                color={featured ? "#161615" : "#fff"}
              />
              <text
                textAnchor="middle"
                fill="#fff"
                fontSize="18"
                fontWeight="510"
                y="62"
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const featured = aiProjects.filter((project) => paths[project.id]);
export default function AIWork() {
  const [index, setIndex] = useState(0);
  const project = featured[index];
  const href = "/projects/" + project.id;
  function step(n) {
    setIndex((current) => (current + n + featured.length) % featured.length);
  }
  return (
    <section
      className="chapter"
      id="ai-work"
      aria-label="AI engineering projects"
    >
      <div className="chapter-head">
        <h2>
          AI engineering<span>.</span>
        </h2>
        <a href="/projects?focus=ai">
          All AI projects <ArrowUpRight size={20} />
        </a>
      </div>
      <div className="ai-feature">
        <a href={href} aria-label={"Read about " + project.title}>
          <AgentFlow key={project.id} id={project.id} />
        </a>
        <div className="ai-description">
          <div aria-live="polite" aria-atomic="true">
            <p>{project.area}</p>
            <h3>
              <a href={href}>
                {project.title} <ArrowUpRight />
              </a>
            </h3>
            <p>{project.intro}</p>
          </div>
          <div className="ai-controls">
            <button onClick={() => step(-1)} aria-label="Previous AI project">
              <ArrowLeft size={20} />
            </button>
            <span>
              {index + 1} / {featured.length}
            </span>
            <button onClick={() => step(1)} aria-label="Next AI project">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
      <a id="how-i-work" href="/how-i-work" className="method-preview">
        <svg aria-hidden="true" viewBox="0 0 120 64" fill="none">
          {[-22, 0, 22].map((d) => (
            <g key={d}>
              <path
                d={`M10 32 C36 32,29 ${32 + d},60 ${32 + d} S85 32,110 32`}
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="60" cy={32 + d} r="6" fill="var(--orange)" />
            </g>
          ))}
          <circle cx="10" cy="32" r="8" fill="currentColor" />
          <circle cx="110" cy="32" r="8" fill="currentColor" />
        </svg>
        <strong>
          How I work<span>.</span>
        </strong>
        <span>Explore how I plan, delegate and verify AI-assisted work.</span>
        <ArrowUpRight />
      </a>
    </section>
  );
}
