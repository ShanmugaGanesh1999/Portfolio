import { useEffect } from "react";
import Hero, { Header } from "./portfolio/Hero";
import { Work, Experience, About, Contact } from "./portfolio/Sections";
import AIWork from "./portfolio/AIWork";
import Profile from "./portfolio/Profile";
import Reader from "./portfolio/Reader";
import "@fontsource-variable/inter/index.css";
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
  return (
    <div className="portfolio" id="hero">
      <Header />
      <main className="wrap">
        {home ? (
          <>
            <Hero />
            <Work />
            <AIWork />
            <Experience />
            <About />
            <Profile />
          </>
        ) : (
          <Reader />
        )}
      </main>
      <Contact />
    </div>
  );
}
