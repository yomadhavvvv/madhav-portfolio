import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../projects-data";

export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }) {
  const {slug} = await params;
  const project = projects.find(p=>p.slug===slug);
  return { title: project ? `${project.name} — Madhav Kumar` : "Project — Madhav Kumar", description: project?.short };
}
export default async function ProjectCaseStudy({ params }: { params: Promise<{slug:string}> }) {
  const {slug} = await params;
  const p = projects.find(project=>project.slug===slug);
  if (!p) notFound();
  return <main className="case-page">
    <div className="case-top"><Link href="/">← ALL PROJECTS</Link><span>ENGINEERING CASE STUDY / {p.number}</span></div>
    <header className="case-hero"><p className="eyebrow">{p.type}</p><h1>{p.name}<span>.</span></h1><p>{p.short}</p><div className="case-actions">{p.demo && <a className="solid-button" href={p.demo} target="_blank" rel="noreferrer">OPEN LIVE DEMO ↗</a>}{p.github && <a className="quiet-link" href={p.github} target="_blank" rel="noreferrer">SOURCE CODE ↗</a>}<Link className="quiet-link" href="/">BACK TO PORTFOLIO ↗</Link></div></header>
    <section className="case-architecture"><div className="case-arch-label">CONCEPTUAL SYSTEM ARCHITECTURE</div><div className="case-flow">{p.architecture.map((step,i)=><div className="case-step" key={step[0]}><span>{step[0]}</span><small>{step[1]}</small></div>)}</div><p>HIGH-LEVEL FLOW / ILLUSTRATIVE VIEW</p></section>
    <div className="case-tabs"><a href="#overview">OVERVIEW</a><a href="#architecture">ARCHITECTURE</a><a href="#implementation">ENGINEERING DECISIONS</a><a href="#evaluation">EVALUATION</a><a href="#tradeoffs">TRADE-OFFS</a></div>
    <section className="case-section" id="overview"><p className="eyebrow">01 / OVERVIEW</p><h2>The problem.</h2><p className="case-prose">{p.problem}</p><h2>The approach.</h2><p className="case-prose">{p.detail}</p></section>
    <section className="case-section" id="architecture"><p className="eyebrow">02 / ARCHITECTURE</p><h2>How the system works.</h2><p className="case-prose">The following diagram is a high-level conceptual view of the workflow, based on the project details currently documented.</p><div className="case-flow large">{p.architecture.map((step,i)=><div className="case-step" key={step[0]}><span>{step[0]}</span><small>{step[1]}</small></div>)}</div><div className="stack-line"><p className="eyebrow">TECHNOLOGY STACK</p><div>{p.stack.map(s=><span key={s}>{s}</span>)}</div></div></section>
    <section className="case-section" id="implementation"><p className="eyebrow">03 / IMPLEMENTATION</p><h2>Engineering decisions.</h2><div className="decision-list">{p.decisions.map(([title,body],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>
    <section className="case-section" id="evaluation"><p className="eyebrow">04 / EVALUATION</p><h2>Evidence over adjectives.</h2><div className="evaluation-grid">{p.evaluation.map(([label,value,note])=><div key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div></section>
    <section className="case-section" id="tradeoffs"><p className="eyebrow">05 / TRADE-OFFS & NEXT STEPS</p><h2>What I learned.</h2><p className="case-prose">{p.tradeoffs}</p><h3 className="next-heading">Further improvements</h3><p className="case-prose">{p.future}</p></section>
    <footer className="case-footer"><Link href="/">← RETURN TO ALL WORK</Link><a href={`mailto:madhavsingh1458@gmail.com`}>DISCUSS THIS PROJECT ↗</a></footer>
  </main>;
}
