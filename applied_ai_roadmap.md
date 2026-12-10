# Applied AI / LLM Engineering Roadmap
## Building Products on Foundation Models

---

## Executive Summary

**Assumed starting point.** This roadmap assumes a STEM degree and somewhere between little professional experience and solid adjacent software experience, but no particular background in LLM application engineering. If you already work in part of this, tick those nodes off in the curriculum graph and start where the gaps are: clicking a node shows the dependency chain it rests on, so the graph doubles as a gap analysis rather than a fixed course order.

**This is the shortest hop from ordinary software engineering into AI work.** The work is building products on top of models somebody else trained: retrieval, tool use, agents, and the evaluation, cost and latency engineering that decides whether any of it survives contact with users. It is not model research and it is not training infrastructure. A competent backend engineer can be usefully productive here in months, which is the reason for both its appeal and its crowding.

**Evaluation is the discipline; everything else is plumbing around it.** That claim shapes this entire roadmap. Prompting, retrieval and agents are all straightforward to demonstrate and hard to make reliable, and the thing that separates a demo from a product is a measurement harness that catches a regression before a user does. Evaluation sits in the spine here rather than as a specialization, it arrives in Phase 3 so that every later phase is measured, and half the projects in the later phases produce numbers rather than features. An engineer who can prove a system got better is worth several who can make it look impressive.

**Its own path, not an Edge AI track.** This material was first written as a track inside the Edge AI curriculum, which meant it inherited that path's spine and told readers that C++, ONNX model export and CUDA were required. They are not. Measured against the Edge AI tracks it overlapped at most 0.25, where edge and robotics overlap 0.63, so the spine genuinely diverges. The spine here is Python, SQL, backend services, testing, LLM fundamentals, prompting, context engineering, evaluation, retrieval, tool use, tracing, distributed systems and architecture. RAG, multi-agent systems and fine-tuning are taught here, not in the Edge AI roadmap.

**Honest counterpoint, read this before committing.** This is the most crowded and fastest-churning path on this site. Framework fluency has a short half-life: the orchestration library everyone learned two years ago is not the one teams use now, and the same will be true again. Tutorials, bootcamps and job applicants are abundant at the shallow end. What is genuinely scarce, and what this roadmap is built around, is the ability to evaluate, to reason about a system rather than a prompt, and to own the cost and reliability of something in production. Treat every framework here as replaceable and every measurement habit as permanent.

**How the plan is paced.** Eight phases, Phase 0 to Phase 7. Each phase is a quarter, about three months of consistent part-time study, so one specialization followed end to end is eight phases, about two years. A specialization is the spine plus that specialization's branch courses, and every specialization takes 2 to 5 courses in every phase, so no quarter is idle and none is overloaded. Electives (English working fluency and AI-assisted dev workflows) run alongside and do not count toward that load.

**Four specializations.** Pick one as your plan and borrow single courses from a second rather than spreading across all of them:
- **AI product & retrieval**: the broad one. Retrieval in depth (hybrid search, multi-hop and permission-aware retrieval), multimodal input, agents, cost, and the user-facing craft of making a probabilistic feature feel dependable. Its retrieval half is the one most transferable to conventional search work.
- **Agentic systems**: tool protocols, planning loops, computer use, long-horizon agents and the security boundary around letting a model act. The newest, least settled and highest variance.
- **LLM platform & serving**: inference, batching, caching, routing, cost and the infrastructure other teams build on. Closest to conventional platform engineering.
- **Evaluation & trust**: judges, human review, regression gates, feedback loops and governance evidence. The smallest specialization by headcount, and the one regulated deployment cannot do without.

For a software engineer moving laterally, the highest-return combination is **AI product & retrieval plus Evaluation & trust**. The first gets you hired and the second is what keeps you valuable once the framework you were hired for is obsolete.

**Where the demand evidence points.** Every figure here comes from the sources registered in the roadmap standards (`market-sources.md`, checked on 2026-09-26) and carries its date, horizon and geography. Job titles are translated into the courses in this graph that serve them.

