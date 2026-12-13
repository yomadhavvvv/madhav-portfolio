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
    "metric": "100% Top-4 evidence coverage · 45/45 questions",
    "github": "https://github.com/yomadhavvvv/Clinica-RAG/tree/deploy/zero-cost",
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
        "Top-4 evidence coverage",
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
        "164 reported tests",
        "Frontend and backend"
      ]
    ],
    "tradeoffs": "Hybrid retrieval adds implementation and tuning complexity compared with a single retrieval method, but it supports both semantic intent and exact terminology. The evidence check prioritizes grounded responses over answering every question.",
    "future": "Further work could expand the benchmark set, evaluate retrieval latency under larger document collections, and improve OCR handling for varied scan quality."
  },
{
  "slug": "flowguard",
  "number": "02",
  "name": "FlowGuard",
  "type": "AIOPS / BACKEND SYSTEMS",
  "short": "API observability, anomaly detection and evidence-based root cause analysis.",
  "description": "An AI-powered observability platform that detects abnormal API behavior, classifies failures and ranks likely root causes from distributed HTTP traces.",
  "stack": [
    "Python",
    "FastAPI",
    "React",
    "TypeScript",
    "PostgreSQL",
    "XGBoost",
    "scikit-learn",
    "OpenTelemetry JSON adapter",
    "Docker",
    "GitHub Actions"
  ],
  "metric": "0.930 anomaly F1 · 90% Top-3 root cause localization",
  "github": "https://github.com/yomadhavvvv/FlowGuard",
  "demo": "https://flowguard-portfolio.vercel.app/",
  "detail": "FlowGuard combines service-window telemetry, robust statistical anomaly detection, XGBoost failure classification and trace-linked evidence ranking. The local Docker application supports bounded fault experiments and automatic recovery verification. The public demo is a static interactive replay of recorded telemetry, not live inference.",
  "problem": "Distributed API failures can propagate across services, making the most visibly affected service different from the probable origin. Engineers need to distinguish local errors and latency from downstream effects.",
  "architecture": [
    [
      "INGEST",
      "HTTP spans and telemetry"
    ],
    [
      "ANALYZE",
      "Service windows · MAD detector"
    ],
    [
      "CLASSIFY",
      "XGBoost · 15 features"
    ],
    [
      "INVESTIGATE",
      "Evidence ranking · trace links"
    ]
  ],
  "decisions": [
    [
      "Robust anomaly detection",
      "Selected a median absolute deviation detector on validation data after comparing fixed, adaptive, EWMA and Isolation Forest baselines."
    ],
    [
      "Failure classification",
      "XGBoost classifies known failure patterns using 15 selected telemetry features; low-confidence and selected novel client errors can trigger abstention."
    ],
    [
      "Evidence-based localization",
      "Ranks candidates using matched local non-502 errors, peer-relative exclusive latency and rate-adjusted exclusive latency. The score is not a causal probability."
    ],
    [
      "Explainable investigations",
      "Feature replacement measures changes in leading-class probability; trace evidence supports inspection without claiming proof of causation."
    ],
    [
      "Controlled experiments",
      "The private checkout lab bounds fault duration and verifies recovery with observed healthy windows."
    ],
    [
      "Deployment and testing",
      "FastAPI, PostgreSQL, React and an independent analysis worker run with Docker Compose. GitHub Actions verifies the application; the public replay is static."
    ]
  ],
  "evaluation": [
    [
      "Anomaly F1",
      "0.617 → 0.930",
      "Same 40 fresh controlled runs"
    ],
    [
      "False-positive rate",
      "34.7% → 1.2%",
      "Paired final detector comparison"
    ],
    [
      "Known-class macro F1",
      "0.989",
      "Before abstention; 89 known root windows"
    ],
    [
      "Top-1 root cause",
      "32 / 40",
      "80% on first fault windows"
    ],
    [
      "Top-3 root cause",
      "36 / 40",
      "90%; unchanged from historical policy"
    ],
    [
      "Measured HTTP spans",
      "41,849",
      "Across 240 controlled runs and five captures"
    ]
  ],
  "tradeoffs": "The transparent MAD detector and evidence ranker performed well on the controlled checkout topology, but external generalization remains unverified. Ranking is a hypothesis, not proof of causation. Standalone logs and metrics do not independently trigger the trace-driven detector. The deployment uses one analysis worker.",
  "future": "Evaluate transfer to additional instrumented applications, expand independent failure cases and test production-scale ingestion and worker reliability."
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
    "slug": "fraud-detection",
    "number": "05",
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
    "number": "06",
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
