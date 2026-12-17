import { ArrowUpRight, Plus, ArrowUp } from "lucide-react";
import { PERSONAL, EXPERIENCE } from "../data/portfolioData";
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

export function Work() {
  return (
    <section className="chapter" id="work">
      <div className="chapter-head">
        <h2>
          Selected work<span>.</span>
        </h2>
        <a href="/projects">
          All projects <ArrowUpRight size={20} />
        </a>
      </div>
      <div className="features">
        {studies
          .filter((s) => s.art)
          .map((s) => (
            <a href={"/projects/" + s.id} key={s.id}>
              <div className="art">
                <img
                  src={"/portfolio/" + s.art + ".webp"}
                  alt=""
                  loading="lazy"
                  width="1260"
                  height="840"
                />
              </div>
              <h3>
                {s.title}
                <ArrowUpRight strokeWidth={1.6} />
              </h3>
              <p>
                {s.company} &nbsp;·&nbsp; {s.area}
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
    ["zoho", ...studies.find((s) => s.id === "zoho").related],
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
    <section className="chapter" id="experience">
      <h2>
        Experience<span>.</span>
      </h2>
      {EXPERIENCE.map((job) => {
        const [id, period, role, items] = jobs[job.company];
        return (
          <details id={"job-" + id} key={id}>
            <summary>
              <Plus />
              <strong>{job.company}</strong>
              <span>{period}</span>
              <span>{role}</span>
            </summary>
            <div className="detail-copy">
              <p>
                {job.title} · {job.location}
              </p>
              <ul>
                {job.description.map((line, j) => (
                  <li key={j}>{line.text || line}</li>
                ))}
              </ul>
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
        <Plus />
        <strong>{label}</strong>
      </summary>
      <div className="detail-copy">{children}</div>
    </details>
  );
}
export function About() {
  return (
    <section className="chapter" id="about">
      <h2>
        About<span>.</span>
      </h2>
      <div className="bio">
        <div>
          <p>
            I’m a software engineer and technology consultant based in
            Cleveland, Ohio. I’ve spent eight years building software for the
            people who use it every day.
          </p>
          <p>
            Some of my favorite problems start with a mismatch. Two vendors use
            different names for the same security. A researcher finds the same
            sample in two cohorts. A salesperson needs to explain a commission
            after a return.
          </p>
          <p>
            I work with those teams from the first conversation through
            architecture, delivery and support. I also build AI agents for code
            review and research, and use Claude Code, Codex and GitHub Copilot
            in my own development workflow.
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
              I’ve provided technology consulting for a medical company in Ohio
              and for UPwin AI, a sales intelligence platform.
            </p>
            <StudyLinks items={["ohio-healthcare", "upwin"]} />
            <h4>Operations and business intelligence</h4>
            <p>
              I replace manual spreadsheet work with connected systems for
              sales, inventory and accounting. I also help teams reconcile
              conflicting records, build dashboards and modernize slow APIs and
              databases.
            </p>
            <h4>AI-assisted development</h4>
            <p>
              I help engineering teams decide which steps to give to coding
              agents, how to coordinate several agents around a specification
              and where a person needs to review a change.
            </p>
            <StudyLinks items={["s-stack", "code-review-agent", "jira-mcp"]} />
            <h4>AI and engineering support</h4>
            <p>
              I assess where AI can help, prototype private document search or
              approval-based agents, and evaluate quality and cost. I also offer
              architecture reviews, cloud deployment, team training and ongoing
              technical guidance.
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
  );
}

export function Contact() {
  const { email, phone, resumeUrl, socialLinks, calendlyUrl } = PERSONAL;
  const links = {
    LinkedIn: socialLinks.linkedin,
    GitHub: socialLinks.github,
    LeetCode: socialLinks.leetcode,
    Website: socialLinks.website,
    Resume: resumeUrl,
    ...(calendlyUrl !== "#" ? { "Schedule a call": calendlyUrl } : {}),
  };
  return (
    <footer id="contact">
      <div className="wrap footer-grid">
        <div>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <p>Open to full-time roles and consulting projects.</p>
        </div>
        <div>
          <a href={"mailto:" + email}>{email}</a>
          <a href={"tel:" + phone.replace(/[^+0-9]/g, "")}>{phone}</a>
          <p>{PERSONAL.location}</p>
        </div>
        <div>
          {Object.entries(links).map(([name, url]) => (
            <a key={name} href={url}>
              {name}
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
        <a className="up" href="#hero" aria-label="Back to top">
          <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
