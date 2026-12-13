import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../projects-data";
import SiteNav from "../../SiteNav";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return {
    title: project ? `${project.name} — Madhav Kumar` : "Project — Madhav Kumar",
    description: project?.short,
  };
}

function ArchitectureRail({ architecture }: { architecture: string[][] }) {
  return (
    <div className="architecture-rail">
      {architecture.map(([title, detail], index) => (
        <article key={title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <strong>{title}</strong>
          <p>{detail}</p>
        </article>
      ))}
    </div>
  );
}

export default async function ProjectCaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) notFound();

  const isClinica = project.slug === "clinicarag";
  const isFlowGuard = project.slug === "flowguard";
  const summary = isClinica
    ? [
        ["Role", "Full-stack / AI engineering"],
        ["Deployment", "Render + Neon PostgreSQL"],
        ["Core idea", "Document-bounded answers with citations"],
        ["Interaction", "Streaming responses and evidence links"],
      ]
    : isFlowGuard ? [
        ["Role", "Full-stack / ML engineering"],
        ["Deployment", "Docker locally · Vercel replay"],
        ["Core idea", "Trace-driven incident investigation"],
        ["Evaluation", "40 fresh controlled checkout runs"],
      ] : [
        ["Project type", project.type],
        ["Outcome", project.metric],
        ["Stack", project.stack.slice(0, 4).join(" · ")],
        ["Status", "Case-study summary"],
      ];

  return (
    <main className="site case-site" id="main-content">
      <div className="topline" />
      <SiteNav compact />

      <article className="case-page wrap">
        <header className="case-hero redesigned-case-hero">
          <div className="case-hero-copy">
            <p className="eyebrow">Engineering case study / {project.number}</p>
            <h1>
              {project.name}
              <span>.</span>
            </h1>
            <p className="case-hero-lede">{project.description}</p>
            <div className="case-actions">
              {project.demo && (
                <a className="solid-button" href={project.demo} target="_blank" rel="noreferrer">
                  {isFlowGuard ? "Open interactive replay ↗" : "Open live demo ↗"}
                </a>
              )}
              {project.github && (
                <a className="quiet-link" href={project.github} target="_blank" rel="noreferrer">
                  Source code ↗
                </a>
              )}
              <Link className="quiet-link" href="/">
                Back to portfolio ↗
              </Link>
            </div>
          </div>
          <div className="case-summary-grid refined">
            {summary.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </header>

        {isClinica && (
          <section className="case-shot-section">
            <div className="section-head case-section-head">
              <div>
                <p className="eyebrow">Product</p>
                <h2>Application interface.</h2>
              </div>
              <p className="section-aside">
                Sign-in and document upload introduction.
              </p>
            </div>
            <figure className="case-shot-card editorial-shot">
              <Image
                src="/clinicarag-login.webp"
                alt="ClinicaRAG live web application sign in screen with product preview panel."
                width={1383}
                height={768}
                sizes="(max-width: 760px) 90vw, 1000px"
              />
              <figcaption>Live ClinicaRAG sign-in and product introduction screen.</figcaption>
            </figure>
          </section>
        )}

        {isFlowGuard && (
          <section className="case-shot-section">
            <div className="section-head case-section-head">
              <div><p className="eyebrow">Product</p><h2>Application interface.</h2></div>
              <p className="section-aside">Measured HTTP traffic, service dependencies and investigated incidents.</p>
            </div>
            <figure className="case-shot-card editorial-shot">
              <Image src="/flowguard-overview.png" alt="FlowGuard dashboard showing request metrics and service graph." width={1440} height={1163} sizes="(max-width: 760px) 90vw, 1000px" />
              <figcaption>FlowGuard dashboard. The hosted demo replays recorded telemetry.</figcaption>
            </figure>
          </section>
        )}

        <nav className="case-tabs" aria-label="Case study sections">
          <a href="#overview">Overview</a>
          <a href="#architecture">Architecture</a>
          <a href="#implementation">Decisions</a>
          <a href="#evaluation">Evaluation</a>
          <a href="#tradeoffs">Trade-offs</a>
        </nav>

        <section className="case-section" id="overview">
          <p className="eyebrow">01 / Overview</p>
          <h2>The problem.</h2>
          <p className="case-prose">{project.problem}</p>
          <h2>The approach.</h2>
          <p className="case-prose">
            {project.detail}
            {isClinica &&
              " The application supports document upload, OCR for scanned pages, document-scoped retrieval and streamed answers with source citations so users can inspect where the response came from."}
          </p>
        </section>

        <section className="case-section" id="architecture">
          <p className="eyebrow">02 / Architecture</p>
          <h2>How the system is structured.</h2>
          <p className="case-prose">
            High-level system workflow.
          </p>
          <ArchitectureRail architecture={project.architecture} />
          <div className="stack-line">
            <p className="eyebrow">Technology stack</p>
            <div>
              {(isClinica
                ? [...project.stack, "LangChain", "SQLAlchemy", "Tesseract OCR", "Server-Sent Events"]
                : project.stack
              ).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="case-section" id="implementation">
          <p className="eyebrow">03 / Implementation</p>
          <h2>Engineering decisions.</h2>
          <div className="decision-list">
            {project.decisions.map(([title, body], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </article>
            ))}
            {isClinica && (
              <>
                <article>
                  <span>05</span>
                  <div>
                    <h3>Private user workspaces</h3>
                    <p>
                      Accounts use password hashing and server-side sessions. Document, chat and query access is scoped to the signed-in user.
                    </p>
                  </div>
                </article>
                <article>
                  <span>06</span>
                  <div>
                    <h3>Provider fallback and retrieval-first response</h3>
                    <p>
                      If a generation provider fails, retrieval still remains useful. The system can fall back or return retrieved excerpts rather than pretending to know.
                    </p>
                  </div>
                </article>
              </>
            )}
          </div>
        </section>

        <section className="case-section" id="evaluation">
          <p className="eyebrow">04 / Evaluation</p>
          <h2>Evidence over adjectives.</h2>
          <div className="evaluation-grid">
            {project.evaluation.map(([label, value, note]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
                <small>{note}</small>
              </div>
            ))}
          </div>
          {isClinica && (
            <p className="case-prose note-prose">
              Top-4 evidence coverage measures whether all annotated expected facts appeared across the first four retrieved passages for 45 answerable questions in two local suites; it is not answer accuracy. The QA checks cover answer quality, citation behavior and refusal behavior.
            </p>
          )}
          {isFlowGuard && (
            <p className="case-prose note-prose">
              These results are from controlled checkout workloads, not production traffic. Both policies scored the same frozen final observations. See the <a className="quiet-link" href="https://github.com/yomadhavvvv/FlowGuard/blob/main/docs/v3_evaluation.md" target="_blank" rel="noreferrer">evaluation report ↗</a> for baselines, denominators and limitations.
            </p>
          )}
        </section>

        <section className="case-section" id="tradeoffs">
          <p className="eyebrow">05 / Trade-offs &amp; next steps</p>
          <h2>What I would improve next.</h2>
          <p className="case-prose">{project.tradeoffs}</p>
          <h3 className="next-heading">Further improvements</h3>
          <p className="case-prose">{project.future}</p>
        </section>

        <footer className="case-footer">
          <Link href="/">← Return to all work</Link>
          <a href="mailto:madhavsingh1458@gmail.com">Discuss this project ↗</a>
        </footer>
      </article>
    </main>
  );
}
