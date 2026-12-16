// Curriculum data for the Applied AI / LLM engineering path.
//
// This module holds data only. It is rendered by
// preview-app/src/components/CurriculumGraph.jsx, which owns all the drawing
// logic shared by the career paths.
//
// Why this is its own path rather than a track inside Edge AI. It was a track
// there first, which meant it inherited an Edge AI spine: a reader who picked
// it was told C++, ONNX model export and CUDA were required. None of those are
// on this career. Measured against the other Edge AI tracks it overlapped at
// most 0.25, where edge and robotics overlap 0.63, so the spine genuinely
// diverges. The spine here is Python, backend services, evaluation and
// retrieval. RAG, multi-agent systems and fine-tuning live here, not in Edge AI.
//
// Ids are shared with the other graphs wherever the topic is genuinely the
// same (PY, DOC, LLM, EVAL and so on carry identical labels everywhere), and
// distinct wherever it is not. tools/check_curriculum.py enforces that.
//
// Shape: eight phases, each a quarter (about 3 months) of study. A track is
// read as every spine course plus the branch courses that list it, and every
// track takes 2 to 5 courses in every phase. Electives do not count toward
// that load. Every prerequisite of a course a track takes is itself a course
// that track takes, so no specialization is sent to a course it was never
// told to study.
//
// Course fields:
//   id        short stable key, shown on the node
//   phase     which phase column the node sits in
//   row       row within that column; must be 0..n-1 with no gaps or repeats
//   priority  critical | desirable | frontier
//   kind      spine (every track) | branch (chosen track only) | elective
//   tracks    ["all"] for spine nodes, otherwise the track ids that need it
//   prereqs   ids of the nodes that must come first
//   desc      one or two sentences shown in the detail panel
//   res       recommended resources, separated by "|", best match first

// Phases are drawn left to right in the order listed here.
export const PHASES = [
  { id: "P0", label: "Foundations", subtitle: "Prerequisites",           color: "#94a3b8" },
  { id: "P1", label: "Phase 1",     subtitle: "Software core",           color: "#f472b6" },
  { id: "P2", label: "Phase 2",     subtitle: "ML & LLM literacy",       color: "#ec4899" },
  { id: "P3", label: "Phase 3",     subtitle: "Prompting & evaluation",  color: "#db2777" },
  { id: "P4", label: "Phase 4",     subtitle: "Retrieval & tools",       color: "#a855f7" },
  { id: "P5", label: "Phase 5",     subtitle: "Agents, tuning & serving", color: "#8b5cf6" },
  { id: "P6", label: "Phase 6",     subtitle: "Production & scale",      color: "#0ea5e9" },
  { id: "P7", label: "Phase 7",     subtitle: "Capstone & frontier",     color: "#0d9488" },
];

// Specialization tracks. Node stripes and the filter buttons are coloured
// from this map, and the counts on the page are derived from its size.
export const TRACKS = {
  product:  { color: "#db2777", label: "AI product & retrieval",    short: "Product"  },
  agents:   { color: "#0891b2", label: "Agentic systems",           short: "Agents"   },
  platform: { color: "#0ea5e9", label: "LLM platform & serving",    short: "Platform" },
  quality:  { color: "#d97706", label: "Evaluation & trust",        short: "Quality"  },
};

