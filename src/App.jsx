import { useEffect } from "react";
import Hero, { Header } from "./portfolio/Hero";
import { Work, Experience, About, Contact, Build } from "./portfolio/Sections";
import AIWork from "./portfolio/AIWork";
import Profile from "./portfolio/Profile";
import Reader from "./portfolio/Reader";
import "@fontsource-variable/inter/opsz.css";
import "@fontsource/material-symbols-outlined/400.css";
import "./portfolio/portfolio.css";
import "./portfolio/pages.css";

const legacy = {
  about: "/#about",
  skills: "/#expertise",
  experience: "/#experience",
  projects: "/projects",
  credentials: "/#education",
  contact: "/#contact",
};

// Clicking the current fragment again doesn't fire hashchange.
function reopenDetails(event) {
  const link = event.target.closest("a[href]");
  if (!link?.hash || link.href !== location.href) return;
  const target = document.getElementById(link.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

function followAnchor() {
  const raw = location.hash.slice(1);
  if (raw.startsWith("/")) {
    const [, id, slug, ...rest] = raw.split("/");
    if (id === "documents")
      location.replace(Object.hasOwn(legacy, slug) ? legacy[slug] : "/");
    else if (id === "prep")
      location.replace(["/notes", slug, ...rest].join("/"));
    else if (id === "design")
      location.replace("/projects/" + slug + "/high-level");
    else if (!id || id === "welcome") location.replace("/#hero");
    else
      location.replace(
        id === "projects" || id === "ask" ? "/" + id : "/projects/" + id,
      );
    return;
  }
  const target = document.getElementById(raw);
  if (target?.tagName === "DETAILS") target.open = true;
  if (target) target.scrollIntoView();
}

export default function App() {
  const home = location.pathname === "/";
  useEffect(() => {
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, []);
  useEffect(() => {
    if (
      !home ||
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("enter");
        observer.unobserve(entry.target);
      }
    });
    document
      .querySelectorAll(".home h2, .stats, .covers a, .build .row")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [home]);
  return (
    <div className="portfolio" id="hero" onClick={reopenDetails}>
      <Header home={home} />
      {home ? (
        <main className="home">
          <Hero />
          <About />
          <Work />
          <Build />
          <AIWork />
          <Experience />
          <Profile />
        </main>
      ) : (
        <main className="wrap">
          <Reader />
        </main>
      )}
      <Contact />
    </div>
  );
}
