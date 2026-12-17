import { RiOpenaiFill } from "react-icons/ri";
import { createElement, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CodeXml,
  Monitor,
  Server,
  Database,
  BrainCircuit,
  Bot,
  Terminal,
  Layers,
  Cloud,
  ShieldCheck,
  MapPin,
  ArrowLeft,
} from "lucide-react";
import { FaJava, FaAws, FaMicrosoft } from "react-icons/fa6";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiClaude,
  SiGithubcopilot,
  SiLanggraph,
  SiModelcontextprotocol,
  SiOpensearch,
  SiCelery,
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiSpringboot,
  SiDjango,
  SiFastapi,
  SiNodedotjs,
  SiGraphql,
  SiPrisma,
  SiDatabricks,
  SiApachespark,
  SiPostgresql,
  SiApachekafka,
  SiRedis,
  SiMongodb,
  SiPytorch,
  SiScikitlearn,
  SiDocker,
  SiKubernetes,
  SiGithubactions,
  SiGit,
  SiJira,
  SiJunit5,
  SiPytest,
  SiJsonwebtokens,
  SiTestinglibrary,
} from "react-icons/si";
import { EDUCATION, TECH_STACK } from "../data/portfolioData";
import { studies } from "../data/caseStudies";

import "./Profile.css";

const categories = [
  {
    label: "AI engineering",
    icon: Bot,
    project: "guarded-agent",
    description:
      "I build AI agents that retrieve evidence, call tools and pause for approval before acting. I use evaluations to check how changes affect their answers.",
    tools: [
      [SiLanggraph, "LangGraph", "#17554a"],
      [SiModelcontextprotocol, "MCP"],
      [RiOpenaiFill, "OpenAI"],
      [FaAws, "Bedrock", "#d67e00"],
      [FaMicrosoft, "Azure OpenAI", "#007ac1"],
      [SiOpensearch, "OpenSearch", "#146bb0"],
    ],
    extra:
      "AI agents · Multi-agent orchestration · Tool calling · Human approval · Hybrid RAG · LLM evaluation",
  },
  {
    label: "AI-assisted development",
    icon: Terminal,
    project: "s-stack",
    description:
      "I use Claude Code, OpenAI Codex and GitHub Copilot to turn specifications into changes I can review and test. For larger tasks, I coordinate agents with separate responsibilities.",
    tools: [
      [SiClaude, "Claude Code", "#c95632"],
      [RiOpenaiFill, "OpenAI Codex"],
      [SiGithubcopilot, "GitHub Copilot", "#663cca"],
    ],
    extra:
      "Spec-driven development · Multi-agent orchestration · Automated code review · Test execution · Pull request preparation",
  },
  {
    label: "Programming",
    icon: CodeXml,
    project: "record-validation",
    description:
      "I use Java for concurrent services, Python for data pipelines and TypeScript for web applications.",
    tools: [
      [FaJava, "Java", "#da4023"],
      [SiPython, "Python", "#3376a8"],
      [Database, "SQL", "#146bb0"],
      [SiTypescript, "TypeScript", "#3178c6"],
      [SiJavascript, "JavaScript", "#e2b300"],
    ],
  },
  {
    label: "Frontend",
    icon: Monitor,
    project: "fish-furniture",
    description:
      "I design interfaces for complex tasks, from placing an order to reviewing a three-dimensional scan.",
    tools: [
      [SiReact, "React", "#007d9c"],
      [SiTypescript, "TypeScript", "#3178c6"],
      [SiJavascript, "JavaScript", "#e2b300"],
      [SiHtml5, "HTML5", "#df5327"],
      [SiCss, "CSS3", "#5937b9"],
    ],
    extra: "Scientific visualization · DICOM",
  },
  {
    label: "Frameworks",
    icon: Layers,
    project: "cover-the-codebase",
    description:
      "I use Next.js and Angular for web applications and choose a server framework to fit the API and the team maintaining it.",
    tools: [
      [SiNextdotjs, "Next.js"],
      [SiAngular, "Angular", "#d62243"],
      [SiTailwindcss, "Tailwind CSS", "#0692bf"],
      [SiSpringboot, "Spring Boot", "#419122"],
      [SiDjango, "Django REST", "#155039"],
      [SiFastapi, "FastAPI", "#018e80"],
    ],
    extra: "Express · Qt",
  },
  {
    label: "Backend & APIs",
    icon: Server,
    project: "tax-config",
    description:
      "I design versioned APIs and background services that keep existing integrations working as requirements change.",
    tools: [
      [SiCelery, "Celery", "#438925"],
      [SiNodedotjs, "Node.js", "#428b38"],
      [SiGraphql, "GraphQL", "#cc217d"],
      [SiPrisma, "Prisma"],
    ],
    groups: ["Backend_And_APIs", "Architecture"],
  },
  {
    label: "Data engineering",
    icon: Database,
    project: "market-data",
    description:
      "I reconcile records from multiple sources and build pipelines that make those records useful for analysis.",
    tools: [
      [SiDatabricks, "Databricks", "#e34227"],
      [SiApachespark, "Apache Spark", "#dd5710"],
      [SiPostgresql, "PostgreSQL", "#336791"],
      [SiApachekafka, "Kafka"],
      [SiRedis, "Redis", "#c42a1e"],
      [SiMongodb, "MongoDB", "#198641"],
    ],
    groups: [
      "Data_Engineering",
      "Entity_Resolution_And_MDM",
      "Databases_And_Messaging",
    ],
  },
  {
    label: "Machine learning",
    icon: BrainCircuit,
    project: "bioinvision",
    description:
      "I train and evaluate models for medical imaging, anomaly detection and data quality checks.",
    tools: [
      [SiPytorch, "PyTorch", "#e54722"],
      [SiScikitlearn, "scikit-learn", "#e98c11"],
      [SiPython, "Python", "#3376a8"],
    ],
    groups: ["AI_And_ML"],
    extra: "CycleGAN · Pix2Pix · Virtual histology",
  },
  {
    label: "Cloud & DevOps",
    icon: Cloud,
    project: "cover-the-codebase",
    description:
      "I take services from local development to repeatable builds, deployment and monitoring.",
    tools: [
      [FaAws, "AWS", "#d67e00"],
      [FaMicrosoft, "Azure", "#007ac1"],
      [SiDocker, "Docker", "#1280dc"],
      [SiKubernetes, "Kubernetes", "#326ce5"],
      [SiGit, "Git", "#ed4c2b"],
      [SiGithubactions, "GitHub Actions", "#2074da"],
    ],
    groups: ["Cloud_And_DevOps", "Tools"],
  },
  {
    label: "Security & testing",
    icon: ShieldCheck,
    project: "access-mgmt",
    description:
      "I implement access policies and test how services behave across roles, integrations and load.",
    tools: [
      [SiJsonwebtokens, "JWT"],
      [SiPytest, "PyTest", "#1474ae"],
      [SiJunit5, "JUnit", "#28955b"],
      [SiTestinglibrary, "Testing Library", "#d32323"],
      [SiJira, "Jira", "#125fe9"],
    ],
    groups: ["Security_And_Testing"],
  },
];

