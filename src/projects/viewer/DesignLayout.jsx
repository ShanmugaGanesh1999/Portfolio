import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react";

export default function DesignLayout({ base, view, guide, children }) {
  const container = useRef(null);
  const [links, setLinks] = useState([]);
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = Array.from(
      container.current.querySelectorAll("section[id]"),
    );
    const contents = sections.map((s) => ({
      id: s.id,
      title: s.querySelector("h2").textContent,
    }));
    const update = () => {
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const current = atEnd
        ? sections.at(-1)
        : sections
            .filter((el) => el.getBoundingClientRect().top < 155)
            .at(-1) || sections[0];
      setActive(current?.id);
    };
    const frame = requestAnimationFrame(() => {
      setLinks(contents);
      const target = sections.find((s) => s.id === location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "instant" });
      update();
    });
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <div className="design-layout">
      <aside className="design-index">
        <nav aria-label="On this page">
          {links.map((l) => (
            <a
              href={"#" + l.id}
              key={l.id}
              aria-current={l.id === active ? "location" : undefined}
            >
              {l.title}
            </a>
          ))}
        </nav>
        <select
          aria-label="Jump to section"
          value={active}
          onChange={(e) => (location.hash = e.target.value)}
        >
          {links.map((l) => (
            <option value={l.id} key={l.id}>
              {l.title}
            </option>
          ))}
        </select>
        {guide && (
          <a
            href={guide.href}
            className="source"
            target="_blank"
            rel="noreferrer"
          >
            Zoho documentation <ArrowUpRight size={17} />
          </a>
        )}
      </aside>
      <div className="design" ref={container}>
        {children}
        <div className="page-end">
          <a href={base}>
            <ArrowLeft size={18} />
            Overview
          </a>
          {view === "high-level" ? (
            <a href={base + "/low-level"}>
              Low-level design <ArrowRight size={18} />
            </a>
          ) : (
            <a href={base + "/high-level"}>
              High-level design <ArrowRight size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
