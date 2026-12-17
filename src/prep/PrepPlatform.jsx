import { useState, useEffect, useMemo } from "react";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import "highlight.js/styles/github-dark-dimmed.min.css";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SystemDesignDiagram from "./SystemDesignDiagram";

// ──────────────────────────────────────────────────
// Flatten a course's file tree into an ordered list
// of { filePath, label, sectionLabel } for prev/next nav
// ──────────────────────────────────────────────────
function flattenCourseFiles(course) {
  if (!course) return [];
  const list = [];

  // Root files (README, CHEATSHEET)
  for (const rf of course.rootFiles || []) {
    list.push({
      filePath: rf.file,
      label: rf.label,
      sectionLabel: course.title,
    });
  }

  // Sections
  for (const section of course.sections || []) {
    // Regular files
    if (section.files) {
      for (const f of section.files) {
        list.push({
          filePath: `${section.folder}/${f.file}`,
          label: f.label,
          sectionLabel: section.label,
        });
      }
    }

    // Subsections (e.g., Problems in DSA)
    if (section.subsections) {
      for (const sub of section.subsections) {
        list.push({
          filePath: `${section.folder}/${sub.folder}/${sub.indexFile}`,
          label: sub.label,
          sectionLabel: section.label,
        });
      }
    }
  }

  return list;
}

// ──────────────────────────────────────────────────
// Strip in-markdown navigation sections that are
// now handled by the UI prev/next buttons
// ──────────────────────────────────────────────────
const NAV_SECTION_RE =
  /\n---\s*\n+## (?:📖 Next Steps|📚 Navigation|➡️ Next)[\s\S]*$/;

function stripNavSection(md) {
  return md.replace(NAV_SECTION_RE, "\n");
}

// ──────────────────────────────────────────────────
// Mermaid extraction — split raw markdown into
// alternating text-chunks and mermaid-code strings
// BEFORE passing to ReactMarkdown / rehype-highlight.
// ──────────────────────────────────────────────────
const MERMAID_FENCE = /```mermaid\s*\n([\s\S]*?)```/g;

function splitMermaid(md) {
  const parts = []; // { type: 'md' | 'mermaid', content: string }
  let lastIndex = 0;
  let m;
  MERMAID_FENCE.lastIndex = 0;
  while ((m = MERMAID_FENCE.exec(md)) !== null) {
    if (m.index > lastIndex) {
      parts.push({ type: "md", content: md.slice(lastIndex, m.index) });
    }
    parts.push({ type: "mermaid", content: m[1] });
    lastIndex = m.index + m[0].length;
  }
  if (lastIndex < md.length) {
    parts.push({ type: "md", content: md.slice(lastIndex) });
  }
  return parts;
}

// ──────────────────────────────────────────────────
// Markdown custom components — terminal-themed rendering
// with proper syntax highlighting, ASCII art support,
// and clean typography.
// ──────────────────────────────────────────────────
const mdComponents = {
  // ── Headings ──────────────────────────────────
  h1: ({ children }) => <h1 className="md-h1">{children}</h1>,
  h2: ({ children }) => <h2 className="md-h2">{children}</h2>,
  h3: ({ children }) => <h3 className="md-h3">{children}</h3>,
  h4: ({ children }) => <h4 className="md-h4">{children}</h4>,
  h5: ({ children }) => <h5 className="md-h5">{children}</h5>,

  // ── Block elements ────────────────────────────
  p: ({ children }) => <p className="md-p">{children}</p>,
  blockquote: ({ children }) => (
    <blockquote className="md-blockquote">{children}</blockquote>
  ),
  hr: () => <hr className="md-hr" />,

  // ── Lists ─────────────────────────────────────
  ul: ({ children }) => <ul className="md-ul">{children}</ul>,
  ol: ({ children }) => <ol className="md-ol">{children}</ol>,
  li: ({ children }) => <li className="md-li">{children}</li>,

  // ── Code ──────────────────────────────────────
  // rehype-highlight wraps code in <pre><code class="hljs language-xxx">
  // We style <pre> as the outer container and let hljs handle <code> internals.
  pre: ({ children }) => <div className="md-code-block">{children}</div>,
  code: ({ className, children, ...props }) => {
    // Inline code — no className from rehype-highlight
    const isBlock =
      className &&
      (className.includes("hljs") || className.includes("language-"));
    if (!isBlock) {
      return <code className="md-inline-code">{children}</code>;
    }
    // Block code — rendered inside <pre> by markdown parser.
    // rehype-highlight adds hljs classes + colored spans.
    return (
      <code className={`md-block-code ${className || ""}`} {...props}>
        {children}
      </code>
    );
  },

  // ── Tables ────────────────────────────────────
  table: ({ children }) => (
    <div className="md-table-wrap">
      <table className="md-table">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="md-thead">{children}</thead>,
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => <tr className="md-tr">{children}</tr>,
  th: ({ children }) => <th className="md-th">{children}</th>,
  td: ({ children }) => <td className="md-td">{children}</td>,

  // ── Inline elements ───────────────────────────
  a: ({ href, children }) => (
    <a
      href={href}
      className="md-link"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ),
  strong: ({ children }) => <strong className="md-strong">{children}</strong>,
  em: ({ children }) => <em className="md-em">{children}</em>,
  del: ({ children }) => <del className="md-del">{children}</del>,
  img: ({ src, alt }) => (
    <img src={src} alt={alt} className="md-img" loading="lazy" />
  ),
  input: ({ type, checked, ...props }) => {
    if (type === "checkbox") {
      return (
        <span className={`md-checkbox ${checked ? "md-checkbox-checked" : ""}`}>
          {checked ? "✓" : ""}
        </span>
      );
    }
    return <input type={type} checked={checked} {...props} />;
  },
};

// ──────────────────────────────────────────────────
// MarkdownWithDiagrams — renders markdown with mermaid
// blocks replaced by interactive diagrams
// ──────────────────────────────────────────────────
function MarkdownWithDiagrams({ markdown, resolveLink }) {
  const parts = useMemo(() => splitMermaid(markdown), [markdown]);

  return (
    <>
      {parts.map((part, i) =>
        part.type === "mermaid" ? (
          <SystemDesignDiagram key={`m-${i}`} mermaidCode={part.content} />
        ) : (
          <ReactMarkdown
            key={`md-${i}`}
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[
              rehypeRaw,
              [rehypeHighlight, { detect: true, ignoreMissing: true }],
            ]}
            components={mdComponents}
            urlTransform={(url, key) =>
              key === "href" ? resolveLink(url) : defaultUrlTransform(url)
            }
          >
            {part.content}
          </ReactMarkdown>
        ),
      )}
    </>
  );
}

