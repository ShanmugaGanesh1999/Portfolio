import {
  ArrowUpRight,
  Plus,
  ArrowUp,
  Asterisk,
  Download,
  CalendarDays,
  Video,
  Clock3,
} from "lucide-react";
import { zohoGuides } from "../data/zohoGuides";
import { PERSONAL, EXPERIENCE, STATS } from "../data/portfolioData";
import { studies } from "../data/caseStudies";

export function StudyLinks({ items }) {
  return (
    <div className="study-links">
      {items.map((id) => {
        const project = studies.find((item) => item.id === id);
        return (
          <a key={id} href={"/projects/" + id}>
            {project.title}
            <ArrowUpRight size={18} />
          </a>
        );
      })}
    </div>
  );
}

const projects = studies.filter((item) => item.art);
const employers = [
  ["sw.png", "sw", "Sherwin-Williams"],
  ["case.svg", "case", "Case Western Reserve University"],
  ["zoho.png", "zoho", "Zoho"],
  ["mg.png", "mg", "Musk and Gale"],
  ["aug.svg", "aug", "Augusta Hitech"],
];
const specialties = [
  [
    "AI agents",
    "A support agent that asks for approval before acting on a request.",
    "guarded-agent",
  ],
  [
    "Data engineering",
    "A security master that connects market data from different providers.",
    "market-data",
  ],
  [
    "Full-stack software",
    "A retail system that tracks an order from the showroom through delivery.",
    "fish-furniture",
  ],
];

export function Tag({ children }) {
  return (
    <span className="tag">
      <Asterisk size={16} />
      {children}
    </span>
  );
}

