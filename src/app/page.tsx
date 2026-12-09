"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { projects } from "./projects-data";
import ThemeToggle from "./ThemeToggle";

const email = "madhavsingh1458@gmail.com";

function WobbleText({ children }: { children: string }) {
  return <span className="wobble-text" aria-label={children}>{Array.from(children).map((char, index) => <span aria-hidden="true" className="wobble-char" style={{ "--char-index": index } as CSSProperties} key={`${char}-${index}`}>{char === " " ? "\u00a0" : char}</span>)}</span>;
}

function Doodle({ kind }: { kind: "work" | "stack" | "about" | "contact" }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.1, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return <svg className={`doodle doodle-${kind}`} viewBox="0 0 32 32" aria-hidden="true">
    {kind === "work" && <g {...common}><path d="M7 7.5 23.5 5l2 5.2L9 13z"/><path d="m15 11 2.8 16.5M18 11.5l-2.8 16"/></g>}
    {kind === "stack" && <g {...common}><path d="m16 3 2.1 8.1L26 7l-4.2 7.7 7.7 2.1-8 2.1 4.1 7.7-7.5-4.2L16 30l-2.1-8.1L6 26l4.2-7.7L2.5 16l8-2.1L6.4 6.2l7.5 4.2z"/></g>}
    {kind === "about" && <g {...common}><path d="M3.5 12.5c1.8-2.1 8.2-2.6 11-.5 1.2 1.1 1.2 6.8-.1 8-2.2 2-8.2 1.8-10.1-.2-1.1-1.2-1.8-5.9-.8-7.3Z"/><path d="M17.5 12c2.1-2 8.5-2.1 10.7.1 1.1 1.2.7 6.8-.7 7.9-2.2 1.8-8.1 1.4-9.7-.7-1-1.3-1.2-5.9-.3-7.3Z"/><path d="m14.7 15.5 2.7-.2M3 11 1.5 8.5M28.5 10.5 30 8M10 22l-1 3M23 21.5l1 3"/></g>}
    {kind === "contact" && <g {...common}><path d="M4.5 8.5 16 18l11.5-9.5"/><path d="M5.5 7h21a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-21a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><path d="m4 24 8-7M28 24l-8-7"/></g>}
  </svg>;
}


const groups = [
  ["01","Languages","Python","TypeScript","JavaScript","SQL","Java","C / C++"],
  ["02","Backend & systems","FastAPI","REST APIs","Pydantic","Celery","JWT","Docker"],
  ["03","AI & retrieval","LLM Agents","RAG","Embeddings","pgvector","BM25","Reranking","LLM Evaluation"],
  ["04","Data & engineering","PostgreSQL","scikit-learn","Git","GitHub Actions","pytest","Linux"]
];

export default function Home() {
  const [palette,setPalette] = useState(false);
  const [query,setQuery] = useState("");
  const [copied,setCopied] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette(v=>!v); }
      if (e.key === "Escape") setPalette(false);
    };
    window.addEventListener("keydown",onKey);
    return ()=>window.removeEventListener("keydown",onKey);
  },[]);
  const commands = useMemo(()=>[
    {label:"Selected work",href:"#work",meta:"Navigate"},
    {label:"About Madhav",href:"#about",meta:"Navigate"},
    {label:"Technical stack",href:"#toolkit",meta:"Navigate"},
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
      <div className="navlinks">
        <a className="nav-pill" href="#work"><Doodle kind="work"/><WobbleText>WORK</WobbleText></a>
        <a className="nav-pill" href="#toolkit"><Doodle kind="stack"/><WobbleText>STACK</WobbleText></a>
        <a className="nav-pill" href="#about"><Doodle kind="about"/><WobbleText>ABOUT</WobbleText></a>
        <a className="nav-pill nav-contact-pill" href="#contact"><Doodle kind="contact"/><WobbleText>CONTACT</WobbleText></a>
        <ThemeToggle/>
      </div>
      <a className="nav-resume" href="/Resume.pdf" target="_blank" rel="noopener noreferrer">RESUME ↗</a>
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
        <div className="hero-figure" aria-label="Engineering field notes illustration">
          <div className="figure-caption">FIG 01 — ENGINEERING FIELD NOTES</div>
          <svg className="field-notes-svg" viewBox="0 0 420 360" role="img" aria-labelledby="field-title field-desc">
            <title id="field-title">A closer look at how software requests move through a system</title>
            <desc id="field-desc">A hand-drafted systems sketch showing a request entering through an API boundary, passing validation and application logic, interacting with persistent state, and returning a response. Side notes call out contracts, failure paths, and observability.</desc>
            <defs>
              <pattern id="field-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity=".10" strokeWidth=".7"/>
              </pattern>
              <pattern id="field-small-grid" width="5" height="5" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r=".55" fill="currentColor" opacity=".16"/>
              </pattern>
            </defs>
            <rect x="1" y="1" width="418" height="328" fill="url(#field-grid)" opacity=".9"/>
            <path d="M15 18h20M15 18v20M405 18h-20M405 18v20M15 312h20M15 312v-20M405 312h-20M405 312v-20" fill="none" stroke="currentColor" strokeWidth="1" opacity=".45"/>

            <g className="field-meta" fill="currentColor" fontFamily="var(--mono)" fontSize="8" letterSpacing="1">
              <text x="25" y="34">A / REQUEST LIFECYCLE</text>
              <text x="394" y="34" textAnchor="end">NOT TO SCALE</text>
              <text x="25" y="300">SYSTEMS THINKING · 001</text>
              <text x="394" y="300" textAnchor="end">INPUT → STATE → OUTPUT</text>
            </g>

            <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
              <path d="M39 151H77" className="field-flow-base"/>
              <path d="M39 151H77" className="field-flow-dash"/>
              <path d="M143 151h25M234 151h25M325 151h25" className="field-flow-base"/>
              <path d="M143 151h25M234 151h25M325 151h25" className="field-flow-dash"/>
              <path d="M110 108V83h80M201 108V83h47M292 108V83h62" opacity=".48" strokeDasharray="2 4"/>
              <path d="M110 194v24h80M201 194v24h47M292 194v24h62" opacity=".48" strokeDasharray="2 4"/>
              <path d="M358 151h22v-34h-12M380 151v34h-12" opacity=".75"/>
              <path d="m374 113-6 4 6 4M374 181l-6 4 6 4" opacity=".75"/>
            </g>

            <g className="field-node" fill="var(--surface)" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
              <path d="M77 122q0-5 6-5h53q7 0 7 6v49q0 6-7 6H83q-6 0-6-6Z"/>
              <path d="M168 122q0-5 6-5h53q7 0 7 6v49q0 6-7 6h-53q-6 0-6-6Z"/>
              <path d="M259 122q0-5 6-5h53q7 0 7 6v49q0 6-7 6h-53q-6 0-6-6Z"/>
              <path d="M350 122q0-5 6-5h16q6 0 6 6v49q0 6-6 6h-16q-6 0-6-6Z"/>
            </g>

            <g fill="currentColor" fontFamily="var(--mono)" textAnchor="middle">
              <g fontSize="8" letterSpacing=".8" opacity=".68">
                <text x="110" y="137">01 / EDGE</text>
                <text x="201" y="137">02 / RULES</text>
                <text x="292" y="137">03 / CORE</text>
                <text x="364" y="137">04</text>
              </g>
              <g fontSize="10" fontWeight="600">
                <text x="110" y="155">API</text>
                <text x="201" y="155">VALIDATE</text>
                <text x="292" y="155">SERVICE</text>
                <text x="364" y="155">DB</text>
              </g>
              <g fontSize="7" opacity=".7">
                <text x="110" y="167">contract</text>
                <text x="201" y="167">input + auth</text>
                <text x="292" y="167">business logic</text>
                <text x="364" y="167">state</text>
              </g>
            </g>

            <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity=".75">
              <path d="M110 117V96h-44M201 117V96h-5M292 117V96h39M364 117V96h32"/>
              <path d="M110 183v18h-44M201 183v18h-5M292 183v18h39M364 183v18h32"/>
              <path d="M63 93h8m-8 0 3-3m-3 3 3 3M193 93h8m-8 0 3-3m-3 3 3 3M323 93h8m-8 0 3-3m-3 3 3 3"/>
              <path d="M63 204h8m-8 0 3-3m-3 3 3 3M193 204h8m-8 0 3-3m-3 3 3 3M323 204h8m-8 0 3-3m-3 3 3 3"/>
            </g>

            <g fill="currentColor" fontFamily="var(--mono)" fontSize="7.5" letterSpacing=".5">
              <text x="25" y="87">CONTRACTS</text>
              <text x="25" y="216">FAILURE PATHS</text>
              <text x="164" y="77">AUTH · SCHEMA · LIMITS</text>
              <text x="164" y="230">ERRORS · RETRIES · TIMEOUTS</text>
              <text x="282" y="77">OBSERVABLE STATE</text>
              <text x="282" y="230">LOGS · METRICS · TRACE</text>
            </g>

            <g fill="none" stroke="currentColor" strokeWidth="1" opacity=".55">
              <path d="M25 248h370M25 254h118M151 254h78M237 254h158"/>
              <path d="M25 266h34M67 266h34M109 266h34M151 266h34M193 266h34M235 266h34M277 266h34M319 266h34M361 266h34" strokeDasharray="1 4"/>
            </g>
            <g fill="currentColor" fontFamily="var(--mono)" fontSize="7.5" letterSpacing=".6">
              <text x="25" y="285">DESIGN FOR THE EXPECTED PATH.</text>
              <text x="395" y="285" textAnchor="end">PLAN FOR THE UNEXPECTED.</text>
            </g>
            <circle className="field-pulse" cx="201" cy="151" r="12" fill="none" stroke="var(--forest)" strokeWidth="1.5"/>
            <circle className="field-packet" cx="39" cy="151" r="3.2" fill="var(--forest)"/>
          </svg>
          <div className="figure-foot">TRACE THE REQUEST / DESIGN FOR FAILURE</div>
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

    <section className="contact" id="contact"><div className="wrap contact-inner"><p className="eyebrow">04 / GET IN TOUCH</p><h2>Let&apos;s build<br/>something useful.</h2><button onClick={copyEmail} className="email-button">{email}<span>{copied?"COPIED ✓":"COPY EMAIL ↗"}</span></button><div className="contact-bottom"><div className="social-pills"><a className="social-pill" href="https://github.com/yomadhavvvv" target="_blank" rel="noreferrer"><span className="social-symbol">⌘</span><WobbleText>GITHUB ↗</WobbleText></a><a className="social-pill" href="https://www.linkedin.com/in/madhav-kumar-b163a8316" target="_blank" rel="noreferrer"><span className="social-symbol">in</span><WobbleText>LINKEDIN ↗</WobbleText></a><a className="social-pill" href={`mailto:${email}`}><span className="social-symbol">✉</span><WobbleText>EMAIL ↗</WobbleText></a></div><span>© 2026 MADHAV KUMAR</span></div></div></section>
    <footer className="footer wrap"><a className="wordmark" href="#top">MK<span>°</span></a><span>DESIGN → IMPLEMENT → ITERATE</span><button onClick={()=>setPalette(true)}>COMMAND MENU <kbd>CTRL K</kbd></button></footer>

    {palette && <div className="palette-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setPalette(false);}}><div className="palette" role="dialog" aria-modal="true" aria-label="Command menu"><div className="palette-input"><span>⌕</span><input autoFocus placeholder="Search pages and actions..." value={query} onChange={e=>setQuery(e.target.value)}/><kbd>ESC</kbd></div>{commands.length?commands.map(c=><a href={c.href} key={c.label} onClick={()=>setPalette(false)}><span>{c.label}</span><small>{c.meta}</small></a>):<p className="no-results">No matching commands.</p>}<div className="palette-foot">NAVIGATE YOUR PORTFOLIO · ENTER TO OPEN</div></div></div>}
  </main>;
}
