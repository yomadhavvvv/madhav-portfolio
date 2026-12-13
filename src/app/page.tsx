"use client";

import Image from "next/image";
import Link from "next/link";

import { useState } from "react";
import { projects } from "./projects-data";
import SiteNav from "./SiteNav";

const email = "madhavsingh1458@gmail.com";

const groups = [
  ["01", "Languages", "Python", "TypeScript", "JavaScript", "SQL", "Java", "C / C++"],
  ["02", "Frontend & full-stack", "React", "Next.js", "HTML", "CSS"],
  ["03", "Backend & databases", "FastAPI", "REST APIs", "PostgreSQL", "Pydantic", "Celery", "JWT"],
  ["04", "Engineering tools", "Git", "GitHub Actions", "Docker", "pytest", "Linux", "OpenTelemetry", "Distributed tracing"],
  ["05", "AI & data", "scikit-learn", "RAG", "Embeddings", "pgvector", "BM25", "Reranking", "LLM evaluation", "XGBoost", "Anomaly detection"],
  ["06", "Problem solving", "Data structures", "Algorithms", "Spaced repetition"],
];

export default function Home() {
  const [copied, setCopied] = useState(false);
  const featured = projects[0];
  const flowguard = projects.find((project) => project.slug === "flowguard")!;
  const rest = projects.filter((project) => project.slug !== featured.slug && project.slug !== flowguard.slug);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <main className="site" id="main-content">
      <div className="topline" />
      <SiteNav />

      <header className="hero wrap">
        <div className="hero-introbar">
          <span>Portfolio / Software engineering</span>
          <span>Bengaluru, India</span>
        </div>
        <div className="hero-stage">
          <div className="hero-copy editorial-copy">
            <h1>Madhav<br />Kumar<span className="period">.</span></h1>
            <p className="hero-statement">Software engineering.<br className="hero-break" /> Full-stack, systems &amp; AI.</p>
            <p className="hero-lede">Computer Science &amp; Data Science undergraduate at B.M.S. College of Engineering, building full-stack applications, backend services and data-driven systems.</p>
            <div className="hero-actions">
              <a className="solid-button" href="#work">Selected work ↓</a>
              <a className="quiet-link" href="https://github.com/yomadhavvvv" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a className="quiet-link" href="/Resume.pdf" target="_blank" rel="noopener noreferrer">Resume ↗</a>
            </div>
          </div>
          <aside className="hero-note">
            <nav className="hero-index" aria-label="Project shortcuts">
              <div className="hero-index-heading">
                <h2>Project index</h2>
                <span>01 — {String(projects.length).padStart(2, "0")}</span>
              </div>
              <ol>
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link href={`/projects/${project.slug}`}>
                      <span className="hero-index-number" aria-hidden="true">{project.number}</span>
                      <span>{project.name}</span>
                      <span className="hero-index-arrow" aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="hero-availability">
              <p className="availability"><span aria-hidden="true"/> Open to opportunities</p>
              <p className="note-detail">Software development internships and graduate engineering roles.</p>
              <a className="quiet-link" href="#contact">Get in touch ↗</a>
            </div>
          </aside>
        </div>
      </header>
      <section className="work wrap" id="work">
        <div className="section-head editorial-head">
          <h2>Selected work</h2>
          <span className="work-count">01 — {String(projects.length).padStart(2,"0")}</span>
        </div>
        <article className="hero-featured-band">
          <div className="hero-featured-copy">
            <p className="eyebrow">{featured.number} / Featured project</p>
            <h3>{featured.name}</h3>
            <p>{featured.description}</p>
            <div className="hero-featured-meta">{featured.metric}</div>
            <div className="feature-links">
              <Link href={`/projects/${featured.slug}`}>Case study ↗</Link>
              {featured.demo && <a href={featured.demo} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
              {featured.github && <a href={featured.github} target="_blank" rel="noopener noreferrer">Source ↗</a>}
            </div>
          </div>
          <figure className="feature-figure">
            <Link className="hero-featured-shot" href={`/projects/${featured.slug}`} aria-label="Read the ClinicaRAG case study">
              <Image src="/clinicarag-login.webp" alt="ClinicaRAG live sign-in screen, with a sample citation and instructions for uploading documents." width={1383} height={768} sizes="(max-width: 760px) 90vw, 55vw" />
            </Link>
            <figcaption>ClinicaRAG / Live application · Sign-in screen</figcaption>
          </figure>
        </article>
        <article className="hero-featured-band">
          <div className="hero-featured-copy">
            <p className="eyebrow">{flowguard.number} / Featured project</p>
            <h3>{flowguard.name}</h3>
            <p>{flowguard.description}</p>
            <div className="hero-featured-meta">{flowguard.metric}</div>
            <div className="feature-links">
              <Link href={`/projects/${flowguard.slug}`}>Case study ↗</Link>
              {flowguard.demo && <a href={flowguard.demo} target="_blank" rel="noopener noreferrer">Interactive replay ↗</a>}
              {flowguard.github && <a href={flowguard.github} target="_blank" rel="noopener noreferrer">Source ↗</a>}
            </div>
          </div>
          <figure className="feature-figure">
            <Link className="hero-featured-shot" href={`/projects/${flowguard.slug}`} aria-label="Read the FlowGuard case study">
              <Image src="/flowguard-overview.png" alt="FlowGuard dashboard with measured HTTP requests, latency, service dependencies and incidents." width={1440} height={1163} sizes="(max-width: 760px) 90vw, 55vw" />
            </Link>
            <figcaption>FlowGuard / Recorded checkout telemetry</figcaption>
          </figure>
        </article>
        <div className="project-index magazine">
          {rest.map((project) => (
            <Link className="mag-row" href={`/projects/${project.slug}`} key={project.slug}>
              <div className="mag-no">{project.number}</div>
              <div className="mag-main">
                <div className="index-title-row">
                  <strong>{project.name}</strong>
                  <span className="index-type">{project.type}</span>
                </div>
                <p>{project.description}</p>
                <div className="mag-tags">
                  {project.stack.slice(0, 4).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <div className="mag-side">
                <span>{project.metric}</span>
                <span className="index-arrow">↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="about wrap" id="about">
        <div className="about-composition">
          <div className="about-statement">
            <p className="eyebrow">About</p>
            <h2>About me.</h2>
            <p className="about-lede">
              I enjoy building software end to end, understanding how it works and making thoughtful engineering decisions.
            </p>
          </div>
          <div className="about-body-wrap">
            <p className="about-body">
              My projects span full-stack development, APIs, databases, algorithms, search and applied machine learning. I enjoy connecting user-facing features to the systems behind them, with attention to data modeling, testing and reliability.
            </p>
            <p className="about-body">
              I&apos;m interested in software engineering roles across frontend, backend, full-stack and data-driven applications. I bring a foundation in programming and problem solving, with a particular interest in backend systems and applied AI.
            </p>
            <div className="about-ribbon">
              <span>BMSCE · Bengaluru</span>
              <span>Computer Science &amp; Data Science</span>
              <span>Placement season 2026–27</span>
            </div>
          </div>
        </div>
      </section>

      <section className="toolkit wrap" id="toolkit">
        <div className="section-head">
          <div>
            <p className="eyebrow">Stack</p>
            <h2>Engineering toolkit.</h2>
          </div>
          <p className="section-aside">
            From programming fundamentals and web development to backend services, testing and applied AI.
          </p>
        </div>
        <div className="tool-grid refined">
          {groups.map(([n, title, ...items]) => (
            <div className="tool-group" key={n}>
              <h3>
                <span>{n}</span>
                {title}
              </h3>
              <div>
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap contact-grid editorial-contact">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Get in touch.</h2>
          </div>
          <div className="contact-panel">
            <p>
              If you want to discuss a project, the decisions behind it, or internship and placement opportunities,
              I&apos;m happy to talk through the implementation.
            </p>
            <button className="email-button" onClick={copyEmail}>
              <strong>{email}</strong>
              <span aria-live="polite">{copied ? "COPIED ✓" : "COPY EMAIL"}</span>
            </button>
            <div className="contact-links">
              <a href="https://github.com/yomadhavvvv" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/madhav-kumar-b163a8316" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
                Resume ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