function SkillIllustration({ icon: Icon }) {
  return (
    <div className="skill-orbit" aria-hidden="true">
      <div>{createElement(Icon, { strokeWidth: 1.45 })}</div>
      <svg viewBox="0 0 200 140" fill="none">
        <path d="M23 40h12m-6-6v12M158 106h10m-5-5v10" stroke="#aaa" />
        <g transform="rotate(-24 100 70)">
          <path
            d="M151 51A103 22 0 1 1 49 51"
            stroke="white"
            strokeOpacity=".8"
          />
          <circle cx="201" cy="66" r="4" fill="white" />
          <circle cx="36" cy="87" r="5" fill="var(--orange)" />
        </g>
      </svg>
    </div>
  );
}

function Skills() {
  const [index, setIndex] = useState(0);
  const current = categories[index];
  const project = studies.find((s) => s.id === current.project);
  const groups = TECH_STACK.filter((g) =>
    current.groups?.includes(g.title),
  ).map((g) => ({
    label: g.title.replaceAll("_And_", " & ").replaceAll("_", " "),
    items: g.items
      .flatMap((t) => t.split(" / "))
      .filter((item) => !current.tools.some(([, name]) => name === item)),
  }));
  function step(offset) {
    setIndex(
      (position) => (position + offset + categories.length) % categories.length,
    );
  }

  return (
    <section className="chapter" id="expertise">
      <h2>
        Skills<span>.</span>
      </h2>
      <div className="skill-layout">
        <div className="skill-controls">
          <button onClick={() => step(-1)} aria-label="Previous skill category">
            <ArrowLeft />
          </button>
          <select
            className="mobile-skills"
            aria-label="Choose a skill category"
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
          >
            {categories.map(({ label }, i) => (
              <option value={i} key={label}>
                {label}
              </option>
            ))}
          </select>
          <button onClick={() => step(1)} aria-label="Next skill category">
            <ArrowRight />
          </button>
        </div>
        <div className="skill-menu" aria-label="Skill categories" role="group">
          {categories.map(({ label, icon: Symbol }, i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {createElement(Symbol, { strokeWidth: 1.7 })}
              {label}
              <ArrowRight />
            </button>
          ))}
        </div>
        <div className="skill-content" aria-live="polite">
          <div key={index}>
            <div className="skill-heading">
              <div>
                <h3>{current.label}</h3>
                <p>{current.description}</p>
              </div>
              <SkillIllustration icon={current.icon} />
            </div>
            <div className="skill-kit">
              <ul className="tool-logos">
                {current.tools.map(([Logo, name, color]) => (
                  <li key={name}>
                    {createElement(Logo, { color, "aria-hidden": true })}
                    {name}
                  </li>
                ))}
              </ul>
              {groups.map(({ label, items }) => (
                <div key={label} className="more-skills">
                  <strong>{label}</strong>
                  <p>{items.join(" · ")}</p>
                </div>
              ))}
              {current.extra && <p className="more-skills">{current.extra}</p>}
            </div>
            <a
              className="skill-related"
              aria-label={`View the ${project.title} project`}
              href={"/projects/" + project.id}
            >
              <div>
                <h4>{project.title}</h4>
                <p>{project.intro}</p>
              </div>
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const INK = "#1a1a1a";
const STONE = "#efeeea";
const WHITE = "#fff";

function AdelbertHall() {
  return (
    <g>
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M0 80V54h112l10 26Z" fill={INK} />
          <path d="M0 76h123v104H0Z" fill={STONE} />
          <path
            d="M71 75h53v105H71ZM26 76V58l13-11 13 11v18M84 75V54l13-9 13 9v21"
            fill={WHITE}
          />
          <path d="M24 59l15-13 15 13M82 55l15-11 15 11" strokeWidth="3" />
          <path
            d="M0 77h125v4H0M0 109h125v4H0M0 142h125v4H0M0 174h125"
            fill={WHITE}
          />
          {[39, 97].map((x) => (
            <g key={x} transform={`translate(${x} 0)`} fill={INK} stroke="none">
              <path d="M-8 74V61h6v13ZM2 74V61h6v13Z" />
              {[86, 118, 151].map((y) => (
                <g key={y} transform={`translate(0 ${y})`}>
                  <path d="M-15 0h7v19h-7ZM-4 0h8v19h-8ZM8 0h7v19H8Z" />
                  <path d="M-15 6h30" stroke={WHITE} strokeWidth="1" />
                  <path d="M-17 20h34" stroke={INK} />
                </g>
              ))}
            </g>
          ))}
        </g>
      ))}
      <path d="M-21 180V36h42v144M-23 34 0 13l23 21" fill={STONE} />
      <path d="M-23 34 0 13l23 21H9L0 29l-9 5Z" fill={INK} />
      <path
        d="M-23 39v-5h13l10-6 10 6h13v5M-22 77h44v4h-44zM-22 109h44v4h-44z"
        fill={WHITE}
      />
      <path
        d="M-9 74V46q3-9 7 0v28ZM2 74V46q4-9 7 0v28ZM-10 86h7v19h-7Zm7 0h6v19h-6ZM3 86h7v19H3ZM-10 137v-16q10-6 20 0v16ZM-11 179v-24h22v24Z"
        fill={INK}
      />
      <path
        d="M0 40v34M-10 58h20M-10 92h20M-3 86v19m6-19v19M0 119v18M0 161v17M-11 161h22"
        stroke={WHITE}
        strokeWidth="1"
      />
      <path
        d="M-18 179v-34h5v34ZM13 179v-34h5v34ZM-21 144v-6h42v6ZM-21 176h42v4h-42Z"
        fill={WHITE}
      />
    </g>
  );
}

