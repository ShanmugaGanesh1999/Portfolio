import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { studies } from "../data/caseStudies";
import ProjectCover from "./ProjectCover";

const opening = [
  "cover-the-codebase",
  "market-data",
  "s-stack",
  "fish-furniture",
  "upwin",
  "zoho",
];
const projects = [
  ...opening.map((id) => studies.find((project) => project.id === id)),
  ...studies.filter((project) => !opening.includes(project.id)),
].map(({ id, title, art }) => ({ id, title, art, href: "/projects/" + id }));
const storageKey = "portfolio.lastProject";
const reducedMotion = "(prefers-reduced-motion: reduce)";

function startingIndex() {
  if (typeof window === "undefined") return 0;
  try {
    const previous = sessionStorage.getItem(storageKey);
    return (projects.findIndex((p) => p.id === previous) + 1) % projects.length;
  } catch {
    return 0;
  }
}

export default function ProjectCarousel() {
  const panel = useRef(null);
  const [index, setIndex] = useState(startingIndex);
  const [paused, setPaused] = useState(
    () => typeof window !== "undefined" && matchMedia(reducedMotion).matches,
  );
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const project = projects[index];

  useEffect(() => {
    const motion = matchMedia(reducedMotion);
    const onMotion = () => setPaused(motion.matches);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(panel.current);
    motion.addEventListener("change", onMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(storageKey, project.id);
    } catch {
      // Browsing without storage still supports manual and timed rotation.
    }
  }, [project.id, visible]);

  useEffect(() => {
    if (paused || hovered || !visible) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % projects.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, hovered, visible]);

  function step(delta) {
    setPaused(true);
    setIndex((i) => (i + delta + projects.length) % projects.length);
  }

  return (
    <div
      ref={panel}
      className="polaroid"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setPaused(true);
      }}
    >
      <div
        aria-live={paused ? "polite" : "off"}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
      >
        <a
          href={project.href}
          key={project.id}
          aria-label={`View ${project.title}, ${index + 1} of ${projects.length}`}
        >
          <div className="project-cover">
            <ProjectCover project={project} />
          </div>
          <span>
            {project.title}
            <ArrowUpRight size={15} />
          </span>
        </a>
      </div>
      <div className="slide-controls">
        <button aria-label="Previous project" onClick={() => step(-1)}>
          <ArrowLeft size={16} />
        </button>
        <button
          aria-label={paused ? "Play projects" : "Pause projects"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
        <button aria-label="Next project" onClick={() => step(1)}>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
