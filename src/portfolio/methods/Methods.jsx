import { useEffect } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Link2,
} from "lucide-react";
import { methods } from "../../data/methods";
import { studies } from "../../data/caseStudies";
import Orchestration from "./Orchestration";
import Delivery from "./Delivery";
import Foundations from "./Foundations";
import "./methods.css";

const root = "/how-i-work";
const number = (i) => String(i + 1).padStart(2, "0");
function Directory() {
  return (
    <>
      <div className="crumbs">
        <a href="/#how-i-work">
          <ArrowLeft size={19} /> Back to portfolio
        </a>
      </div>
      <div className="method-lead">
        <h1>
          How I work<span>.</span>
        </h1>
        <div>
          <p>
            I build AI agents and use them to write software. Here’s how I
            decide what to delegate, what to test and where a person should step
            in.
          </p>
          <a href="#guides">
            Browse all {methods.length} guides <ArrowDown size={18} />
          </a>
        </div>
      </div>
      <section className="method-picker" id="chooser">
        <h2>
          Choose a task<span>.</span>
        </h2>
        <Orchestration id="chooser" overview />
      </section>
      <section className="method-directory" id="guides">
        <h2>
          Inside my workflow<span>.</span>
        </h2>
        {methods.map(({ id, title, summary }, i) => (
          <a key={id} href={root + "/" + id}>
            <small>{number(i)}</small>
            <strong>{title}</strong>
            <p>{summary}</p>
            <ArrowUpRight />
          </a>
        ))}
      </section>
    </>
  );
}

function Contents({ current }) {
  const method = methods[current];
  return (
    <nav className="method-toc" aria-label="Workflow guides">
      <label>
        <select
          value={method.id}
          aria-label="Choose a guide"
          onChange={(e) => location.assign(root + "/" + e.target.value)}
        >
          {methods.map((m, i) => (
            <option key={m.id} value={m.id}>
              {number(i)} · {m.title}
            </option>
          ))}
        </select>
        <ChevronDown size={18} />
      </label>
      {methods.map((m, i) => (
        <a
          key={m.id}
          aria-current={current === i ? "page" : undefined}
          href={root + "/" + m.id}
        >
          <small>{number(i)}</small>
          {m.title}
        </a>
      ))}
    </nav>
  );
}

function Diagram({ id }) {
  if (id === "patterns" || id === "chooser") return <Orchestration id={id} />;
  if (
    [
      "mcp",
      "pillars",
      "release",
      "pressure",
      "planning",
      "stack",
      "harness",
      "phases",
    ].includes(id)
  )
    return <Delivery id={id} />;
  return <Foundations id={id} />;
}

function Guide({ index }) {
  const method = methods[index],
    next = methods[index + 1];
  return (
    <>
      <div className="crumbs">
        <a href={root + "#guides"}>
          <ArrowLeft size={19} /> How I work
        </a>
      </div>
      <div className="method-layout">
        <Contents current={index} />
        <article className="method-article">
          <h1>
            {method.title}
            <span>.</span>
          </h1>
          <p className="method-intro">{method.intro}</p>
          <nav className="method-jumps" aria-label="In this guide">
            {method.sections.map((s) => (
              <a href={"#" + s.id} key={s.id}>
                {s.title}
              </a>
            ))}
          </nav>
          {method.sections.map((s) => (
            <section id={s.id} key={s.id} className="method-section">
              <h2>
                <a href={"#" + s.id}>
                  {s.title}
                  <Link2 size={20} aria-hidden="true" />
                </a>
              </h2>
              <p>{s.body}</p>
              <Diagram id={s.id} />
              <p>{s.note}</p>
              {s.code && (
                <pre>
                  <code>{s.code}</code>
                </pre>
              )}
            </section>
          ))}
          <div className="method-further">
            <section>
              <h2>Related projects</h2>
              {method.projects.map((id) => (
                <a key={id} href={"/projects/" + id}>
                  {studies.find((s) => s.id === id).title}{" "}
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </section>
            <section>
              <h2>Talks and references</h2>
              {method.sources.map((s) => (
                <a key={s.url} href={s.url}>
                  <span>
                    {s.speaker} · {s.title}
                  </span>{" "}
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </section>
          </div>
          <div className="method-next">
            <a href={root + "#guides"}>
              <ArrowLeft size={18} /> All guides
            </a>
            {next && (
              <a href={root + "/" + next.id}>
                {next.title} <ArrowRight size={18} />
              </a>
            )}
          </div>
        </article>
      </div>
    </>
  );
}

export default function Methods({ slug }) {
  const index = methods.findIndex((m) => m.id === slug);
  const title = slug
    ? methods[index]?.title || "Guide not found"
    : "How I work";
  useEffect(() => {
    document.title = title + " | Shanmuga Ganesh";
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    document.fonts.ready.then(() =>
      target?.scrollIntoView({ behavior: "instant" }),
    );
  }, [title]);
  if (!slug) return <Directory />;
  if (index === -1)
    return (
      <>
        <div className="crumbs">
          <a href={root}>
            <ArrowLeft size={19} />
            How I work
          </a>
        </div>
        <h1>
          Guide not found<span>.</span>
        </h1>
      </>
    );
  return <Guide index={index} />;
}
