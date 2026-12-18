import { RiOpenaiFill } from "react-icons/ri";
import { createElement, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Database,
  ArrowLeft,
  Orbit,
  Rocket,
  Network,
  Zap,
  ListTree,
  Waves,
  Workflow,
  ShieldCheck,
  BrainCircuit,
} from "lucide-react";
import { Tag } from "./Sections";
import { FaJava, FaAws, FaMicrosoft } from "react-icons/fa6";
import {
  SiLangchain,
  SiGooglegemini,
  SiGo,
  SiSpring,
  SiHibernate,
  SiDrizzle,
  SiJenkins,
  SiTerraform,
  SiExpress,
  SiApacheflink,
  SiMysql,
  SiRabbitmq,
  SiQt,
  SiSpringsecurity,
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
    project: "guarded-agent",
    description:
      "I build AI agents that retrieve evidence, call tools and pause for approval before acting. I use evaluations to check how changes affect their answers.",
    tools: [
      [SiLanggraph, "LangGraph", "#116956"],
      [SiLangchain, "LangChain", "#157c77"],
      [SiModelcontextprotocol, "MCP", "#5191e9"],
      [Zap, "FastMCP", "#7342e8"],
      [SiClaude, "Claude", "#d56b41"],
      [RiOpenaiFill, "OpenAI", "#10a37f"],
      [FaAws, "Bedrock", "#ed8800"],
      [FaMicrosoft, "Azure OpenAI", "#0078d4"],
      [SiOpensearch, "OpenSearch", "#0358ab"],
    ],
    extra:
      "AI agents · Multi-agent orchestration · Tool calling · Human approval · Hybrid RAG · LLM evaluation",
  },
  {
    label: "AI-assisted development",
    project: "s-stack",
    description:
      "I use Claude Code, OpenAI Codex and GitHub Copilot to turn specifications into changes I can review and test. For larger tasks, I coordinate agents with separate responsibilities.",
    tools: [
      [SiClaude, "Claude Code", "#d56b41"],
      [RiOpenaiFill, "OpenAI Codex", "#10a37f"],
      [SiGithubcopilot, "GitHub Copilot", "#794bd3"],
      [SiGooglegemini, "Gemini", "#4285f4"],
      [Rocket, "Antigravity", "#2d85e9"],
      [Orbit, "Grok", "#365b86"],
    ],
    extra:
      "Spec-driven development · Multi-agent orchestration · Automated code review · Test execution · Pull request preparation",
  },
  {
    label: "Programming",
    project: "record-validation",
    description:
      "I use Java for concurrent services, Python for data pipelines and TypeScript for web applications.",
    tools: [
      [FaJava, "Java", "#ed5519"],
      [SiGo, "Go", "#00a7ca"],
      [SiPython, "Python", "#3475aa"],
      [Database, "SQL", "#226bae"],
      [SiTypescript, "TypeScript", "#3178c6"],
      [SiJavascript, "JavaScript", "#e3b500"],
    ],
  },
  {
    label: "Frontend",
    project: "fish-furniture",
    description:
      "I design interfaces for complex tasks, from placing an order to reviewing a three-dimensional scan.",
    tools: [
      [SiReact, "React", "#00abd5"],
      [SiAngular, "Angular", "#d7194c"],
      [SiTailwindcss, "Tailwind CSS", "#00b7d0"],
      [SiTypescript, "TypeScript", "#3178c6"],
      [SiJavascript, "JavaScript", "#e3b500"],
      [SiHtml5, "HTML5", "#e44d26"],
      [SiCss, "CSS3", "#6239ad"],
    ],
    extra: "Scientific visualization · DICOM",
  },
  {
    label: "Frameworks",
    project: "cover-the-codebase",
    description:
      "I use Next.js for web applications and Spring Boot, Django or FastAPI for services that supply their data.",
    tools: [
      [SiNextdotjs, "Next.js", "#2460ea"],
      [SiExpress, "Express", "#528e3c"],
      [SiQt, "Qt", "#37b866"],
      [SiSpringboot, "Spring Boot", "#6db33f"],
      [SiDjango, "Django REST", "#12744e"],
      [SiFastapi, "FastAPI", "#009688"],
    ],
  },
  {
    label: "Backend & APIs",
    project: "tax-config",
    description:
      "I design versioned APIs and background services that keep existing integrations working as requirements change.",
    tools: [
      [SiSpring, "Spring", "#6db33f"],
      [SiSpringsecurity, "Spring Security", "#4d982b"],
      [SiNodedotjs, "Node.js", "#43853d"],
      [SiNextdotjs, "Next.js", "#2460ea"],
      [Network, "REST API", "#2076aa"],
      [SiGraphql, "GraphQL API", "#e10098"],
    ],
    collections: [
      [
        "Object-relational mapping",
        [
          [SiPrisma, "Prisma", "#3958bc"],
          [SiHibernate, "Hibernate", "#b39849"],
          [SiDrizzle, "Drizzle ORM", "#84aa23"],
        ],
      ],
    ],
    extra: "WebSockets · API versioning",
    groups: ["Architecture"],
  },
  {
    label: "Data engineering",
    project: "market-data",
    description:
      "I reconcile records from multiple sources and build pipelines that make those records useful for analysis.",
    tools: [
      [SiDatabricks, "Databricks", "#ff3621"],
      [SiApachespark, "Apache Spark", "#e25a1c"],
      [SiPostgresql, "PostgreSQL", "#336791"],
      [SiApacheflink, "Apache Flink", "#e65277"],
      [Workflow, "AWS Glue", "#8351c6"],
      [Waves, "Amazon Kinesis", "#7d43c4"],
      [SiMysql, "MySQL", "#00758f"],
      [SiRedis, "Redis", "#cf2f22"],
      [SiMongodb, "MongoDB", "#269b46"],
    ],
    collections: [
      [
        "Messaging & job queues",
        [
          [SiApachekafka, "Kafka", "#4969a8"],
          [ListTree, "BullMQ", "#d73d32"],
          [SiRabbitmq, "RabbitMQ", "#f60"],
          [SiCelery, "Celery", "#69a338"],
        ],
      ],
    ],
    groups: [
      "Data_Engineering",
      "Entity_Resolution_And_MDM",
      "Databases_And_Messaging",
    ],
  },
  {
    label: "Machine learning",
    project: "bioinvision",
    description:
      "I train and evaluate models for medical imaging, anomaly detection and data quality checks.",
    tools: [
      [SiPytorch, "PyTorch", "#ee4c2c"],
      [SiScikitlearn, "scikit-learn", "#f89926"],
      [BrainCircuit, "BERT", "#357dda"],
      [SiPython, "Python", "#3475aa"],
    ],
    groups: ["AI_And_ML"],
    extra: "CycleGAN · Pix2Pix · Virtual histology",
  },
  {
    label: "Cloud & DevOps",
    project: "cover-the-codebase",
    description:
      "I take services from local development to repeatable builds, deployment and monitoring.",
    tools: [
      [FaAws, "AWS", "#ed8800"],
      [FaMicrosoft, "Azure", "#0078d4"],
      [SiDocker, "Docker", "#2496ed"],
      [SiKubernetes, "Kubernetes", "#326ce5"],
      [SiGit, "Git", "#f05032"],
      [SiGithubactions, "GitHub Actions", "#2088ff"],
      [SiJenkins, "Jenkins", "#cf4635"],
      [SiTerraform, "Terraform", "#7740df"],
    ],
    groups: ["Cloud_And_DevOps", "Tools"],
  },
  {
    label: "Security & testing",
    project: "access-mgmt",
    description:
      "I implement access policies and test how services behave across roles, integrations and load.",
    tools: [
      [ShieldCheck, "Microsoft Entra ID", "#0489c5"],
      [SiJsonwebtokens, "JWT", "#ce2886"],
      [SiPytest, "Pytest", "#0a9edc"],
      [SiJunit5, "JUnit", "#268652"],
      [SiTestinglibrary, "React Testing Library", "#e33332"],
      [SiJira, "Jira", "#1868db"],
    ],
    groups: ["Security_And_Testing"],
  },
];

