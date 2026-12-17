import { useMemo, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import hljs from "highlight.js/lib/core";
import java from "highlight.js/lib/languages/java";
import python from "highlight.js/lib/languages/python";
import json from "highlight.js/lib/languages/json";
import sql from "highlight.js/lib/languages/sql";
import "highlight.js/styles/github-dark-dimmed.min.css";
import FlowDiagram from "./FlowDiagram";

for (const [name, language] of Object.entries({ java, python, json, sql }))
  hljs.registerLanguage(name, language);

export function Section({ id, title, children }) {
  return (
    <section className="design-section" id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function CodeBlock({ lang, title, children }) {
  const code = useRef(null);
  const [status, setStatus] = useState("Copy");
  const language = lang?.toLowerCase();
  const html = useMemo(
    () =>
      language && hljs.getLanguage(language)
        ? hljs.highlight(children, { language }).value
        : null,
    [language, children],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setStatus("Copied");
    } catch {
      if (!code.current) return;
      const range = document.createRange();
      range.selectNodeContents(code.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setStatus(
        "Selected · press " +
          (/Mac/i.test(navigator.platform) ? "⌘C" : "Ctrl+C"),
      );
    }
    setTimeout(() => setStatus("Copy"), 2000);
  }
  return (
    <div className="sample">
      <div>
        <strong>{title}</strong>
        <span>{lang}</span>
        <button onClick={copy} aria-live="polite">
          {status === "Copied" ? <Check size={16} /> : <Copy size={16} />}
          {status}
        </button>
      </div>
      <pre ref={code} tabIndex={0}>
        {html ? (
          <code dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <code>{children}</code>
        )}
      </pre>
    </div>
  );
}

const diagramModes = ["Key flow", "Interactive diagram", "Original image"];
export function DiagramView({
  interactive,
  staticSrc,
  staticAlt,
  technologies,
}) {
  const [mode, setMode] = useState(0);
  return (
    <>
      <FlowDiagram name={staticSrc} show={mode === 0} />
      {mode === 1 && interactive}
      {mode === 2 && (
        <a href={staticSrc} target="_blank" rel="noreferrer">
          <img src={staticSrc} alt={staticAlt} />
        </a>
      )}
      <div className="diagram-modes" role="group" aria-label="Diagram style">
        {diagramModes.map((label, i) => (
          <button
            key={label}
            onClick={() => setMode(i)}
            aria-pressed={mode === i}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="stack">{technologies.join("  ·  ")}</p>
      <p className="design-note">
        The diagrams and sample code illustrate the design. Capacity figures in
        this walkthrough are estimates.
      </p>
    </>
  );
}
