import { createElement, lazy, Suspense, useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  Search,
  X,
  Layers,
  Network,
  CodeXml,
  ArrowRight,
} from "lucide-react";
import { studies, independent } from "../data/caseStudies";
import { AgentFlow } from "./AIWork";
import { StudyLinks } from "./Sections";
import { PERSONAL } from "../data/portfolioData";
import { PREP_COURSES } from "../prep/prepData";

import { zohoGuides } from "../data/zohoGuides";
import DesignLayout from "../projects/viewer/DesignLayout";

const designs = {
  "market-data": lazy(() => import("../projects/MarketDataProject")),
  "tax-config": lazy(() => import("../projects/TaxConfigProject")),
  "recent-items": lazy(() => import("../projects/RecentItemsProject")),
  "record-validation": lazy(() => import("../projects/ValidationProject")),
  "rollup-summary": lazy(() => import("../projects/RollupSummaryProject")),
  "ml-lead-scoring": lazy(() => import("../projects/MLLeadScoringProject")),
  "access-mgmt": lazy(() => import("../projects/AccessMgmtProject")),
};
const Notes = lazy(() => import("../prep/PrepPlatform"));
const Assistant = lazy(() => import("./Assistant"));
const Methods = lazy(() => import("./methods/Methods"));

function Catalog() {
  const aiOnly = new URLSearchParams(location.search).get("focus") === "ai";
  const otherView = new URLSearchParams(location.search);
  if (aiOnly) otherView.delete("focus");
  else otherView.set("focus", "ai");
  const toggleLink = "/projects" + (otherView.size ? "?" + otherView : "");

  const [query, update] = useState(
    () => new URLSearchParams(location.search).get("q") || "",
  );
  function setQuery(value) {
    update(value);
    const url = new URL(location.href);
    if (value) url.searchParams.set("q", value);
    else url.searchParams.delete("q");
    history.replaceState(null, "", url);
  }
  const matches = (parts) =>
    parts
      .join(" ")
      .toLowerCase()
      .includes(
        query
          .trim()
          .toLowerCase()
          .replace("upfin", "upwin")
          .replace("upwinai", "upwin ai"),
      );
  const results = studies.filter(
    (s) =>
      (!aiOnly || s.ai) &&
      matches([
        s.title,
        s.company,
        s.area,
        s.intro,
        s.ai ? "AI engineering" : "",
        s.sections.flat().join(" "),
      ]),
  );
  const other = independent.filter(
    (p) => (!aiOnly || ["ScopeAI", "SEC GPT"].includes(p[0])) && matches(p),
  );
  return (
    <div className="article">
      <h1>
        {aiOnly ? "AI projects" : "All projects"}
        <span>.</span>
      </h1>
      <label className="search-field">
        <Search />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects, companies or tools"
          aria-label="Search projects"
        />
      </label>
      <div className="project-filters">
        <nav aria-label="Project categories">
          <a
            href={aiOnly ? toggleLink : location.pathname + location.search}
            aria-current={aiOnly ? undefined : "page"}
          >
            All projects
          </a>
          <a
            href={aiOnly ? location.pathname + location.search : toggleLink}
            aria-current={aiOnly ? "page" : undefined}
          >
            AI engineering
          </a>
        </nav>
        <a
          className="source"
          href={PERSONAL.socialLinks.github + "/llm-engineering-portfolio"}
        >
          AI portfolio on GitHub <ArrowUpRight size={16} />
        </a>
      </div>
      {results.map((s) => (
        <a className="result" key={s.id} href={"/projects/" + s.id}>
          <div>
            <strong>{s.title}</strong>
            <p>
              {s.company} · {s.area}
            </p>
          </div>
          <ArrowUpRight />
        </a>
      ))}
      {other.length > 0 && (
        <>
          <h3>Independent projects</h3>
          {other.map(([name, desc, repo]) => {
            const body = (
              <div>
                <strong>{name}</strong>
                <p>{desc}</p>
              </div>
            );
            return repo ? (
              <a
                className="result"
                key={name}
                href={PERSONAL.socialLinks.github + "/" + repo}
              >
                {body}
                <ArrowUpRight />
              </a>
            ) : (
              <div key={name} className="result">
                {body}
              </div>
            );
          })}
        </>
      )}
      {!results.length && !other.length && (
        <button className="inline-link" onClick={() => setQuery("")}>
          No projects found. Clear search <X size={18} />
        </button>
      )}
    </div>
  );
}

