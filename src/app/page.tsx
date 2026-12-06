"use client";

import { useEffect, useMemo, useState } from "react";
import { projects } from "./projects-data";

const email = "madhavsingh1458@gmail.com";
const groups = [
  ["01","Languages","Python","TypeScript","JavaScript","SQL","Java","C / C++"],
  ["02","Backend & systems","FastAPI","REST APIs","Pydantic","Celery","JWT","Docker"],
  ["03","AI & retrieval","LLM Agents","RAG","Embeddings","pgvector","BM25","Reranking","LLM Evaluation"],
  ["04","Data & engineering","PostgreSQL","scikit-learn","Git","GitHub Actions","pytest","Linux"]
];

export default function Home() {
  const [theme,setTheme] = useState<"paper"|"ink">("paper");
  const [palette,setPalette] = useState(false);
  const [query,setQuery] = useState("");
  const [copied,setCopied] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette(v=>!v); }
      if (e.key === "Escape") setPalette(false);
    };
    window.addEventListener("keydown",onKey);
    return ()=>window.removeEventListener("keydown",onKey);
  },[theme]);
  const commands = useMemo(()=>[
    {label:"Selected work",href:"#work",meta:"Navigate"},
    {label:"About Madhav",href:"#about",meta:"Navigate"},
    {label:"Engineering toolkit",href:"#toolkit",meta:"Navigate"},
    {label:"Contact",href:"#contact",meta:"Navigate"},
    {label:"ClinicaRAG case study",href:"/projects/clinicarag",meta:"Project"},
    {label:"GitHub profile",href:"https://github.com/yomadhavvvv",meta:"External"},
    {label:"LinkedIn profile",href:"https://www.linkedin.com/in/madhav-kumar-b163a8316",meta:"External"}
  ].filter(x=>x.label.toLowerCase().includes(query.toLowerCase())),[query]);
  async function copyEmail(){
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(()=>setCopied(false),1600); }
    catch { window.location.href=`mailto:${email}`; }
  }
  return <main className="site" id="top">
    <div className="topline"/>
    <nav className="nav wrap">
      <a className="wordmark" href="#top">MK<span>°</span></a>
      <div className="navlinks"><a href="#work">WORK</a><a href="#about">ABOUT</a><a href="#toolkit">TOOLKIT</a><button onClick={()=>setTheme(theme==="paper"?"ink":"paper")}>{theme==="paper"?"INK MODE":"PAPER MODE"}</button></div>
      <a className="nav-resume" href={`mailto:${email}?subject=Resume%20request`}>RESUME ↗</a>
    </nav>

    <header className="hero wrap">
      <div className="hero-meta"><span><i/> OPEN TO OPPORTUNITIES</span><span>BENGALURU, IN</span></div>
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="kicker">SOFTWARE ENGINEERING / DATA SCIENCE</p>
          <h1>Madhav<br/>Kumar<span className="period">.</span></h1>
          <p className="hero-lede">I build software, explore how systems work,<br className="desktop"/> and turn complex problems into usable solutions.</p>
          <div className="hero-buttons"><a className="solid-button" href="#work">EXPLORE WORK ↘</a><a className="quiet-link" href="https://github.com/yomadhavvvv" target="_blank" rel="noreferrer">GITHUB ↗</a></div>
        </div>
        <div className="hero-figure" aria-label="Abstract systems network illustration">
          <div className="figure-caption">FIG 01 — SYSTEMS</div>
          <svg viewBox="0 0 420 360" role="img" aria-label="Geometric network diagram">
            <defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="1"/></pattern></defs>
            <rect width="420" height="360" fill="url(#grid)"/>
            <path d="M210 42 350 125 350 250 210 322 70 250 70 125Z" fill="none" stroke="currentColor" strokeDasharray="5 7" opacity=".55"/>
            <path d="M210 80 330 150 330 235 210 300 90 235 90 150Z M210 80V300 M90 150 330 235 M330 150 90 235 M90 150 210 192 330 150 M90 235 210 192 330 235" fill="none" stroke="currentColor" strokeWidth="1.5"/>
            <g fill="var(--forest)"><circle cx="210" cy="80" r="7"/><circle cx="330" cy="150" r="7"/><circle cx="330" cy="235" r="7"/><circle cx="210" cy="300" r="7"/><circle cx="90" cy="235" r="7"/><circle cx="90" cy="150" r="7"/><circle cx="210" cy="192" r="8"/></g>
          </svg>
          <div className="figure-foot">CONNECTED SYSTEMS / RELIABLE SOFTWARE</div>
        </div>
      </div>
      <div className="hero-rule"><span>PYTHON · FASTAPI · POSTGRESQL · AI SYSTEMS</span><span>SCROLL TO EXPLORE ↓</span></div>
    </header>

    <section className="work wrap" id="work">
      <div className="section-head"><div><p className="eyebrow">01 / SELECTED WORK</p><h2>Things I&apos;ve built.</h2></div><p className="section-aside">A selection of engineering work across AI systems, retrieval, backend development and data.</p></div>
      <div className="featured-project">
        <a className="architecture-card" href="/projects/clinicarag" aria-label="Open ClinicaRAG case study">
          <div className="arch-title">CLINICARAG / SYSTEM OVERVIEW</div>
          <div className="arch-flow"><span>QUERY</span><b/><span>RETRIEVE</span><b/><span>GENERATE</span></div>
          <div className="arch-knowledge"><i/>KNOWLEDGE BASE</div>
          <div className="arch-caption">ILLUSTRATIVE RETRIEVAL PIPELINE</div>
        </a>
        <div className="featured-copy">
          <p className="eyebrow">PROJECT 01 / AI SYSTEMS</p><h3>ClinicaRAG</h3>
          <p>Retrieval-augmented generation for healthcare documents, with hybrid search, streamed answers and clickable citations.</p>
          <div className="featured-metric">100% RECALL@4 · 45/45 QUESTIONS</div>
          <a className="explore-link" href="/projects/clinicarag">Explore engineering case study ↗</a>
          <div className="project-actions"><a href="https://clinica-rag-1011.onrender.com" target="_blank" rel="noreferrer">LIVE DEMO ↗</a><a href="https://github.com/yomadhavvvv/Clinica-RAG" target="_blank" rel="noreferrer">SOURCE ↗</a></div>
        </div>
      </div>
      <div className="project-index">{projects.filter(p=>p.slug!=="clinicarag").map(p=><a className="index-row" href={`/projects/${p.slug}`} key={p.slug}><span className="index-no">{p.number}</span><strong>{p.name}</strong><span className="index-type">{p.type} ↗</span></a>)}</div>
    </section>

    <section className="about wrap" id="about">
      <div className="eyebrow">02 / THE PERSON BEHIND THE CODE</div>
      <div className="about-grid"><h2>Curious<br/>by default.</h2><div><p className="about-lede">Computer Science &amp; Data Science undergraduate.<br/>B.M.S. College of Engineering, Bengaluru.</p><p className="about-body">I enjoy understanding the systems beneath an interface — how data moves, how services communicate, and how intelligent features can be made reliable. My work sits around backend engineering, information retrieval and practical AI applications.</p><div className="about-facts"><span><b>9.2/10</b> CGPA</span><span><b>2027</b> GRADUATION</span><span><b>2ND</b> DSYNC HACKATHON</span></div></div></div>
    </section>

    <section className="toolkit wrap" id="toolkit">
      <div className="section-head"><div><p className="eyebrow">03 / ENGINEERING TOOLKIT</p><h2>Tools with purpose.</h2></div><p className="section-aside">Technologies grouped by the work they help me do — not arbitrary proficiency bars.</p></div>
      <div className="tool-grid">{groups.map(([num,title,...items])=><div className="tool-group" key={title}><h3><span>{num}</span>{title}</h3><div>{items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div>
    </section>

    <section className="contact" id="contact"><div className="wrap contact-inner"><p className="eyebrow">04 / GET IN TOUCH</p><h2>Let&apos;s build<br/>something useful.</h2><button onClick={copyEmail} className="email-button">{email}<span>{copied?"COPIED ✓":"COPY EMAIL ↗"}</span></button><div className="contact-bottom"><div><a href="https://github.com/yomadhavvvv" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/madhav-kumar-b163a8316" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href={`mailto:${email}`}>EMAIL ↗</a></div><span>© 2026 MADHAV KUMAR</span></div></div></section>
    <footer className="footer wrap"><a className="wordmark" href="#top">MK<span>°</span></a><span>DESIGN → IMPLEMENT → ITERATE</span><button onClick={()=>setPalette(true)}>COMMAND MENU <kbd>CTRL K</kbd></button></footer>

    {palette && <div className="palette-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setPalette(false);}}><div className="palette" role="dialog" aria-modal="true" aria-label="Command menu"><div className="palette-input"><span>⌕</span><input autoFocus placeholder="Search pages and actions..." value={query} onChange={e=>setQuery(e.target.value)}/><kbd>ESC</kbd></div>{commands.length?commands.map(c=><a href={c.href} key={c.label} onClick={()=>setPalette(false)}><span>{c.label}</span><small>{c.meta}</small></a>):<p className="no-results">No matching commands.</p>}<div className="palette-foot">NAVIGATE YOUR PORTFOLIO · ENTER TO OPEN</div></div></div>}
  </main>;
}