*Medium term (2 to 5 years):*
- **Tool use & function calling, Multi-agent systems, MCP & tool protocols, Reasoning & long-horizon agents** (Agentic systems): the [Stanford AI Index 2026](https://lightcast.io/resources/research/stanford-ai-index-2026) (US job postings 2024 to 2025, Lightcast data) finds the "Agentic AI" skill cluster up over 280% in one year (from 0.06% to 0.23% of postings), while chatbot-oriented skills declined. The [McKinsey Technology Trends Outlook 2026](https://www.mckinsey.com/~/media/mckinsey/business%20functions/mckinsey%20digital/our%20insights/the%20top%20trends%20in%20tech%202026/mckinsey%20technology%20trends%20outlook%202026.pdf) (Sep 2026, mainly English-speaking countries) counts agentic AI postings up roughly tenfold, "off a small base".
- **AI evaluation, LLM observability & tracing, LLM judges & human review** (Evaluation & trust): the [Stack Overflow Developer Survey 2025](https://survey.stackoverflow.co/2025/ai) finds 84% of developers using or planning to use AI tools and 46% actively distrusting their accuracy; the gap between adoption and trust is the evaluation job. McKinsey's [Agents, Robots, and Us](https://www.mckinsey.com/~/media/mckinsey/mckinsey%20global%20institute/our%20research/agents%20robots%20and%20us%20skill%20partnerships%20in%20the%20age%20of%20ai/agents-robots-and-us-skill-partnerships-in-the-age-of-ai.pdf) (Nov 2025, US) finds demand for AI fluency up nearly sevenfold in two years, with demand also rising for complementary skills such as quality assurance.
- **APIs & backend services, Distributed systems, AI systems architecture** (the spine): [BLS](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm) (2025 to 2035, released Aug 2026, US) projects software developers to grow 10.2% against 3.5% for all jobs, naming software for AI as a driver, while computer programmers decline 7%. [LinkedIn Jobs on the Rise 2026](https://www.linkedin.com/pulse/linkedin-jobs-rise-2026-25-fastest-growing-roles-us-linkedin-news-dlb1c) (US, job starts Jan 2023 to Jul 2025) ranks AI engineer as the fastest-growing title.
- **Geography:** in Germany, [Bitkom](https://www.bitkom.org/Presse/Presseinformation/IT-Fachkraeftemangel-in-den-letzten-drei-Jahren-halbiert) (Sep 2026) counts 79,000 unfilled IT positions, with AI the fourth most sought profile. In Chile, [ILIA 2025](https://www.cepal.org/en/pressreleases/latin-america-and-caribbean-accelerate-adoption-artificial-intelligence-though) (CENIA and ECLAC) reports a CENIA estimate that about half the workforce could speed up at least 30% of their tasks with generative AI, software developers among the most exposed (87% of tasks); that measures acceleration potential, not displacement.

*Counter-signals:* the entry level is narrowing. The [Stanford AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy) reports US employment of software developers aged 22 to 25 down nearly 20% from 2024, and a [WEF and PwC paper](https://reports.weforum.org/docs/WEF_Artificial_Intelligence_and_the_Future_of_Entry_Level_Work_2026.pdf) (Jun 2026) cites a 16% decline in entry-level jobs in AI-exposed US fields since late 2022, while noting the decline began before ChatGPT and that AI's role in it is contested. Bitkom's German shortage is about half its 2023 level.

*Long term (5 to 15 years):* scenario territory; no quantitative forecast reaches past 2035. In the most accelerated of the WEF's [Four Futures](https://www.weforum.org/stories/2026/01/here-are-four-ways-ais-impact-on-job-markets-might-take-shape/) (Jan 2026), new roles scale around people who orchestrate AI agents, and the [Anthropic Economic Index](https://www.anthropic.com/research/economic-index-june-2026-report) (Jun 2026) finds early-career workers reporting that AI can already handle the largest share of their work. Both point the way this roadmap is built: framework fluency depreciates, while evaluation, system design and accountability for a production system remain.

**Three priority levels** run throughout:
- `critical`: the non-negotiable spine for your chosen track.
- `desirable`: high-ROI competitive edge, but not blocking.
- `frontier`: long-horizon bets that are exciting and unproven.

**Resource tags:**
- **Best match**: the first resource for every node, and the same one the curriculum graph lists first. Start there.
- (Coursera Plus): included in a Coursera subscription, or available as a free audit
- (free): free
- (paid, ~$N): paid, cost noted and approximate, so verify before buying; plain (paid) where no figure is given

**Per-node sections:** every node lists `Prerequisites`, `Unlocks`, `Tracks`, `Resources`, a `Study approach` and a `Project`. The project is the proof of competence. In this field especially, a shipped system with a public evaluation harness outranks any certificate, because the harness is the part that is hard to fake.

**What `Study approach` and `why:` are for.** `Study approach` is the knowledge itself: the concepts a course rests on, why each one matters and what breaks without it, so you can say what the course is about before opening a single resource. It is not a reading order and not a checklist. Where a resource is a body of material rather than one finite unit, such as official documentation or a reference manual, a `why:` clause names the specific parts to take from it, and sometimes the parts to leave alone.

---

## PHASE 0: Foundations

### Python `critical`
**Prerequisites:** None, this is a starting node
**Unlocks:** APIs & backend services, Testing & code quality, AI-assisted dev workflows, Machine learning
**Tracks:** All specializations
**Resources:**
- **Best match:** [Coursera, *Python for Everybody*, University of Michigan, courses 1 to 3: "Programming for Everybody (Getting Started with Python)", "Python Data Structures" and "Using Python to Access Web Data"](https://www.coursera.org/specializations/python) (Coursera Plus), why: the core language, the built-in data structures, and HTTP, JSON and API calls made from Python; courses 4 and 5 (databases and the capstone) are covered better by later nodes, and a working programmer can skip this item entirely
- [Python documentation, HOWTO "A conceptual overview of asyncio"](https://docs.python.org/3/howto/a-conceptual-overview-of-asyncio.html) (free), why: the event loop, coroutines and tasks, and what `await` actually hands control back to; one page
- [mypy documentation, "Type hints cheat sheet"](https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html) (free), why: annotating functions, collections, optionals and generics so that a type checker can verify them; one page
- [Python Packaging User Guide, "Writing your pyproject.toml" and the tutorial "Packaging Python Projects"](https://packaging.python.org/en/latest/guides/writing-pyproject-toml/) (free), why: project metadata, declared dependencies, entry points and building an installable package; the remainder of that guide is reference

**Study approach:** This path lives in Python, and the bar is higher than scripting because LLM application code is mostly concurrent network calls waiting on a slow dependency. Three ideas carry the node beyond the core language. The first is the type system as a checked contract: annotations do nothing at runtime, so they matter only when a type checker runs over them, and once it does, a function signature becomes a statement the rest of the program can rely on. That is what makes structured model output workable later, since a schema is a typed class and a malformed response becomes a validation error instead of a parsing bug. The second is cooperative concurrency: `async` code runs on one thread in an event loop, a coroutine gives up control only at an `await`, and so a single blocking call anywhere stalls every request in the process, which is the commonest performance bug in this kind of service. The third is reproducible environments: a virtual environment isolates dependencies and a `pyproject.toml` declares them, so the program runs on a machine that is not yours. Metaclasses, descriptors and the C extension interface are safe to leave alone.

**Project:** Build a small typed CLI that calls a public API concurrently, handles rate limits and retries with backoff, and writes results to disk. Package it so `pipx install` works from your repository.

### Git & version control `critical`
**Prerequisites:** None, this is a starting node
**Unlocks:** Docker & CI/CD, Testing & code quality, AI-assisted dev workflows
**Tracks:** All specializations
**Resources:**
- **Best match:** [*Pro Git*, Chacon and Straub, chapters 1 "Getting Started", 2 "Git Basics" and 3 "Git Branching", plus sections 7.6 "Rewriting History" and 10.2 "Git Objects"](https://git-scm.com/book/en/v2) (free), why: the commit graph, what the index is, merge against rebase, when rewriting history is safe, and the object model that explains all of it; the server, hosting and customization chapters are not needed
- [GitHub Skills, the exercises "Introduction to GitHub", "Review pull requests", "Resolve merge conflicts" and "Hello GitHub Actions"](https://learn.github.com/skills) (free), why: branching, pull requests, review, conflict resolution and a first workflow, practised in a real repository; about an hour each

**Study approach:** What makes Git tractable is its data model: a commit is an immutable snapshot plus pointers to its parents, a branch is only a movable label on one commit, and the index is a deliberate staging area between your files and your history. Hold that and the rest follows, including why merge and rebase are not rival rituals but two different outcomes, one recording that two lines of work joined and the other rewriting yours on top of someone else's. Understand that rewriting history others have pulled is the one genuinely destructive operation. Nothing exotic is needed here, but every later node assumes work arrives in reviewable increments rather than one heroic push, and that review is where a prompt change or an evaluation threshold gets questioned before it ships.

**Project:** Take an existing script, put it under version control with a meaningful commit history, open a pull request against yourself, and review it as if a stranger wrote it.

### Linux & CLI `critical`
**Prerequisites:** None, this is a starting node
**Unlocks:** Docker & CI/CD
**Tracks:** All specializations
**Resources:**
- **Best match:** [MIT, *The Missing Semester of Your CS Education*, 2026 edition, the lectures "Course Overview + Introduction to the Shell", "Command-line Environment", "Debugging and Profiling" and "Packaging and Shipping Code"](https://missing.csail.mit.edu/2026/) (free), why: the shell, streams and exit codes, environment variables, processes and signals, ssh, reading logs and inspecting a running program, and how code is packaged to run somewhere else; the other five lectures belong to other nodes on this path
- [Linux Journey, now hosted by LabEx, the modules "Permissions", "Processes", "Init" and "Logging"](https://labex.io/linuxjourney) (free), why: file ownership and modes, process states and signals, how systemd keeps a service alive, and where its logs go; the kernel, devices and boot modules are not the point

**Study approach:** The knowledge worth holding is that a running service is a process with an environment, open file descriptors and a bound port, because every deployment failure you will meet is one of those four being wrong. Understand environment variables as the normal way configuration and secrets reach a process, and why that makes a missing variable the most common cause of a container that exits immediately. Understand ports and binding, since a service listening on localhost inside a container is unreachable from outside it, which is the classic first-day confusion. Understand standard output and standard error as where logs actually go in a containerized world, and permissions as a property of files rather than of applications. Understand enough of ssh and process inspection to see what is running, what it has open and why it died. This is not systems administration: the goal is never to be blocked because something will not start.

**Project:** Deploy any small web service to a cheap VPS by hand, with systemd keeping it alive and logs going somewhere you can read them. Write down every command that worked.

### SQL & data access `critical`
**Prerequisites:** None, this is a starting node
**Unlocks:** Embeddings & semantic search
**Tracks:** All specializations
**Resources:**
- **Best match:** [ThoughtSpot SQL Tutorial, formerly the Mode Analytics tutorial, the Intermediate SQL lessons "SQL Aggregate Functions" and "SQL Joins" and the Advanced SQL lesson "SQL Window Functions"](https://www.thoughtspot.com/sql-tutorial) (free), why: aggregation, joins and their fan-out failure, and window functions, each run in a browser editor against real tables; a reader who already writes SELECT statements can skip the Basic SQL part
- [*Use The Index, Luke*, Markus Winand, the chapters "Anatomy of an Index", "The Where Clause" and "The Join Operation"](https://use-the-index-luke.com/sql/table-of-contents) (free), why: how a B-tree index is laid out, why it serves some predicates and not others, and how the join algorithms use it; the remaining chapters can wait until a query needs them
- [PostgreSQL manual, chapter 11 "Indexes", section 14.1 "Using EXPLAIN" and section 13.2 "Transaction Isolation"](https://www.postgresql.org/docs/current/indexes.html) (free), why: the index types and when each applies, reading a query plan with real timings, and what each isolation level lets a concurrent transaction see; the other chapters of that manual are reference

**Study approach:** Most retrieval systems are a database problem wearing an AI hat, and most latency problems are a missing index. Understand joins and their characteristic failure first, since a many-to-many join that silently multiplies rows is the commonest quiet data bug there is, and knowing exactly what one row represents is the habit that prevents it. Understand indexing properly rather than as a performance trick: an index is an ordered structure that lets the engine avoid reading everything, which is why it helps some predicates and not others, and why adding one costs write throughput. Understand how to read a query plan, because it tells you what the engine decided to do rather than what you hoped it would. Understand transactions and isolation at the level of knowing what another request can see halfway through yours. The reason to invest here is that the same instinct transfers directly to vector search: an approximate index also trades recall for latency, and you will be choosing those parameters later.

**Project:** Load a public dataset of at least a million rows into PostgreSQL, write five analytical queries, then make the slowest one ten times faster and explain the plan before and after.

### Probability & statistics `critical`
**Prerequisites:** None, this is a starting node
**Unlocks:** Machine learning
**Tracks:** All specializations
**Resources:**
- **Best match:** [*Think Stats*, 3rd edition, Allen Downey, chapters 8 "Estimation" and 9 "Hypothesis Testing"](https://allendowney.github.io/ThinkStats/) (free), why: sampling distributions, standard error, confidence intervals and testing by resampling, all in Python; chapters 1 to 6 are the preparation if distributions are unfamiliar, and the regression, time-series and survival chapters are not needed here
- [Evan Miller, "Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations" (2024)](https://arxiv.org/abs/2411.00640) (free arXiv), why: standard errors on an evaluation score, paired differences between two models on the same questions, and a power calculation for how large an evaluation set has to be, which is this node applied to this path
- [Coursera, *Statistics with Python*, University of Michigan, course 2 "Inferential Statistical Analysis with Python"](https://www.coursera.org/learn/inferential-statistical-analysis-python) (Coursera Plus), why: confidence intervals and hypothesis tests for proportions and means, including paired samples, with graded exercises; the first and third courses of that specialization are not needed

**Study approach:** This node exists to let you say whether an evaluation result means anything, and the central idea is sampling variation: a score measured on forty examples is an estimate with a width, so two models differing by three points may be indistinguishable. Understand the confidence interval as the honest expression of that width, and understand why it narrows with the square root of the sample size, which is what tells you how large an evaluation set has to be before it can detect the improvement you care about. Understand paired comparison, since evaluating two systems on the same items removes most of the noise and is nearly free. Understand multiple comparisons as the trap that follows: testing twenty prompt variants on one small set will produce a winner by chance, which is why a held-out confirmation matters. Understand that averages conceal, so a mean score over mixed categories can improve while the category you depend on degrades. This is not a mathematics track; it is the literacy that stops you shipping a regression because the eval set was too small.

**Project:** Take any pair of model configurations, run them on the same task, and write a short report stating the difference, the confidence interval, and how many examples would be needed to detect a five percent change.

### English working fluency `desirable`
**Prerequisites:** None, this is a starting node
**Tracks:** All specializations (elective)
**Resources:**
- **Best match:** [Google, *Technical Writing One*](https://developers.google.com/tech-writing/one) (free), why: short sentences, active voice, consistent terms and paragraphs that state their point first, taught for engineers; about two hours of self-study
- [British Council LearnEnglish, the "C1 writing" lesson set, with the "B2 writing" set as the step below it](https://learnenglish.britishcouncil.org/skills/writing/c1-writing) (free), why: reports, proposals and an email explaining an incident, each with a model text and exercises at the level this node targets; twelve lessons
- Practice: write every design note and README in English (free)

**Study approach:** What is being acquired here is not grammar but production under pressure: the ability to explain a design decision, in writing and out loud, in a second language, while someone waits. That is why output matters more than study, and why an hour of conversation or a published paragraph a week beats several hours of exercises. Understand that this field turns over faster than translations appear, so model documentation, provider changelogs and current research are English-first by necessity rather than by preference, and reading them natively is simply how the work is done. The vocabulary worth deliberate attention is the one this path runs on, the words for latency, cost, trade-off, root cause, hallucination, evaluation and risk, because those are what a design discussion is made of. Reading is the low bar; the return comes from writing, because technical influence in this field is exercised in writing and a public record of it is what makes a remote hire plausible.

**Project:** Publish three technical write-ups in English over twelve months. Any topic from this roadmap counts. The point is the output habit, not the audience.

---

## PHASE 1: Software core

### APIs & backend services `critical`
**Prerequisites:** Python
**Unlocks:** Distributed systems
**Tracks:** All specializations
**Resources:**
- **Best match:** [FastAPI documentation, the Tutorial pages "Response Model - Return Type", "Dependencies", "Security", "Background Tasks" and "Server-Sent Events (SSE)", plus "Concurrency and async / await"](https://fastapi.tiangolo.com/tutorial/) (free), why: typed request and response models, dependency injection, token authentication, work moved off the request path, and streaming a response as it is produced; the SQL database, templating and deployment pages are not the point
- [*Architecture Patterns with Python*, Percival and Gregory, chapters 2 "Repository Pattern" and 4 "Our First Use Case: Flask API and Service Layer"](https://www.cosmicpython.com/book/preface.html) (free), why: keeping HTTP handlers thin and the business logic independent of the web framework and the storage behind it; the event-driven second half is beyond this node
- [MDN, "Using server-sent events"](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) (free), why: the event-stream wire format, the browser client, and what happens on reconnection; one page

**Study approach:** An LLM feature is a backend service with an unusually slow, unreliable and expensive dependency, and the knowledge here is what a service owes its callers under those conditions. Understand the request lifecycle well enough to know where validation, authentication and business logic each belong, because a handler that mixes them cannot be tested without the network. Understand timeouts and cancellation as a pair: every outbound call needs a deadline, and when a user disconnects the work behind their request should stop, or you pay for tokens nobody will read. Understand why slow work leaves the request path, since a model call that takes forty seconds belongs in a background job or a queue with a status the client can poll, not in a held connection. Understand rate limiting as protection for both your budget and the provider's quota, applied per user and not only globally. And understand streaming as part of the product: a ten-second wait with no output reads as broken, while the same response delivered token by token over server-sent events reads as fast, which is why the event-stream format and what happens when a stream breaks halfway are worth knowing exactly. Server-rendered templates and ORM depth are safe to skip.

**Project:** Build an API that proxies a model provider with streaming responses, per-user rate limiting, request timeouts and a background job queue for anything slow. Load-test it and record what happens at the limit.

### Docker & CI/CD `critical`
**Prerequisites:** Linux & CLI, Git & version control
**Unlocks:** LLM observability & tracing, LLM serving & inference, Distributed systems, Cloud ML platforms, Kubernetes for ML
**Tracks:** All specializations
**Resources:**
- **Best match:** [Docker Learn, the paths "Get started with Docker containers" and "Build and share your own images"](https://docs.docker.com/learn/paths/get-started-with-docker-containers/) (free), why: what a container is, volumes and bind mounts, a multi-container application in Compose, writing a Dockerfile, how layers and the build cache work, and multi-stage builds; eight units of about twenty minutes each
- [GitHub Actions documentation, "Understanding GitHub Actions", "Dependency caching" and "Using secrets in GitHub Actions"](https://docs.github.com/en/actions/get-started/understand-github-actions) (free), why: workflows, events, jobs and runners, caching so a pipeline stays fast, and passing an API key to a job without leaking it, which is what an evaluation job in CI needs; the workflow syntax reference is for lookup only

**Study approach:** A container is a process on the host kernel with its own view of the filesystem and network, not a small virtual machine, and that one fact explains why it starts instantly, why anything it needs from the host must be passed in explicitly, and why an image built on your laptop's architecture may not run on the deployment target. Understand an image as an ordered stack of immutable layers, since that is why the order of instructions decides build time and why a multi-stage build can leave the toolchain behind and ship only the artifact. Understand Compose as the way several services and their dependencies are described together, which is how an application plus its database and vector store become one reproducible local environment. Understand continuous integration as the claim that your build and your tests are reproducible on a machine that is not yours. The reason this node sits early is that evaluation later has to run in CI, and a pipeline is far easier to add before there is anything to migrate.

**Project:** Containerize the API from the previous node, add a Compose file that brings up the service and a database together, and wire a pipeline that builds the image and runs the test suite on every push.

### Testing & code quality `critical`
**Prerequisites:** Python, Git & version control
**Tracks:** All specializations
**Resources:**
- **Best match:** [pytest documentation, the how-to pages "How to use fixtures", "How to parametrize fixtures and test functions" and "How to monkeypatch/mock modules and environments"](https://docs.pytest.org/en/stable/how-to/fixtures.html) (free), why: fixtures and their scopes, one test body run over a table of cases, and replacing a model call with a fake; the plugin and configuration reference is not the point
- [*Architecture Patterns with Python*, Percival and Gregory, chapters 3 "A Brief Interlude: On Coupling and Abstractions" and 5 "TDD in High Gear and Low Gear"](https://www.cosmicpython.com/book/chapter_03_abstractions.html) (free), why: putting an abstraction in front of an awkward dependency so that it can be faked, and choosing what to test at the unit level against the service level

**Study approach:** The problem this node solves is testing a system whose central dependency is slow, costly and gives a different answer each time. The answer is structural, not clever: push the model call to the edge of the system behind one narrow interface, so that everything inside can be tested with a fake that returns recorded responses, quickly and offline. Understand a fixture as the way a test declares what it needs and receives it set up and torn down, and its scope as the control over how often that happens, since that is what keeps a suite fast. Understand parametrization as the way one test body covers a table of cases, which is the same shape an evaluation set takes later. Understand the difference between replacing a dependency you own with a fake and patching someone else's library in place, because the second couples tests to implementation details and breaks on every upgrade. Keep the tests that touch the real provider in a separate, deliberately run suite, because they cost money and fail for reasons that are not yours. Engineers who skip this node write evaluation harnesses that cannot run offline and therefore do not run at all. Coverage percentages and mocking frameworks in depth can be left alone.

**Project:** Refactor the API so every model call goes through one interface, then write a test suite that runs fully offline against recorded responses, plus a small separate suite that hits the real provider and is not part of the default run.

### AI-assisted dev workflows `desirable`
**Prerequisites:** Python, Git & version control
**Tracks:** All specializations (elective)
**Resources:**
- **Best match:** [Claude Code documentation, "Best practices for Claude Code"](https://code.claude.com/docs/en/best-practices) (free), why: giving the assistant a way to verify its own work, exploring and planning before it edits, and managing what is in its context; one page
- [Claude Code documentation, "How Claude remembers your project", "Automate actions with hooks" and "Configure permissions"](https://code.claude.com/docs/en/memory) (free), why: project memory files, hooks as deterministic checks, and permission rules, the three mechanisms that make an assistant repo-aware and safe on real code; the same ideas exist under other names in other coding agents
- [Model Context Protocol documentation, "Architecture overview"](https://modelcontextprotocol.io/docs/learn/architecture) (free), why: hosts, clients and servers, and the tool, resource and prompt primitives, so you see how an assistant is given access to a system it was not trained on; the specification itself belongs to the later MCP node

**Study approach:** The knowledge here is about context rather than about prompts. A coding assistant knows only what it has been shown, so its failures are almost always missing or misleading context: a convention it never saw, a constraint nobody stated, a file it did not read. Understand that a project memory file, a reusable skill or command and a hook are three ways of making the right context arrive automatically instead of being retyped, and understand a hook as a deterministic check the model cannot talk its way past, which is what makes the arrangement safe on real code. Understand the characteristic failure mode precisely: a confident, plausible, wrong change, including an imported package that does not exist, which is why reviewing the diff is the actual skill and why you never merge generated code you would not accept from a junior engineer. Treat this as a multiplier on everything else in the roadmap rather than as a topic, and keep it distinct from building agent systems, which is a later node.

**Project:** Use a coding agent to build one non-trivial feature end to end, then write a short honest retrospective: what it did well, what you had to correct, and which review habit caught the worst mistake.

---

## PHASE 2: ML & LLM literacy

### Machine learning `critical`
**Prerequisites:** Python, Probability & statistics
**Unlocks:** Neural network literacy, AI evaluation
**Tracks:** All specializations
**Resources:**
- **Best match:** [Coursera, *Machine Learning Specialization*, Andrew Ng, course 1 "Supervised Machine Learning: Regression and Classification" and week 3 of course 2, "Advice for applying machine learning"](https://www.coursera.org/specializations/machine-learning-introduction) (Coursera Plus), why: supervised learning, cost functions, overfitting and regularization, then evaluating a model, diagnosing bias and variance, and trading precision against recall; course 3 and the neural-network and decision-tree weeks of course 2 are not needed on this path
- *Hands-On Machine Learning*, Geron, chapters 1 to 4 (paid, ~$50), why: the machine learning landscape, one project carried from data to deployment, classification metrics (confusion matrix, precision, recall, ROC), and how models are trained; the same four chapters open both the TensorFlow third edition and the 2025 PyTorch edition, and nothing after them is needed here
- [scikit-learn user guide, section 1.16 "Probability calibration"](https://scikit-learn.org/stable/modules/calibration.html) (free), why: calibration curves and why an accurate model can still report confidences that mean nothing; one page

**Study approach:** This path consumes models rather than fitting them, so the knowledge you need is the vocabulary for judging one. Understand generalization as the whole point: a model is judged on data it has not seen, which is why a held-out split is not a formality and why a leaked feature or a test set that quietly overlaps the training set produces a brilliant model that fails in production. Understand overfitting as memorizing noise, and understand the bias and variance framing as the reason the gap between training and test performance exists at all. Understand the metrics as statements about what a mistake costs: accuracy is misleading the moment classes are imbalanced, precision and recall move in opposite directions as a threshold slides, and F1 is a compromise that hides which direction you chose. Understand calibration separately from accuracy, since a model that is right eighty percent of the time while reporting ninety-nine percent confidence is dangerous in a way its accuracy does not show. The framing material matters far more here than the algorithms.

**Project:** Train a simple classifier on a public dataset, then deliberately overfit it and show the gap between training and held-out performance. Write one paragraph on which metric you would report to a product owner and why.

### Neural network literacy `critical`
**Prerequisites:** Machine learning
**Unlocks:** LLM fundamentals
**Tracks:** All specializations
**Resources:**
- **Best match:** [Andrej Karpathy, "Let's build GPT: from scratch, in code, spelled out"](https://www.youtube.com/watch?v=kCc8FmEb1nY) (free), why: self-attention, the transformer block and next-token training, built line by line in about two hours
- [3Blue1Brown, *Neural networks*: "But what is a Neural Network?", "Gradient descent, how neural networks learn", "Backpropagation, intuitively", "Transformers, the tech behind LLMs" and "Attention in transformers, step-by-step"](https://www.3blue1brown.com/topics/neural-networks) (free), why: what a layer computes, how gradients fit a network, embeddings as positions in a space, and attention as queries matched against keys, all as pictures; the backpropagation calculus video is optional
- [Jay Alammar, "The Illustrated Transformer"](https://jalammar.github.io/illustrated-transformer/) (free), why: queries, keys and values, multiple heads and positional encoding, drawn step by step; it shows the original encoder-decoder design, of which current chat models keep only the decoder
- [Andrej Karpathy, "Let's build the GPT Tokenizer"](https://www.youtube.com/watch?v=zduSFxRajkE) (free), why: byte-pair encoding, and why token counts, odd spelling behaviour and per-language cost all follow from it

**Study approach:** This node is deliberately not a training course: the goal is that a model card becomes readable and the behaviour of a deployed model becomes predictable. Understand an embedding as a learned position in a space where distance means similarity, because that single idea underpins retrieval, clustering and the way text and images are compared later. Understand attention as learned retrieval, each position forming a query and comparing it against every other position's key to decide what to pull in, and understand that this comparison is quadratic in sequence length, which is why long contexts are slow and memory-hungry to serve and why a context limit exists at all. Understand tokenization, since it explains why a model counts characters badly, why some languages cost far more per word and why a context limit is measured in tokens. Understand the next-token objective as the source of the model's characteristic behaviours, including repetition under low-temperature sampling and fluent invention when it has no grounding. Understand backpropagation at the level of knowing that the model is fitted by following gradients, which is enough to reason about what fine-tuning can and cannot change.

**Project:** Implement a small transformer from scratch following Karpathy's video, train it on any small text corpus, and write a page explaining what attention is actually computing, in your own words, without equations.

### LLM fundamentals `critical`
**Prerequisites:** Neural network literacy
**Unlocks:** Prompting & structured output, AI evaluation, Embeddings & semantic search, Multimodal applications, LLM serving & inference, LLM fine-tuning
**Tracks:** All specializations
**Resources:**
- **Best match:** [Andrej Karpathy, "Deep Dive into LLMs like ChatGPT"](https://www.youtube.com/watch?v=7xTGNNLPyMI) (free), why: tokenization, pretraining and post-training, how inference samples a token at a time, why hallucination and a knowledge cutoff follow from the objective, and what tools and reasoning models change; about three and a half hours
- [Chip Huyen, "Generation configurations: temperature, top-k, top-p, and test time compute"](https://huyenchip.com/2024/01/16/sampling.html) (free), why: how logits become probabilities, what each sampling parameter does to them, and why the same prompt returns different answers; one article
- [Claude Platform documentation, "Context windows" and "Models overview"](https://platform.claude.com/docs/en/build-with-claude/context-windows) (free), why: what counts against the window, and one model family laid out by context limit, output limit, price and speed; the API reference is not the point
- [OpenAI API documentation, "Models" and "Pricing"](https://developers.openai.com/api/docs/models) (free), why: the same table for a competing family, because the places where the two disagree are the design constraints

**Study approach:** The knowledge here is the operating characteristics of the thing you are building on. Understand tokenization concretely, since it sets the context limit, the price and the latency of every call, and it explains why the same text costs differently in different languages. Understand the context window as a hard budget shared by the system prompt, the retrieved material, the conversation and the answer, which is why context engineering becomes a subject at all. Understand sampling: temperature and top-p control how much probability mass the model is allowed to wander into, which is why the same prompt returns different answers twice and why a deterministic-looking setting is still not a guarantee; several current reasoning models fix these parameters and expose a reasoning-effort control instead. Understand the model families as a spectrum of cost, latency and capability rather than a ranking, so the design question is which requests need the expensive model rather than which model is best. Understand that a model has no mechanism for knowing when it is wrong, so confident invention is a property of the objective rather than a defect to be patched. Compare two competing providers rather than learning one, because the points where their limits, prices and refusal behaviour disagree are exactly the design constraints you will be forced to work around, and know a model's token cost and latency profile before designing around it.

**Project:** Build a small benchmark harness that runs the same ten prompts against three models, logs tokens, latency and cost per call, and produces a comparison table. Keep it; it becomes the seed of your evaluation work in the next phase.

---

## PHASE 3: Prompting & evaluation

### Prompting & structured output `critical`
**Prerequisites:** LLM fundamentals
**Unlocks:** Context engineering, Guardrails & injection defense, Tool use & function calling
**Tracks:** All specializations
**Resources:**
- **Best match:** [Claude Platform documentation, "Prompting best practices", the sections "General principles" and "Output and formatting" plus "Chain complex prompts"](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) (free), why: clear and direct instructions, added context, examples, XML structure, roles, where to place long material, controlling the response format, and splitting a task into chained calls; the model-specific and migration sections are reference
- [OpenAI API documentation, "Structured model outputs"](https://developers.openai.com/api/docs/guides/structured-outputs) (free), why: how a JSON schema constrains decoding so the output always parses, which schema constructs are supported, and how a refusal is reported; one page
- [Pydantic AI documentation, "Output"](https://ai.pydantic.dev/output/) (free), why: declaring the output as a typed model, output validators, and sending a validation failure back to the model for another attempt, which is the pattern worth copying even without the library; the streaming sections can wait

**Study approach:** Prompting is the cheapest lever in the stack and the first to exhaust before reaching for retrieval or tuning, and the knowledge is about what a prompt actually does. Understand that a prompt sets the conditional distribution the model samples from, which is why an explicit role, a stated success criterion and a worked example change the output more than polite instruction does, and why a demonstration teaches format far more reliably than a description of format. Understand task decomposition as the main structural tool: a model asked to do four things at once fails at the third, while four smaller calls are individually checkable and individually cheap to fix. Understand where instructions lose their force, namely in the middle of a long context, which is why placement matters. Then understand schema-constrained output as the shift that makes the rest engineering: when the output must satisfy a schema, a bad response becomes a validation error with a field name attached rather than a string you have to parse hopefully, and a validation failure is something you can retry or route. Insist on that from the first line rather than adding it after the parsing bugs appear.

**Project:** Take one messy real task, such as extracting structured fields from invoices or support emails, and build a prompt that returns schema-validated JSON. Track accuracy across at least three prompt revisions and record what each change bought.

### Context engineering `critical`
**Prerequisites:** Prompting & structured output
**Unlocks:** RAG & vector DBs, Multi-agent systems, Cost & latency engineering
**Tracks:** All specializations
**Resources:**
- **Best match:** [Anthropic, "Effective context engineering for AI agents" (2025)](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) (free), why: context as a finite attention budget, and the working techniques for spending it: retrieval just in time, compaction, structured notes outside the window, and sub-agents with their own windows; one article
- [Claude Platform documentation, "Prompt caching"](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) (free), why: the prefix order of tools, system and messages, what invalidates a cached prefix, how long an entry lives, and how writes and reads are priced; the sections "How prompt caching works", "Pricing" and "What invalidates the cache" carry it and the long examples are reference
- [Liu et al., "Lost in the Middle: How Language Models Use Long Contexts" (2023)](https://arxiv.org/abs/2307.03172) (free arXiv), why: the measured U-shaped curve, in which material at the start and end of a context is used and material in the middle is missed
- [Hong, Troynikov and Huber, "Context Rot: How Increasing Input Tokens Impacts LLM Performance" (Chroma, 2025)](https://www.trychroma.com/research/context-rot) (free), why: eighteen models degrading as input grows even on simple tasks, and distractors making it worse, which is the evidence for budgeting context instead of filling it

**Study approach:** Context engineering is deciding what occupies the window on each call, and it rests on one empirical fact: a model does not use a long context evenly. Recall is best at the start and the end and weakest in the middle, and accuracy degrades as input grows even on tasks that look trivial, so more context is not automatically better and an irrelevant passage is not neutral but a distractor. From that follows the idea of a budget: the system prompt, tool definitions, retrieved material, conversation history and the answer all compete for the same finite attention, and each needs a deliberate allowance. Understand the three ways history is kept within it, which are trimming, summarizing older turns (compaction) and moving state out of the window into notes or files that are fetched back on demand, and what each one loses. Understand prompt caching as the economic side of the same design: providers bill a repeated prefix at a fraction of the normal input price, but only when the prefix is identical, so stable content goes first and anything that changes per request goes last, and a timestamp at the top of a system prompt quietly disables the largest cost lever available. Without this node a feature works in a demo and degrades in the third hour of a real session.

**Project:** Take a conversational feature and give it memory that survives a long session within a fixed token budget: summarize older turns, cache the stable prefix, and measure the cost per turn before and after.

### AI evaluation `critical`
**Prerequisites:** LLM fundamentals, Machine learning
**Unlocks:** LLM observability & tracing, LLM judges & human review, Feedback loops & data flywheel, AI safety & governance, Reasoning & long-horizon agents, AI systems architecture, Domain vertical, Capstone: Applied AI
**Tracks:** All specializations
**Resources:**
- **Best match:** *AI Engineering*, Chip Huyen, chapters 3 "Evaluation Methodology" and 4 "Evaluate AI Systems" (paid, ~$50), why: exact and subjective evaluation, AI as a judge and its limits, choosing evaluation criteria, and designing an evaluation pipeline for an application; the language-modelling metrics section of chapter 3 can be passed over
- [Hamel Husain, "Your AI Product Needs Evals"](https://hamel.dev/blog/posts/evals/) (free), why: the three levels of evaluation (assertions run on every change, human and model review, and A/B tests) and the habit of looking at real outputs before choosing a metric; one article
- [Claude Platform documentation, "Define success criteria and build evaluations"](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) (free), why: turning a goal into specific measurable criteria, and when to grade with code, with a person or with a model; one page

**Study approach:** This is the discipline; everything else is plumbing around it, which is why it sits in Phase 3, before retrieval and agents, and not at the end. The foundation is error analysis: reading real outputs, writing down what is wrong with each and grouping the failures, because a metric chosen before looking at data measures what was easy to count instead of what is broken. From that comes the evaluation set, a fixed collection of realistic inputs with a definition of success for each, and its quality bounds everything measured with it. Understand the ladder of graders and what each costs: a code assertion is cheap, exact and narrow; human review is the ground truth and does not scale; a model used as a judge scales but is itself a system with biases, towards length and towards its own outputs, so it has to be checked against human labels before it is trusted, which the Evaluation & trust specialization takes further in LLM judges & human review. Understand the regression gate, an evaluation run in continuous integration that fails a change when a score drops, as what turns measurement from a report into a control. Understand offline evaluation on a fixed set and online measurement on live traffic as answers to different questions. Public leaderboard benchmarks say little about your task and can largely be ignored. The habit that separates this path from prompt-tinkering: no change ships without a number attached.

**Project:** Build an evaluation suite for the extraction prompt from Prompting & structured output (or any system you already have), wire it into CI so a pull request fails on regression, and then deliberately introduce a regression to prove the gate works. Publish the harness, and keep extending it through every later phase.

### Guardrails & injection defense `critical`
**Prerequisites:** Prompting & structured output
**Tracks:** AI product & retrieval / Agentic systems / Evaluation & trust
**Resources:**
- **Best match:** [OWASP Top 10 for LLM Applications 2025, the entries LLM01 "Prompt Injection", LLM02 "Sensitive Information Disclosure", LLM05 "Improper Output Handling" and LLM06 "Excessive Agency"](https://genai.owasp.org/llm-top-10/) (free), why: direct and indirect injection, leakage, model output treated as trusted input, and a model holding more permission than its task needs, each with attack scenarios and mitigations; the other six entries belong to the AI Security roadmap
- [Simon Willison, "The lethal trifecta for AI agents: private data, untrusted content, and external communication" (2025)](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) (free), why: the three capabilities that together make data theft by injection possible, and why removing one of them is the only dependable defence; one article
- [Claude Platform documentation, "Mitigate jailbreaks and prompt injections"](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) (free), why: the text-side mitigations a provider recommends, screening inputs and tool outputs, keeping untrusted content in tool results and limiting access, so you know what they cover and what remains yours; one page
- See also the AI Security roadmap on this site, why: the adversarial depth this node only introduces

**Study approach:** The core insight is that a language model has no architectural separation between instructions and data: everything arrives as one sequence of tokens, so any text that reaches the context can act as an instruction. Understand why that makes prompt injection a design problem rather than a filtering problem, and why no amount of asking the model to ignore later instructions is a control. Understand indirect injection as the dangerous form, where the hostile text is not typed by your user but sits inside a web page, a PDF or a retrieved document that your system fetched on their behalf, which is why a file uploaded in good faith by one user can carry an attack written by someone else. Understand that the real defence is on the privilege side rather than the text side: a model that cannot reach a destructive tool cannot be talked into using one, so tool scopes, read-only credentials and a confirmation step on consequential actions are what actually bound the damage. Understand output handling as the second half, since model output rendered into a page or passed to a shell is an injection path of the ordinary software kind. Treat filtering as useful and insufficient, and assume anything your system ingests may be hostile.

**Project:** Red-team your own feature. Plant an injection in content it will read, such as an uploaded document or an email, get it to take an action it should refuse, then fix it and write up both the attack and the mitigation. Repeat the exercise against your retrieval and agent work in the next two phases.

---

## PHASE 4: Retrieval & tools

### Embeddings & semantic search `critical`
**Prerequisites:** LLM fundamentals, SQL & data access
**Unlocks:** RAG & vector DBs
**Tracks:** All specializations
**Resources:**
- **Best match:** [Sentence Transformers documentation, "Semantic Search" and "Retrieve & Re-Rank"](https://sbert.net/examples/sentence_transformer/applications/semantic-search/README.html) (free), why: how a query and a corpus are embedded and compared, why symmetric and asymmetric search need different models, and a fast first-stage retriever followed by a slower, more accurate reranker; the training pages are not the point
- [pgvector README, the sections "Indexing", "HNSW", "IVFFlat", "Filtering" and "Hybrid Search"](https://github.com/pgvector/pgvector) (free), why: the two approximate index types, the build and query parameters that trade recall against latency, what a filter does to an approximate search, and combining vector with full-text scores; the installation and language sections are reference
- [Pinecone, "Hierarchical Navigable Small Worlds (HNSW)"](https://www.pinecone.io/learn/series/faiss/hnsw/) (free), why: how the layered graph is built and searched, and what its parameters do to recall, speed and memory; one article

**Study approach:** An embedding model maps text to a vector so that nearby vectors mean similar text, and semantic search is nearest-neighbour lookup in that space. Understand first that models are trained for particular pairings: a query of five words and a passage of three hundred are an asymmetric pair and need a model trained on such pairs, which is why a model that ranks well for sentence similarity can retrieve badly, and why public rankings such as MTEB are a shortlist to test on your own data, not an answer. Understand that exact nearest-neighbour search reads every vector, so real systems use an approximate index, and that the index is a dial, not a switch: HNSW builds a layered graph that is fast and accurate but memory-hungry and slow to build, IVF partitions the space into lists and probes a few, and in both the parameters trade recall against latency, so recall has to be measured and never assumed. Understand why pure vector search fails on exact terms, product codes, names and identifiers, which is what keyword scoring catches, and why hybrid search that fuses both rankings beats either alone on most real corpora. Understand a filter applied alongside an approximate index as a known source of silently missing results. Most teams never outgrow pgvector in the database they already run, and the ones that do know exactly why.

**Project:** Index a corpus of at least ten thousand documents, build both keyword and vector search over it, then a hybrid ranker. Write twenty realistic queries with known correct answers and report recall at 10 for all three.

### RAG & vector DBs `critical`
**Prerequisites:** Embeddings & semantic search, Context engineering
**Unlocks:** Advanced retrieval, Capstone: Applied AI
**Tracks:** All specializations
**Resources:**
- **Best match:** [Coursera, *Retrieval Augmented Generation (RAG)*, DeepLearning.AI, Zain Hasan](https://www.coursera.org/learn/retrieval-augmented-generation-rag) (Coursera Plus), why: five modules covering keyword and semantic search, vector databases, chunking and reranking, generation from retrieved text, and evaluating and monitoring a system in production; about 26 hours, and modules 2 and 5 are the two not to skip
- [Anthropic, "Contextual Retrieval" (2024)](https://www.anthropic.com/news/contextual-retrieval) (free), why: why a chunk cut loose from its document stops being findable, and the measured gains from adding context to each chunk, combining embeddings with BM25 and reranking; one article
- [Barnett et al., "Seven Failure Points When Engineering a Retrieval Augmented Generation System" (2024)](https://arxiv.org/abs/2401.05856) (free arXiv), why: a named list of where these systems fail, from content that was never indexed to an answer that ignores the passage it was given; a short paper
- [LlamaIndex documentation, "Building Performant RAG Applications for Production"](https://developers.llamaindex.ai/python/framework/optimizing/production_rag/) (free), why: separating the chunk that is matched from the chunk that is read, metadata filters and structured retrieval, as patterns to recognize in other people's code; adopting the framework is not the point

**Study approach:** Retrieval-augmented generation answers from documents fetched at request time instead of from the model's memory, and the knowledge is mostly about where it fails. Understand it as two systems in series, a retriever and a generator, with separate failure modes: the right passage was never retrieved, it was retrieved but ranked below the cut, it reached the model alongside distractors that won, or the model had it and answered from memory anyway. Because a bad answer has more than one possible cause, retrieval quality and answer quality must be measured as two numbers, or the system cannot be improved. Understand chunking as the decision that sets the ceiling: a chunk is the unit that is both matched and read, so a chunk cut loose from its document loses the context that made it findable, which is the problem contextual and parent-document techniques address. Understand reranking as a second, slower and more accurate pass over a wide first retrieval, which usually buys more than a better embedding model does. Understand citation as a mechanism and not decoration: each claim points at a retrieved passage, and faithfulness is whether the passage actually supports the claim, which can and should be checked. Framework fluency is the part that is safe to skip; the patterns outlive the libraries.

**Project:** Build a question-answering system over the corpus from the previous node with inline citations, then produce an evaluation set of fifty questions and report retrieval quality and answer quality as two separate numbers.

### Tool use & function calling `critical`
**Prerequisites:** Prompting & structured output
**Unlocks:** Multi-agent systems, MCP & tool protocols, Capstone: Applied AI
**Tracks:** All specializations
**Resources:**
- **Best match:** [Claude Platform documentation, "Tool use with Claude", "How tool use works", "Define tools" and "Handle tool calls"](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) (free), why: declaring a tool with a JSON schema, the loop in which the model requests a call and your code returns the result, parallel calls, and returning an error the model can recover from; the pages on individual built-in tools are reference
- [OpenAI API documentation, "Function calling"](https://developers.openai.com/api/docs/guides/function-calling) (free), why: the same loop in a second provider, with strict schemas and control over whether and which tool is called, so the mechanism is learned and not one vendor's syntax; one page
- [Anthropic, "Writing effective tools for AI agents" (2025)](https://www.anthropic.com/engineering/writing-tools-for-agents) (free), why: choosing which tools to offer, naming and describing them, returning results that fit a context window, and evaluating a tool set; one article
- [Stripe, "Designing robust and predictable APIs with idempotency"](https://stripe.com/blog/idempotency) (free), why: idempotency keys and safe retries, which is the defence when a model repeats a call that charges or sends; one article

**Study approach:** Function calling is the point where a model stops producing text and starts causing effects, and the knowledge is about containing that. Understand the mechanism plainly: you declare a schema, the model emits a structured request, your code executes it and returns the result into the context, so the model never runs anything itself and every actual action is yours. Understand that the schema and its descriptions are the prompt for this behaviour, which is why a vague parameter name produces a wrongly populated call, and why validating arguments at the boundary is not optional. Understand error handling as the part that decides whether the feature survives users: a tool that returns a useful, specific error lets the model correct itself, while one that throws or returns nothing produces a loop or an invented result. Understand idempotency as the structural defence, because a model will retry and you often cannot tell a retry from a new intent, so the same call arriving twice must not charge twice or send twice. Understand that deciding which actions may run unsupervised is a risk decision rather than a technical one: reads are cheap to get wrong, writes and payments are not, and a confirmation step is how that line is drawn.

**Project:** Give a model three real tools, one of which is destructive, and build the confirmation and validation layer around them. Write tests covering a malformed argument, a tool timeout and a repeated call, and show the system behaves sanely in each.

### Advanced retrieval `desirable`
**Prerequisites:** RAG & vector DBs
**Tracks:** AI product & retrieval
**Resources:**
- **Best match:** [Gao et al., "Retrieval-Augmented Generation for Large Language Models: A Survey" (2024), sections II-B "Advanced RAG", III-C "Query Optimization", IV-A "Context Curation" and V "Augmentation process in RAG"](https://arxiv.org/abs/2312.10997) (free arXiv), why: query expansion, rewriting and routing, reranking and compression of what was retrieved, and iterative, recursive and adaptive retrieval for questions one lookup cannot answer; the other sections are a catalogue
- [Trivedi et al., "Interleaving Retrieval with Chain-of-Thought Reasoning for Knowledge-Intensive Multi-Step Questions" (2022)](https://arxiv.org/abs/2212.10509) (free arXiv), why: multi-hop retrieval, in which each reasoning step produces the next query, and the evidence that one-shot retrieval fails on such questions
- [Supabase documentation, "RAG with Permissions"](https://supabase.com/docs/guides/ai/rag-with-permissions) (free), why: enforcing per-user access with row-level security inside the vector query itself, so a restricted document is never a candidate; one page, on the pgvector stack this path already uses
- [Ragas documentation, the metric pages "Context Precision", "Context Recall" and "Faithfulness"](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/) (free), why: the measurements that say whether a retrieval technique earned its added latency, separately from answer quality; the other metrics in that list are not needed

**Study approach:** Basic retrieval assumes the user's question resembles the passage that answers it, and this node is about the cases where it does not. Query transformation covers the first: a short or conversational question is rewritten, expanded into several, or answered hypothetically so that the search runs on text that looks like a document. Multi-hop covers the second, and is where naive systems fail most visibly: the answer requires combining two documents, neither of which is a good match for the question, so retrieval has to be interleaved with reasoning, each step's partial answer shaping the next query. Understand metadata filtering and freshness as constraints that similarity cannot express, such as the current version of a policy and not merely the most similar one. Understand permission-aware retrieval as a security property and not a feature: the filter has to be enforced where the search runs, inside the query, because filtering after retrieval returns too few results and because a document that reaches the context can be quoted to a user who should never see it. That is not optional in an enterprise setting and is far harder to retrofit than to design in. Each technique adds latency and cost, so each has to earn its place on your retrieval and faithfulness metrics; graph-based retrieval is a specialized branch that can wait until those metrics show a need.

**Project:** Extend the previous system with per-user permissions enforced at retrieval time and a multi-hop question set it originally failed. Prove the permission filter with a test that asserts a restricted document never reaches the model.

### Multimodal applications `desirable`
**Prerequisites:** LLM fundamentals
**Unlocks:** Vision-language models
**Tracks:** AI product & retrieval / Agentic systems
**Resources:**
- **Best match:** [Claude Platform documentation, "Vision" and "PDF support"](https://platform.claude.com/docs/en/build-with-claude/vision) (free), why: how image resolution converts to tokens and cost, the size and count limits, the stated limitations, and how a PDF page reaches the model as both text and image
- [Gemini API documentation, "Audio understanding"](https://ai.google.dev/gemini-api/docs/audio) (free), why: audio as model input in a second provider: how a clip is counted in tokens, the length limits, and what transcription with timestamps can and cannot be trusted for; one page
- [Faysse et al., "ColPali: Efficient Document Retrieval with Vision Language Models" (2024)](https://arxiv.org/abs/2407.01449) (free arXiv), why: the OCR-free approach, where a page image is embedded directly, the ViDoRe benchmark built to test it, and where text-extraction pipelines lose tables and figures

**Study approach:** Multimodal input means images, documents and audio arrive in the same request as text, and the first thing to understand is that each is converted to tokens. An image costs tokens roughly in proportion to its pixel area, a PDF page is typically sent as both extracted text and a page image, and audio is charged by duration, so cost and latency take a shape that surprises anyone who budgeted for text, and resolution becomes a setting that trades accuracy on small print against price. Understand the two routes to document understanding: a pipeline that runs OCR and layout analysis and hands text to a model, and the OCR-free route in which a vision-language model reads the page image directly, which keeps the tables, charts and layout that OCR flattens but fails in its own way, by misreading a digit with complete fluency. That failure sets the real engineering burden, which is evaluation: a wrong cell in a table is harder to detect automatically than a wrong sentence, so accuracy has to be measured per field against hand-labelled documents. Understand the limits on size, page count and clip length as design inputs. For the agents specialization, screenshots are the input that computer-use agents act on, which is why this node leads to vision-language models. Image and audio generation are outside the node.

**Project:** Build a pipeline that extracts structured data from scanned or photographed documents, then measure per-field accuracy against a hand-labelled set of at least a hundred documents and report cost per document.

---

## PHASE 5: Agents, tuning & serving

### LLM observability & tracing `critical`
**Prerequisites:** AI evaluation, Docker & CI/CD
**Unlocks:** Cost & latency engineering, Feedback loops & data flywheel, Capstone: Applied AI
**Tracks:** All specializations
**Resources:**
- **Best match:** [OpenTelemetry documentation, "Traces"](https://opentelemetry.io/docs/concepts/signals/traces/) (free), why: spans, trace context and its propagation, attributes and events, which is the vocabulary every tracing tool shares; one page
- [OpenTelemetry semantic conventions for generative AI, "Semantic conventions for generative client AI spans" and "Semantic Conventions for GenAI agent and framework spans"](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md) (free), why: the standard attribute names for the model, token usage, tool calls and agent steps, so instrumentation is not tied to one vendor; still marked as in development, and moved in 2026 from opentelemetry.io to its own repository
- [Langfuse documentation, "Observability Data Model" and "Scores via API/SDK"](https://langfuse.com/docs/observability/data-model) (free), why: how traces, observations and sessions nest for a multi-step LLM request, and how a score from a user, a reviewer or a judge is attached to one; the integration pages are lookup material
- [Arize Phoenix documentation, "Overview: Tracing"](https://arize.com/docs/phoenix/tracing/llm-traces) (free), why: the same model in a second open-source tool built directly on OpenTelemetry, which is the check that what you learned is the concept and not one product

**Study approach:** A trace is the record of one request as a tree of timed spans, and for an LLM system the spans are the model calls, retrievals and tool calls that produced an answer, each carrying its inputs, outputs, token counts, latency and cost. Understand why this replaces logging here: a wrong answer is rarely an error anyone threw, so the only way to find out why it happened is to see exactly what the model was shown at each step. Understand the shared vocabulary, since OpenTelemetry defines spans, attributes and context propagation, and its generative-AI conventions name the attributes for model, token usage and tool calls, which is what lets instrumentation outlive any one vendor; those conventions are still marked as in development, so expect names to move. Understand a score as something attached to a trace, from a user, a reviewer or an automated judge, because that is the link between observing and evaluating. Understand that traces contain user data, which makes retention, redaction and self-hosting design decisions and not afterthoughts. The payoff is that production becomes the source of the next evaluation set and not merely the place where problems are reported. It sits in the spine because an agent loop, a retrieval pipeline and a serving fleet all look the same from outside when they fail.

**Project:** Instrument an existing feature end to end so a single trace shows every prompt, retrieval and tool call with tokens and latency. Then mine a week of real traces into fifty new evaluation cases.

### Multi-agent systems `critical`
**Prerequisites:** Tool use & function calling, Context engineering
**Unlocks:** Reasoning & long-horizon agents
**Tracks:** AI product & retrieval / Agentic systems
**Resources:**
- **Best match:** [Anthropic, "Building effective agents" (2024)](https://www.anthropic.com/engineering/building-effective-agents) (free), why: the line between a workflow and an agent, the five workflow patterns (prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer), and an honest account of when not to build an agent; one article
- [Anthropic, "How we built our multi-agent research system" (2025)](https://www.anthropic.com/engineering/multi-agent-research-system) (free), why: a lead agent delegating to parallel sub-agents in production: what the brief to a sub-agent must contain, what the design costs in tokens, and how such a system is evaluated; one article
- [Cognition, "Don't Build Multi-Agents" (2025)](https://cognition.com/blog/dont-build-multi-agents) (free), why: the counter-argument, that agents which do not share context make conflicting decisions, which is the failure to design against; one article
- [LangGraph documentation, "Graph API overview", "Persistence" and "Interrupts"](https://docs.langchain.com/oss/python/langgraph/graph-api) (free), why: an agent written as an explicit state machine, checkpoints that let a failed run resume, and pausing for human approval; take the patterns, since the library itself is replaceable

**Study approach:** An agent is a model calling tools in a loop and deciding for itself when to stop, and the first piece of knowledge is when not to build one. A workflow, where code fixes the sequence and the model fills in the steps, is more predictable, cheaper and easier to debug, and a single well-prompted call with good context beats a five-step agent more often than the field admits. Understand the handful of patterns between those extremes, which are chaining, routing, parallel calls, an orchestrator delegating to workers, and an evaluator looping with a generator, as a ladder climbed only when the simpler rung measurably fails. Understand what several agents actually buy: separate context windows, so subtasks can run in parallel without crowding each other, paid for with a multiple of the tokens and with the central risk that agents which do not share context make conflicting assumptions. That is why the brief handed to a sub-agent is the real engineering, and why tasks that parallelize cleanly suit the design while tightly coupled ones do not. Understand state and termination as explicit design: a step limit, a spend limit, a checkpoint from which a failed run can resume, and a point where a human approves a consequential action. Errors compound across steps, so an agent that is ninety-five percent reliable per step is unreliable over twenty.

**Project:** Build an agent for a task that genuinely needs multiple steps, with a hard step limit, a spend limit and full tracing. Then build the single-call version of the same task and compare quality, latency and cost. Publish both numbers even if the agent loses.

### MCP & tool protocols `desirable`
**Prerequisites:** Tool use & function calling
**Tracks:** Agentic systems / LLM platform & serving
**Resources:**
- **Best match:** [Model Context Protocol documentation, "Architecture overview"](https://modelcontextprotocol.io/docs/learn/architecture) (free), why: hosts, clients and servers, the tool, resource and prompt primitives, discovery, and the two transports, with a worked message exchange; one page
- [Model Context Protocol specification, revision 2026-07-28, the pages "Tools" and "Authorization" and the transports "Overview"](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) (free), why: exactly what a tool declares and returns, how a remote server establishes whose authority a call carries, and what stdio and Streamable HTTP each require; the remaining pages are reference for implementers
- [Model Context Protocol documentation, "Security Best Practices"](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices) (free), why: the confused-deputy problem, token passthrough, a compromised local server and scope minimization, each with its mitigation
- [MCP reference servers, the "Filesystem" and "Git" servers](https://github.com/modelcontextprotocol/servers) (free), why: how a real server scopes its access, words its tool descriptions and shapes its errors, which the specification leaves open; two small codebases

**Study approach:** The Model Context Protocol standardizes how an AI application discovers and calls capabilities it was not built with, so that an integration is written once as a server instead of once per application. Understand the three roles: the host is the application, it runs one client per connection, and a server exposes primitives, of which tools are functions the model may call, resources are data to read and prompts are reusable templates. Understand discovery as the point of the design: a client asks a server what it offers and receives names, descriptions and input schemas, so a capability is declared and not hard-coded, and those descriptions are text the model reads, which makes them an injection surface as well as documentation. Understand the two transports, standard input and output for a local process and Streamable HTTP for a remote one, and that remote servers bring an authorization model based on OAuth, where the question is whose authority a tool call carries. The protocol still changes between dated revisions, and the 2026-07-28 revision made it stateless and deprecated sampling and roots, so learn the concepts above and treat method names as revisable. The security question is the interesting one: an MCP server is an API whose caller is a model steered by untrusted text, so least privilege, narrow scopes and refusing to pass a user's token through matter more than usual.

**Project:** Write an MCP server exposing a real internal capability with scoped permissions, connect it to a client, and document what an attacker could do if they controlled the model's input.

### LLM serving & inference `critical`
**Prerequisites:** LLM fundamentals, Docker & CI/CD
**Tracks:** LLM platform & serving
**Resources:**
- **Best match:** [Kwon et al., "Efficient Memory Management for Large Language Model Serving with PagedAttention" (SOSP 2023)](https://arxiv.org/abs/2309.06180) (free arXiv), why: why the key-value cache dominates GPU memory, how allocating it in pages removes the waste, and how that raises the number of requests one GPU can batch; this is the vLLM paper
- [vLLM documentation, "Optimization and Tuning" and "Conserving Memory"](https://docs.vllm.ai/en/stable/configuration/optimization/) (free), why: the settings that decide concurrency, preemption and memory use on a real deployment, and what each costs in latency; the API and model-support pages are reference
- [Zheng et al., "SGLang: Efficient Execution of Structured Language Model Programs" (2023)](https://arxiv.org/abs/2312.07104) (free arXiv), why: reusing the cache across requests that share a prompt prefix, and fast constrained decoding for structured output; the language-design sections matter less than the runtime ones
- *AI Engineering*, Chip Huyen, chapter 9 "Inference Optimization" (paid, ~$50), why: the latency and throughput metrics, quantization, batching and the model-level against service-level split, as one organized map of the subject

**Study approach:** Serving a language model is a memory-management and scheduling problem, and one structure explains most of it: the key-value cache. Generation produces one token at a time, and each step reuses the attention keys and values of every earlier token, so each in-flight request holds GPU memory that grows with its length, and how that memory is allocated decides how many requests one GPU can serve. Paged attention allocates it in small blocks on demand in place of one contiguous reservation, which removes most of the waste and is what made high concurrency practical. Continuous batching is the scheduling half: requests join and leave a running batch at every token step, so the GPU stays full without short requests waiting for long ones. Understand the trade that follows, because a larger batch raises throughput and also raises each request's latency, which is why time to first token, time per output token and tail latency under load are separate numbers and why a system that looks fine in single-request testing falls over at p99. Understand prefix caching, reusing the cache for a shared prompt prefix, as the server-side origin of the prompt-caching discount on hosted APIs, and quantization as trading a little quality for memory and speed. None of this requires self-hosting to be useful, since it explains why hosted APIs price and throttle the way they do. Training-side optimization is outside the node.

**Project:** Self-host an open model, measure tokens per second and p50, p95 and p99 latency across increasing concurrency, then improve one of them through batching or quantization and publish the before and after curves.

### LLM fine-tuning `desirable`
**Prerequisites:** LLM fundamentals
**Tracks:** AI product & retrieval / Evaluation & trust
**Resources:**
- **Best match:** [Hugging Face LLM Course, chapter 11 on supervised fine-tuning](https://huggingface.co/learn/llm-course/chapter11/1) (free), why: its four sections cover chat templates, when supervised fine-tuning is the right tool, LoRA, and evaluating the tuned model, each with runnable code; the earlier chapters of that course are not needed
- [Dettmers et al., "QLoRA: Efficient Finetuning of Quantized LLMs" (2023)](https://arxiv.org/abs/2305.14314) (free arXiv), why: low-rank adapters trained on top of a base model held in four bits, which is what puts this work on one ordinary GPU, with the evidence that quality survives
- [Hugging Face PEFT documentation, the conceptual guide "LoRA" and the developer guide "Quantization"](https://huggingface.co/docs/peft/main/en/conceptual_guides/lora) (free), why: choosing rank and target modules, merging an adapter into the base weights, and loading a quantized model for training; the other adapter methods can be left alone
- [Axolotl documentation, "Dataset Formats"](https://docs.axolotl.ai/docs/dataset-formats/) (free), why: the instruction, conversation and completion formats a training set must take, which is where most fine-tuning effort actually goes; one page

**Study approach:** Fine-tuning changes how a model behaves rather than what it knows, and understanding that distinction prevents most of the wasted effort here. Understand that missing facts are a retrieval problem, since training does not install reliable recall, while format, tone, a specialized vocabulary and a task the base model performs inconsistently are exactly what tuning fixes. Understand low-rank adaptation concretely: the base weights are frozen and a small pair of matrices is learned beside them, which is why memory cost collapses, why the artifact is megabytes rather than gigabytes, why it can be swapped per customer, and why the base model is left intact, so an adapter that makes things worse is simply discarded. Understand quantized training as the same idea with the base model held in four bits, which is what puts this work on one ordinary GPU. Understand the difference between instruction tuning, which teaches the shape of a good response, and preference tuning, which teaches which of two acceptable responses is better, since they need different data and answer different complaints. Understand that the dataset is the work: a few thousand clean, consistent examples beat a large noisy set, and without a domain evaluation written before training you cannot tell whether anything improved. Reach for this after prompting, retrieval and evaluation are exhausted, not before.

**Project:** Fine-tune a small open model on a task where prompting measurably plateaued. Report the baseline, the tuned result and the total cost, and state honestly whether it was worth it.

### LLM judges & human review `critical`
**Prerequisites:** AI evaluation
**Tracks:** Evaluation & trust
**Resources:**
- **Best match:** [Hamel Husain, "Using LLM-as-a-Judge For Evaluation: A Complete Guide"](https://hamel.dev/blog/posts/llm-judge/) (free), why: building a judge from a domain expert's pass or fail decisions and written critiques, measuring its agreement with that expert, and iterating until it is close enough to trust; one article
- [Zheng et al., "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena" (2023)](https://arxiv.org/abs/2306.05685) (free arXiv), why: the measured position, verbosity and self-enhancement biases of model judges, and how far their agreement with humans actually goes
- [Shankar et al., "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences" (2024)](https://arxiv.org/abs/2404.12272) (free arXiv), why: criteria drift, the finding that people only discover their grading criteria while grading, which is why a rubric cannot be written once in advance
- [Maven, *AI Evals For Engineers & PMs*, Hamel Husain and Shreya Shankar](https://maven.com/parlance-labs/evals) (paid, ~$4,500), why: the same method as a live eight-week cohort with feedback on your own system; worth it when an employer pays, since the three free items above carry the ideas

**Study approach:** The depth an evaluation specialist needs beyond the spine course. An LLM judge is itself a model that needs evaluating: measure its agreement with human labels before trusting it, and know its documented biases (position, verbosity, preference for its own outputs). Most of the work is on the human side: writing annotation guidelines precise enough that two reviewers agree, measuring inter-rater agreement, and designing a review queue that people actually clear. Prefer binary pass or fail judgements on one failure mode at a time over a vague one-to-ten score, because a score nobody can act on is noise with a decimal point.

**Project:** Hand-label two hundred outputs from one of your systems with a written rubric, have a second person label a subset, and report the agreement. Then build an LLM judge for the same rubric, measure its agreement with the human labels, iterate until it is close enough to trust, and publish the rubric, the labels and the disagreement cases.

---

## PHASE 6: Production & scale

### Distributed systems `critical`
**Prerequisites:** APIs & backend services, Docker & CI/CD
**Unlocks:** Cloud ML platforms, AI systems architecture
**Tracks:** All specializations
**Resources:**
- **Best match:** *Designing Data-Intensive Applications*, Kleppmann, the material on transactions, the trouble with distributed systems, and stream processing (paid, ~$60), why: what can go wrong between two machines (lost messages, unbounded delay, a timeout that may have succeeded), what a transaction does and does not promise, and queues and logs as the way slow work is decoupled; these are chapters 7, 8 and 11 of the 2017 first edition, and the 2026 second edition, written with Chris Riccomini, renumbers its chapters, so match them by topic
- [Amazon Builders' Library, "Timeouts, retries, and backoff with jitter", "Making retries safe with idempotent APIs", "Using load shedding to avoid overload" and "Avoiding insurmountable queue backlogs"](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) (free), why: choosing a timeout, why naive retries amplify an outage, idempotency tokens, rejecting work early under overload, and what a queue does during recovery; four articles that are the operational core of this subject

**Study approach:** An LLM call is a slow, flaky, expensive network dependency, and this node is the body of knowledge for surviving those. Understand partial failure as the defining condition: a request that times out may have succeeded, so you cannot tell a dead dependency from a slow one, and every design decision here follows from that ambiguity. Understand idempotency as the practical answer, because a retry you cannot distinguish from a duplicate is how a user gets charged twice or an agent performs an action twice, and an idempotency key is cheap insurance. Understand retries with exponential backoff and jitter, and understand why naive retries make an overloaded dependency worse, which is what a circuit breaker and load shedding exist to prevent. Understand queues as the way a slow dependency is decoupled from a user-facing request, and the cost they add in complexity and eventual consistency. Understand caching as both a cost and a correctness decision, since a cached answer is a stale answer. Understand timeouts as a product decision rather than a configuration value: the number you choose determines what the user experiences when the model is slow. Kleppmann repays a slow read, and the Builders' Library articles are short and unusually honest about failure.

**Project:** Redesign one of your features to survive the provider being down: queue the work, degrade the experience gracefully rather than erroring, and retry with backoff and a dead-letter path. Prove it by blocking the provider at the network level.

### Cloud ML platforms `desirable`
**Prerequisites:** Docker & CI/CD, Distributed systems
**Unlocks:** Kubernetes for ML
**Tracks:** LLM platform & serving
**Resources:**
- **Best match:** [Amazon Bedrock User Guide, "Data protection", "Quotas for Amazon Bedrock" and the pages on interface VPC endpoints (AWS PrivateLink), cross-Region inference and Provisioned Throughput](https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html) (free), why: what the provider does with your prompts, how a request stays off the public internet, which quotas cap you, when a request may be served from another region, and reserved against on-demand capacity; AWS is the worked example here, and the same five questions map directly onto Vertex AI and Azure AI Foundry
- [AWS IAM User Guide, "Security best practices in IAM"](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) (free), why: least privilege, roles with temporary credentials in place of long-lived keys, and how to find permissions a service does not use; one page
- [Amazon SageMaker AI Developer Guide, "Deploy models for inference" and "Scale an endpoint to zero instances"](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html) (free), why: the real-time, serverless, asynchronous and batch options for a model you host yourself, and what an idle endpoint costs; the training and notebook parts of that guide are not the point
- [OpenAI API documentation, "Data controls in the OpenAI platform"](https://developers.openai.com/api/docs/guides/your-data) (free), why: what a direct model API retains, for how long, and the zero-retention and residency options, as the comparison point for going through a cloud; one page

**Study approach:** The knowledge here is about constraints a cloud imposes rather than buttons it offers. Understand that GPU capacity is genuinely scarce and quota-bound, so availability in a given region at a given size is an architectural input, not a detail, and a design that assumes elastic GPUs will fail at the worst moment. Understand the identity and permission model well enough to grant a service exactly what it needs, because an over-privileged inference service is the ordinary route to a serious incident. Understand private networking and data residency as the questions that actually decide architectures in regulated industries: where the request travels, whether it leaves a jurisdiction, and whether the provider may retain or train on it, which is why the processing terms matter and the marketing page does not. Understand the cost structure, that a per-token model API bills for use while a dedicated endpoint or provisioned throughput bills for reserved time, so an idle endpoint is a recurring charge and scale-to-zero is a real decision. Understand the lock-in gradient: a model API is easy to leave, a managed pipeline and feature store far less so. Depth in one cloud beats a tour of three.

**Project:** Deploy a model-backed service on one cloud with private networking and no public egress to the provider, then document the data path end to end and where it crosses a trust boundary.

### Kubernetes for ML `desirable`
**Prerequisites:** Docker & CI/CD, Cloud ML platforms
**Tracks:** LLM platform & serving
**Resources:**
- **Best match:** [Kubernetes documentation, the concept pages "Pods", "Deployments", "Service", "Controllers", "Resource Management for Pods and Containers", "Liveness, Readiness, and Startup Probes" and "Horizontal Pod Autoscaling", plus the task "Schedule GPUs"](https://kubernetes.io/docs/concepts/workloads/pods/) (free), why: the objects an inference service is made of, the reconciliation loop behind them, requests and limits, probes that gate traffic, autoscaling signals, and how a GPU is requested; the cluster-administration material is not the point
- [KServe documentation, "Control Plane", "Autoscaling with KEDA" and "Canary Rollout Strategy"](https://kserve.github.io/website/docs/concepts/architecture/control-plane) (free), why: the inference-service abstraction, scaling on request load and down to zero, and splitting traffic between two model versions; the per-framework runtime pages are lookup material
- [KEDA documentation, "Scaling Deployments, StatefulSets & Custom Resources"](https://keda.sh/docs/latest/concepts/scaling-deployments/) (free), why: scaling on an external signal such as queue length in place of CPU, with the polling and cooldown settings that decide how a spike is absorbed; one page

**Study approach:** Understand Kubernetes as a reconciliation loop before anything else: you declare the state you want and a controller works continuously to make reality match, which is why debugging means asking why the desired state is not being reached rather than why a command failed. Understand requests and limits, since a request is what the scheduler reserves and a limit is what the kernel enforces, and getting them wrong is how a pod is either unschedulable or killed under memory pressure. Understand that a GPU is not a divisible resource like CPU: by default it is requested as a whole device, so a pod holds it whether or not it is using it, which makes packing and scheduling the central cost question for inference. Understand autoscaling as the place this differs most from ordinary web workloads, because an inference pod waiting on a GPU looks idle to a CPU-based autoscaler while requests pile up behind it, so the signal must be queue depth or concurrency. Understand rollout strategy and readiness probes as what makes a model version change safe, since a pod that reports ready before its weights have loaded will drop the first requests, and understand a canary split as the way a new model is judged on real traffic before it owns all of it.

**Project:** Run an inference service on Kubernetes with autoscaling driven by queue depth, then load-test it through a traffic spike and show the scaling behaviour and the latency impact of cold starts.

### Cost & latency engineering `critical`
**Prerequisites:** Context engineering, LLM observability & tracing
**Tracks:** AI product & retrieval / LLM platform & serving
**Resources:**
- **Best match:** [Claude Platform documentation, "Pricing" and "Batch processing"](https://platform.claude.com/docs/en/about-claude/pricing) (free), why: one provider's whole cost model on two pages: input and output prices by model, the cache write and read multipliers, and the discount for work that can wait; prices change, the structure does not
- [OpenAI API documentation, "Latency optimization"](https://developers.openai.com/api/docs/guides/latency-optimization) (free), why: the short list of principles that cut latency, among them generating fewer tokens, sending fewer, making fewer requests, parallelizing, and not using a model where code will do; one page
- [Chen, Zaharia and Zou, "FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance" (2023)](https://arxiv.org/abs/2305.05176) (free arXiv), why: the model cascade, a cheap model first and a stronger one only when a scorer rejects the answer, with measured savings; the idea behind every router

**Study approach:** Cost and latency are properties of a design, and the knowledge is the short list of levers and what each one trades. Start from the unit economics: a request costs input tokens at one price plus output tokens at a higher one, and output tokens also dominate latency because they are generated one at a time, so the cheapest and fastest change is usually to send less and ask for less. Understand prompt caching as the largest single lever for a long stable prefix, routing as sending easy requests to a small model and escalating only when confidence is low, and a cascade as the same idea in sequence, where a cheap model answers first and a stronger one is called only if a check fails; both depend on a reliable signal for what counts as easy, which is an evaluation problem. Understand batch processing as a discount in exchange for waiting, right for anything no user is watching. Understand that latency has two faces, time to first token and total time, and that streaming, parallel calls and doing a step without a model at all improve what the user perceives. Every one of these can silently lower quality, so none ships without the evaluation suite as the guard, and traces are the measuring instrument, which is why observability comes first. Know the cost per request before the feature ships, because retrofitting it means changing the product. On the platform specialization, LLM serving & inference adds the self-hosted side, where batching and KV-cache behaviour set the cost floor.

**Project:** Take a working feature and cut its cost per request by at least half without a measurable quality regression, proven by the evaluation suite. Write up which lever contributed what.

### Feedback loops & data flywheel `desirable`
**Prerequisites:** AI evaluation, LLM observability & tracing
**Tracks:** AI product & retrieval / Evaluation & trust
**Resources:**
- **Best match:** *AI Engineering*, Chip Huyen, the "User Feedback" section of chapter 10 "AI Engineering Architecture and User Feedback" and the "Data Curation" section of chapter 8 "Dataset Engineering" (paid, ~$50), why: explicit and implicit feedback signals, when and how to ask for them, the biases in what users give you, and turning raw captured data into a usable set
- [Hamel Husain, "A Field Guide to Rapidly Improving AI Products"](https://hamel.dev/blog/posts/field-guide/) (free), why: error analysis as the routine that drives improvement, a simple purpose-built data viewer, and putting domain experts in the review loop; one article
- [Argilla documentation, "Distribute the annotation task" and "Annotate datasets"](https://docs.argilla.io/latest/) (free), why: how a review queue is split among annotators with overlap and how a labelling task is laid out, as a concrete model of the tooling; Argilla now receives bug fixes only, so take the design and not a dependency

**Study approach:** A deployed system produces evidence about its own failures, and this node is about capturing it and turning it into something that improves the system. Understand the two kinds of signal: explicit feedback such as a thumbs-down or a correction is rare and skewed towards the annoyed, while implicit feedback, a regenerated answer, an edited draft, an abandoned session, a copied result, is plentiful and ambiguous, so each needs interpreting and neither is a label on its own. Understand the bias in all of it: users only react to what they were shown, and position and presentation shape what they click. Understand the loop that makes signal useful: sample traces, have a person who knows the domain review them in a queue built for speed, categorize the failures, and promote the confirmed cases into the evaluation set and, when there are enough, into tuning data. Human review needs tooling or it silently does not happen, and a simple purpose-built viewer usually beats a general platform. Understand curation as the real work, since most captured items turn out to be unusable and the value is in coverage of failure types, not volume. Design the capture into the interface early, because retrofitting a signal that users have already learned to ignore is much harder than adding one. The flywheel is not automatic: without a person closing the loop every week it is only a log.

**Project:** Add a feedback mechanism to a live or simulated system, build the review queue, and turn one month of signal into an expanded evaluation set. Report how many captured items were actually usable, which is usually a sobering number.

### AI safety & governance `desirable`
**Prerequisites:** AI evaluation
**Tracks:** Evaluation & trust
**Resources:**
- **Best match:** [NIST AI Risk Management Framework 1.0 (NIST AI 100-1), section 5 "AI RMF Core", with its Generative AI Profile (NIST AI 600-1, 2024)](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) (free), why: the four functions, govern, map, measure and manage, and what each asks a team to produce, then the profile's list of risks specific to generative systems; the framework is 48 pages and is under revision in 2026, with version 1.0 still the current text
- [EU AI Act Explorer, the "High-level summary" page, Article 6 with Annex III, and Articles 9 to 15](https://artificialintelligenceact.eu/high-level-summary/) (free), why: the risk tiers, what makes a system high-risk, and the duties that follow (risk management, data governance, technical documentation, record-keeping, transparency, human oversight, accuracy and robustness); the 2026 Digital Omnibus moved the application dates, so take them from the summary page and not from older commentary
- [Mitchell et al., "Model Cards for Model Reporting" (2019)](https://arxiv.org/abs/1810.03993) (free arXiv), why: the template behind every model and system card: intended use, out-of-scope use, evaluation broken down by condition, and limitations
- See also the AI Security roadmap on this site, why: the red-teaming and incident-response depth this node only introduces

**Study approach:** Governance is the discipline of showing, to someone outside the team, that a system's risks were identified, measured and are being managed. Understand risk classification first, because obligations follow from what the system is used for and not from the technology: under the EU AI Act a model that screens job applicants or scores credit is high-risk, the same model drafting marketing copy is not, and the tier decides whether risk management, data governance, technical documentation, logging, human oversight and accuracy testing become legal duties. Understand the NIST framework as the voluntary counterpart, organized as four functions, govern, map, measure and manage, which serves as a checklist for what a mature team does even where no law applies. Understand the model card and the system card as the standard artefacts: intended use, out-of-scope use, evaluation results broken down by condition, and known limitations. Understand red-teaming as structured adversarial testing and incident response as the plan for when it was not enough. The engineering-relevant insight is that most of the required evidence is exactly the evaluation and tracing work from earlier nodes, presented differently, so a team with a real evaluation harness is most of the way there. Dates in the regulation are still moving, and the 2026 amendments postponed the high-risk obligations, so learn the structure and look the dates up. It is worth literacy even outside this specialization, because in regulated sectors it determines what may ship at all.

**Project:** Write a system card for something you have built: intended use, out-of-scope uses, evaluation results, known failure modes and the mitigations. Then map it against one framework and note what is missing.

### Vision-language models `frontier`
**Prerequisites:** Multimodal applications
**Tracks:** AI product & retrieval / Agentic systems
**Resources:**
- **Best match:** [Claude Platform documentation, "Computer use tool"](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) (free), why: the loop of screenshot, action and new screenshot, the actions available, the stated limitations, and the sandboxing and confirmation guidance, which is the part that decides whether this is deployable; one page
- [Xie et al., "OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments" (2024)](https://arxiv.org/abs/2404.07972) (free arXiv), why: how computer use is measured, with real applications and checks on the final machine state, and the catalogue of ways agents fail on screens
- [Liu et al., "Visual Instruction Tuning" (2023)](https://arxiv.org/abs/2304.08485) (free arXiv), why: the LLaVA design, a vision encoder joined to a language model by a learned projection, which is the architecture this node describes

**Study approach:** A vision-language model is a vision encoder joined to a language model by a learned projection, and understanding that join explains both the capability and the cost. Understand that an image becomes tokens, often many hundreds of them, so resolution is a direct cost and latency decision rather than a quality setting, and a long screenshot can consume more context than the conversation around it. Understand what this enables, open-ended questions about an interface or a document with no trained class list, which is exactly what classical vision could not do. Then understand the failure modes that make it frontier rather than spine: these models invent plausible detail that is not present, read small or dense text unreliably, lose spatial precision when asked where something is, and report no calibrated confidence, so an agent acting on a misread screen has no signal that it misread it. Understand why a computer-use loop compounds that, since each action changes the screen and an early mistake propagates with nothing to catch it, which is why bounded scopes, confirmation on consequential actions and a step limit are part of the design. Treat published capability claims as upper bounds measured under favourable conditions, and evaluate on your own screens before believing any of them.

**Project:** Automate one real multi-step interface task with a vision-language model, measure the success rate over at least fifty runs, and document every failure mode you saw.

### Reasoning & long-horizon agents `frontier`
**Prerequisites:** Multi-agent systems, AI evaluation
**Tracks:** Agentic systems
**Resources:**
- **Best match:** [Kwa et al., "Measuring AI Ability to Complete Long Software Tasks" (METR, 2025)](https://arxiv.org/abs/2503.14499) (free arXiv), why: the time-horizon metric, the length of task in human working time that a model completes half the time, its doubling roughly every seven months, and the stated limits of the measurement
- [Anthropic, "Demystifying evals for AI agents"](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) (free), why: tasks, trials, transcripts and outcomes, grading with code, a model or a person, and why the outcome is graded and not the route taken; one article
- [Anthropic, "Effective harnesses for long-running agents"](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) (free), why: how work survives the end of a context window: progress kept in files, tests and version control so a fresh session can continue it; one article
- [Claude Platform documentation, "Thinking" and "Effort"](https://platform.claude.com/docs/en/build-with-claude/thinking) (free), why: how reasoning tokens appear, how they are billed, and the effort setting that decides how much a model thinks; fixed thinking budgets are now legacy

**Study approach:** Two developments define this node. Reasoning models spend extra tokens thinking before they answer, which buys accuracy on hard problems at a price in cost and latency that the builder now sets through an effort control, so how much thinking a task deserves becomes a design decision and test-time compute becomes a budget line. Long-horizon agents apply that to tasks lasting hours, where the binding constraint is not intelligence but continuity: a context window ends, so progress has to live outside it, in files, notes, tests and version control that a fresh session can pick up, and the harness around the model matters as much as the model. Understand the one metric that has made progress legible, the time horizon, meaning the length of task, measured in human working time, that a model completes with a given probability, and understand its limits, since it is measured on well-specified software tasks and says less about messy real work. The durable problem is evaluation: a long task has no single correct answer, several valid routes, partial credit and a cost per trial high enough that few trials can be run, so grading the outcome and not the path, running repeated trials and reading transcripts are the working methods. Published claims move monthly and deserve scepticism in both directions; the measurement discipline is what lasts, and a reader of this path already has it.

**Project:** Design and publish an evaluation for a long-horizon task in your domain: define what partial credit means, how to score a run that took a different but valid route, and what the human review protocol is.

---

## PHASE 7: Architecture & capstone

### AI systems architecture `critical`
**Prerequisites:** Distributed systems, AI evaluation
**Unlocks:** Technical leadership
**Tracks:** All specializations
**Resources:**
- **Best match:** *AI Engineering*, Chip Huyen, the "AI Engineering Architecture" section of chapter 10 "AI Engineering Architecture and User Feedback" (paid, ~$50), why: an application built up one component at a time, context construction, guardrails, a router and gateway, caching, agentic patterns and monitoring, each added to answer a specific failure
- *Designing Machine Learning Systems*, Chip Huyen, chapters 2 "Introduction to Machine Learning Systems Design", 8 "Data Distribution Shifts and Monitoring" and 9 "Continual Learning and Test in Production" (paid, ~$50), why: turning business requirements into system requirements, why behaviour drifts after launch, and testing a change on live traffic; the training-data and feature chapters matter less on this path
- [Michael Nygard, "Documenting Architecture Decisions" (2011)](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) (free), why: the architecture decision record, with its context, decision, status and consequences, which is the format this node's project is written in; one page

**Study approach:** Architecture here is deciding where the model sits in a system and what surrounds it. Understand the model boundary first: which steps are probabilistic and which stay deterministic, because every step handed to a model gains flexibility and loses guarantees, and the strongest designs keep the model's job as narrow as the product allows. Understand the standard components as answers to specific failures and not as a reference diagram to copy: context construction because the model lacks knowledge, guardrails on input and output because it can be steered or wrong, a gateway and router because providers fail and prices differ, a cache because repeated work is waste, and monitoring because none of the others can be trusted unobserved. Each is added when a measured problem calls for it. Understand failure design as the core of the work: what the user experiences when the model is wrong, slow or unavailable, and what the fallback is. Understand that components evaluated separately can each pass while the system fails, so there has to be a whole-system evaluation as well, and that behaviour drifts as providers update models, which makes monitoring part of the design. The most valuable habit is writing the decision down with its context, the options rejected and the consequences accepted, so that others can argue with it, because at this level the work is judgement and judgement has to be inspectable.

**Project:** Write an architecture decision record for a real system comparing two designs, with requirements, trade-offs, failure modes and a recommendation. Have an engineer who disagrees review it, and record what changed.

### Domain vertical `critical`
**Prerequisites:** AI evaluation
**Tracks:** All specializations
**Resources:**
- **Best match:** No course. Work in the domain and read its regulations
- Build the evaluation set with someone who does the job (free)

**Study approach:** Real depth in one industry is the part a general-purpose model cannot supply and a remote generalist cannot copy. What is being learned is not facts about a sector but its standard of correctness: the vocabulary practitioners use and the distinctions it encodes, the documents the work actually runs on and how they are read, the regulations that make some answers unacceptable however fluent, and the cost of each kind of mistake, since in most domains one direction of error is far more expensive than the other. Understand why that knowledge is load-bearing for everything technical on this path: an evaluation set is only as good as its definition of a correct answer, and that definition lives in the heads of people who do the job. Without it you are guessing at what good output looks like, which is the most common reason technically capable systems fail in production. Understand also that practitioners disagree, and that the disagreements are where a rubric has to be most careful. No course teaches this, because it is acquired by working alongside the people who do the work and by reading what they read. Breadth across several industries is safe to skip; one domain known properly is worth more than three known by name.

**Project:** Build the evaluation set for one industry task alongside a practitioner who does that work daily, and write down every case where your intuition about the right answer was wrong.

### Capstone: Applied AI `critical`
**Prerequisites:** RAG & vector DBs, Tool use & function calling, AI evaluation, LLM observability & tracing
**Tracks:** All specializations
**Resources:**
- **Best match:** No course. Ship it with the evaluation harness public

**Study approach:** The capstone is the proof that this path is finished, and what it demonstrates is integration, not any new technique. Everything before it exists to make this possible: a real system, with retrieval or tools, evaluated by a suite that gates changes, traced so failures can be explained, served within a cost and latency budget that was measured and not estimated, with the reasoning written down. Understand what makes it credible to someone else. A demo shows that a system can work once; a public evaluation harness shows how often it works, on what, and what happened when it did not, and that is the part that cannot be faked. Scope is the main risk, so make it small enough to actually finish and real enough that someone other than you uses it, because real users produce the failures that make the evaluation honest. Let the specialization set its centre of gravity: a retrieval product, an agent with a hard budget, a self-hosted model behind a cost target, or an evaluation and review pipeline for someone else's system. Novelty is safe to skip entirely; an ordinary problem solved measurably is the stronger result.

**Project:** Ship one LLM system in production shape: retrieval or tools, a real evaluation suite with a regression gate in CI, cost and latency budgets that are measured rather than estimated, tracing, and a written account of what the evaluations caught before users did. Publish the repository and the harness. The harness is the part that is hard to fake and therefore the part that gets you hired.

### Technical leadership `desirable`
**Prerequisites:** AI systems architecture
**Tracks:** All specializations
**Resources:**
- **Best match:** [*Staff Engineer*, Will Larson, the web guides "Staff archetypes", "What do Staff engineers actually do?", "Work on what matters" and "Writing engineering strategy"](https://staffeng.com/guides/) (free; paid, ~$25 print), why: the shapes the senior individual-contributor role takes, where its time actually goes, how to choose problems, and writing as the instrument that scales influence; the promotion and job-search guides are not needed for this node
- [Malte Ubl, "Design Docs at Google"](https://www.industrialempathy.com/posts/design-docs-at-google/) (free), why: what a design document contains, context, goals and non-goals, the design, and the alternatives considered, and when writing one is worth it; one article

**Study approach:** Technical leadership is influence without authority, and the knowledge is about where that influence comes from. Understand that at this level your output is other people's decisions, so the work is choosing which problems the team should have and making the reasoning behind a direction legible enough that others can act on it without you present. Understand writing as the primary instrument, because a design document or a well-argued proposal scales across people and time in a way a conversation does not, which is why the engineers who are listened to are usually the ones who write. Understand that most technical disagreement is really a disagreement about priorities or about an unstated assumption, so surfacing the assumption settles more arguments than being right does. Understand the field-specific version of the job: the most valuable call you will make is often that a proposed AI feature should be a database query, a rule or a form, and making that argument well requires knowing the cost, the failure modes and the evaluation burden the alternative carries. Understand that a technically better solution nobody adopts has produced nothing, so adoption cost is part of the design. Reputation here is built in public, so the writing habit from the English node compounds directly into this one.

**Project:** Lead one technical decision end to end: write the proposal, run the review, absorb the disagreement, ship the outcome and publish a retrospective. Then give the talk version of it.

---
## Parallel Track: English Proficiency (Highest ROI)

This field is English-first to an unusual degree. Model documentation, provider changelogs, the research and the practitioner write-ups that carry the actual state of the art all appear in English, often weeks or months before anything else. The material also turns over fast enough that waiting for translated or localized courses means working from a stale picture.

Reading is the low bar and most engineers clear it. The return comes from writing, because technical influence in this field is exercised in public writing: a good evaluation write-up circulates further than a good implementation. It also compounds directly into the leadership node, where the deliverable is a document that changes a decision.

**Practice:** write every design note, README and retrospective in English; read provider changelogs and two or three arXiv abstracts a week; and publish something short every quarter. The habit matters more than the audience.

---

## Critical Path (Summary)

The spine, in dependency order. Every track runs through all of it:

**Python → APIs & backend services → Docker & CI/CD → Testing & code quality → Machine learning → Neural network literacy → LLM fundamentals → Prompting & structured output → Context engineering → AI evaluation → Embeddings & semantic search → RAG & vector DBs → Tool use & function calling → LLM observability & tracing → Distributed systems → AI systems architecture → Domain vertical → Capstone**

With SQL, Git, Linux and probability as ungated starting nodes, and technical leadership after architecture.

Two observations about this ordering. Evaluation sits in Phase 3, ahead of retrieval and agents, and that placement is deliberate: the benchmark harness built during LLM fundamentals is already the seed of it, and engineers who put measurement off until the end spend the middle of the path unable to tell whether anything they did helped. Second, Domain vertical looks soft next to the technical nodes and is the one most often skipped. It is what makes an evaluation set trustworthy, which makes it load-bearing rather than decorative.

---

## Specializations, Phase by Phase

Each specialization is the spine plus the branch courses below. Phases 0 to 2 and Phase 7 are spine only, so every specialization shares them.

| Phase | Spine (every specialization) | AI product & retrieval | Agentic systems | LLM platform & serving | Evaluation & trust |
|-------|------------------------------|------------------------|-----------------|------------------------|--------------------|
| P0 | Python, Git, Linux, SQL, Probability & statistics | | | | |
| P1 | APIs & backend services, Docker & CI/CD, Testing | | | | |
| P2 | Machine learning, Neural network literacy, LLM fundamentals | | | | |
| P3 | Prompting, Context engineering, AI evaluation | Guardrails | Guardrails | | Guardrails |
| P4 | Embeddings, RAG, Tool use | Advanced retrieval, Multimodal | Multimodal | | |
| P5 | LLM observability & tracing | Multi-agent systems, Fine-tuning | Multi-agent systems, MCP | MCP, LLM serving | Fine-tuning, LLM judges & human review |
| P6 | Distributed systems | Cost & latency, Feedback loops, Vision-language models | Vision-language models, Reasoning & long-horizon agents | Cloud ML platforms, Kubernetes, Cost & latency | Feedback loops, AI safety & governance |
| P7 | AI systems architecture, Domain vertical, Capstone, Technical leadership | | | | |

English working fluency and AI-assisted dev workflows are electives open to every specialization and sit outside this count.

---

## Books, Essential Reading

| # | Book | Phase | Priority | Cost | Why |
|---|------|-------|----------|------|-----|
| 1 | **AI Engineering**, Chip Huyen | P3 | `critical` | (paid, ~$50) | The closest thing to a textbook for this path. The evaluation chapters are the most practical published treatment anywhere. Read it first. |
| 2 | **Designing Data-Intensive Applications**, 2nd ed. (2026), Kleppmann & Riccomini | P6 | `critical` | (paid, ~$60) | Still the best systems book written. An LLM call is a slow, flaky, expensive dependency, and this is how those are handled. |
| 3 | **Designing Machine Learning Systems**, Chip Huyen | P7 | `desirable` | (paid, ~$50) | The lifecycle and data chapters. Complements the above rather than repeating it. |
| 4 | **Architecture Patterns with Python**, Percival & Gregory | P1 | `desirable` | (free) | Free online. The testing chapters teach how to treat an unreliable external service as a design problem. |
| 5 | **Hands-On Machine Learning**, Geron | P2 | `desirable` | (paid, ~$50) | Chapters 1 to 4 only. Framing and metrics vocabulary, not the algorithms. |
| 6 | **Staff Engineer**, Will Larson | P7 | `desirable` | (free; paid, ~$25 print) | Free at staffeng.com. For the individual-contributor leadership path. |

---

## Certifications

Blunt assessment: certifications carry less weight in this path than in almost any other on this site. There is no established, respected credential for LLM application engineering, and the vendor courses that exist certify familiarity with an API that will have changed by the time anyone reads your CV.

What substitutes for a credential here:
- **A public repository with a real evaluation harness.** The single strongest signal available. It demonstrates the one skill that is scarce and cannot be faked in an interview.
- **A written account of a system you shipped**, including what the evaluations caught and what they missed.
- **Cloud certifications** are worth it only if the platform track is the target, and then for the infrastructure knowledge rather than the badge.

Provider short courses are useful for learning and worthless as credentials. Take them for the content, list them nowhere prominent.

---

## Cost & Time

**Money.** This path is unusually cheap to study. Almost every resource above is free, the essential books total roughly $160, and the one real recurring cost is API usage while building and evaluating. Budget perhaps $20 to $50 a month for that, and note that evaluation runs are the part that surprises people: a suite of two hundred cases run on every pull request costs real money, which is itself a lesson in cost engineering.

**Time.** Each phase is a quarter of consistent part-time study, so one specialization from Phase 0 to Phase 7 is eight quarters, about two years. Someone already employed as a software engineer will move through Phases 0 and 1 faster and should tick those nodes off rather than repeat them. The capstone deserves a genuine month of the final quarter rather than a weekend.

**Where the time actually goes.** Expect the split to be uncomfortable: perhaps a quarter of the effort on prompting, retrieval and agents, and the rest on evaluation, observability, cost and the unglamorous systems work around them. That ratio is not a failure of the plan. It is the difference between this path and a tutorial.

---

## Sources & Notes

Resource names and course titles were current when written and change often, particularly the provider short courses. Verify before paying for anything. Every resource names a specific course, page, chapter or paper. Where a chapter number could not be confirmed against the current edition, the chapter is cited by its title.

Prices are approximate and in US dollars. Model pricing, context limits and capability claims move fast enough that any specific figure in the study notes should be treated as illustrative rather than current.