// ──────────────────────────────────────────────────
// Loading skeleton
// ──────────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-4 p-6 max-w-4xl mx-auto">
      <div className="h-8 bg-border/30 rounded w-2/3" />
      <div className="h-4 bg-border/20 rounded w-full" />
      <div className="h-4 bg-border/20 rounded w-5/6" />
      <div className="h-4 bg-border/20 rounded w-4/6" />
      <div className="h-32 bg-border/10 rounded mt-6" />
      <div className="h-4 bg-border/20 rounded w-full" />
      <div className="h-4 bg-border/20 rounded w-3/4" />
    </div>
  );
}

// ══════════════════════════════════════════════════
// PrepPlatform — Pure markdown reader for prep content
// ══════════════════════════════════════════════════

/** Module-level markdown cache — returning to a file never refetches it. */
const mdCache = new Map();

function fetchPrepMarkdown(url) {
  if (mdCache.has(url)) return mdCache.get(url);
  const promise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`File not found: ${filePathLabel(url)}`);
      return res.text();
    })
    .catch((err) => {
      mdCache.delete(url); // allow retry after a failure
      throw err;
    });
  mdCache.set(url, promise);
  return promise;
}

function filePathLabel(url) {
  const parts = url.split("/");
  return parts.slice(-2).join("/");
}

export default function PrepPlatform({ course, filePath }) {
  const [markdown, setMarkdown] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ── Flatten course files & compute prev/next ──
  const flatFiles = useMemo(() => flattenCourseFiles(course), [course]);
  const currentIndex = useMemo(
    () => flatFiles.findIndex((f) => f.filePath === filePath),
    [flatFiles, filePath],
  );
  const prevFile = currentIndex > 0 ? flatFiles[currentIndex - 1] : null;
  const nextFile =
    currentIndex < flatFiles.length - 1 ? flatFiles[currentIndex + 1] : null;

  const root = "/notes/" + course.id + "/";
  function resolveLink(link) {
    if (!link || link.startsWith("#") || /^[a-z]+:/i.test(link))
      return defaultUrlTransform(link);
    const url = new URL(link, location.origin + root + filePath);
    if (!url.pathname.startsWith(root)) return undefined;
    const path = url.pathname
      .slice(root.length)
      .replace("01-spotify-wrapped.md", "01-spotify.md");
    const match =
      flatFiles.find((f) => f.filePath === path + "README.md") ||
      flatFiles.find(
        (f) =>
          f.filePath === path ||
          (path.endsWith("/") && f.filePath.startsWith(path)),
      );
    return match ? root + match.filePath + url.hash : undefined;
  }
  // Load markdown whenever course or filePath changes.
  // The synchronous loading transition is intentional: navigating between
  // files must swap to the skeleton immediately, not one render late.
  useEffect(() => {
    if (!course || !filePath || currentIndex < 0) return;

    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    setError(null);

    const encodedBase = course.basePath
      .split("/")
      .map(encodeURIComponent)
      .join("/");
    const encodedFile = filePath.split("/").map(encodeURIComponent).join("/");
    // Use Vite's BASE_URL to handle both dev and production base paths
    const baseUrl = import.meta.env.BASE_URL || "/";
    const url = `${baseUrl}${encodedBase}/${encodedFile}`;

    fetchPrepMarkdown(url)
      .then((text) => {
        if (!cancelled) {
          setMarkdown(stripNavSection(text));
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setMarkdown("");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [course, filePath, currentIndex]);

  if (error || currentIndex < 0)
    return (
      <a className="inline-link" href={root}>
        Chapter unavailable. Open course overview <ArrowRight size={17} />
      </a>
    );
  if (loading) return <LoadingSkeleton />;
  return (
    <>
      <article className="md-root">
        <MarkdownWithDiagrams markdown={markdown} resolveLink={resolveLink} />
      </article>
      <nav className="page-end" aria-label="Course chapters">
        {prevFile ? (
          <a href={root + prevFile.filePath}>
            <ArrowLeft size={18} />
            <span>
              Previous
              <small>
                {prevFile.sectionLabel} · {prevFile.label}
              </small>
            </span>
          </a>
        ) : (
          <span />
        )}
        {nextFile && (
          <a href={root + nextFile.filePath}>
            <span>
              Next
              <small>
                {nextFile.sectionLabel} · {nextFile.label}
              </small>
            </span>
            <ArrowRight size={18} />
          </a>
        )}
      </nav>
    </>
  );
}
