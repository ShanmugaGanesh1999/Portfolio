import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Square, RotateCcw } from "lucide-react";
import { chatQuery } from "../services/chatService";
import { suggestions } from "../services/questions";
import { streamOutput } from "../shell/claude/streamOutput";
import "./Assistant.css";

const labels = {
  ai: "Portfolio AI",
  portfolio: "From the portfolio",
  limit: "AI limit reached · From the portfolio",
  scope: "Topic guide",
  error: "Chat unavailable",
  pending: "Reading the portfolio",
};
export default function Assistant({ project }) {
  const prompts = project
    ? [
        "What problem does " + project.title + " solve?",
        "How does the " + project.title + " architecture work?",
        "Explain the low-level design of " + project.title + ".",
        "What tradeoffs does " + project.title + " illustrate?",
      ]
    : suggestions;
  const [turns, setTurns] = useState([]);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const controller = useRef(null);
  const input = useRef(null);
  const thread = useRef(null);
  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    const node = thread.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [turns]);
  async function ask(question) {
    const query = question.trim();
    if (controller.current || query.length < 2) return;
    const topic =
      turns.at(-1)?.sources[0]?.href ??
      (project ? "/projects/" + project.id : undefined);
    const request = new AbortController();
    controller.current = request;
    const { signal } = request;
    const base = turns.slice(-5);
    function show(kind, answer = "", sources = []) {
      if (!signal.aborted)
        setTurns([...base, { query, kind, answer, sources }]);
    }
    setValue("");
    setBusy(true);
    show("pending");
    const timer = setTimeout(() => request.abort(), 31000);
    try {
      const { kind, answer, sources } = await chatQuery(query, {
        topic,
        signal,
      });
      if (kind === "ai")
        await streamOutput(
          (emit) => emit(answer),
          (text) => show(kind, text),
          {
            signal,
            delay: 0,
            animate: !window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches,
          },
        );
      show(kind, answer, sources);
    } catch (error) {
      show(
        "error",
        error.message.startsWith("Please wait")
          ? error.message
          : "I couldn’t reach the assistant. Try again or browse the projects.",
        [{ name: "All projects", href: "/projects" }],
      );
    } finally {
      clearTimeout(timer);
      controller.current = null;
      if (signal.aborted) {
        setTurns(base);
        setValue(query);
      }
      setBusy(false);
    }
  }
  return (
    <div className="article assistant">
      <h1>
        Ask about my work<span>.</span>
      </h1>
      <p className="ask-intro">
        {project ? (
          <>
            Ask about <a href={"/projects/" + project.id}>{project.title}</a> or{" "}
            <a href="/ask">explore the whole portfolio</a>.
          </>
        ) : (
          <>
            Explore my projects, career and{" "}
            <a href="/how-i-work">how I work with AI</a>.
          </>
        )}
      </p>
      {turns.length > 0 && (
        <>
          <div
            className="ask-thread"
            ref={thread}
            tabIndex={0}
            aria-label="Conversation"
            role="region"
          >
            {turns.map(({ query, kind, answer, sources }, i) => (
              <section key={i}>
                <h2>{query}</h2>
                <div className="ask-label">
                  {labels[kind]}
                  {kind === "pending" && (
                    <span className="ask-dots" aria-hidden="true">
                      •••
                    </span>
                  )}
                </div>
                <p>{answer}</p>
                <div className="ask-links">
                  {sources.map(({ name, href }) => (
                    <a key={href} href={href}>
                      {name}
                      <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <button
            className="ask-reset"
            disabled={busy}
            onClick={() => {
              setTurns([]);
              setValue("");
              input.current.focus();
            }}
          >
            <RotateCcw size={14} />
            Start over
          </button>
        </>
      )}
      <div className="sr-only" role="status">
        {busy ? "Finding an answer" : turns.at(-1)?.answer}
      </div>
      <form
        className="search-field"
        onSubmit={(e) => {
          e.preventDefault();
          ask(value);
        }}
      >
        <input
          name="query"
          ref={input}
          aria-label="Your question"
          placeholder={
            turns.length ? "Ask a follow-up" : "Ask about a project or skill"
          }
          autoComplete="off"
          required
          minLength={2}
          maxLength={500}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          readOnly={busy}
        />
        {busy ? (
          <button
            key="stop"
            type="button"
            onClick={() => controller.current?.abort()}
            aria-label="Stop"
          >
            <Square size={14} fill="currentColor" />
          </button>
        ) : (
          <button
            key="ask"
            type="submit"
            disabled={value.trim().length < 2}
            aria-label="Ask"
          >
            <ArrowUp size={21} />
          </button>
        )}
      </form>
      <small>
        Questions go to OpenRouter for AI answers. Keep personal details out.
        When AI is unavailable, you’ll see portfolio notes.
      </small>
      {!turns.length && (
        <div className="ask-suggestions">
          {prompts.map((q) => (
            <button key={q} onClick={() => ask(q)}>
              {q}
              <ArrowUpRight size={18} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