function NoteBook({ course, path }) {
  const navigate = (id, file) => {
    window.location.assign("/notes/" + id + "/" + file);
  };
  return (
    <div className="notebook">
      <div className="chapter-nav">
        <a href={"/notes/" + course.id}>{course.title}</a>
        <select
          aria-label="Choose a chapter"
          value={path}
          onChange={(e) => navigate(course.id, e.target.value)}
        >
          {course.rootFiles.map((f) => (
            <option key={f.file} value={f.file}>
              {f.file === "README.md" ? "Course overview" : "Cheat sheet"}
            </option>
          ))}
          {course.sections.map((section) => (
            <optgroup label={section.label} key={section.id}>
              {section.files?.map((f) => (
                <option key={f.id} value={section.folder + "/" + f.file}>
                  {f.file === "README.md" ? section.label : f.label}
                </option>
              ))}
              {section.subsections?.map((f) => (
                <option
                  key={f.id}
                  value={[section.folder, f.folder, f.indexFile].join("/")}
                >
                  {f.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <Notes course={course} filePath={path} />
    </div>
  );
}

const views = [
  ["", "Overview", Layers],
  ["high-level", "High-level design", Network],
  ["low-level", "Low-level design", CodeXml],
];

function Overview({ study, guide, design }) {
  const related = study.related || (study.company === "Zoho" ? ["zoho"] : []);
  return (
    <div className="overview">
      <aside>
        <h2>{study.id === "zoho" ? "CRM features" : "Project details"}</h2>
        {study.id !== "zoho" && (
          <p>
            {study.company}
            <br />
            {study.area}
          </p>
        )}
        {related.length > 0 && <StudyLinks items={related} />}
        {study.repo && (
          <a
            className="source"
            href={PERSONAL.socialLinks.github + "/" + study.repo}
          >
            View on GitHub <ArrowUpRight size={18} />
          </a>
        )}
        {study.link && (
          <a className="source" href={study.link[1]}>
            {study.link[0]} <ArrowUpRight size={18} />
          </a>
        )}
      </aside>
      <article>
        <p className="lead">{study.intro}</p>
        <AgentFlow id={study.id} />
        {study.art && (
          <img
            className="article-art"
            src={"/portfolio/" + study.art + ".webp"}
            alt=""
          />
        )}
        {guide && (
          <div className="product-info">
            <h2>How it works in Zoho CRM</h2>
            <p>{guide.description}</p>
            <a
              className="source"
              href={guide.href}
              target="_blank"
              rel="noreferrer"
            >
              {guide.title} <ArrowUpRight size={18} />
            </a>
          </div>
        )}
        {study.sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        {study.id === "s-stack" && (
          <a className="design-link" href="/how-i-work/orchestration">
            Explore agent orchestration <ArrowRight size={16} />
          </a>
        )}
        {design && (
          <a
            className="design-link"
            href={"/projects/" + study.id + "/high-level"}
          >
            System design <ArrowRight size={16} />
          </a>
        )}
      </article>
    </div>
  );
}

function CaseStudy({ study, view }) {
  const Design = designs[study.id];
  const guide = zohoGuides[study.id];
  const base = "/projects/" + study.id;
  return (
    <>
      <div className="crumbs">
        <a href="/projects">
          <ArrowLeft size={19} /> All projects
        </a>{" "}
        <span>/</span>
        {study.company === "Zoho" && study.id !== "zoho" ? (
          <a href="/projects/zoho">Zoho CRM</a>
        ) : (
          study.company
        )}
      </div>
      <h1>
        {study.title}
        <span>.</span>
      </h1>
      {Design && view && (
        <nav className="view-nav" aria-label="Project views">
          {views.map(([path, label, Symbol]) => (
            <a
              key={label}
              aria-current={view === path ? "page" : undefined}
              href={base + (path ? "/" + path : "")}
            >
              {createElement(Symbol, { size: 21 })}
              {label}
            </a>
          ))}
        </nav>
      )}
      {!view ? (
        <Overview study={study} guide={guide} design={Design} />
      ) : (
        <DesignLayout base={base} view={view} guide={guide}>
          <Design lowLevel={view === "low-level"} />
        </DesignLayout>
      )}
    </>
  );
}

export default function Reader() {
  const [section, slug, view = "", ...rest] = location.pathname
    .slice(1)
    .replace(/\/$/, "")
    .split("/");
  const study = section === "projects" && studies.find((s) => s.id === slug);
  const course = section === "notes" && PREP_COURSES.find((c) => c.id === slug);
  const mode = views.find(([path]) => path === view);
  let title = "Page not found",
    content = (
      <h1>
        Page not found<span>.</span>
      </h1>
    );
  if (study && mode && (!view || designs[slug]) && !rest.length) {
    title = study.title + (view ? " · " + mode[1] : "");
    content = <CaseStudy study={study} view={view} />;
  } else if (section === "projects" && !slug) {
    title =
      new URLSearchParams(location.search).get("focus") === "ai"
        ? "AI projects"
        : "All projects";
    content = <Catalog />;
  } else if (section === "how-i-work" && !view && !rest.length) {
    title = "How I work";
    content = <Methods slug={slug} />;
  } else if (section === "ask") {
    title = "Ask about my work";
    content = <Assistant />;
  } else if (course) {
    const path =
      [view, ...rest]
        .map((s) => {
          try {
            return decodeURIComponent(s);
          } catch {
            return s;
          }
        })
        .join("/") || "README.md";
    title = course.title;
    content = <NoteBook course={course} path={path} />;
  }
  useEffect(() => {
    document.title = title + " | Shanmuga Ganesh";
  }, [title]);
  return (
    <div className="page">
      {!study && section !== "how-i-work" && (
        <div className="crumbs">
          <a
            href={
              course ? "/#notes" : section === "projects" ? "/#work" : "/#about"
            }
          >
            <ArrowLeft size={19} /> Back to portfolio
          </a>
        </div>
      )}
      <Suspense fallback={<p role="status">Loading…</p>}>{content}</Suspense>
    </div>
  );
}