function GuindyCampus() {
  return (
    <g>
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M0 97h154v83H0z" fill={STONE} />
          <path d="M0 98h155v6H0M0 140h155v5H0M0 173h155" fill={WHITE} />
          {[39, 58, 77, 96, 134].map((x) => (
            <g key={x} transform={`translate(${x} 0)`}>
              <path
                d="M-6 134v-19a6 6 0 1 1 12 0v19ZM-6 173v-17a6 6 0 1 1 12 0v17Z"
                fill={INK}
              />
              <path d="M-6 117h12m-12 42h12" stroke={WHITE} />
            </g>
          ))}
          <path
            d="M105 180V85h18v95M103 85v-4h22v4ZM103 98h22v5h-22ZM103 139h22v5h-22Z"
            fill={WHITE}
          />
          <path d="M111 132v-22h6v22ZM111 171v-20h6v20Z" fill={INK} />
        </g>
      ))}
      <path d="M0 10v13M-21 52q0-22 21-31 21 9 21 31" fill={WHITE} />
      <path d="M-20 53h40v52h-40Z" fill={STONE} />
      <path d="M-24 51h48v5h-48ZM-23 82h46v4h-46Z" fill={WHITE} />
      <circle r="9.5" cy="69" fill={WHITE} />
      <path d="M0 62v7l-5 2" />
      <path d="M-14 91h7v9h-7ZM-3 91h6v9h-6ZM7 91h7v9H7Z" fill={INK} />
      <path d="M-30 180v-75h60v75" fill={STONE} />
      <path d="M-33 104h66v5h-66ZM-33 139h66v6h-66Z" fill={WHITE} />
      <path
        d="M-22 136v-17a4 4 0 1 1 8 0v17ZM14 136v-17a4 4 0 1 1 8 0v17ZM-7 136v-16a7 7 0 1 1 14 0v16ZM-13 180v-15a13 13 0 1 1 26 0v15Z"
        fill={INK}
      />
      <path
        d="M-18 180v-15a18 18 0 1 1 36 0v15M-30 117h5m-5 7h5m-5 7h5M30 117h-5m5 7h-5m5 7h-5M-30 155h7m-7 7h7m-7 7h7M30 155h-7m7 7h-7m7 7h-7"
        strokeWidth="2"
      />
    </g>
  );
}

