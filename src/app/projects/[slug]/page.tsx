import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { projects } from "../../projects-data";
import ThemeToggle from "../../ThemeToggle";

function WobbleText({ children }: { children: string }) {
  return <span className="wobble-text" aria-label={children}>{Array.from(children).map((char, index) => <span aria-hidden="true" className="wobble-char" style={{ "--char-index": index } as CSSProperties} key={`${char}-${index}`}>{char === " " ? "\u00a0" : char}</span>)}</span>;
}

export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }) {
  const {slug} = await params;
  const project = projects.find(p=>p.slug===slug);
  return { title: project ? `${project.name} — Madhav Kumar` : "Project — Madhav Kumar", description: project?.short };
}

function ClinicaArchitecture() {
  const stages = [
    ["01", "INGEST", "PDF · DOCX · TXT", "File validation and upload"],
    ["02", "EXTRACT", "TEXT + OCR", "Page-aware extraction with Tesseract"],
    ["03", "CHUNK", "PASSAGES", "Split text and retain source metadata"],
    ["04", "INDEX", "MINILM + PGVECTOR", "Embeddings stored in PostgreSQL"],
    ["05", "RETRIEVE", "VECTOR + FULL TEXT", "Scoped hybrid evidence retrieval"],
    ["06", "RESPOND", "SSE + CITATIONS", "Stream answer with source references"],
  ];
  return <div className="clinical-architecture">
    <div className="clinical-arch-head"><span>FIG 01 — CLINICARAG DATA FLOW</span><span>UPLOAD → EVIDENCE-GROUNDED ANSWER</span></div>
    <div className="clinical-arch-grid">
      {stages.map(([n,title,sub,desc],i)=><div className="clinical-arch-node" key={n}>
        <span className="clinical-arch-number">{n}</span><strong>{title}</strong><small>{sub}</small><p>{desc}</p>
        {i < stages.length-1 && <span className="clinical-arch-arrow">→</span>}
      </div>)}
    </div>
    <div className="clinical-arch-foot"><span>POSTGRESQL 16 + PGVECTOR</span><span>DOCUMENT-SCOPED RETRIEVAL · EVIDENCE CHECK</span></div>
  </div>;
}

function ProductPreview() {
  return <div className="clinical-preview">
    <div className="clinical-preview-bar"><span><i/> CLINICARAG / WORKSPACE</span><span>PRODUCT WORKFLOW PREVIEW</span></div>
    <div className="clinical-preview-body">
      <aside className="clinical-preview-side"><b>DOCUMENTS</b><div className="clinical-preview-upload">＋ Upload files</div><span>▤ hypertension-guide.pdf</span><span>▤ clinical-notes.docx</span><span>▤ care-pathway.txt</span><small>DOCUMENT SCOPE</small><em>✓ hypertension-guide.pdf</em></aside>
      <div className="clinical-preview-chat"><div className="clinical-preview-chathead"><b>Document Q&amp;A</b><small>3 documents · scoped search</small></div><div className="clinical-preview-question">What are the key recommendations in this document?</div><div className="clinical-preview-answer"><small>ANSWER · STREAMED RESPONSE</small><p>Recommendations are summarized from the selected document context. Each key statement can be checked against its retrieved source passage.</p><div className="clinical-preview-citation">SOURCE 01　 hypertension-guide.pdf　↗</div><div className="clinical-preview-citation">SOURCE 02　 Page 04 · Retrieved passage　↗</div></div><div className="clinical-preview-input">Ask a question about your documents… <b>↑</b></div></div>
    </div>
    <div className="clinical-preview-note">Illustrative interface composition — not a captured product screenshot</div>
  </div>;
}

