import { ArrowDown, Download, Mail, Menu, X } from "lucide-react";
import { useState } from "react";
import { PERSONAL } from "../data/portfolioData";

const navigation = [
  ["Work", "/#work"],
  ["Projects", "/projects"],
  ["How I work", "/how-i-work"],
  ["Experience", "/#experience"],
  ["About", "/#about"],
  ["Contact", "/#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="mast wrap"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <a
        className="monogram"
        href="/#hero"
        aria-label="Shanmuga Ganesh home"
        onClick={() => setOpen(false)}
      >
        SG<span>.</span>
      </a>
      <nav id="site-links" className={open ? "expanded" : ""}>
        {navigation.map(([label, href]) => (
          <a
            key={label}
            href={href}
            aria-current={
              location.pathname.startsWith(href) ? "page" : undefined
            }
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <a className="resume" href={PERSONAL.resumeUrl} download>
        <Download size={18} />
        Resume
      </a>
      <button
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="site-links"
        className="mobile-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Portrait() {
  return (
    <div className="portrait">
      <svg viewBox="0 0 800 640" aria-hidden="true">
        <defs>
          <pattern
            id="dots"
            width="22"
            height="22"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="10" cy="10" r="1.2" />
          </pattern>
          <linearGradient id="ink" x1="0%" x2="100%">
            <stop offset="9%" stopColor="#111" />
            <stop offset="10%" stopColor="white" />
            <stop offset="40%" stopColor="white" />
            <stop offset="55%" stopColor="#111" />
          </linearGradient>
          <path
            id="track"
            d="M10 473 A410 94 -19 0 1 790 203 A410 94 -19 0 1 10 473Z"
          />
          <clipPath id="near">
            <path d="M0 470L800 193V640H0Z" />
          </clipPath>
          <clipPath id="far">
            <path d="M0 0H800V193L0 470Z" />
          </clipPath>
          <g id="orbit">
            <use
              href="#track"
              stroke="var(--track, currentColor)"
              strokeWidth="1.5"
              fill="none"
            />
            {[0, 1, 2, 3].map((i) => (
              <circle
                key={i}
                className={"satellite s" + i}
                r={[6, 8, 7, 10][i]}
                fill={i % 2 ? "var(--orange)" : "currentColor"}
              />
            ))}
          </g>
        </defs>
        <path
          className="portrait-dots"
          fill="url(#dots)"
          d="M97 38h174v160H97zM585 95h157v125H585zM635 338h149v145H635zM12 500h130v97H12z"
        />
        <path
          d="M38 50h19m-9.5 -9.5v19M743 65h19m-9.5 -9.5v19M0 601h19m-9.5 -9.5v19M781 565h19m-9.5 -9.5v19"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <g className="orbit-plane" clipPath="url(#far)">
          <use href="#orbit" />
        </g>
        <circle
          className="portrait-disc"
          cx="409"
          cy="309"
          r="267"
          fill="var(--orange)"
        />
      </svg>
      <img
        fetchPriority="high"
        src="/portfolio/shanmuga.webp"
        alt="Shanmuga Ganesh"
        width="1254"
        height="1254"
      />
      <svg viewBox="0 0 800 640" aria-hidden="true">
        <g
          className="orbit-plane"
          clipPath="url(#near)"
          style={{ "--track": "url(#ink)" }}
        >
          <use href="#orbit" />
        </g>
      </svg>
    </div>
  );
}

function Socials() {
  return (
    <div className="socials">
      <a href={PERSONAL.socialLinks.linkedin} aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.7"
            fill="none"
          />
          <circle cx="7.4" cy="7.35" r="1.5" />
          <path d="M6 10h2.8v8H6zm4.5 0h2.7v1.1C14.8 8.6 19 9.2 19 13v5h-2.8v-4.3c0-2.3-2.9-2.2-2.9 0V18h-2.8z" />
        </svg>
      </a>
      <a href={PERSONAL.socialLinks.github} aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .7A11.6 11.6 0 0 0 8.33 23.3c.58.1.79-.25.79-.56v-2.16c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.11-.75.41-1.26.74-1.55-2.57-.29-5.28-1.28-5.28-5.73 0-1.27.45-2.3 1.2-3.12-.12-.3-.52-1.47.11-3.07 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.8 0c2.2-1.5 3.18-1.19 3.18-1.19.64 1.6.24 2.77.12 3.07.74.82 1.19 1.85 1.19 3.12 0 4.46-2.72 5.43-5.3 5.72.42.36.79 1.06.79 2.15v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7" />
        </svg>
      </a>
      <a href={"mailto:" + PERSONAL.email} aria-label="Email">
        <Mail strokeWidth={1.7} />
      </a>
    </div>
  );
}

function trackPointer(event) {
  if (
    event.pointerType === "touch" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const stage = event.currentTarget;
  const bounds = stage.getBoundingClientRect();
  const title = stage.querySelector("h1").getBoundingClientRect();
  const dx = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  const dy = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
  stage.style.setProperty("--pointer-x", String(dx));
  stage.style.setProperty("--pointer-y", String(dy));
  stage.style.setProperty("--shine-x", event.clientX - title.left + "px");
  stage.style.setProperty("--shine-y", event.clientY - title.top + "px");
}

export default function Hero() {
  return (
    <>
      <div className="hero-stage" onPointerMove={trackPointer}>
        <div className="intro">
          <h1>
            Shanmuga
            <br />
            Ganesh<span className="name-stop">.</span>
            <svg
              className="name-stroke"
              viewBox="0 0 480 32"
              aria-hidden="true"
            >
              <path pathLength="1" d="M4 28 Q173 0 474 12 Q415 16 335 25" />
            </svg>
          </h1>
          <p className="role">Senior Full-Stack AI &amp; Data Engineer</p>
          <p className="pitch">
            I build AI agents, data pipelines and software for teams in
            healthcare, finance and retail.
          </p>
          <div className="actions">
            <a className="primary" href="#work">
              Explore work <ArrowDown size={19} />
            </a>
            <Socials />
          </div>
        </div>
        <Portrait />
      </div>
      <div className="brands" aria-label="Experience by organization">
        {Object.entries({
          "sw.png": "Sherwin-Williams",
          "case.svg": "Case Western Reserve University",
          "zoho.png": "Zoho",
          "mg.png": "Musk and Gale",
          "aug.svg": "Augusta Hitech",
        }).map(([file, org]) => (
          <a
            key={file}
            href={"#job-" + file.split(".")[0]}
            onClick={(e) => {
              const entry = document.getElementById(
                e.currentTarget.hash.slice(1),
              );
              if (entry) entry.open = true;
            }}
          >
            {file === "case.svg" ? (
              <span className="case-logo" role="img" aria-label={org} />
            ) : (
              <img src={"/portfolio/" + file} alt={org} />
            )}
          </a>
        ))}
      </div>
    </>
  );
}