function Campus({ cleveland }) {
  return (
    <svg
      aria-hidden="true"
      className="campus"
      viewBox="-280 0 560 180"
      fill="none"
      stroke={INK}
      strokeWidth="1.65"
      strokeLinejoin="round"
    >
      <circle
        className="campus-sun"
        cx={cleveland ? 115 : -115}
        cy="116"
        r="82"
        stroke="none"
        fill="var(--orange)"
      />
      <g transform={cleveland ? "" : "scale(-1 1)"}>
        <path
          d="M-208 31q8 0 10 6 3-6 11-6m10-16q6 0 8 5 2-5 8-5m-10 24q4 0 6 4 2-4 6-4"
          strokeLinecap="round"
        />
      </g>
      {cleveland ? <AdelbertHall /> : <GuindyCampus />}
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path
            d="M120 180q0-19 18-16 12-24 25-10 22-19 31 8 17-6 20 8 24-6 24 10"
            fill={STONE}
          />
          {[0, 1].map((i) => (
            <g
              key={i}
              transform={`translate(${(cleveland ? 126 : 159) + i * 37} 180) scale(${i === 0 ? 1 : 0.7})`}
            >
              {cleveland ? (
                <>
                  <path d="M0-17c-41 0-19-76 0-76s41 76 0 76Z" fill={INK} />
                  <path d="M0-16V-74M0-29l12-17M0-44l-10-14" stroke={WHITE} />
                  <path d="M0 0v-19" strokeWidth="4" />
                </>
              ) : (
                <>
                  <path d="M0 0Q-6-40 4-86" strokeWidth="4" />
                  {[-80, -40, 0, 40, 80].map((a) => (
                    <path
                      key={a}
                      transform={`translate(4 -86) rotate(${a})`}
                      d="M0 0q-16-22 0-39-4 19 0 39Z"
                      fill={INK}
                    />
                  ))}
                </>
              )}
            </g>
          ))}
        </g>
      ))}
      <path d="M-280 179h560" strokeWidth="2" />
    </svg>
  );
}

export default function Profile() {
  return (
    <>
      <Skills />
      <section id="education" className="chapter">
        <h2>
          Education<span>.</span>
        </h2>
        <div className="degrees">
          {EDUCATION.map((e) => (
            <article key={e.degree}>
              <Campus cleveland={e.city === "Cleveland, OH"} />
              <div>
                <span>
                  <MapPin size={17} />
                  {e.city}
                </span>
                <strong>
                  GPA <b>{e.gpa}</b>
                </strong>
                <h3>{e.institution}</h3>
                <p>{e.degree}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
