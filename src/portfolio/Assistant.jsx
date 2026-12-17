import { useState } from "react";
import { chatQuery, getSuggestedQuestions } from "../services/chatService";
import { studies } from "../data/caseStudies";
import { methods } from "../data/methods";
import { ABOUT, TECH_STACK } from "../data/portfolioData";
import ReactMarkdown from "react-markdown";

function lookup(question) {
  if (/current|working on|latest role/i.test(question))
    return (
      studies[0].intro + " [Cover the Codebase](/projects/cover-the-codebase)"
    );
  const terms =
    question
      .toLowerCase()
      .replace("upwinai", "upwin")
      .match(/[a-z0-9]{3,}/g)
      ?.filter(
        (word) =>
          ![
            "about",
            "the",
            "his",
            "did",
            "what",
            "shanmuga",
            "tell",
            "are",
            "project",
            "work",
            "how",
          ].includes(word),
      ) || [];
  const specific = studies.find((s) =>
    question.toLowerCase().includes(s.title.toLowerCase()),
  );
  if (specific)
    return (
      specific.intro + " [Read the case study](/projects/" + specific.id + ")"
    );
  if (terms.includes("skills"))
    return TECH_STACK.map((s) => s.items.join(", ")).join("\n\n");
  if (
    /how (do you|does he|does shanmuga) (work|use ai)|agentic coding|workflow|orchestration patterns/i.test(
      question,
    )
  ) {
    return [
      "[How I work](/how-i-work)",
      ...methods.map(
        ({ id, title, summary }) =>
          `- [${title}](/how-i-work/${id}) — ${summary}`,
      ),
    ].join("\n");
  }
  if (
    /\b(ai|agent[s]?|codex|claude|copilot|llm[s]?|mcp|langgraph)\b/i.test(
      question,
    )
  ) {
    return "I built [S-Stack](/projects/s-stack) to coordinate specialized agents, a [code review agent](/projects/code-review-agent) for pull requests and a [LangGraph agent](/projects/guarded-agent) that waits for approval. I also use Claude Code, OpenAI Codex and GitHub Copilot. [Browse AI projects](/projects?focus=ai)";
  }
  const matches = studies.filter((s) =>
    terms.some((t) =>
      (s.title + " " + s.company + " " + s.area).toLowerCase().includes(t),
    ),
  );
  if (/contact|phone|email|reach/i.test(question))
    return "[Contact information](/#contact)";
  return matches.length
    ? matches
        .map((s) => "[" + s.title + "](/projects/" + s.id + ") — " + s.intro)
        .join("\n\n")
    : ABOUT.paragraphs.join("\n\n");
}

export default function Assistant() {
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  async function ask(q) {
    if (busy || !q.trim()) return;
    setBusy(true);
    try {
      setAnswer(import.meta.env.DEV ? lookup(q) : await chatQuery(q));
    } catch {
      setAnswer(lookup(q));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="article assistant">
      <h1>
        Ask about my work<span>.</span>
      </h1>
      {import.meta.env.DEV && (
        <p>Search the portfolio for answers from my project notes.</p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(e.target.elements.query.value);
        }}
        className="search-field"
      >
        <input
          name="query"
          placeholder="Ask about a project or skill"
          required
          maxLength={500}
        />
        <button disabled={busy}>Ask</button>
      </form>
      <div aria-live="polite">
        {busy ? "Searching…" : <ReactMarkdown>{answer}</ReactMarkdown>}
      </div>
      {getSuggestedQuestions().map((q) => (
        <button key={q} className="inline-link" onClick={() => ask(q)}>
          {q}
        </button>
      ))}
    </div>
  );
}