function ToolList({ tools }) {
  return (
    <ul className="tool-logos">
      {tools.map(([Logo, name, color]) => (
        <li key={name} style={{ "--tool-color": color }}>
          {createElement(Logo, { "aria-hidden": true })}
          {name}
        </li>
      ))}
    </ul>
  );
}

function Skills() {
  const [index, setIndex] = useState(0);
  const current = categories[index];
  const project = studies.find((s) => s.id === current.project);
  const shown = [
    current.tools,
    ...(current.collections || []).map(([, tools]) => tools),
  ]
    .flat()
    .map(([, name]) => name);
  const groups = TECH_STACK.filter((g) =>
    current.groups?.includes(g.title),
  ).map((g) => ({
    label: g.title.replaceAll("_And_", " & ").replaceAll("_", " "),
    items: g.items
      .flatMap((t) => t.split(" / "))
      .filter((item) => !shown.includes(item)),
  }));
  function step(offset) {
    setIndex(
      (position) => (position + offset + categories.length) % categories.length,
    );
  }

  return (
    <section className="rail block chapter" id="expertise">
      <Tag>Toolkit</Tag>
      <h2>Skills</h2>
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
          {categories.map(({ label }, i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <small>{String(i + 1).padStart(2, "0")}</small>
              {label}
              <ArrowRight />
            </button>
          ))}
        </div>
        <div className="skill-content" aria-live="polite">
          <div key={index}>
            <h3>{current.label}</h3>
            <p>{current.description}</p>
            <div className="skill-kit">
              <ToolList tools={current.tools} />
              {current.collections?.map(([title, tools]) => (
                <div key={title} className="skill-collection">
                  <strong>{title}</strong>
                  <ToolList tools={tools} />
                </div>
              ))}
              {groups
                .filter((g) => g.items.length)
                .map(({ label, items }) => (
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
                <small>Related project</small>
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

export default function Profile() {
  return (
    <>
      <Skills />
      <section id="education" className="rail block chapter">
        <Tag>Academic background</Tag>
        <h2>Education</h2>
        <div className="degrees">
          {EDUCATION.map((e, i) => (
            <article key={e.degree}>
              <small aria-hidden="true">{String(i + 1).padStart(2, "0")}</small>
              <div>
                <h3>{e.institution}</h3>
                <p>{e.degree}</p>
              </div>
              <span>{e.city}</span>
              <strong>GPA {e.gpa}</strong>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