export default async function ProjectCaseStudy({ params }: { params: Promise<{slug:string}> }) {
  const {slug} = await params;
  const p = projects.find(project=>project.slug===slug);
  if (!p) notFound();
  const isClinica = p.slug === "clinicarag";
  return <main className="case-page">
    <div className="case-top"><Link className="back-pill" href="/"><span aria-hidden="true">↶</span><WobbleText>BACK TO WORK</WobbleText></Link><span>ENGINEERING CASE STUDY / {p.number}</span><ThemeToggle/></div>
    <header className="case-hero"><p className="eyebrow">{p.type}</p><h1>{p.name}<span>.</span></h1><p>{p.short}</p><div className="case-actions">{p.demo && <a className="solid-button" href={p.demo} target="_blank" rel="noreferrer">OPEN LIVE DEMO ↗</a>}{p.github && <a className="quiet-link" href={p.github} target="_blank" rel="noreferrer">SOURCE CODE ↗</a>}<Link className="quiet-link" href="/">BACK TO PORTFOLIO ↗</Link></div></header>

    {isClinica ? <>
      <section className="clinical-snapshot" aria-label="Project summary">
        <div><span>ROLE</span><strong>FULL-STACK / AI ENGINEERING</strong></div>
        <div><span>DEPLOYMENT</span><strong>RENDER + NEON POSTGRESQL</strong></div>
        <div><span>CORE IDEA</span><strong>DOCUMENT-BOUNDED ANSWERS</strong></div>
        <div><span>INTERACTION</span><strong>STREAMED ANSWERS + SOURCES</strong></div>
      </section>
      <section className="clinical-gallery-section">
        <div className="clinical-section-heading"><div><p className="eyebrow">PRODUCT / 01</p><h2>Inside the workspace.</h2></div><p>The live application is available to explore. This portfolio preview illustrates the documented workspace flow; it is not presented as a captured application screenshot.</p></div>
        <ProductPreview />
        <div className="clinical-gallery-links"><a href={p.demo!} target="_blank" rel="noreferrer">EXPLORE THE LIVE APPLICATION ↗</a><span>REAL PRODUCT UI IS AVAILABLE THROUGH THE LIVE DEMO</span></div>
      </section>
      <section className="case-section" id="overview"><p className="eyebrow">01 / PROBLEM & APPROACH</p><h2>Make long documents easier to interrogate.</h2><p className="case-prose">{p.problem}</p><h3 className="clinical-subheading">The approach.</h3><p className="case-prose">{p.detail} The web application supports user accounts, private document and chat history, document selection for scoped search, and streamed responses. If an LLM provider is unavailable, the configured provider chain can fall back; when generation is unavailable, the system can return retrieved excerpts instead.</p></section>
      <section className="case-section" id="architecture"><p className="eyebrow">02 / SYSTEM ARCHITECTURE</p><h2>From uploaded file to cited answer.</h2><p className="case-prose">The flow below reflects the application's documented processing path: upload, text extraction (including OCR for scanned PDF pages), retrieval indexing, document-scoped search and streamed answer delivery.</p><ClinicaArchitecture /><div className="clinical-architecture-notes"><article><span>RETRIEVAL</span><p>MiniLM embeddings are stored in PostgreSQL with pgvector cosine similarity; PostgreSQL full-text search contributes lexical matching.</p></article><article><span>GROUNDING</span><p>A similarity cutoff can refuse a query when the selected documents do not provide sufficiently close evidence.</p></article><article><span>DELIVERY</span><p>The streaming endpoint sends retrieved sources before answer tokens using server-sent events.</p></article></div>
        <div className="stack-line"><p className="eyebrow">TECHNOLOGY STACK</p><div>{[...p.stack,"LangChain","SQLAlchemy","Tesseract OCR","Server-Sent Events","Argon2","Nginx"].map(s=><span key={s}>{s}</span>)}</div></div>
      </section>
      <section className="case-section" id="implementation"><p className="eyebrow">03 / IMPLEMENTATION</p><h2>Engineering decisions.</h2><div className="decision-list">{p.decisions.map(([title,body],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}
        <article><span>05</span><div><h3>Private user workspaces</h3><p>Accounts use Argon2 password hashing and server-side sessions. Document, chat and query access is scoped to the signed-in user.</p></div></article>
        <article><span>06</span><div><h3>Provider fallback and retrieval-only response</h3><p>The documented web app can fall back from Gemini to Groq when a provider fails before answering; if all providers fail, retrieved excerpts remain available.</p></div></article>
        <article><span>07</span><div><h3>Asynchronous document processing</h3><p>Uploaded documents move through processing to ready or failed states. The frontend polls while processing is underway and displays OCR status for scanned PDFs.</p></div></article>
      </div>
      <div className="clinical-implementation-map"><p className="eyebrow">CODE MAP / REPOSITORY ENTRY POINTS</p><div><span>backend/app/routers/documents.py</span><small>Document upload and lifecycle</small></div><div><span>backend/app/routers/query.py</span><small>Search, query and streaming endpoints</small></div><div><span>backend/app/rag/</span><small>Retrieval, embeddings and LLM orchestration</small></div><div><span>frontend/src/App.tsx</span><small>Workspace state and user interaction</small></div><div><span>frontend/src/components/</span><small>Auth, chat and document panels</small></div></div>
      </section>
      <section className="case-section" id="evaluation"><p className="eyebrow">04 / TESTING & EVALUATION</p><h2>Evidence over adjectives.</h2><div className="evaluation-grid">{p.evaluation.map(([label,value,note])=><div key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div><div className="clinical-evaluation-note"><b>How to read these results</b><p>Recall@4 reports whether expected evidence appeared within the first four retrieved passages for the labeled benchmark. The QA checks cover answer, citation and refusal behaviour. The automated test count refers to the reported frontend and backend test suite; it is not a claim of production-scale load or security testing.</p></div></section>
      <section className="case-section" id="tradeoffs"><p className="eyebrow">05 / TRADE-OFFS & NEXT STEPS</p><h2>Grounding has a cost — and a purpose.</h2><p className="case-prose">{p.tradeoffs}</p><h3 className="next-heading">Current limitations</h3><p className="case-prose">OCR quality depends on scan clarity and language configuration. Retrieval quality is bounded by document quality, chunking and the benchmark coverage. The evaluation set is useful evidence for this implementation, but it does not establish clinical correctness or suitability for medical decision-making.</p><h3 className="next-heading">Further improvements</h3><p className="case-prose">{p.future} Additional engineering work could include a broader and more diverse retrieval benchmark, reranking experiments, latency measurement under larger collections, and more systematic evaluation of OCR quality across varied scans.</p></section>
    </> : <>
      <section className="case-architecture"><div className="case-arch-label">CONCEPTUAL SYSTEM ARCHITECTURE</div><div className="case-flow">{p.architecture.map((step,i)=><div className="case-step" key={step[0]}><span>{step[0]}</span><small>{step[1]}</small></div>)}</div><p>HIGH-LEVEL FLOW / ILLUSTRATIVE VIEW</p></section>
      <div className="case-tabs"><a href="#overview">OVERVIEW</a><a href="#architecture">ARCHITECTURE</a><a href="#implementation">ENGINEERING DECISIONS</a><a href="#evaluation">EVALUATION</a><a href="#tradeoffs">TRADE-OFFS</a></div>
      <section className="case-section" id="overview"><p className="eyebrow">01 / OVERVIEW</p><h2>The problem.</h2><p className="case-prose">{p.problem}</p><h2>The approach.</h2><p className="case-prose">{p.detail}</p></section>
      <section className="case-section" id="architecture"><p className="eyebrow">02 / ARCHITECTURE</p><h2>How the system works.</h2><p className="case-prose">The following diagram is a high-level conceptual view of the workflow, based on the project details currently documented.</p><div className="case-flow large">{p.architecture.map((step,i)=><div className="case-step" key={step[0]}><span>{step[0]}</span><small>{step[1]}</small></div>)}</div><div className="stack-line"><p className="eyebrow">TECHNOLOGY STACK</p><div>{p.stack.map(s=><span key={s}>{s}</span>)}</div></div></section>
      <section className="case-section" id="implementation"><p className="eyebrow">03 / IMPLEMENTATION</p><h2>Engineering decisions.</h2><div className="decision-list">{p.decisions.map(([title,body],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>
      <section className="case-section" id="evaluation"><p className="eyebrow">04 / EVALUATION</p><h2>Evidence over adjectives.</h2><div className="evaluation-grid">{p.evaluation.map(([label,value,note])=><div key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div></section>
      <section className="case-section" id="tradeoffs"><p className="eyebrow">05 / TRADE-OFFS & NEXT STEPS</p><h2>What I learned.</h2><p className="case-prose">{p.tradeoffs}</p><h3 className="next-heading">Further improvements</h3><p className="case-prose">{p.future}</p></section>
    </>}
    <footer className="case-footer"><Link href="/">← RETURN TO ALL WORK</Link><a href="mailto:madhavsingh1458@gmail.com">DISCUSS THIS PROJECT ↗</a></footer>
  </main>;
}
