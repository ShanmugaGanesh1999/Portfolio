import { useRef, useEffect, useState } from "react";
import { ArrowUpRight, Plus, X, Menu, Asterisk, Download } from "lucide-react";
import { PERSONAL } from "../data/portfolioData";
import ProjectCarousel from "./ProjectCarousel";

const portrait = "/portfolio/shanmuga.webp";
const links = [
  ["About", "/#about"],
  ["Work", "/#work"],
  ["Experience", "/#experience"],
  ["Contact", "/#contact"],
];
const projects = ["All projects", "/projects"];
const methods = ["How I work", "/how-i-work"];
const menuLinks = [
  ...links,
  projects,
  ["What I build", "/#build"],
  ["AI agents", "/#ai-work"],
  methods,
  ["Skills", "/#expertise"],
  ["Education", "/#education"],
  ["Consulting", "/#consulting"],
  ["Notes", "/#notes"],
  ["Ask me", "/ask"],
];
const pageLinks = [
  ["Home", "/"],
  projects,
  methods,
  ["Experience", "/#experience"],
  ["Contact", "/#contact"],
];

function currentPage(url) {
  if (url === "/" || url.includes("#")) return;
  if (location.pathname === url) return "page";
  if (location.pathname.startsWith(url + "/")) return "location";
}

export function Header({ home }) {
  const menu = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!home) return;
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [home]);
  return (
    <header className={home && !scrolled ? "site-nav over-hero" : "site-nav"}>
      <div className={home ? "rail" : "wrap"}>
        <a className="brand" href="/#hero" aria-label="Shanmuga Ganesh home">
          SG<span>.</span>
        </a>
        <nav aria-label="Main">
          {(home ? links : pageLinks).map(([label, url]) => (
            <a key={label} href={url} aria-current={currentPage(url)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="resume" href={PERSONAL.resumeUrl} download>
          <Download size={16} />
          Résumé
        </a>
        <button
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menu.current.showModal()}
        >
          <Menu size={36} strokeWidth={1.2} />
        </button>
        <dialog ref={menu} aria-label="Site navigation">
          <div className="rail">
            <div className="bar">
              <strong>Shanmuga Ganesh</strong>
              <button
                aria-label="Close menu"
                onClick={() => menu.current.close()}
              >
                <X size={35} />
              </button>
            </div>
            <div
              className="menu-body"
              onClick={(e) => {
                if (e.target.closest("a")) menu.current.close();
              }}
            >
              <div className="menu-links">
                {menuLinks.map(([label, url]) => (
                  <a key={label} href={url} aria-current={currentPage(url)}>
                    {label}
                    <Plus strokeWidth={1} />
                  </a>
                ))}
              </div>
              <div className="details">
                <p>{PERSONAL.location}</p>
                <a href={"mailto:" + PERSONAL.email}>{PERSONAL.email}</a>
                <a href={PERSONAL.socialLinks.linkedin}>
                  LinkedIn <ArrowUpRight />
                </a>
                <a href={PERSONAL.socialLinks.github}>
                  GitHub <ArrowUpRight />
                </a>
                <a href={PERSONAL.resumeUrl} download>
                  Résumé <Download />
                </a>
              </div>
            </div>
          </div>
        </dialog>
      </div>
    </header>
  );
}

export default function Hero() {
  return (
    <section id="top" className="masthead">
      <div aria-hidden="true" className="hero-grid rail">
        {[0, 1, 2, 3].map((i) => (
          <div key={i}>
            <Plus />
            <Plus />
            <Plus />
          </div>
        ))}
      </div>
      <div className="rail hero">
        <div className="ghost" aria-hidden="true">
          Shanmuga Ganesh
        </div>
        <img className="portrait" src={portrait} alt="" fetchPriority="high" />
        <p className="intro">
          I build AI agents, data pipelines and full-stack software for teams in
          healthcare, finance and retail.
        </p>
        <ProjectCarousel />
        <div className="identity">
          <p>©{new Date().getFullYear()}</p>
          <h1>Shanmuga Ganesh</h1>
        </div>
        <a href="/#contact" className="talk">
          <img src={portrait} alt="" />
          <span>
            Let’s talk
            <Asterisk size={18} />
          </span>
          <span>
            <strong>Shanmuga Ganesh</strong>AI &amp; Data Engineer
          </span>
          <ArrowUpRight className="talk-arrow" />
        </a>
      </div>
    </section>
  );
}