export function About() {
  return (
    <>
      <div className="employers rail">
        <strong>
          Experience
          <br />
          with
        </strong>
        {employers.map(([file, job, name]) => (
          <a key={file} href={"/#job-" + job}>
            <img src={"/portfolio/" + file} alt={name} />
          </a>
        ))}
      </div>
      <section className="rail block" id="about">
        <Tag>About me</Tag>
        <div className="split">
          <h2>
            Senior full-stack
            <br />
            AI &amp; data <em>engineer</em>
          </h2>
          <div className="copy">
            <p>
              I’m Shanmuga Ganesh, based in {PERSONAL.location}. At
              Sherwin-Williams, I lead a team of five building software that
              connects AI training with how engineers use those tools at work.
            </p>
            <a className="jump" href={PERSONAL.resumeUrl} download>
              Download résumé <Download />
            </a>
          </div>
        </div>
        <div className="stats">
          <div>
            <strong>
              {STATS.find((stat) => stat.label === "EXP_YEARS").value}
            </strong>
            Years in engineering
          </div>
          <a href="/projects/cover-the-codebase">
            <strong>2,000+</strong>Learners on the platform <ArrowUpRight />
          </a>
          <a href="/projects/cover-the-codebase">
            <strong>33%</strong>Less pipeline runtime <ArrowUpRight />
          </a>
        </div>
        <div className="bio">
          <div>
            <h3>Engineering and consulting</h3>
            <p>
              Some of my favorite problems start with a mismatch. Two vendors
              use different names for the same security. A researcher finds the
              same sample in two cohorts. A salesperson needs to explain a
              commission after a return.
            </p>
            <p>
              I work with those teams from the first conversation through
              architecture, delivery and support. I also build AI agents for
              code review and research, and use Claude Code, Codex and GitHub
              Copilot in my own development workflow.
            </p>
          </div>
          <div>
            <a href="#expertise" className="profile-link">
              Skills <ArrowUpRight />
            </a>
            <a href="#education" className="profile-link">
              Education <ArrowUpRight />
            </a>
            <Topic label="Consulting" id="consulting">
              <h4>Biomedical and research software</h4>
              <p>
                I help teams scope imaging applications, review data quality,
                prototype computer vision tools and plan how researchers will
                share results.
              </p>
              <p>
                I’ve provided technology consulting for a medical company in
                Ohio and for UPwin AI, a sales intelligence platform.
              </p>
              <StudyLinks items={["ohio-healthcare", "upwin"]} />
              <h4>Operations and business intelligence</h4>
              <p>
                I replace manual spreadsheet work with connected systems for
                sales, inventory and accounting. I also help teams reconcile
                conflicting records, build dashboards and modernize slow APIs
                and databases.
              </p>
              <h4>AI-assisted development</h4>
              <p>
                I help engineering teams decide which steps to give to coding
                agents, how to coordinate several agents around a specification
                and where a person needs to review a change.
              </p>
              <StudyLinks
                items={["s-stack", "code-review-agent", "jira-mcp"]}
              />
              <h4>AI and engineering support</h4>
              <p>
                I assess where AI can help, prototype private document search or
                approval-based agents, and evaluate quality and cost. I also
                offer architecture reviews, cloud deployment, team training and
                ongoing technical guidance.
              </p>
              <a href={"mailto:" + PERSONAL.email + "?subject=Consulting"}>
                Discuss a project ↗
              </a>
            </Topic>
            <Topic label="Engineering notes" id="notes">
              <p>My study guides for technical interviews and system design.</p>
              <div className="study-links">
                <a href="/notes/dsa">
                  Data structures & algorithms <ArrowUpRight size={16} />
                </a>
                <a href="/notes/system-design">
                  System design <ArrowUpRight size={16} />
                </a>
              </div>
            </Topic>
            <a className="inline-link" href="/ask">
              Ask about my work <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export function Work() {
  return (
    <section className="rail block" id="work">
      <Tag>Portfolio</Tag>
      <h2>
        Selected <em>work.</em>
      </h2>
      <div className="covers">
        {projects.map((project) => (
          <a key={project.id} href={"/projects/" + project.id}>
            <div>
              <img
                src={"/portfolio/" + project.art + ".webp"}
                loading="lazy"
                alt=""
              />
            </div>
            <h3>
              <Asterisk />
              {project.title}
              <ArrowUpRight />
            </h3>
            <p>
              {project.company} / {project.area}
            </p>
          </a>
        ))}
      </div>
      <div className="highlights">
        {[
          "zoho",
          "market-data",
          "microbiome",
          "bioinvision",
          "ohio-healthcare",
          "upwin",
        ].map((id) => {
          const s = studies.find((item) => item.id === id);
          return (
            <a key={id} href={"/projects/" + id}>
              <strong>{s.title}</strong>
              <span>{s.area}</span>
              <ArrowUpRight />
            </a>
          );
        })}
      </div>
      <a href="/projects" className="jump">
        All projects <ArrowUpRight />
      </a>
    </section>
  );
}

export function Build() {
  return (
    <section className="build" id="build">
      <div className="rail block">
        <Tag>Expertise</Tag>
        <h2>What I build</h2>
        {specialties.map(([title, summary, id], index) => (
          <a className="row" key={title} href={"/projects/" + id}>
            <small>00{index + 1}</small>
            <h3>{title}</h3>
            <p>{summary}</p>
            <ArrowUpRight />
          </a>
        ))}
        <a className="jump" href="#ai-work">
          Explore AI agents <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
const jobs = {
  "Sherwin-Williams": [
    "sw",
    "Aug 2026 – Present",
    "Senior Software Engineer · Full-Stack AI",
    ["cover-the-codebase"],
  ],
  "Case Western Reserve University": [
    "case",
    "Mar 2026 – Jul 2026",
    "Software Engineer · Healthcare Research",
    ["microbiome", "access-mgmt"],
  ],
  "Musk and Gale": [
    "mg",
    "Jun 2025 – Present",
    "Software Engineer · Fintech & Retail",
    ["market-data", "fish-furniture", "upwin", "nova", "nova-broadcast"],
  ],
  "ZOHO Corporation": [
    "zoho",
    "Jan 2022 – Dec 2023",
    "Member of Technical Staff · CRM",
    studies.find((s) => s.id === "zoho").related,
  ],
  "Augusta Hitech Software Solution": [
    "aug",
    "Nov 2018 – Dec 2021",
    "Junior Associate · Full-Stack Development",
    ["ml-lead-scoring"],
  ],
};
export function Experience() {
  return (
    <section className="rail block" id="experience">
      <Tag>Career</Tag>
      <h2>Experience</h2>
      {EXPERIENCE.map((job) => {
        const [id, period, role, items] = jobs[job.company];
        return (
          <details id={"job-" + id} key={id}>
            <summary>
              <strong>{job.company}</strong>
              <small>{period}</small>
              <Plus />
            </summary>
            <div className="detail-copy">
              <b>{role}</b>
              <p>
                {job.title} · {job.location}
              </p>
              <ul>
                {job.description.map((line, j) => (
                  <li key={j}>
                    {line.text || line}
                    {zohoGuides[line.projectId] && (
                      <>
                        {" "}
                        <a
                          href={zohoGuides[line.projectId].href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {zohoGuides[line.projectId].title} ↗
                        </a>
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <p className="tools">{job.tags.join(" · ")}</p>
              <StudyLinks items={items} />
            </div>
          </details>
        );
      })}
    </section>
  );
}
function Topic({ label, children, id }) {
  return (
    <details id={id}>
      <summary>
        <strong>{label}</strong>
        <Plus />
      </summary>
      <div className="detail-copy">{children}</div>
    </details>
  );
}
export function Contact() {
  return (
    <>
      <section id="contact" className="rail">
        <div className="contact-copy">
          <Tag>Contact</Tag>
          <h2>
            Let’s
            <br />
            connect.
          </h2>
          <p>Open to full-time roles and consulting projects.</p>
          <a href={"mailto:" + PERSONAL.email}>{PERSONAL.email}</a>
          <a href={"tel:" + PERSONAL.phone.replace(/[^+0-9]/g, "")}>
            {PERSONAL.phone}
          </a>
          <a href={PERSONAL.socialLinks.linkedin}>
            LinkedIn <ArrowUpRight size={16} />
          </a>
          <span>{PERSONAL.location}</span>
        </div>
        <div className="booking">
          <Tag>Google Calendar</Tag>
          <h3>Book a 15-minute call</h3>
          <p>Choose a time to talk about a role, a project or my work.</p>
          <ul>
            <li>
              <CalendarDays /> Monday to Friday
            </li>
            <li>
              <Clock3 /> 9 AM – 5 PM Eastern
            </li>
            <li>
              <Video /> Google Meet
            </li>
          </ul>
          <a
            className="book-action"
            href={PERSONAL.bookingUrl}
            target="_blank"
            rel="noreferrer"
          >
            See available times <ArrowUpRight size={20} />
          </a>
          <small>You’ll receive a calendar invitation with a Meet link.</small>
        </div>
      </section>
      <footer className="rail">
        <div>
          <a href={PERSONAL.socialLinks.linkedin}>
            LinkedIn <ArrowUpRight />
          </a>
          <a href={PERSONAL.socialLinks.github}>
            GitHub <ArrowUpRight />
          </a>
          <a href={PERSONAL.socialLinks.leetcode}>
            LeetCode <ArrowUpRight />
          </a>
          <a href={PERSONAL.socialLinks.website}>
            Website <ArrowUpRight />
          </a>
          <a href={PERSONAL.resumeUrl} download>
            Résumé <Download />
          </a>
        </div>
        <a
          className="signature"
          href="#hero"
          aria-label="Shanmuga Ganesh, back to top"
        >
          <span>
            Shanmuga <strong>Ganesh</strong>
          </span>
          <ArrowUp />
        </a>
      </footer>
    </>
  );
}