export const COURSES = [
  // ─── P0 ─ Foundations (spine) ─────────────────────────────────────────
  { id: "PY", phase: "P0", row: 0, label: "Python",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: [],
    desc: "The working language of this path. Typing, async, packaging, virtual environments and the standard HTTP and data libraries.",
    res:  "Coursera, Python for Everybody, University of Michigan, courses 1 to 3: 'Programming for Everybody (Getting Started with Python)', 'Python Data Structures' and 'Using Python to Access Web Data' (Coursera Plus), why: the core language, the built-in data structures, and HTTP, JSON and API calls made from Python | Python documentation, HOWTO 'A conceptual overview of asyncio' (free), why: the event loop, coroutines and tasks, and what await actually hands control back to | mypy documentation, 'Type hints cheat sheet' (free), why: annotating functions, collections, optionals and generics so that a type checker can verify them | Python Packaging User Guide, 'Writing your pyproject.toml' and the tutorial 'Packaging Python Projects' (free), why: project metadata, declared dependencies, entry points and building an installable package" },
  { id: "GIT", phase: "P0", row: 1, label: "Git & version control",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: [],
    desc: "Repos, branches, merging, pull requests and review workflow.",
    res:  "Pro Git, Chacon and Straub, chapters 1 'Getting Started', 2 'Git Basics' and 3 'Git Branching', plus sections 7.6 'Rewriting History' and 10.2 'Git Objects' (free), why: the commit graph, what the index is, merge against rebase, when rewriting history is safe, and the object model that explains all of it | GitHub Skills, the exercises 'Introduction to GitHub', 'Review pull requests', 'Resolve merge conflicts' and 'Hello GitHub Actions' (free), why: branching, pull requests, review, conflict resolution and a first workflow, practised in a real repository" },
  { id: "LINUX", phase: "P0", row: 2, label: "Linux & CLI",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: [],
    desc: "Shell fluency, processes, environment and SSH. Enough to run and debug a service rather than administer a fleet.",
    res:  "MIT, The Missing Semester of Your CS Education, 2026 edition, the lectures 'Course Overview + Introduction to the Shell', 'Command-line Environment', 'Debugging and Profiling' and 'Packaging and Shipping Code' (free), why: the shell, streams and exit codes, environment variables, processes and signals, ssh, reading logs and inspecting a running program, and how code is packaged to run somewhere else | Linux Journey, now hosted by LabEx, the modules 'Permissions', 'Processes', 'Init' and 'Logging' (free), why: file ownership and modes, process states and signals, how systemd keeps a service alive, and where its logs go" },
  { id: "SQL", phase: "P0", row: 3, label: "SQL & data access",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: [],
    desc: "Relational modelling, joins, indexes and query plans. Most retrieval systems are a database problem wearing an AI hat.",
    res:  "ThoughtSpot SQL Tutorial, formerly the Mode Analytics tutorial, the Intermediate SQL lessons 'SQL Aggregate Functions' and 'SQL Joins' and the Advanced SQL lesson 'SQL Window Functions' (free), why: aggregation, joins and their fan-out failure, and window functions, each run in a browser editor against real tables | Use The Index, Luke, Markus Winand, the chapters 'Anatomy of an Index', 'The Where Clause' and 'The Join Operation' (free), why: how a B-tree index is laid out, why it serves some predicates and not others, and how the join algorithms use it | PostgreSQL manual, chapter 11 'Indexes', section 14.1 'Using EXPLAIN' and section 13.2 'Transaction Isolation' (free), why: the index types and when each applies, reading a query plan with real timings, and what each isolation level lets a concurrent transaction see" },
  { id: "PROB", phase: "P0", row: 4, label: "Probability & statistics",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: [],
    desc: "Distributions, sampling, confidence intervals and significance. The literacy needed to say whether an evaluation result is real.",
    res:  "Think Stats, 3rd edition, Allen Downey, chapters 8 'Estimation' and 9 'Hypothesis Testing' (free), why: sampling distributions, standard error, confidence intervals and testing by resampling, all in Python | Evan Miller, 'Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations' (2024) (free arXiv), why: standard errors on an evaluation score, paired differences between two models on the same questions, and a power calculation for how large an evaluation set has to be, which is this node applied to this path | Coursera, Statistics with Python, University of Michigan, course 2 'Inferential Statistical Analysis with Python' (Coursera Plus), why: confidence intervals and hypothesis tests for proportions and means, including paired samples, with graded exercises" },
  { id: "ENGLISH", phase: "P0", row: 5, label: "English working fluency",
    priority: "desirable", kind: "elective", tracks: ["all"], prereqs: [],
    desc: "A continuous lane rather than a phase. Model docs, papers and the widest job market are English-first, and this field turns over too fast for translations to keep up.",
    res:  "Google, Technical Writing One (free), why: short sentences, active voice, consistent terms and paragraphs that state their point first, taught for engineers | British Council LearnEnglish, the 'C1 writing' lesson set, with the 'B2 writing' set as the step below it (free), why: reports, proposals and an email explaining an incident, each with a model text and exercises at the level this node targets | Practice: write every design note and README in English (free)" },

  // ─── P1 ─ Software core (spine) ───────────────────────────────────────
  { id: "BACKEND", phase: "P1", row: 0, label: "APIs & backend services",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: ["PY"],
    desc: "HTTP APIs, authentication, streaming responses, background jobs, queues and timeouts. An LLM feature is a backend service with an unusual dependency.",
    res:  "FastAPI documentation, the Tutorial pages 'Response Model - Return Type', 'Dependencies', 'Security', 'Background Tasks' and 'Server-Sent Events (SSE)', plus 'Concurrency and async / await' (free), why: typed request and response models, dependency injection, token authentication, work moved off the request path, and streaming a response as it is produced | Architecture Patterns with Python, Percival and Gregory, chapters 2 'Repository Pattern' and 4 'Our First Use Case: Flask API and Service Layer' (free), why: keeping HTTP handlers thin and the business logic independent of the web framework and the storage behind it | MDN, 'Using server-sent events' (free), why: the event-stream wire format, the browser client, and what happens on reconnection" },
  { id: "DOC", phase: "P1", row: 1, label: "Docker & CI/CD",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: ["LINUX","GIT"],
    desc: "Containers, Compose, GitHub Actions and reproducible environments.",
    res:  "Docker Learn, the paths 'Get started with Docker containers' and 'Build and share your own images' (free), why: what a container is, volumes and bind mounts, a multi-container application in Compose, writing a Dockerfile, how layers and the build cache work, and multi-stage builds | GitHub Actions documentation, 'Understanding GitHub Actions', 'Dependency caching' and 'Using secrets in GitHub Actions' (free), why: workflows, events, jobs and runners, caching so a pipeline stays fast, and passing an API key to a job without leaking it, which is what an evaluation job in CI needs" },
  { id: "TEST", phase: "P1", row: 2, label: "Testing & code quality",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: ["PY","GIT"],
    desc: "Unit and integration tests, fixtures, mocking a non-deterministic dependency, and keeping a suite fast. The habit that makes later evaluation work feel natural.",
    res:  "pytest documentation, the how-to pages 'How to use fixtures', 'How to parametrize fixtures and test functions' and 'How to monkeypatch/mock modules and environments' (free), why: fixtures and their scopes, one test body run over a table of cases, and replacing a model call with a fake | Architecture Patterns with Python, Percival and Gregory, chapters 3 'A Brief Interlude: On Coupling and Abstractions' and 5 'TDD in High Gear and Low Gear' (free), why: putting an abstraction in front of an awkward dependency so that it can be faked, and choosing what to test at the unit level against the service level" },
  { id: "AICODE", phase: "P1", row: 3, label: "AI-assisted dev workflows",
    priority: "desirable", kind: "elective", tracks: ["all"], prereqs: ["PY","GIT"],
    desc: "Coding agents, prompt design for engineering tasks, MCP servers and reviewing machine-written diffs. A productivity multiplier across everything that follows.",
    res:  "Claude Code documentation, 'Best practices for Claude Code' (free), why: giving the assistant a way to verify its own work, exploring and planning before it edits, and managing what is in its context | Claude Code documentation, 'How Claude remembers your project', 'Automate actions with hooks' and 'Configure permissions' (free), why: project memory files, hooks as deterministic checks, and permission rules, the three mechanisms that make an assistant repo-aware and safe on real code | Model Context Protocol documentation, 'Architecture overview' (free), why: hosts, clients and servers, and the tool, resource and prompt primitives, so you see how an assistant is given access to a system it was not trained on" },

  // ─── P2 ─ ML & LLM literacy (spine) ───────────────────────────────────
  { id: "ML", phase: "P2", row: 0, label: "Machine learning",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: ["PY","PROB"],
    desc: "Supervised learning, train and test splits, overfitting, and the metrics vocabulary. Enough to reason about a model, not to train one from scratch.",
    res:  "Coursera, Machine Learning Specialization, Andrew Ng, course 1 'Supervised Machine Learning: Regression and Classification' and week 3 of course 2, 'Advice for applying machine learning' (Coursera Plus), why: supervised learning, cost functions, overfitting and regularization, then evaluating a model, diagnosing bias and variance, and trading precision against recall | Hands-On Machine Learning, Geron, chapters 1 to 4 (paid, ~$50), why: the machine learning landscape, one project carried from data to deployment, classification metrics (confusion matrix, precision, recall, ROC), and how models are trained | scikit-learn user guide, section 1.16 'Probability calibration' (free), why: calibration curves and why an accurate model can still report confidences that mean nothing" },
  { id: "NNLIT", phase: "P2", row: 1, label: "Neural network literacy",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: ["ML"],
    desc: "Backpropagation, embeddings, attention and the transformer block, at the depth needed to read a model card and predict behaviour. Deliberately not a PyTorch training course.",
    res:  "Andrej Karpathy, 'Let's build GPT: from scratch, in code, spelled out' (free), why: self-attention, the transformer block and next-token training, built line by line in about two hours | 3Blue1Brown, Neural networks: 'But what is a Neural Network?', 'Gradient descent, how neural networks learn', 'Backpropagation, intuitively', 'Transformers, the tech behind LLMs' and 'Attention in transformers, step-by-step' (free), why: what a layer computes, how gradients fit a network, embeddings as positions in a space, and attention as queries matched against keys, all as pictures | Jay Alammar, 'The Illustrated Transformer' (free), why: queries, keys and values, multiple heads and positional encoding, drawn step by step | Andrej Karpathy, 'Let's build the GPT Tokenizer' (free), why: byte-pair encoding, and why token counts, odd spelling behaviour and per-language cost all follow from it" },
  { id: "LLM", phase: "P2", row: 2, label: "LLM fundamentals",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: ["NNLIT"],
    desc: "Tokenization, context windows, sampling parameters, model families and their trade-offs, and why the same prompt gives different answers twice.",
    res:  "Andrej Karpathy, 'Deep Dive into LLMs like ChatGPT' (free), why: tokenization, pretraining and post-training, how inference samples a token at a time, why hallucination and a knowledge cutoff follow from the objective, and what tools and reasoning models change | Chip Huyen, 'Generation configurations: temperature, top-k, top-p, and test time compute' (free), why: how logits become probabilities, what each sampling parameter does to them, and why the same prompt returns different answers | Claude Platform documentation, 'Context windows' and 'Models overview' (free), why: what counts against the window, and one model family laid out by context limit, output limit, price and speed | OpenAI API documentation, 'Models' and 'Pricing' (free), why: the same table for a competing family, because the places where the two disagree are the design constraints" },

  // ─── P3 ─ Prompting & evaluation ──────────────────────────────────────
  { id: "PROMPT", phase: "P3", row: 0, label: "Prompting & structured output",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: ["LLM"],
    desc: "System prompts, few-shot design, schema-constrained and JSON output, and decomposing a task so a model can actually do it. The cheapest lever in the stack.",
    res:  "Claude Platform documentation, 'Prompting best practices', the sections 'General principles' and 'Output and formatting' plus 'Chain complex prompts' (free), why: clear and direct instructions, added context, examples, XML structure, roles, where to place long material, controlling the response format, and splitting a task into chained calls | OpenAI API documentation, 'Structured model outputs' (free), why: how a JSON schema constrains decoding so the output always parses, which schema constructs are supported, and how a refusal is reported | Pydantic AI documentation, 'Output' (free), why: declaring the output as a typed model, output validators, and sending a validation failure back to the model for another attempt, which is the pattern worth copying even without the library" },
  { id: "CTX", phase: "P3", row: 1, label: "Context engineering",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: ["PROMPT"],
    desc: "Deciding what goes in the window and what does not: chunking, summarisation, memory, caching and context-window budgets. Usually the difference between a demo and a product.",
    res:  "Anthropic, 'Effective context engineering for AI agents' (2025) (free), why: context as a finite attention budget, and the working techniques for spending it: retrieval just in time, compaction, structured notes outside the window, and sub-agents with their own windows | Claude Platform documentation, 'Prompt caching' (free), why: the prefix order of tools, system and messages, what invalidates a cached prefix, how long an entry lives, and how writes and reads are priced | Liu et al., 'Lost in the Middle: How Language Models Use Long Contexts' (2023) (free arXiv), why: the measured U-shaped curve, in which material at the start and end of a context is used and material in the middle is missed | Hong, Troynikov and Huber, 'Context Rot: How Increasing Input Tokens Impacts LLM Performance' (Chroma, 2025) (free), why: eighteen models degrading as input grows even on simple tasks, and distractors making it worse, which is the evidence for budgeting context instead of filling it" },
  { id: "EVAL", phase: "P3", row: 2, label: "AI evaluation",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: ["LLM","ML","TEST"],
    desc: "The core discipline of this path, placed early so every later phase is measured. Task benchmarks, building an evaluation set, a first LLM-as-judge, regression gates in CI, and offline versus online measurement.",
    res:  "AI Engineering, Chip Huyen, chapters 3 'Evaluation Methodology' and 4 'Evaluate AI Systems' (paid, ~$50), why: exact and subjective evaluation, AI as a judge and its limits, choosing evaluation criteria, and designing an evaluation pipeline for an application | Hamel Husain, 'Your AI Product Needs Evals' (free), why: the three levels of evaluation (assertions run on every change, human and model review, and A/B tests) and the habit of looking at real outputs before choosing a metric | Claude Platform documentation, 'Define success criteria and build evaluations' (free), why: turning a goal into specific measurable criteria, and when to grade with code, with a person or with a model" },
  { id: "GUARD", phase: "P3", row: 3, label: "Guardrails & injection defense",
    priority: "critical", kind: "branch", tracks: ["product","agents","quality"],
    prereqs: ["PROMPT"],
    desc: "Prompt injection and indirect injection, input and output filtering, least-privilege tool scopes, and refusing to treat retrieved text as instructions.",
    res:  "OWASP Top 10 for LLM Applications 2025, the entries LLM01 'Prompt Injection', LLM02 'Sensitive Information Disclosure', LLM05 'Improper Output Handling' and LLM06 'Excessive Agency' (free), why: direct and indirect injection, leakage, model output treated as trusted input, and a model holding more permission than its task needs, each with attack scenarios and mitigations | Simon Willison, 'The lethal trifecta for AI agents: private data, untrusted content, and external communication' (2025) (free), why: the three capabilities that together make data theft by injection possible, and why removing one of them is the only dependable defence | Claude Platform documentation, 'Mitigate jailbreaks and prompt injections' (free), why: the text-side mitigations a provider recommends, screening inputs and tool outputs, keeping untrusted content in tool results and limiting access, so you know what they cover and what remains yours | See also the AI Security roadmap on this site, why: the adversarial depth this node only introduces" },

  // ─── P4 ─ Retrieval & tools ───────────────────────────────────────────
  { id: "EMB", phase: "P4", row: 0, label: "Embeddings & semantic search",
    priority: "critical", kind: "branch", tracks: ["product"], prereqs: ["LLM","SQL"],
    desc: "Embedding models, vector similarity, indexes (HNSW, IVF), and hybrid search combining keyword and vector scores.",
    res:  "Sentence Transformers documentation, 'Semantic Search' and 'Retrieve & Re-Rank' (free), why: how a query and a corpus are embedded and compared, why symmetric and asymmetric search need different models, and a fast first-stage retriever followed by a slower, more accurate reranker | pgvector README, the sections 'Indexing', 'HNSW', 'IVFFlat', 'Filtering' and 'Hybrid Search' (free), why: the two approximate index types, the build and query parameters that trade recall against latency, what a filter does to an approximate search, and combining vector with full-text scores | Pinecone, 'Hierarchical Navigable Small Worlds (HNSW)' (free), why: how the layered graph is built and searched, and what its parameters do to recall, speed and memory" },
  { id: "RAG", phase: "P4", row: 1, label: "RAG & vector DBs",
    priority: "critical", kind: "branch", tracks: ["product"], prereqs: ["EMB","CTX"],
    desc: "Chunking strategy, retrieval, reranking, citation and the failure modes: missing context, distractors, and answers that quietly ignore the retrieved passages.",
    res:  "Coursera, Retrieval Augmented Generation (RAG), DeepLearning.AI, Zain Hasan (Coursera Plus), why: five modules covering keyword and semantic search, vector databases, chunking and reranking, generation from retrieved text, and evaluating and monitoring a system in production | Anthropic, 'Contextual Retrieval' (2024) (free), why: why a chunk cut loose from its document stops being findable, and the measured gains from adding context to each chunk, combining embeddings with BM25 and reranking | Barnett et al., 'Seven Failure Points When Engineering a Retrieval Augmented Generation System' (2024) (free arXiv), why: a named list of where these systems fail, from content that was never indexed to an answer that ignores the passage it was given | LlamaIndex documentation, 'Building Performant RAG Applications for Production' (free), why: separating the chunk that is matched from the chunk that is read, metadata filters and structured retrieval, as patterns to recognize in other people's code" },
  { id: "TOOLS", phase: "P4", row: 2, label: "Tool use & function calling",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: ["PROMPT"],
    desc: "Exposing functions to a model, argument validation, error recovery, idempotency, and deciding which actions a model may take unsupervised.",
    res:  "Claude Platform documentation, 'Tool use with Claude', 'How tool use works', 'Define tools' and 'Handle tool calls' (free), why: declaring a tool with a JSON schema, the loop in which the model requests a call and your code returns the result, parallel calls, and returning an error the model can recover from | OpenAI API documentation, 'Function calling' (free), why: the same loop in a second provider, with strict schemas and control over whether and which tool is called, so the mechanism is learned and not one vendor's syntax | Anthropic, 'Writing effective tools for AI agents' (2025) (free), why: choosing which tools to offer, naming and describing them, returning results that fit a context window, and evaluating a tool set | Stripe, 'Designing robust and predictable APIs with idempotency' (free), why: idempotency keys and safe retries, which is the defence when a model repeats a call that charges or sends" },
  { id: "RAGADV", phase: "P4", row: 3, label: "Advanced retrieval",
    priority: "desirable", kind: "branch", tracks: ["product"],
    prereqs: ["RAG"],
    desc: "Query rewriting, multi-hop and graph retrieval, metadata filtering, freshness and permission-aware retrieval so a user never sees a document they should not.",
    res:  "Gao et al., 'Retrieval-Augmented Generation for Large Language Models: A Survey' (2024), sections II-B 'Advanced RAG', III-C 'Query Optimization', IV-A 'Context Curation' and V 'Augmentation process in RAG' (free arXiv), why: query expansion, rewriting and routing, reranking and compression of what was retrieved, and iterative, recursive and adaptive retrieval for questions one lookup cannot answer | Trivedi et al., 'Interleaving Retrieval with Chain-of-Thought Reasoning for Knowledge-Intensive Multi-Step Questions' (2022) (free arXiv), why: multi-hop retrieval, in which each reasoning step produces the next query, and the evidence that one-shot retrieval fails on such questions | Supabase documentation, 'RAG with Permissions' (free), why: enforcing per-user access with row-level security inside the vector query itself, so a restricted document is never a candidate | Ragas documentation, the metric pages 'Context Precision', 'Context Recall' and 'Faithfulness' (free), why: the measurements that say whether a retrieval technique earned its added latency, separately from answer quality" },
  { id: "MULTI", phase: "P4", row: 4, label: "Multimodal applications",
    priority: "desirable", kind: "branch", tracks: ["product","agents"],
    prereqs: ["LLM"],
    desc: "Documents, images and audio as model input: OCR-free document understanding, screenshots, and the extra evaluation burden multimodal output brings.",
    res:  "Claude Platform documentation, 'Vision' and 'PDF support' (free), why: how image resolution converts to tokens and cost, the size and count limits, the stated limitations, and how a PDF page reaches the model as both text and image | Gemini API documentation, 'Audio understanding' (free), why: audio as model input in a second provider: how a clip is counted in tokens, the length limits, and what transcription with timestamps can and cannot be trusted for | Faysse et al., 'ColPali: Efficient Document Retrieval with Vision Language Models' (2024) (free arXiv), why: the OCR-free approach, where a page image is embedded directly, the ViDoRe benchmark built to test it, and where text-extraction pipelines lose tables and figures" },
  { id: "MCP", phase: "P4", row: 5, label: "MCP & tool protocols",
    priority: "desirable", kind: "branch", tracks: ["agents","platform"],
    prereqs: ["TOOLS"],
    desc: "Model Context Protocol servers and clients, capability discovery, transport, and the authorisation model for exposing internal systems to an agent.",
    res:  "Model Context Protocol documentation, 'Architecture overview' (free), why: hosts, clients and servers, the tool, resource and prompt primitives, discovery, and the two transports, with a worked message exchange | Model Context Protocol specification, revision 2026-07-28, the pages 'Tools' and 'Authorization' and the transports 'Overview' (free), why: exactly what a tool declares and returns, how a remote server establishes whose authority a call carries, and what stdio and Streamable HTTP each require | Model Context Protocol documentation, 'Security Best Practices' (free), why: the confused-deputy problem, token passthrough, a compromised local server and scope minimization, each with its mitigation | MCP reference servers, the 'Filesystem' and 'Git' servers (free), why: how a real server scopes its access, words its tool descriptions and shapes its errors, which the specification leaves open" },
  { id: "JUDGE", phase: "P4", row: 6, label: "LLM judges & human review",
    priority: "critical", kind: "branch", tracks: ["quality"],
    prereqs: ["EVAL"],
    desc: "The evaluation specialist's depth beyond the spine course: calibrating LLM judges against human labels, their known biases (position, verbosity, self-preference), annotation guidelines, inter-rater agreement and review queues.",
    res:  "Hamel Husain, 'Using LLM-as-a-Judge For Evaluation: A Complete Guide' (free), why: building a judge from a domain expert's pass or fail decisions and written critiques, measuring its agreement with that expert, and iterating until it is close enough to trust | Zheng et al., 'Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena' (2023) (free arXiv), why: the measured position, verbosity and self-enhancement biases of model judges, and how far their agreement with humans actually goes | Shankar et al., 'Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences' (2024) (free arXiv), why: criteria drift, the finding that people only discover their grading criteria while grading, which is why a rubric cannot be written once in advance | Maven, AI Evals For Engineers & PMs, Hamel Husain and Shreya Shankar (paid, ~$4,500), why: the same method as a live eight-week cohort with feedback on your own system" },

  // ─── P5 ─ Agents, tuning & serving ────────────────────────────────────
  { id: "OBS", phase: "P5", row: 0, label: "LLM observability & tracing",
    priority: "critical", kind: "spine", tracks: ["all"], prereqs: ["EVAL","DOC"],
    desc: "Tracing a request through prompts, retrievals and tool calls, capturing inputs and outputs for replay, and turning production traffic into an evaluation set.",
    res:  "OpenTelemetry documentation, 'Traces' (free), why: spans, trace context and its propagation, attributes and events, which is the vocabulary every tracing tool shares | OpenTelemetry semantic conventions for generative AI, 'Semantic conventions for generative client AI spans' and 'Semantic Conventions for GenAI agent and framework spans' (free), why: the standard attribute names for the model, token usage, tool calls and agent steps, so instrumentation is not tied to one vendor | Langfuse documentation, 'Observability Data Model' and 'Scores via API/SDK' (free), why: how traces, observations and sessions nest for a multi-step LLM request, and how a score from a user, a reviewer or a judge is attached to one | Arize Phoenix documentation, 'Overview: Tracing' (free), why: the same model in a second open-source tool built directly on OpenTelemetry, which is the check that what you learned is the concept and not one product" },
  { id: "AGENT", phase: "P5", row: 1, label: "Multi-agent systems",
    priority: "critical", kind: "branch", tracks: ["agents"],
    prereqs: ["TOOLS","CTX"],
    desc: "Planning loops, state, handoffs between agents, termination conditions and budgets. Also when a single well-prompted call beats an agent, which is more often than the field admits.",
    res:  "Anthropic, 'Building effective agents' (2024) (free), why: the line between a workflow and an agent, the five workflow patterns (prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer), and an honest account of when not to build an agent | Anthropic, 'How we built our multi-agent research system' (2025) (free), why: a lead agent delegating to parallel sub-agents in production: what the brief to a sub-agent must contain, what the design costs in tokens, and how such a system is evaluated | Cognition, 'Don't Build Multi-Agents' (2025) (free), why: the counter-argument, that agents which do not share context make conflicting decisions, which is the failure to design against | LangGraph documentation, 'Graph API overview', 'Persistence' and 'Interrupts' (free), why: an agent written as an explicit state machine, checkpoints that let a failed run resume, and pausing for human approval" },
  { id: "SERVE", phase: "P5", row: 2, label: "LLM serving & inference",
    priority: "critical", kind: "branch", tracks: ["platform"],
    prereqs: ["LLM","DOC"],
    desc: "vLLM and SGLang, continuous batching, KV-cache management, quantized serving, streaming, and what happens to tail latency under real concurrency.",
    res:  "Kwon et al., 'Efficient Memory Management for Large Language Model Serving with PagedAttention' (SOSP 2023) (free arXiv), why: why the key-value cache dominates GPU memory, how allocating it in pages removes the waste, and how that raises the number of requests one GPU can batch | vLLM documentation, 'Optimization and Tuning' and 'Conserving Memory' (free), why: the settings that decide concurrency, preemption and memory use on a real deployment, and what each costs in latency | Zheng et al., 'SGLang: Efficient Execution of Structured Language Model Programs' (2023) (free arXiv), why: reusing the cache across requests that share a prompt prefix, and fast constrained decoding for structured output | AI Engineering, Chip Huyen, chapter 9 'Inference Optimization' (paid, ~$50), why: the latency and throughput metrics, quantization, batching and the model-level against service-level split, as one organized map of the subject" },
  { id: "FINE", phase: "P5", row: 3, label: "LLM fine-tuning",
    priority: "desirable", kind: "branch", tracks: ["product","quality"],
    prereqs: ["LLM"],
    desc: "LoRA and QLoRA, instruction tuning, preference tuning, and dataset construction. Reach for it after prompting, retrieval and evaluation have been exhausted, not before.",
    res:  "Hugging Face LLM Course, chapter 11 on supervised fine-tuning (free), why: its four sections cover chat templates, when supervised fine-tuning is the right tool, LoRA, and evaluating the tuned model, each with runnable code | Dettmers et al., 'QLoRA: Efficient Finetuning of Quantized LLMs' (2023) (free arXiv), why: low-rank adapters trained on top of a base model held in four bits, which is what puts this work on one ordinary GPU, with the evidence that quality survives | Hugging Face PEFT documentation, the conceptual guide 'LoRA' and the developer guide 'Quantization' (free), why: choosing rank and target modules, merging an adapter into the base weights, and loading a quantized model for training | Axolotl documentation, 'Dataset Formats' (free), why: the instruction, conversation and completion formats a training set must take, which is where most fine-tuning effort actually goes" },
  { id: "AIUX", phase: "P5", row: 4, label: "AI product design & UX",
    priority: "critical", kind: "branch", tracks: ["product"],
    prereqs: ["PROMPT","BACKEND","EVAL"],
    desc: "Deciding where a model belongs in a product and designing for output that is sometimes wrong: sources, undo, levels of autonomy, latency, calibrated trust and fallback states. Success is measured by whether users finish the task, not by engagement.",
    res:  "Google PAIR, People + AI Guidebook, chapters 'Mental Models', 'Explainability + Trust', 'Feedback + Control' and 'Errors + Graceful Failure' (free), why: setting expectations, calibrating trust and showing confidence, feedback and user control, and a path forward from each kind of error | Amershi et al., 'Guidelines for Human-AI Interaction' (CHI 2019) (free), why: eighteen guidelines grouped by moment of interaction, usable as a review checklist for a design | Feng, McDonald and Zhang, 'Levels of Autonomy for AI Agents' (2025) (free arXiv), why: autonomy as a design decision separate from capability, in five levels named by the user's role | Nielsen Norman Group, 'AI Chat Is Not (Always) the Answer' and 'Prompt Controls in GenAI Chatbots' (free), why: the questions to ask before a feature becomes a chatbot, and the controls that spare the user from composing a prompt" },

  // ─── P6 ─ Production & scale ──────────────────────────────────────────
  { id: "SYSDES", phase: "P6", row: 0, label: "Distributed systems",
    priority: "desirable", kind: "spine", tracks: ["all"], prereqs: ["BACKEND","DOC"],
    desc: "Queues, idempotency, retries and backoff, caching, partial failure and consistency. An LLM call is a slow, flaky, expensive network dependency, and this is how those are handled.",
    res:  "Designing Data-Intensive Applications, Kleppmann, the material on transactions, the trouble with distributed systems, and stream processing (paid, ~$60), why: what can go wrong between two machines (lost messages, unbounded delay, a timeout that may have succeeded), what a transaction does and does not promise, and queues and logs as the way slow work is decoupled | Amazon Builders' Library, 'Timeouts, retries, and backoff with jitter', 'Making retries safe with idempotent APIs', 'Using load shedding to avoid overload' and 'Avoiding insurmountable queue backlogs' (free), why: choosing a timeout, why naive retries amplify an outage, idempotency tokens, rejecting work early under overload, and what a queue does during recovery" },
  { id: "CLOUD", phase: "P6", row: 1, label: "Cloud ML platforms",
    priority: "desirable", kind: "branch", tracks: ["platform"],
    prereqs: ["DOC","SYSDES"],
    desc: "Managed inference, GPU capacity and quotas, private networking, and the compliance posture of sending data to a model provider.",
    res:  "Amazon Bedrock User Guide, 'Data protection', 'Quotas for Amazon Bedrock' and the pages on interface VPC endpoints (AWS PrivateLink), cross-Region inference and Provisioned Throughput (free), why: what the provider does with your prompts, how a request stays off the public internet, which quotas cap you, when a request may be served from another region, and reserved against on-demand capacity | AWS IAM User Guide, 'Security best practices in IAM' (free), why: least privilege, roles with temporary credentials in place of long-lived keys, and how to find permissions a service does not use | Amazon SageMaker AI Developer Guide, 'Deploy models for inference' and 'Scale an endpoint to zero instances' (free), why: the real-time, serverless, asynchronous and batch options for a model you host yourself, and what an idle endpoint costs | OpenAI API documentation, 'Data controls in the OpenAI platform' (free), why: what a direct model API retains, for how long, and the zero-retention and residency options, as the comparison point for going through a cloud" },
  { id: "K8S", phase: "P6", row: 2, label: "Kubernetes for ML",
    priority: "desirable", kind: "branch", tracks: ["platform"],
    prereqs: ["DOC","CLOUD"],
    desc: "Orchestration for inference workloads, autoscaling on queue depth rather than CPU, GPU scheduling and rollout strategy.",
    res:  "Kubernetes documentation, the concept pages 'Pods', 'Deployments', 'Service', 'Controllers', 'Resource Management for Pods and Containers', 'Liveness, Readiness, and Startup Probes' and 'Horizontal Pod Autoscaling', plus the task 'Schedule GPUs' (free), why: the objects an inference service is made of, the reconciliation loop behind them, requests and limits, probes that gate traffic, autoscaling signals, and how a GPU is requested | KServe documentation, 'Control Plane', 'Autoscaling with KEDA' and 'Canary Rollout Strategy' (free), why: the inference-service abstraction, scaling on request load and down to zero, and splitting traffic between two model versions | KEDA documentation, 'Scaling Deployments, StatefulSets & Custom Resources' (free), why: scaling on an external signal such as queue length in place of CPU, with the polling and cooldown settings that decide how a spike is absorbed" },
  { id: "COST", phase: "P6", row: 3, label: "Cost & latency engineering",
    priority: "desirable", kind: "branch", tracks: ["product","platform"],
    prereqs: ["CTX","OBS"],
    desc: "Token budgets, prompt caching, model routing and cascades, batching, and knowing the unit economics of a feature before it ships.",
    res:  "Claude Platform documentation, 'Pricing' and 'Batch processing' (free), why: one provider's whole cost model on two pages: input and output prices by model, the cache write and read multipliers, and the discount for work that can wait | OpenAI API documentation, 'Latency optimization' (free), why: the short list of principles that cut latency, among them generating fewer tokens, sending fewer, making fewer requests, parallelizing, and not using a model where code will do | Chen, Zaharia and Zou, 'FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance' (2023) (free arXiv), why: the model cascade, a cheap model first and a stronger one only when a scorer rejects the answer, with measured savings" },
  { id: "DATAFB", phase: "P6", row: 4, label: "Feedback loops & data flywheel",
    priority: "desirable", kind: "branch", tracks: ["product","quality"],
    prereqs: ["EVAL","OBS"],
    desc: "Capturing thumbs, corrections and abandonment, curating them into evaluation and tuning sets, and closing the loop so the system improves from use.",
    res:  "AI Engineering, Chip Huyen, the 'User Feedback' section of chapter 10 'AI Engineering Architecture and User Feedback' and the 'Data Curation' section of chapter 8 'Dataset Engineering' (paid, ~$50), why: explicit and implicit feedback signals, when and how to ask for them, the biases in what users give you, and turning raw captured data into a usable set | Hamel Husain, 'A Field Guide to Rapidly Improving AI Products' (free), why: error analysis as the routine that drives improvement, a simple purpose-built data viewer, and putting domain experts in the review loop | Argilla documentation, 'Distribute the annotation task' and 'Annotate datasets' (free), why: how a review queue is split among annotators with overlap and how a labelling task is laid out, as a concrete model of the tooling" },
  { id: "SAFE", phase: "P6", row: 5, label: "AI safety & governance",
    priority: "desirable", kind: "branch", tracks: ["quality"],
    prereqs: ["EVAL"],
    desc: "EU AI Act obligations, model and system cards, red-teaming, incident response, and the documentation a regulated deployment has to produce.",
    res:  "NIST AI Risk Management Framework 1.0 (NIST AI 100-1), section 5 'AI RMF Core', with its Generative AI Profile (NIST AI 600-1, 2024) (free), why: the four functions, govern, map, measure and manage, and what each asks a team to produce, then the profile's list of risks specific to generative systems | EU AI Act Explorer, the 'High-level summary' page, Article 6 with Annex III, and Articles 9 to 15 (free), why: the risk tiers, what makes a system high-risk, and the duties that follow (risk management, data governance, technical documentation, record-keeping, transparency, human oversight, accuracy and robustness) | Mitchell et al., 'Model Cards for Model Reporting' (2019) (free arXiv), why: the template behind every model and system card: intended use, out-of-scope use, evaluation broken down by condition, and limitations | See also the AI Security roadmap on this site, why: the red-teaming and incident-response depth this node only introduces" },
  { id: "DURABLE", phase: "P6", row: 6, label: "Durable agent execution",
    priority: "critical", kind: "branch", tracks: ["agents"],
    prereqs: ["AGENT","BACKEND"],
    desc: "How one agent's task survives a crash, a deploy or a wait of days: the run kept as data, checkpoints and replay, idempotent tool calls, compensation, durable human approval, and budgets that outlive a restart.",
    res:  "Temporal, 'Of course you can build dynamic AI agents with Temporal' (Egger and Androulakis, 2025) (free), why: the agent loop as a workflow whose model and tool calls are recorded activities, why only the orchestration code must be deterministic, and how replaying the history resumes a crashed run without asking the model again | Temporal documentation, 'Temporal Workflow Definition' and the design patterns 'Saga Pattern', 'Approval' and 'Long-Running Activity' (free), why: the deterministic constraints and versioning of runs in flight, compensations run in reverse order, a wait for a human decision with a deadline, and heartbeats for long tool calls | DBOS documentation, 'DBOS Architecture', sections 'How Workflow Recovery Works' and 'Upgrading Workflow Code' (free), why: the same mechanism in a second implementation that checkpoints step outputs in Postgres, to check you learned the concept and not one product | Brandur Leach, 'Implementing Stripe-like Idempotency Keys in Postgres' (2017) (free), why: a request with several external side effects cut into atomic phases with recovery points, so a retry continues instead of charging again" },
  { id: "ONLINEXP", phase: "P6", row: 7, label: "Online experiments",
    priority: "critical", kind: "branch", tracks: ["quality"],
    prereqs: ["EVAL","OBS","PROB"],
    desc: "Controlled experiments on live traffic for LLM features: randomization unit, evaluation criterion and guardrails, power, peeking, sample ratio mismatch and interference. Adds shadow traffic, canaries and holdouts, and what to do when an experiment is the wrong tool.",
    res:  "Trustworthy Online Controlled Experiments, Kohavi, Tang and Xu, chapters 3, 7, 14, 15, 17, 18, 21, 22 and 23 (paid, ~$45), why: the overall evaluation criterion and guardrails, the randomization unit, power and sample size, variance reduction, sample ratio mismatch, interference, novelty effects and holdouts; the platform chapters are not needed | Schultzberg and Ankargren, 'Choosing a Sequential Testing Framework: Comparisons and Discussions' (Spotify Engineering, 2023) (free), why: how repeated looks inflate false positives, and group sequential tests against always-valid inference as the fix | LaunchDarkly documentation, 'Shipping LLM changes safely with evaluation and Experimentation' (free), why: cost, latency and judged quality as guardrails for a prompt or model change, sizing a test when outputs vary, and a guarded rollout with automatic rollback; the product setup steps are not the point" },

  // ─── P7 ─ Architecture & capstone ─────────────────────────────────────
  { id: "AIARCH", phase: "P7", row: 0, label: "AI systems architecture",
    priority: "desirable", kind: "spine", tracks: ["all"], prereqs: ["SYSDES","EVAL"],
    desc: "Composing the whole thing: where the model boundary sits, what is deterministic, fallbacks when the model is wrong or unavailable, and writing the trade-offs down so others can argue with them.",
    res:  "AI Engineering, Chip Huyen, the 'AI Engineering Architecture' section of chapter 10 'AI Engineering Architecture and User Feedback' (paid, ~$50), why: an application built up one component at a time, context construction, guardrails, a router and gateway, caching, agentic patterns and monitoring, each added to answer a specific failure | Designing Machine Learning Systems, Chip Huyen, chapters 2 'Introduction to Machine Learning Systems Design', 8 'Data Distribution Shifts and Monitoring' and 9 'Continual Learning and Test in Production' (paid, ~$50), why: turning business requirements into system requirements, why behaviour drifts after launch, and testing a change on live traffic | Michael Nygard, 'Documenting Architecture Decisions' (2011) (free), why: the architecture decision record, with its context, decision, status and consequences, which is the format this node's project is written in" },
  { id: "DOMAIN", phase: "P7", row: 1, label: "Domain vertical",
    priority: "desirable", kind: "spine", tracks: ["all"], prereqs: ["EVAL"],
    desc: "Real depth in one industry: its vocabulary, its documents, its regulations and what counts as a correct answer there. The part a general-purpose model cannot supply and a remote generalist cannot copy.",
    res:  "No course. Work in the domain, read its regulations, and build the evaluation set with someone who does the job" },
  { id: "LEAD", phase: "P7", row: 2, label: "Technical leadership",
    priority: "desirable", kind: "spine", tracks: ["all"], prereqs: ["AIARCH"],
    desc: "Setting technical direction, writing that changes decisions, mentoring, and saying no to an AI feature that should be a database query.",
    res:  "Staff Engineer, Will Larson, the web guides 'Staff archetypes', 'What do Staff engineers actually do?', 'Work on what matters' and 'Writing engineering strategy' (free; paid, ~$25 print), why: the shapes the senior individual-contributor role takes, where its time actually goes, how to choose problems, and writing as the instrument that scales influence | Malte Ubl, 'Design Docs at Google' (free), why: what a design document contains, context, goals and non-goals, the design, and the alternatives considered, and when writing one is worth it" },
  { id: "CAPPROD", phase: "P7", row: 3, label: "Capstone: AI product",
    priority: "critical", kind: "branch", tracks: ["product"],
    prereqs: ["RAG","GUARD","TOOLS","OBS","AIUX"],
    desc: "One retrieval-backed feature real users can try: sources shown, a correction flow, an evaluation gate in CI, measured cost and latency, and a reported rate of user success beside the offline scores. The proof for the AI product & retrieval specialization.",
    res:  "No course. Ship the feature to real users and publish the evaluation harness and the user-success rate" },
  { id: "CAPAGENT", phase: "P7", row: 4, label: "Capstone: Agentic system",
    priority: "critical", kind: "branch", tracks: ["agents"],
    prereqs: ["AGENT","GUARD","OBS","DURABLE"],
    desc: "One agent that completes a multi-step task with real tools, survives a crash without repeating a side effect, stops within budget, asks for approval before an irreversible action, and is scored on task success over many trials. The proof for the Agentic systems specialization.",
    res:  "No course. Ship the agent and publish its success rate over many trials with the crash, budget and approval tests" },
  { id: "CAPLLMPLAT", phase: "P7", row: 5, label: "Capstone: LLM platform",
    priority: "critical", kind: "branch", tracks: ["platform"],
    prereqs: ["SERVE","OBS","TOOLS"],
    desc: "A small internal platform: an open model behind one gateway with a fallback to a hosted model, per-team keys and quotas, tracing, and a published load test with latency percentiles and cost per million tokens. The proof for the LLM platform & serving specialization.",
    res:  "No course. Build the platform and publish the load test, the failover demonstration and the cost comparison" },
  { id: "CAPQUAL", phase: "P7", row: 6, label: "Capstone: Evaluation & trust program",
    priority: "critical", kind: "branch", tracks: ["quality"],
    prereqs: ["JUDGE","GUARD","OBS","ONLINEXP"],
    desc: "The evaluation program for one existing LLM system: a labelled set, a judge calibrated against people with its agreement reported, a regression gate, a red-team round, and one online experiment or staged rollout analysed honestly. The proof for the Evaluation & trust specialization.",
    res:  "No course. Build the evaluation program for an existing system and publish the labels, the rubric, the judge agreement and the experiment analysis" },
  { id: "VLM", phase: "P7", row: 7, label: "Vision-language models",
    priority: "frontier", kind: "branch", tracks: ["product"],
    prereqs: ["MULTI"],
    desc: "Screen understanding, computer use and document agents. Fast-moving and brittle, which is why it is rated frontier rather than critical.",
    res:  "Claude Platform documentation, 'Computer use tool' (free), why: the loop of screenshot, action and new screenshot, the actions available, the stated limitations, and the sandboxing and confirmation guidance, which is the part that decides whether this is deployable | Xie et al., 'OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments' (2024) (free arXiv), why: how computer use is measured, with real applications and checks on the final machine state, and the catalogue of ways agents fail on screens | Liu et al., 'Visual Instruction Tuning' (2023) (free arXiv), why: the LLaVA design, a vision encoder joined to a language model by a learned projection, which is the architecture this node describes" },
  { id: "FRONTIER", phase: "P7", row: 8, label: "Reasoning & long-horizon agents",
    priority: "frontier", kind: "branch", tracks: ["agents"],
    prereqs: ["AGENT","EVAL"],
    desc: "Reasoning models, test-time compute, long-running agents and the evaluation problem they create: how to score a task that takes hours and has no single right answer.",
    res:  "Kwa et al., 'Measuring AI Ability to Complete Long Software Tasks' (METR, 2025) (free arXiv), why: the time-horizon metric, the length of task in human working time that a model completes half the time, its doubling roughly every seven months, and the stated limits of the measurement | Anthropic, 'Demystifying evals for AI agents' (free), why: tasks, trials, transcripts and outcomes, grading with code, a model or a person, and why the outcome is graded and not the route taken | Anthropic, 'Effective harnesses for long-running agents' (free), why: how work survives the end of a context window: progress kept in files, tests and version control so a fresh session can continue it | Claude Platform documentation, 'Thinking' and 'Effort' (free), why: how reasoning tokens appear, how they are billed, and the effort setting that decides how much a model thinks" },
  { id: "AGENTINFRA", phase: "P7", row: 9, label: "Agent infrastructure & sandboxes",
    priority: "frontier", kind: "branch", tracks: ["platform"],
    prereqs: ["SERVE","TOOLS"],
    desc: "The environment many agents run in: isolation boundaries for code and browser sessions, agent credentials kept out of the model's context, egress control, and scheduling of long, mostly idle sessions. A forecast: the primitives are sound, the products and standards are not settled.",
    res:  "Anthropic, 'How we contain Claude across products' (2026) (free), why: which isolation boundary each product uses and why, credentials kept out of the sandbox behind a proxy, egress allowlists as capability grants, the incidents behind the design, and the problems still open | Agache et al., 'Firecracker: Lightweight Virtualization for Serverless Applications' (NSDI 2020) (free), why: section 2 compares containers, language-level isolation and virtualization, and section 5 gives the boot time and memory cost that make a microVM per session affordable | IETF WIMSE Internet-Draft 'AI Identity Management System', sections 'Agents are workloads', 'Agent Credentials', 'Agent Credential Provisioning' and 'Agent Authorization' (free), why: an agent as a workload with its own identifier and short-lived credentials, and delegated authority through OAuth; a draft that will change, so take the model and not the wording | Kubernetes blog, 'Running Agents on Kubernetes with Agent Sandbox' (2026) (free), why: an agent session as a stateful, mostly idle singleton, and what follows for a scheduler: stable identity, scale to zero with resume, warm pools, and gVisor or Kata Containers as the runtime" },
  { id: "OVERSIGHT", phase: "P7", row: 10, label: "Agent oversight & AI control",
    priority: "frontier", kind: "branch", tracks: ["quality"],
    prereqs: ["JUDGE","GUARD"],
    desc: "Keeping an autonomous agent inside bounds when nobody can review each step: monitoring trajectories with a second model, the AI control framing for a model that may not be trustworthy, and why evaluation awareness and unfaithful reasoning weaken any test. A forecast, not yet a job market.",
    res:  "Greenblatt et al., 'AI Control: Improving Safety Despite Intentional Subversion' (2023, ICML 2024) (free arXiv), why: an untrusted capable model, a weaker trusted model and a small human audit budget, the protocols built from them (trusted monitoring, untrusted monitoring and collusion, deferring to the trusted model), and the red-team against blue-team evaluation of safety and usefulness | Anthropic, 'How we built Claude Code auto mode: a safer way to skip permissions' (2026) (free), why: one production action monitor: what the classifier is shown and what is withheld, its two stages, its false-positive and false-negative rates, and what happens after a block | Korbak et al., 'Chain of Thought Monitorability: A New and Fragile Opportunity for AI Safety' (2025) (free arXiv), why: when written reasoning can be monitored for intent, and how that property could be lost | Schoen et al., 'Stress Testing Deliberative Alignment for Anti-Scheming Training' (Apollo Research and OpenAI, 2025) (free arXiv), why: covert actions and sandbagging measured across many environments, and the evidence that awareness of being evaluated changes the result" },
];

export default {
  id: "applied-ai",
  name: "Applied AI / LLM engineering",
  srLabel: "Applied AI and LLM engineering curriculum grid",
  phases: PHASES,
  tracks: TRACKS,
  courses: COURSES,
};
