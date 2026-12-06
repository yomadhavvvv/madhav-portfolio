export type Project = {
  slug: string; number: string; name: string; type: string; short: string; description: string;
  stack: string[]; metric: string; github: string | null; demo: string | null; detail: string;
  problem: string; architecture: string[][]; decisions: [string,string][]; evaluation: [string,string,string][];
  tradeoffs: string; future: string;
};
export const projects: Project[] = [
  {
    "slug": "clinicarag",
    "number": "01",
    "name": "ClinicaRAG",
    "type": "AI SYSTEMS / DOCUMENT QA",
    "short": "Retrieval-augmented generation for healthcare documents.",
    "description": "A full-stack document question-answering application that ingests PDF, DOCX and TXT files, extracts scanned text with Tesseract OCR, and streams evidence-grounded answers with clickable citations.",
    "stack": [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "pgvector",
      "Docker"
    ],
    "metric": "100% Recall@4 · 45/45 labeled questions",
    "github": "https://github.com/yomadhavvvv/Clinica-RAG",
    "demo": "https://clinica-rag-1011.onrender.com",
    "detail": "ClinicaRAG combines semantic and lexical retrieval to make document-grounded question answering more dependable. It uses MiniLM embeddings with pgvector cosine similarity and PostgreSQL full-text search, alongside document-scoped retrieval and an evidence check that declines unsupported questions.",
    "problem": "Healthcare documents can be lengthy, inconsistent and difficult to search manually. A useful assistant needs to retrieve relevant evidence and make it easy to verify where an answer came from.",
    "architecture": [
      [
        "UPLOAD",
        "PDF · DOCX · TXT"
      ],
      [
        "EXTRACT",
        "TEXT + OCR"
      ],
      [
        "RETRIEVE",
        "VECTOR + FULL TEXT"
      ],
      [
        "GENERATE",
        "STREAMED ANSWER"
      ]
    ],
    "decisions": [
      [
        "Hybrid retrieval",
        "MiniLM embeddings and pgvector cosine similarity capture semantic similarity; PostgreSQL full-text search contributes exact lexical matching."
      ],
      [
        "Document-scoped search",
        "Restricts retrieval to the intended document context instead of mixing evidence across unrelated uploads."
      ],
      [
        "Evidence check",
        "Declines questions when retrieved context does not support an answer."
      ],
      [
        "Clickable citations",
        "Connects generated answers back to source passages so users can inspect evidence."
      ]
    ],
    "evaluation": [
      [
        "Recall@4",
        "45 / 45 labeled questions",
        "100%"
      ],
      [
        "End-to-end QA",
        "28 / 28 checks passed",
        "Answers, citations and refusals"
      ],
      [
        "Automated tests",
        "160 tests",
        "Frontend and backend"
      ]
    ],
    "tradeoffs": "Hybrid retrieval adds implementation and tuning complexity compared with a single retrieval method, but it supports both semantic intent and exact terminology. The evidence check prioritizes grounded responses over answering every question.",
    "future": "Further work could expand the benchmark set, evaluate retrieval latency under larger document collections, and improve OCR handling for varied scan quality."
  },
  {
    "slug": "ai-career-agent",
    "number": "02",
    "name": "AI Career Agent",
    "type": "LLM AGENTS / BACKEND",
    "short": "A tool-calling career assistant with structured outputs and persistent memory.",
    "description": "A career assistant that parses resumes, searches opportunities, identifies skill gaps and drafts tailored cover letters.",
    "stack": [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Pydantic"
    ],
    "metric": "98% schema-valid outputs across 100 prompts",
    "github": null,
    "demo": null,
    "detail": "A multi-tool agent workflow with structured response validation and persistent memory to make career assistance useful across sessions.",
    "problem": "Career preparation involves several connected tasks: understanding a resume, exploring roles, identifying missing skills and tailoring applications.",
    "architecture": [
      [
        "RESUME",
        "PARSE PROFILE"
      ],
      [
        "AGENT",
        "SELECT TOOLS"
      ],
      [
        "TOOLS",
        "SEARCH + ANALYZE"
      ],
      [
        "OUTPUT",
        "STRUCTURED PLAN"
      ]
    ],
    "decisions": [
      [
        "Tool calling",
        "Separates the agent's reasoning from concrete actions such as searching opportunities and analyzing skill gaps."
      ],
      [
        "Structured outputs",
        "Uses Pydantic validation to keep responses in a predictable schema."
      ],
      [
        "Persistent memory",
        "Stores conversational context to support continuity across sessions."
      ]
    ],
    "evaluation": [
      [
        "Schema validity",
        "98%",
        "100 test prompts"
      ]
    ],
    "tradeoffs": "Tool-based workflows improve actionability but require validation and clear boundaries around tool inputs and outputs.",
    "future": "Add repository-specific implementation diagrams, screenshots and a reproducible evaluation report."
  },
  {
    "slug": "job-matching-ranking",
    "number": "03",
    "name": "Job Matching & Ranking Engine",
    "type": "RECOMMENDATION / SEARCH",
    "short": "Two-stage job retrieval and personalized ranking.",
    "description": "Retrieves jobs using embedding similarity, then reranks them with skill, location and experience signals. Personalization uses saves and dismissals.",
    "stack": [
      "Python",
      "Embeddings",
      "pgvector",
      "FastAPI",
      "scikit-learn"
    ],
    "metric": "Recall@10 improved from 0.52 to 0.81",
    "github": null,
    "demo": null,
    "detail": "The retrieval stage narrows the candidate set; a ranking stage then uses additional relevance signals to improve recommendation order.",
    "problem": "A semantically similar job is not necessarily a suitable job. Ranking needs to consider practical constraints such as skills, location and experience.",
    "architecture": [
      [
        "PROFILE",
        "USER SIGNALS"
      ],
      [
        "RETRIEVE",
        "EMBEDDINGS"
      ],
      [
        "RERANK",
        "SKILL + LOCATION"
      ],
      [
        "RESULTS",
        "PERSONALIZED JOBS"
      ]
    ],
    "decisions": [
      [
        "Two-stage retrieval",
        "Uses embedding similarity for candidate generation and a second-stage ranker for richer relevance signals."
      ],
      [
        "Personalization",
        "Uses saved and dismissed jobs as feedback signals."
      ],
      [
        "Evaluation",
        "Tracks Recall@10 to measure retrieval quality."
      ]
    ],
    "evaluation": [
      [
        "Recall@10 baseline",
        "0.52",
        "Initial"
      ],
      [
        "Recall@10 updated",
        "0.81",
        "Improved"
      ]
    ],
    "tradeoffs": "A two-stage approach increases processing steps, but makes it possible to use a fast broad retrieval stage followed by more detailed ranking.",
    "future": "Document ranking features, offline evaluation methodology and latency measurements."
  },
  {
    "slug": "semantic-job-search",
    "number": "04",
    "name": "Semantic Job Search Platform",
    "type": "INFORMATION RETRIEVAL / DATA",
    "short": "Hybrid BM25 and vector search over a continuously updated jobs index.",
    "description": "A hybrid BM25 and vector search platform with scheduled ingestion, deduplication and incremental embedding updates.",
    "stack": [
      "Python",
      "PostgreSQL",
      "pgvector",
      "Celery",
      "Docker"
    ],
    "metric": "10,000+ job postings indexed",
    "github": null,
    "demo": null,
    "detail": "Combines lexical matching with semantic similarity so searches account for exact terms and the meaning behind a query.",
    "problem": "Keyword-only search can miss relevant postings when job descriptions use different terminology from a candidate's query.",
    "architecture": [
      [
        "INGEST",
        "JOB FEEDS"
      ],
      [
        "PROCESS",
        "CLEAN + DEDUPE"
      ],
      [
        "INDEX",
        "BM25 + VECTOR"
      ],
      [
        "SEARCH",
        "HYBRID RESULTS"
      ]
    ],
    "decisions": [
      [
        "Hybrid retrieval",
        "Combines lexical matching with vector similarity."
      ],
      [
        "Incremental updates",
        "Avoids rebuilding all embeddings when only a subset of jobs changes."
      ],
      [
        "Scheduled ingestion",
        "Keeps the index refreshed through background jobs."
      ]
    ],
    "evaluation": [
      [
        "Indexed postings",
        "10,000+",
        "Job records"
      ]
    ],
    "tradeoffs": "Maintaining both lexical and vector indexes adds operational complexity, but improves coverage across exact and semantic queries.",
    "future": "Add a documented relevance benchmark, ingestion failure handling details and live query examples."
  },
  {
    "slug": "multi-document-pdf-rag",
    "number": "05",
    "name": "Multi-Document PDF RAG",
    "type": "GENERATIVE AI / RAG",
    "short": "Question answering over multiple documents with page-level citations.",
    "description": "A document question-answering application using page-aware chunking, vector retrieval and evidence-grounded answers with exact page-level citations.",
    "stack": [
      "Python",
      "Streamlit",
      "ChromaDB",
      "Sentence Transformers"
    ],
    "metric": "Page-level source citations",
    "github": null,
    "demo": null,
    "detail": "The retrieval and response flow keeps answers connected to source material through page-level references.",
    "problem": "When answers are generated from long documents, users need a way to trace claims back to the original pages.",
    "architecture": [
      [
        "DOCUMENTS",
        "UPLOAD"
      ],
      [
        "CHUNK",
        "PAGE-AWARE"
      ],
      [
        "RETRIEVE",
        "VECTOR SEARCH"
      ],
      [
        "ANSWER",
        "CITED RESPONSE"
      ]
    ],
    "decisions": [
      [
        "Page-aware chunking",
        "Retains page metadata during document splitting."
      ],
      [
        "Vector retrieval",
        "Uses semantic similarity to find relevant passages."
      ],
      [
        "Source citations",
        "Surfaces page-level references with generated answers."
      ]
    ],
    "evaluation": [
      [
        "Citation granularity",
        "Page-level",
        "Source references"
      ]
    ],
    "tradeoffs": "Smaller chunks improve retrieval precision but can separate context; page metadata helps preserve traceability.",
    "future": "Add screenshots, benchmark results and details of the document parsing pipeline."
  },
  {
    "slug": "fraud-detection",
    "number": "06",
    "name": "Explainable Fraud Detection",
    "type": "MACHINE LEARNING",
    "short": "Fraud classification designed for class imbalance with SHAP explanations.",
    "description": "A fraud classification pipeline comparing models and thresholds while using SHAP to explain individual flagged transactions.",
    "stack": [
      "Python",
      "XGBoost",
      "SHAP",
      "scikit-learn",
      "Streamlit"
    ],
    "metric": "Interpretable transaction-level predictions",
    "github": null,
    "demo": null,
    "detail": "Model explanations show which input features contributed to an individual prediction, rather than presenting a score alone.",
    "problem": "Fraud datasets are highly imbalanced, and predictions need to be interpretable to support investigation.",
    "architecture": [
      [
        "TRANSACTIONS",
        "FEATURES"
      ],
      [
        "MODEL",
        "CLASSIFY"
      ],
      [
        "EXPLAIN",
        "SHAP VALUES"
      ],
      [
        "REVIEW",
        "RISK SIGNALS"
      ]
    ],
    "decisions": [
      [
        "Class imbalance",
        "Compares models and thresholds with the imbalance problem in mind."
      ],
      [
        "Explainability",
        "Uses SHAP to explain individual flagged transactions."
      ],
      [
        "Interactive review",
        "Uses Streamlit to surface predictions and explanations."
      ]
    ],
    "evaluation": [
      [
        "Output",
        "Transaction-level",
        "Interpretable predictions"
      ]
    ],
    "tradeoffs": "Threshold selection trades off missed fraud against false alarms; explanations provide context but do not replace model validation.",
    "future": "Add a reproducible metrics table and screenshots of the explanation interface."
  },
  {
    "slug": "dsa-revision-scheduler",
    "number": "07",
    "name": "DSA Revision Scheduler",
    "type": "FULL-STACK / PRODUCTIVITY",
    "short": "A spaced-repetition learning tool for scheduling solved problems.",
    "description": "A full-stack learning tool that schedules solved problems using an SM2-based spaced-repetition algorithm and provides a daily revision queue with topic analytics.",
    "stack": [
      "React",
      "FastAPI",
      "PostgreSQL",
      "JWT"
    ],
    "metric": "Daily revision queue & weak-area analytics",
    "github": null,
    "demo": null,
    "detail": "The scheduler turns completed practice into future review sessions and surfaces topics that may need more attention.",
    "problem": "Solving a problem once does not guarantee long-term recall. A revision schedule helps bring previously solved questions back at useful intervals.",
    "architecture": [
      [
        "SOLVE",
        "LOG PROBLEM"
      ],
      [
        "SCHEDULE",
        "SM2 INTERVAL"
      ],
      [
        "REVIEW",
        "DAILY QUEUE"
      ],
      [
        "ANALYZE",
        "TOPIC SIGNALS"
      ]
    ],
    "decisions": [
      [
        "Spaced repetition",
        "Uses an SM2-based schedule to determine future review timing."
      ],
      [
        "Daily queue",
        "Turns revision into a concrete daily workflow."
      ],
      [
        "Topic analytics",
        "Highlights areas that may need additional practice."
      ]
    ],
    "evaluation": [
      [
        "Learning workflow",
        "Daily queue",
        "Topic analytics"
      ]
    ],
    "tradeoffs": "A spaced-repetition schedule depends on consistent review feedback; the experience needs to keep logging and rescheduling lightweight.",
    "future": "Add screenshots, scheduling examples and details of the SM2 parameter choices."
  }
];
