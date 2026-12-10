# Final Learning Roadmap Reference
## Edge AI / Physical AI Specialist Path

---

## Executive Summary

**Assumed starting point.** This roadmap assumes a STEM degree and somewhere between little professional experience and solid adjacent software experience, but no particular background in machine learning or edge deployment. Because of that degree, the math of Phase 0 is a single refresher course rather than a first pass. If you already work in part of this, tick those nodes off in the curriculum graph and start where the gaps are: clicking a node shows the dependency chain it rests on, so the graph doubles as a gap analysis rather than a fixed course order.

This is a consolidated reference to the Edge / Physical AI skill stack; the demand evidence behind it is cited, with dates, in *Where the demand evidence points* below. The path is structured as an 8-phase curriculum, Phase 0 to Phase 7. Each phase is about 3 months of study (a quarter at the 10-15 hours a week budgeted below), so a full specialization runs 8 phases, about 2 years. In every phase a specialization takes 2 to 5 courses: the shared spine plus that specialization's own branch courses. Electives sit outside that count. A phase is done when its projects are shipped, not merely when the quarter ends.

**Strategic positioning:** Lead-market identity as "AI/ML Engineer with Edge deployment expertise": accesses the large AI/ML hiring pool while differentiating with hardware skills that cannot be commoditized by AI code assistants. Long-term trajectory toward Physical AI Architect as the robotics/autonomous systems market matures.

**Where the demand evidence points.** Every figure here comes from the sources registered in the roadmap standards (`market-sources.md`, checked on 2026-09-26) and carries its date, horizon and geography. Job titles are translated into the courses in this graph that serve them.

*Medium term (2 to 5 years):*
- **Machine learning, Deep learning & PyTorch, MLOps fundamentals** (the spine): the [WEF Future of Jobs Report 2025](https://www.weforum.org/publications/the-future-of-jobs-report-2025/) (Jan 2025; employer survey across 55 economies, 2025 to 2030) ranks AI and big data the fastest-growing skill and AI and machine learning specialists the third fastest-growing job. In the US, [BLS](https://www.bls.gov/ooh/math/data-scientists.htm) projects data scientists to grow 34.6% over 2025 to 2035 (released Aug 2026), against 3.5% for all jobs.
- **ROS2, Computer vision, 3D geometry & SLAM, RL & imitation learning** (Robotics / Physical AI): the [McKinsey Technology Trends Outlook 2026](https://www.mckinsey.com/~/media/mckinsey/business%20functions/mckinsey%20digital/our%20insights/the%20top%20trends%20in%20tech%202026/mckinsey%20technology%20trends%20outlook%202026.pdf) (Sep 2026; 2024 to 2025 job postings, mainly English-speaking countries) counts robotics postings up 12%, with machine learning engineers now the largest robotics role and growing demand for skills in "robot perception, model training, and control systems". Gartner's [Top Strategic Technology Trends for 2026](https://www.gartner.com/en/newsroom/press-releases/2025-10-20-gartner-identifies-the-top-strategic-technology-trends-for-2026) (Oct 2025) names physical AI and says organizations "need new skills that bridge IT, operations, and engineering"; that is a technology-direction call, not a jobs forecast.
- **LLM serving & inference** (Edge inference & compilers): the same McKinsey outlook counts AI infrastructure postings up 47% in 2024 to 2025, nearly triple their 2022 level.
- **Domain vertical, Jetson & edge deploy, OT & industrial security** (Chile, large-scale mining): the [Consejo de Competencias Mineras and Fundación Chile workforce study 2025 to 2034](https://ccm-eleva.cl/wp-content/uploads/2025/12/Estudio-Fuerza-Laboral-de-la-Gran-Mineria-2025-2034.pdf) (Dec 2025) projects autonomous haul trucks growing from 178 to about 550 by 2034, with AI implemented or piloted by 44% to 54% of respondents depending on the operating area, and cybersecurity in place in every integrated operations centre surveyed (nine company responses). Chile also had the region's highest AI human-talent score in [ILIA 2025](https://www.cepal.org/en/pressreleases/latin-america-and-caribbean-accelerate-adoption-artificial-intelligence-though) (CENIA and ECLAC, Oct 2025), and 2.4% of its 2025 job postings mentioned AI skills, against 2.6% in the US ([Stanford AI Index 2026, Lightcast data](https://lightcast.io/resources/research/stanford-ai-index-2026)).

*Counter-signals:* the same WEF survey expects robots and autonomous systems to be the largest net displacer of jobs by 2030 (about 5 million globally): the demand is for the people who build, deploy and maintain them, not for the work they replace. McKinsey notes robotics postings are still below earlier highs. Most of the 36,895 new mining workers the Chilean study projects to 2034 are replacement hires for technicians and operators; the engineering opening is the advanced maintenance, digital support and technology management that it says autonomy creates.

*Long term (5 to 15 years):* no quantitative forecast reaches past 2035. McKinsey's [Agents, Robots, and Us](https://www.mckinsey.com/~/media/mckinsey/mckinsey%20global%20institute/our%20research/agents%20robots%20and%20us%20skill%20partnerships%20in%20the%20age%20of%20ai/agents-robots-and-us-skill-partnerships-in-the-age-of-ai.pdf) (Nov 2025, US) estimates that robots could technically take on activities in about 13% of US work hours, against 44% for software agents; that is technical potential, not a forecast of job losses. Read the rest as a scenario argument rather than a projection: whichever of the WEF's [Four Futures](https://www.weforum.org/stories/2026/01/here-are-four-ways-ais-impact-on-job-markets-might-take-shape/) (Jan 2026) arrives, a model running on a vehicle, robot or plant still needs someone accountable for its latency, power and failure behaviour on real hardware.

**Three priority levels throughout:**
- `critical`: Minimum needed to *understand* a node, given the track you choose. Non-negotiable for that track.
- `desirable`: Competitive edge. Significant ROI but not blocking.
- `frontier`: Future bets. Long-term positioning.

**Three specializations** (pick one or more in the malla; the doc explains the study material for each node):
- **Edge inference & compilers**: ONNX export, TensorRT, LiteRT and OpenVINO, Jetson, GPU kernels and ML compilers, VLMs on device
- **Robotics / Physical AI**: ROS2, RL and imitation learning, sensor fusion, 3D geometry and SLAM, Isaac Sim, fleet
- **Industrial safety & ML assurance**: IEC 61508 and ISO 26262, perception verification, ML safety cases (AMLAS, SOTIF, ISO/PAS 8800), IEC 62443 OT security, industrial edge targets

The LLM-application courses (RAG and vector databases, multi-agent systems, general LLM fine-tuning) live in the Applied AI roadmap. This path keeps only the edge-relevant slice: adapting small models for a device, folded into *Domain-specific models*. The data and ML platform work (pipelines, lakehouse, streaming, feature stores, Kubernetes and cloud ML) was a fourth specialization here and now has its own [Data Engineering & Platforms](#/data-roadmap) roadmap, for the same reason: its spine is data, not C++ and model export.

**Resource tagging:**
- **Best match**: the first resource of every node, the same one the graph card leads with
- (free): free
- (paid, ~$N) or (paid): paid, with the cost where known
- (Coursera Plus): included in a Coursera Plus subscription

**Per-node sections:** every node lists `Prerequisites`, `Unlocks`, `Resources`, a `Study approach` and a `Project` (a concrete shippable deliverable). `Study approach` is the knowledge itself: the concepts the course rests on, why each matters and what breaks without it, so you can tell what the course is about before opening anything. Where a resource is a body of material rather than a single finite unit, a `why:` clause names the specific parts to take from it, and sometimes the parts to leave alone. Prerequisites and Unlocks name the graph's courses exactly. The project is the proof of competence: without it, a node is unfinished.

---

## PHASE 0: Foundations (Tools & Math Refresher)

*These have no prerequisites. Verify mastery and skip what you already know.*

### Linux & CLI `critical`
**Prerequisites:** none
**Unlocks:** Docker & CI/CD, ROS2, AI-assisted dev workflows
**Resources:**
- **Best match:** [MIT: The Missing Semester, 2026 edition, lectures 1 "Course Overview + Introduction to the Shell", 2 "Command-line Environment" and 4 "Debugging and Profiling"](https://missing.csail.mit.edu/) (free, about an hour each), why: the shell as a programming language (pipes, redirection, exit codes), then ssh and tmux for work on a remote machine, then how to find where time and memory went; the other six lectures belong to later courses
- [Linux Journey, the Grasshopper courses "Command Line", "Permissions", "Processes" and "Packages"](https://labex.io/linuxjourney) (free; the site moved from linuxjourney.com to LabEx), why: the filesystem, ownership and mode bits, signals and job control, and the package model, which is the vocabulary every later error message uses; the Journeyman and Networking Nomad tracks are system administration and can wait

**Study approach:** The knowledge here is that a Linux machine is a set of processes holding file descriptors, and the shell is the language for wiring them together. Understand that pipes pass bytes rather than text, that an exit code is how one program tells another it failed, and that a permission is a property of a file and not of an application. Understand enough of ssh and tmux to keep a long job alive on a remote board after your laptop sleeps, because that is how edge hardware is actually worked on. What you do not need is system administration: user management, init systems and distribution packaging are someone else's job until they block you.

**Project:** Personal dotfiles repo on GitHub with a bootstrap script. Use it to set up a fresh VM in under 10 minutes.

### Python `critical`
**Prerequisites:** none
**Unlocks:** Machine learning, ROS2, AI-assisted dev workflows
**Resources:**
- **Best match:** Coursera: **Python for Everybody Specialization**, University of Michigan, courses 1 "Programming for Everybody (Getting Started with Python)" and 2 "Python Data Structures" (Coursera Plus), why: the language core up to dictionaries and files; courses 3 to 5 on web data and databases are not needed for this path
- [The Python Tutorial, chapter 6 "Modules", sections 8.7 and 8.8 on clean-up actions, sections 9.8 to 9.10 on iterators and generators, and chapter 12 "Virtual Environments and Packages"](https://docs.python.org/3/tutorial/index.html) (free, about 30 pages), why: the import system and package layout, `with` as guaranteed release, lazy iteration, and isolated environments, in the language's own words
- mypy documentation, two pages: ["Getting started"](https://mypy.readthedocs.io/en/stable/getting_started.html) and the ["Type hints cheat sheet"](https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html) (free), why: annotations as documentation a checker can verify, gradual typing of an existing codebase, and the limit that nothing is enforced at runtime

**Study approach:** Python is the language the whole ML stack is driven from, so the knowledge that matters is not syntax but the object model: that names are references to objects, that mutable default arguments are a trap because the default is created once, and that a generator yields values lazily so a dataset larger than memory can still be streamed. Understand type hints as documentation the tooling can check rather than as a runtime guarantee, context managers as the mechanism that releases a file or a device handle even when something raises, and the import system well enough to know why a project needs a package layout and a virtual environment. Numerical performance in Python comes from staying inside vectorized library calls; understanding that explains most of the optimization work later in this path.

**Project:** A small CLI tool with `argparse`, type hints, `pytest` tests, and a `pyproject.toml`. Publish to PyPI as a learning exercise.

### C++ `critical`
**Prerequisites:** none
**Unlocks:** ROS2, CUDA & GPU computing, TensorRT, GPU kernels & profiling, Neuromorphic computing
**Resources:**
- **Best match:** Book: *A Tour of C++*, third edition, Bjarne Stroustrup (paid, ~$40, about 250 pages). C++20 throughout; short enough that the whole book is the course.
- [learncpp.com, chapters 12 "Compound Types: References and Pointers", 14 "Introduction to Classes", 15 "More on Classes" and 22 "Move Semantics and Smart Pointers"](https://www.learncpp.com/) (free), why: references versus pointers, constructors and destructors as the RAII mechanism, and `unique_ptr`, `shared_ptr` and `std::move`, explained slowly enough to land; the other two dozen chapters are lookup material
- Coursera: **C++ For C Programmers, Part A**, UC Santa Cruz, Ira Pohl (Coursera Plus), why: the translation from C habits to C++ ones, classes, overloading and templates; only if you come from C

**Study approach:** C++ earns its place on this path because TensorRT, ROS2 and every GPU kernel expose their real interface in it, and the knowledge that matters is memory ownership. Understand RAII: an object acquires a resource in its constructor and releases it in its destructor, which is why C++ needs no garbage collector and why a leak is a design error rather than an accident. Understand the difference between copying, moving and referring to an object, because that is what move semantics and `std::move` exist to express, and it is the cause of most performance surprises. Understand why `unique_ptr` and `shared_ptr` replace raw `new` and `delete`, what undefined behaviour means and why it makes a bug appear far from its cause, and how templates let a container work for any type at compile time. Legacy idioms, manual memory management and the deeper corners of template metaprogramming are not the point.

**Project:** Implement a thread-safe queue with a producer/consumer benchmark in C++17. CMake build, GitHub Actions CI, valgrind/sanitizer-clean. *Why:* TensorRT's native C++ API is the differentiator over Python-only ML engineers.

### Math for ML refresher `critical`
**Prerequisites:** none
**Unlocks:** Machine learning, CUDA & GPU computing, Sensor fusion, 3D geometry & SLAM, Quantum-AI hybrids
**Resources:**
- **Best match:** Coursera: **Mathematics for Machine Learning Specialization**, Imperial College London (Coursera Plus). Three courses, each the size of one topic: "Linear Algebra", "Multivariate Calculus" and "PCA".
- [3Blue1Brown: *Essence of linear algebra*](https://www.3blue1brown.com/topics/linear-algebra) and [*Essence of calculus*](https://www.3blue1brown.com/topics/calculus), YouTube (free, about three hours each)
- [Book: *Mathematics for Machine Learning*, Deisenroth, Faisal & Ong, chapter 6 "Probability and Distributions" and section 8.3 "Parameter Estimation"](https://mml-book.github.io/) (free PDF, about 60 pages), why: sum and product rules, Bayes' theorem, the Gaussian, and maximum likelihood as the origin of a loss function; the rest of the book repeats the specialization
- [MIT 18.06 Linear Algebra, Gilbert Strang, lectures 10 "The four fundamental subspaces", 21 "Eigenvalues and eigenvectors" and 29 "Singular value decomposition"](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures/) (free, 50 minutes each), why: the three results the rest of this path leans on, for the parts where your algebra has gone rusty; the other 31 lectures are a full course you do not need to retake

**Study approach:** This is a refresher, so the goal is not coverage but a small set of ideas held geometrically. From linear algebra: a matrix is a linear map, so matrix multiplication is composition of maps, rank is how many dimensions survive it, and eigenvectors are the directions it only stretches. That view is what makes a neural network layer, PCA and an embedding space the same object seen three ways. From calculus: a gradient is the direction of steepest increase, and the chain rule composes local derivatives, which is backpropagation in one sentence rather than a separate topic to learn later. From probability: a distribution describes what you expect to see, maximum likelihood is why a loss function has the shape it does, and Bayes' rule is how evidence updates a belief, which is the framing that fits sensor fusion and model uncertainty downstream. Proofs and hand computation are not the point: you need to read an equation in a paper and know what it is doing.

**Project:** Three small builds in one NumPy repo. Linear regression and PCA from scratch, verified against scikit-learn within numerical tolerance. Backpropagation by hand for a 2-layer MLP without autograd, trained on XOR, with the learned weights checked against the expected geometry. A Bayesian A/B test calculator (CLI is fine), validated against a known closed-form result.

### Git & version control `critical`
**Prerequisites:** none
**Unlocks:** Docker & CI/CD, AI-assisted dev workflows
**Resources:**
- **Best match:** [*Pro Git*, Chacon & Straub, chapters 2 "Git Basics" and 3 "Git Branching", then section 10.2 "Git Objects"](https://git-scm.com/book/en/v2) (free, about 90 pages), why: the staging area, branches as movable labels, merge versus rebase (section 3.6), and the object model that makes all of it one idea; the server, hosting and migration chapters are not the point
- [*Pro Git*, sections 7.6 "Rewriting History" and 7.10 "Debugging with Git"](https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History) (free), why: what is safe to rewrite and what is not, and `bisect` as a binary search over commits
- GitHub Skills exercises ["Introduction to GitHub"](https://github.com/skills/introduction-to-github), ["Review pull requests"](https://github.com/skills/review-pull-requests) and ["Hello GitHub Actions"](https://github.com/skills/hello-github-actions) (free, under an hour each), why: pull requests, review and the automation hook CI later plugs into

**Study approach:** The knowledge that makes Git stop being frightening is its data model: a commit is an immutable snapshot plus a pointer to its parents, a branch is just a movable label on one commit, and nothing is lost until garbage collection. Once you hold that, merge and rebase stop being rival rituals and become what they are, one creating a commit with two parents and the other rewriting your commits on top of someone else's. Understand the staging area as a deliberate space between your files and your history, and understand `bisect` as a binary search over that history, which is the fastest way to find the commit that broke a model's accuracy. Rewriting shared history is the one genuinely dangerous operation; knowing why is more useful than memorizing flags.

**Project:** A "showcase" repo with proper branching strategy, signed commits, PR templates, CI badges. Use it as the template for everything you build going forward.

### English working fluency `desirable`
**Prerequisites:** none
**Unlocks:** none in this graph
**Why it matters:** The highest ROI non-technical skill on this path, and a continuous lane from Phase 0 onward rather than a one-quarter course. **Target:** B2 within 12 months, C1 within 24 months. B2+ English unlocks:
- Remote positions with US and EU companies
- International conference talks
- Access to Big Tech and top AI labs

**Resources:**
- **Best match:** italki one-to-one conversation lessons, italki.com (paid, ~$10-15/hour). 1x/week for 6 months = the most impactful single investment.
- Write one technical blog post per month in English (free), why: active production rather than consumption, and a portfolio in the same move
- [Google: *Technical Writing One*](https://developers.google.com/tech-writing/one) (free, a few hours), why: short sentences, active voice, defined terms and one idea per paragraph, the habits that make a second-language writer clear
- Coursera: [**English for Science, Technology, Engineering, and Mathematics**](https://www.coursera.org/learn/stem), University of Pennsylvania (free without the certificate, about 30 hours), why: the vocabulary and sentence patterns for describing data, cause, comparison and process

**Study approach:** What is being acquired is not grammar but production under time pressure: the ability to explain a technical decision out loud, in a second language, while someone waits. That is why output matters more than study here, and why an hour of conversation a week beats several hours of exercises. The vocabulary worth deliberate attention is the one this field actually runs on, the words for latency, throughput, trade-off, root cause, deadline and risk, because those are what a design discussion is made of. Treat reading documentation and watching talks in English as the normal way to work rather than as practice: the goal is that the language stops being a layer between you and the material.

**Project:** Public-facing portfolio in English: blog posts, GitHub READMEs, a recorded conference talk. Volume matters more than perfection.

---

## PHASE 1: Core ML & Tools

### Machine learning `critical`
**Prerequisites:** Python, Math for ML refresher
**Unlocks:** Deep learning & PyTorch, MLOps fundamentals, Quantum-AI hybrids
**Resources:**
- **Best match:** Coursera: **Machine Learning Specialization**, Andrew Ng, Stanford and DeepLearning.AI, courses 1 "Supervised Machine Learning: Regression and Classification" and 2 "Advanced Learning Algorithms" (Coursera Plus), why: loss functions, regularization, bias and variance diagnostics, and decision-tree ensembles; course 3 on recommenders and reinforcement learning is outside this path
- Book: *Hands-On Machine Learning with Scikit-Learn and PyTorch*, Aurélien Géron, 2025 edition (paid, ~$50), why: chapters 1 to 8 are the classical core, and of those chapter 2 "End-to-End Machine Learning Project", chapter 4 "Training Models" and chapter 6 "Ensemble Learning and Random Forests" carry the most; from chapter 9 on it is deep learning, which the next course covers
- [scikit-learn user guide, section 12 "Common pitfalls and recommended practices"](https://scikit-learn.org/stable/common_pitfalls.html) and [section 3.1 "Cross-validation: evaluating estimator performance"](https://scikit-learn.org/stable/modules/cross_validation.html) (free, two pages), why: data leakage through preprocessing, how a pipeline prevents it, and which splitter is honest for grouped or time-ordered data

**Study approach:** The one idea this course exists to install is generalization: a model is judged on data it has never seen, so every technique here is a way of controlling the gap between training error and test error. Understand the bias and variance decomposition as the reason that gap exists, overfitting as a model memorizing noise, and regularization, cross-validation and held-out splits as the instruments that measure and limit it. Understand that a loss function is a claim about what counts as a mistake, and that accuracy is the wrong metric the moment classes are imbalanced, which is why precision, recall and the shape of the confusion matrix matter more than a single number. Understand feature engineering and leakage, because a feature that quietly contains the answer produces a brilliant model that fails in production, and this is the single most common way an ML project dies. Algorithms themselves are secondary: gradient-boosted trees and linear models are worth knowing well because they are the baseline every deep model must beat.

**Project:** End-to-end ML pipeline on a custom dataset: collect/scrape → clean → train → evaluate → ship as a FastAPI endpoint. Public on GitHub with a README that explains every choice. Aim for top-30% on a relevant Kaggle leaderboard with the same model.

### Docker & CI/CD `critical`
**Prerequisites:** Linux & CLI, Git & version control
**Unlocks:** MLOps fundamentals, Jetson & edge deploy, LLM serving & inference, Distributed systems
**Resources:**
- **Best match:** Docker documentation, four pages: ["What is a container?"](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/), ["How image layers and the build cache work"](https://docs.docker.com/learn/content/how-image-layers-and-the-build-cache-work/?path=build-and-share-your-own-images), ["Shrink your image with multi-stage builds"](https://docs.docker.com/learn/content/shrink-your-image-with-multi-stage-builds/?path=build-and-share-your-own-images) and ["Multi-platform builds"](https://docs.docker.com/build/building/multi-platform/) (free), why: a container as an isolated process, layers as the reason instruction order sets build time, the build stage left behind, and building an ARM image from an x86 machine; Swarm, Desktop and Hub administration are dead weight here
- Coursera: **Continuous Integration and Continuous Delivery (CI/CD)**, IBM (Coursera Plus, about 15 hours), why: the pipeline stages and the reasoning behind continuous integration, if the practice is new to you; it is one course of IBM's DevOps and Software Engineering certificate and the only one needed
- GitHub Actions documentation, two pages: ["Understanding GitHub Actions"](https://docs.github.com/en/actions/get-started/understand-github-actions) and ["Publishing Docker images"](https://docs.github.com/en/actions/tutorials/publish-packages/publish-docker-images) (free), why: workflows, events, jobs, steps and runners as one model, then the exact workflow that builds an image and pushes it to GHCR with the repository token

**Study approach:** A container is not a small virtual machine. Understand that it is a process on the host kernel with its own view of the filesystem and network, because that single fact explains why containers start in milliseconds, why a GPU or a camera has to be passed through explicitly, and why an image built for x86 will not run on an ARM board without being built for it, which is exactly the problem edge deployment hands you. Understand an image as an ordered stack of immutable layers: that is why instruction order in a Dockerfile determines build time, why a multi-stage build can leave the compiler behind and ship only the artifact, and why a 4 GB image is usually a mistake rather than a necessity. Understand continuous integration as the claim that the build and the tests are reproducible on a machine that is not yours, and treat the pipeline as the place where tests, linting and image publication become automatic rather than remembered.

**Project:** Containerize the ML pipeline above. Add GitHub Actions for build/test/push to GHCR. Multi-stage Dockerfile with image under 200 MB. Document the CI workflow in the README.

### ROS2 `critical`
**Prerequisites:** C++, Python, Linux & CLI
**Unlocks:** NVIDIA Isaac Sim, Capstone: Physical AI
**Resources:**
- **Best match:** Udemy: **ROS 2 for Beginners (ROS Jazzy - 2026)**, Edouard Renard (paid, ~$15 on sale, about 13 hours)
- ROS 2 Jazzy documentation, three concept pages: ["Basic Concepts"](https://docs.ros.org/en/jazzy/Concepts/Basic.html), ["Quality of Service settings"](https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html) and ["Tf2"](https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Tf2.html) (free), why: nodes, topics, services, actions, parameters and launch stated precisely, which QoS policies must match for two nodes to connect, and how frames and timestamps are tracked; Jazzy is the long-term release the course above uses, and these pages read the same on the newer Lyrical
- Book: *A Concise Introduction to Robot Programming with ROS 2*, Francisco Martín Rico, second edition (paid, ~$40, 2025, about 260 pages, Jazzy), why: how a real robot's nodes are decomposed and made to behave, through its chapters on the TF subsystem, reactive behaviours and behaviour trees, which tutorials never address

**Study approach:** ROS2 is a set of conventions for building a robot out of separate processes that pass messages, and understanding those conventions is the whole course. Understand the publish and subscribe model and why it decouples a camera driver from whatever consumes images, then understand when it is the wrong tool: a service for a request that needs an answer, an action for a long-running goal that can be monitored and cancelled. Understand quality-of-service settings as a statement about what should happen when a subscriber is too slow, since a mismatched profile is the most common reason two correct nodes never talk to each other. Understand coordinate frames and tf2 deeply, because almost every robotics bug is a transform applied in the wrong frame or at the wrong time, and understand that messages carry timestamps precisely so data from sensors running at different rates can be aligned. Expect to read both C++ and Python nodes: the ecosystem is mixed and you do not get to choose. This sits early in the robotics track so that every later perception and policy project can live inside a ROS2 graph rather than in a notebook.

**Project:** Build a small autonomous robot (sim is fine, Gazebo) with the Nav2 stack: SLAM, path planning, obstacle avoidance. Public on GitHub with a recorded Gazebo demo and a README explaining the navigation pipeline.

### AI-assisted dev workflows `desirable`
**Prerequisites:** Linux & CLI, Git & version control, Python
**Unlocks:** none in this graph; cross-cutting, it accelerates work on every later node
**Resources:**
- **Best match:** [Claude Academy: *Claude Code in Action*](https://academy.claude.com/courses/claude-code-in-action) (free, a few hours), why: worked sessions on a real repository, covering context management, custom commands, hooks, MCP servers and review of the assistant's changes
- Claude Code documentation, five pages: ["Best practices"](https://code.claude.com/docs/en/best-practices), and the pages on [memory and `CLAUDE.md`](https://code.claude.com/docs/en/memory), [skills](https://code.claude.com/docs/en/skills), [hooks](https://code.claude.com/docs/en/hooks) and [subagents](https://code.claude.com/docs/en/sub-agents) (free), why: the four extension points that make an assistant repo-aware rather than generic, and when each is the right one; the settings and CLI reference pages are lookup material
- [Anthropic: "Effective context engineering for AI agents"](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) (free, one article, 2025), why: context as a finite budget, why more of it can make an answer worse, and compaction, notes and sub-agents as the three ways of spending it well; the transferable part across any model
- [Model Context Protocol: "Architecture overview"](https://modelcontextprotocol.io/docs/learn/architecture) (free, one page), why: hosts, clients and servers, and the tool, resource and prompt primitives, so you understand how an assistant is given access to a system it was not trained on

**Study approach:** The knowledge worth having here is about context, not about prompts. A coding assistant is a model that only knows what it has been shown, so its failures are almost always missing or misleading context: a stale convention, an unstated constraint, a file it never read. Understand that a project memory file, a skill (a packaged instruction set invoked as a command, which is what custom slash commands became) and a hook are three ways of making the right context arrive automatically instead of being retyped, and understand a hook as a deterministic check the model cannot talk its way past, which is what makes the arrangement safe to use on real code. Understand context as a budget: a window filled with irrelevant files degrades the answer, which is why clearing, compacting and scoping a session are skills rather than housekeeping. Understand why delegating a self-contained investigation to a sub-agent keeps the main thread clear, and the cost of that handoff: the sub-agent only knows what its brief says. Understand what you must still verify yourself, because a plausible, confidently wrong change is this tool's characteristic failure and reviewing it is the skill. This is about using an assistant; building agent systems with frameworks is a different subject and lives in the Applied AI roadmap.

**Project:** Configure Claude Code on a non-trivial repo: a `CLAUDE.md`, at least one custom slash command, one hook, and one MCP server connecting an external system (issue tracker, monitoring, internal docs). Ship a non-trivial PR co-authored with the assistant and write up the workflow: prompts that worked, prompts that failed, and which guardrails (hooks, sub-agents, scoped permissions) actually mattered.

---

## PHASE 2: DL & Operations

### Deep learning & PyTorch `critical`
**Prerequisites:** Machine learning
**Unlocks:** ONNX & model export, Computer vision, LLM fundamentals, AI evaluation, RL & imitation learning, Domain vertical, Data engine & synthetic data, AI safety & governance
**Resources:**
- **Best match:** Coursera: **Deep Learning Specialization**, Andrew Ng, courses 1 "Neural Networks and Deep Learning", 2 "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization" and 4 "Convolutional Neural Networks" (Coursera Plus), why: backpropagation derived, the optimizers and normalization that make training converge, and convolutional architectures; the labs are in TensorFlow, so take the ideas and write the code in PyTorch, and leave course 5 on sequence models to the LLM course
- [PyTorch tutorials: the "Learn the Basics" series](https://docs.pytorch.org/tutorials/beginner/basics/intro.html), eight short pages from "Tensors" to "Save, Load and Use Model" (free, about 3 hours), why: `Dataset` and `DataLoader`, `nn.Module`, autograd and the optimization loop written out by hand; the deployment and mobile tutorials belong to later courses
- [Andrej Karpathy: "The spelled-out intro to neural networks and backpropagation: building micrograd"](https://www.youtube.com/watch?v=VMj-3S1tku0), YouTube (free, 2.5 hours), why: automatic differentiation built from nothing in about 150 lines, after which PyTorch's `backward()` and `zero_grad()` stop being magic
- [Book: *Deep Learning*, Goodfellow, Bengio & Courville, chapters 6 "Deep Feedforward Networks", 7 "Regularization for Deep Learning", 8 "Optimization for Training Deep Models" and 9 "Convolutional Networks"](https://www.deeplearningbook.org/) (free online), why: the argument rather than the recipe, for backpropagation, regularization and why optimization of deep networks is hard; parts I and III are not needed

**Study approach:** A neural network is a differentiable function fitted by following its gradient, and everything in this course follows from that sentence. Understand automatic differentiation as a graph of operations that can be walked backwards, because that is why PyTorch feels like ordinary Python yet still trains, and why detaching a tensor or forgetting to zero gradients breaks training in ways no error message explains. Understand why depth and nonlinearity buy expressiveness that stacked linear layers cannot, what a convolution assumes about its input (locality and translation invariance) and what attention assumes instead (that any position may matter to any other). Understand the training dynamics you will actually fight: learning rate as the dominant hyperparameter, batch normalization and residual connections as the reason very deep networks converge at all, and vanishing or exploding gradients as the failure they were invented to fix. Finally understand that a model is memory plus arithmetic, since parameter count, activation size and precision are what decide later whether it fits on a device.

**Project:** Train a non-trivial CV model on a custom dataset (50+ classes or unusual domain). Document architecture choices, ablations, and failure modes. Public repo with reproducible training scripts and benchmarks.

### MLOps fundamentals `critical`
**Prerequisites:** Machine learning, Docker & CI/CD
**Unlocks:** AI evaluation, Functional safety for ML, Domain vertical, Data engine & synthetic data, Distributed systems, AI governance engineering
**Resources (ranked, most important first):**
- **Best match:** Book: **Designing Machine Learning Systems**, Chip Huyen (paid, ~$50, about 390 pages). **Must-read**, and short enough to read whole; if time is tight, chapters 5 "Feature Engineering", 7 "Model Deployment and Prediction Service", 8 "Data Distribution Shifts and Monitoring" and 9 "Continual Learning and Test in Production" carry this course.
- [**MLOps Zoomcamp**, DataTalks.Club, modules 2 "Experiment Tracking & Model Management", 4 "Model Deployment" and 5 "Model Monitoring"](https://github.com/DataTalksClub/mlops-zoomcamp) (free), why: MLflow tracking and the model registry, batch versus online serving, and drift monitoring, each done by hand on one running example; module 3's orchestration tooling changes every cohort and can be swapped for whatever you already use
- Coursera: **Machine Learning in Production**, DeepLearning.AI, Andrew Ng (Coursera Plus, about 11 hours). A single course, the successor to the retired MLOps Specialization: the project lifecycle, data-centric iteration and deployment patterns.
- Coursera: **MLOps | Machine Learning Operations Specialization**, Duke University, course 2 "DevOps, DataOps, MLOps" (Coursera Plus), why: the lighter alternative, worth finishing if already started; course 2 holds the transferable ideas, while courses 3 and 4 are vendor-platform tours

**Study approach:** MLOps is the discipline of treating a model as a system that will keep running after you stop looking at it, and the knowledge is mostly about change. Understand that three things version independently, code, data and the trained model, and that reproducing a result means pinning all three, which is why experiment tracking and data versioning exist and why a notebook is not a deliverable. Understand training and serving skew: the same feature computed two different ways in two different places is the classic silent production failure. Understand drift, and the distinction that makes it tractable, data drift meaning the inputs moved and concept drift meaning the relationship moved, because they call for different responses. Understand that an offline metric is a proxy and an online metric is the truth, so a model that improves validation accuracy and degrades the product is a normal outcome rather than a paradox. Understand deployment as a risk-management choice, which is what shadow deployment, canaries and rollback are for, and understand that the monitoring you need is on inputs and predictions, not only on uptime.

**Project:** Take the Phase 1 ML project and add: experiment tracking (MLflow), data versioning (DVC), model registry, drift monitoring, CI/CD for retraining. Architecture diagram in README.

### CUDA & GPU computing `desirable`
**Prerequisites:** C++, Math for ML refresher
**Unlocks:** GPU kernels & profiling
**Resources:**
- **Best match:** NVIDIA DLI: **Fundamentals of Accelerated Computing with Modern CUDA C++** (paid, 8 hours with a cloud GPU). It replaced the older CUDA C/C++ workshop in 2025.
- Coursera: **Introduction to Parallel Programming with CUDA**, Johns Hopkins (Coursera Plus), why: threads, blocks and grids, host and device memory, and kernel launch, as the second course of the GPU Programming Specialization; the other three courses are optional
- Book: *Programming Massively Parallel Processors*, Hwu, Kirk & El Hajj, fourth edition (paid, ~$70), why: the chapters "Compute architecture and scheduling", "Memory architecture and data locality" and "Performance considerations" hold the performance knowledge, warps, tiling and coalescing; the application case studies in the second half are reference

**Study approach:** A GPU is not a fast CPU, and the whole course is about internalizing the difference. Understand the execution model: thousands of threads grouped into warps that execute one instruction together, so a branch taken by only half a warp costs you both paths, and a thread that waits is hidden only if other warps have work ready. Understand that performance is governed by the memory hierarchy rather than by arithmetic: global memory is slow and wants coalesced access, shared memory is fast and must be managed by hand, and tiling exists so data is loaded once and reused many times. Understand the arithmetic-intensity question, whether a kernel is limited by compute or by bandwidth, because it tells you which optimizations can possibly help and which are wasted effort; most deep-learning kernels are bandwidth-bound. Understand that host and device memory are separate and that transfers across the bus often dominate, which is why fusing operations to keep data on the device matters. Never trust a reasoned guess about any of this: a profiler tells you where the time went, and measuring first is the habit the course is really teaching. The node is desirable rather than critical because it underpins the kernel and compiler courses in the edge track and can be skipped by readers who stop at TensorRT.

**Project:** Implement a matrix-multiplication kernel in CUDA C++. Benchmark against `cuBLAS`. Profile with Nsight Compute. Reach >50% of `cuBLAS` performance for at least one tile size. Public on GitHub with profile traces.

---

## PHASE 3: Vision, LLMs & Export

### ONNX & model export `critical`
**Prerequisites:** Deep learning & PyTorch
**Unlocks:** TensorRT, LiteRT & OpenVINO, ML compilers & runtimes
**Resources:**
- **Best match:** PyTorch tutorial ["Export a PyTorch model to ONNX"](https://docs.pytorch.org/tutorials/beginner/onnx/export_simple_model_to_onnx_tutorial.html) with the [`torch.onnx` reference page](https://docs.pytorch.org/docs/stable/onnx.html) (free, two pages), why: the exporter built on `torch.export` that has been the default since PyTorch 2.9, `dynamic_shapes` in place of the deprecated `dynamic_axes`, and checking the exported model's outputs against the original
- [ONNX documentation: "ONNX Concepts"](https://onnx.ai/onnx/intro/concepts.html) (free, one page), why: graph, node, initializer and tensor types, and the opset as a versioned contract between exporter and runtime; the per-operator listing is reference, not reading
- ONNX Runtime documentation, three pages: ["Graph Optimizations in ONNX Runtime"](https://onnxruntime.ai/docs/performance/model-optimizations/graph-optimizations.html), ["Quantize ONNX Models"](https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html) and ["Execution Providers"](https://onnxruntime.ai/docs/execution-providers/) (free), why: what constant folding and operator fusion remove at each optimization level, static versus dynamic quantization, and how a graph is partitioned between a GPU provider and the CPU fallback; the language-binding reference is lookup material

**Study approach:** Export is the moment a model stops being Python and becomes a data structure, and understanding that transition is the point. Understand that a PyTorch model is code executed eagerly, while ONNX is a static graph of typed tensors and operators, so anything decided at runtime, a Python conditional on a tensor's value, a shape computed from the data, a loop over a list, either disappears into a fixed value, has to be rewritten as an explicit graph construct, or fails to export at all. Understand that the current exporter first captures the model with `torch.export` and then translates that program, which is why a failure is usually reported at capture and names the line of Python that could not be made static. Understand the opset as a versioned contract, because an operator your model emits and your runtime does not implement is the single most common export failure and the version number is where you look first. Understand dynamic shapes as the declaration of which dimensions may vary, usually batch and sequence, since fixing them accidentally is what makes an exported model reject real input. Understand that the exported graph is then optimized, folding constants and fusing operators, which is why the graph you inspect does not match your source layer for layer, and why reading it in a viewer such as Netron is a skill worth having. Above all understand numerical verification: an export that runs is not an export that is correct, so compare outputs against the original within a stated tolerance every time.

**Project:** Export the CV model from Phase 2 to ONNX. Benchmark ONNX Runtime on CPU and GPU vs native PyTorch. Document the conversion workflow including any operator workarounds. Publish as a how-to blog post.

### Computer vision `critical`
**Prerequisites:** Deep learning & PyTorch
**Unlocks:** Vision Transformers, Sensor fusion, 3D geometry & SLAM, Functional safety for ML, Perception verification, Bio-digital / medical AI
**Resources:**
- **Best match:** [**Hugging Face Community Computer Vision Course**, units 1 "Fundamentals of Computer Vision", 2 "Convolutional Neural Networks (CNNs)" and 6 "Basic Computer Vision Tasks"](https://huggingface.co/learn/computer-vision-course/unit0/welcome/welcome) (free), why: image formation and preprocessing, convolutional architectures and transfer learning, then classification, detection and segmentation as three separate tasks; units 3 and 4 belong to the next course, and the video, 3D and generative units are outside this one
- [Stanford CS231n, lectures 5 "Image Classification with CNNs", 6 "CNN Architectures" and 9 "Object Detection, Image Segmentation, Visualizing and Understanding"](https://cs231n.stanford.edu/schedule.html), slides on the course site and the 2025 recordings on [YouTube](https://www.youtube.com/playlist?list=PLoROMvodv4rOmsNzYBMe0gJY2XS8AQg16) (free, about 80 minutes each), why: convolution arithmetic and receptive fields, why residual connections won, and the detection machinery of anchors, IoU and non-maximum suppression, for the theory the applied course skips
- Book: *Deep Learning for Vision Systems*, Mohamed Elgendy (paid, ~$50), why: chapter 7 "Object detection with R-CNN, SSD, and YOLO" for how the three detector families differ and how mAP is computed, and chapter 4 "Structuring DL projects and hyperparameter tuning" for running a vision project end to end; the generative chapters 8 to 10 are not needed

**Study approach:** Computer vision is about what a model can and cannot infer from a grid of pixels. Understand the convolution as a learned local filter applied everywhere, which is what gives translation invariance and parameter sharing, and understand the receptive field as the reason a network must be deep before it can reason about anything larger than a texture. Understand that the three tasks are genuinely different problems and not difficulty levels: classification answers what is in the image, detection answers what and where with a box, segmentation answers which pixels belong to the object. Understand the detection machinery that follows from that, anchors, non-maximum suppression and intersection over union, and understand mean average precision well enough to know that a confidence threshold moves precision and recall in opposite directions, which is the decision an edge deployment actually turns on. Understand why data augmentation works and what it quietly assumes about your domain, since an augmentation that is physically impossible for your camera teaches the model a lie. Understand that lighting, motion blur, occlusion and distribution shift are the real failure modes, not the architecture choice.

**Project:** Train YOLOv11 (or current SOTA) on a custom dataset with no public benchmarks. Deploy as a real-time webcam demo. Compare against a classical baseline (Haar/HOG). Report mAP, FPS, and a public confusion-matrix breakdown.

### Vision Transformers `critical`
**Prerequisites:** Computer vision
**Unlocks:** Vision-language models
**Resources:**
- **Best match:** [Hugging Face Community Computer Vision Course, units 3 "Vision Transformers" and 4 "Multimodal Models"](https://huggingface.co/learn/computer-vision-course/unit3/vision-transformers/vision-transformers-for-image-classification) (free), why: patch embedding and attention over patches, fine-tuning a pretrained ViT, and CLIP's shared image and text space with zero-shot classification built on it
- [Dosovitskiy et al., 2020: *An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale*](https://arxiv.org/abs/2010.11929) (free, arXiv), why: image patches as tokens, and the result that the missing inductive bias must be paid for in data
- [Radford et al., 2021: *Learning Transferable Visual Models From Natural Language Supervision*](https://arxiv.org/abs/2103.00020) (free, arXiv), why: contrastive image-text training; sections 1 to 3 carry the method and the zero-shot result, the remaining thirty pages are evaluation detail
- [Kirillov et al., 2023: *Segment Anything*](https://arxiv.org/abs/2304.02643) (free, arXiv), why: promptable segmentation, an image encoder run once and a light mask decoder run per prompt

**Study approach:** The transition this course covers is the replacement of a built-in assumption with learned attention. Understand that a convolution has locality designed into it, while a vision transformer cuts the image into patches, embeds each one as a token and lets every patch attend to every other from the first layer. That buys global context and costs the inductive bias, which is why vision transformers need far more data or far stronger augmentation to match a convolutional network, and why patch size is a direct trade between detail and compute. Understand that attention is quadratic in the number of patches, since that is what makes high-resolution input expensive and drives the windowed and hierarchical variants. Then understand what contrastive language and image pretraining changes: training images against their captions puts pictures and text in one embedding space, so classification becomes a nearest-neighbour comparison against text prompts and new classes need no retraining at all. That is the whole basis of zero-shot vision and of the retrieval work in the project below. Finally understand promptable segmentation as the same shift applied to masks, a model that segments whatever it is pointed at rather than the categories it was trained on. The three papers in publication order are the cleanest route through this, each read for the assumption it drops.

**Project:** Build a CLIP-powered semantic image search over a 10k+ image dataset. Deploy with a vector DB (Chroma or pgvector). Public demo + writeup of the embedding-space exploration (t-SNE visualization, retrieval failure cases).

### LLM fundamentals `critical`
**Prerequisites:** Deep learning & PyTorch
**Unlocks:** LLM serving & inference, Vision-language models, Domain-specific models, AI safety research
**Resources:**
- **Best match:** Coursera: **Generative AI with Large Language Models**, DeepLearning.AI + AWS (Coursera Plus, about 17 hours)
- [Andrej Karpathy: "Let's build GPT: from scratch, in code, spelled out."](https://www.youtube.com/watch?v=kCc8FmEb1nY), YouTube (free, 2 hours). Must-watch.
- [Andrej Karpathy: "Let's build the GPT Tokenizer"](https://www.youtube.com/watch?v=zduSFxRajkE), YouTube (free, 2 hours), why: byte-pair encoding built by hand, which explains token counts, context limits and why models spell and count badly
- [Vaswani et al., 2017: *Attention Is All You Need*](https://arxiv.org/abs/1706.03762) (free, arXiv), why: read section 3 beside Karpathy's code so each equation has a line of implementation next to it; the translation experiments are history

**Study approach:** A language model predicts the next token, and almost everything surprising about these systems follows from that one objective. Understand tokenization first, because it explains the practical oddities: why a model counts letters badly, why rare words and other languages cost more tokens, and why a context limit is measured in tokens rather than words. Understand self-attention as learned retrieval, each position forming a query and comparing it against every other position's key to decide what to pull in, and understand why that is quadratic in sequence length, which is the cost that governs every serving decision later. Understand positional encoding as the patch for attention having no inherent sense of order, and the causal mask as the thing that keeps training honest by hiding the future. Understand the training stages and what each one buys: pretraining gives a model that continues text, instruction tuning gives one that follows requests, preference tuning gives one that answers the way people prefer. Understand sampling, temperature and top-p as the controls over output randomness, and understand that the model has no mechanism for knowing when it is wrong, which is why hallucination is a property of the objective rather than a bug to be patched.

**Project:** Implement a small GPT (10-50M params) from scratch in PyTorch (no `transformers` library). Train on TinyShakespeare. Document the math line-by-line in a notebook. Compare your loss curve to nanoGPT.

### Security fundamentals & threat modeling `critical`
**Prerequisites:** None, this is a starting node
**Unlocks:** OT & industrial security
**Resources:**
- **Best match:** Book: *Threat Modeling: Designing for Security*, Adam Shostack (paid), why: chapters 1 to 4, "Dive In and Threat Model!", "Strategies for Threat Modeling", "STRIDE" and "Attack Trees", about 100 of its 600 pages, are this course: data-flow diagrams, trust boundaries and the two enumeration methods; the rest is reference for practitioners, and a second edition is announced for 2027
- [OWASP Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) (free, one page)
- [MITRE ATT&CK for ICS matrix](https://attack.mitre.org/matrices/ics/) (free, one page), why: the tactics and techniques seen against industrial control systems, as a vocabulary for what an attacker does after getting in; the per-technique detail is reference, not reading

**Study approach:** This course belongs to the safety specialization only, and it is there because safety and security answer different questions about the same system. Safety asks what happens when a component fails at random; security asks what happens when someone makes it fail on purpose, and a hazard analysis that assumes random faults says nothing about an adversary who picks the worst input at the worst moment. The course is built on three ideas. A trust boundary is any place where data or control crosses between parties that should not fully trust each other, and drawing the data-flow diagram of a system with its boundaries marked is the skill everything else hangs on. A structured method, STRIDE or attack trees, turns "what could go wrong" from brainstorming into enumeration, so the result can be reviewed and repeated. And risk ranking decides which of the enumerated threats earn a mitigation, because a list nobody prioritised is not a threat model. For an ML system the diagram gains elements a classic one lacks: the training data, the model file, the camera feed and the update channel are all things an attacker can touch. Cryptographic detail, penetration testing and compliance frameworks are safe to leave alone here; the OT security course two phases later supplies the industrial specifics.

**Project:** A STRIDE threat model of a perception model deployed at the edge: a data-flow diagram from sensor to actuator with trust boundaries, the threats per element (include a poisoned training set, a swapped model file and a spoofed camera), and the five mitigations you would fund first, ranked by risk. Keep it; the OT security course turns it into a zone-and-conduit design.

---

## PHASE 4: Optimization & Specialization

*RAG & vector DBs and LLM fine-tuning moved to the Applied AI roadmap; the edge-relevant part of fine-tuning lives in Domain-specific models (Phase 6).*

### TensorRT `critical`
**Prerequisites:** ONNX & model export, C++
**Unlocks:** Jetson & edge deploy
**Resources:**
- **Best match:** NVIDIA TensorRT documentation, five pages: ["Quick Start Guide"](https://docs.nvidia.com/deeplearning/tensorrt/latest/getting-started/quick-start-guide.html), ["Build Your First Engine"](https://docs.nvidia.com/deeplearning/tensorrt/latest/getting-started/build-your-first-engine.html), ["Working with Quantized Types"](https://docs.nvidia.com/deeplearning/tensorrt/latest/inference-library/work-quantized-types.html) with its "Quantization Workflows" and "Explicit Quantization" pages, ["Working with Dynamic Shapes"](https://docs.nvidia.com/deeplearning/tensorrt/latest/inference-library/work-with-dynamic-shapes.html) and ["Best Practices"](https://docs.nvidia.com/deeplearning/tensorrt/latest/performance/best-practices.html) (free), why: the builder and engine lifecycle, FP16 and INT8 through quantize and dequantize nodes, optimization profiles for variable input shapes, and how to benchmark honestly; the per-layer API listing and the migration notes are reference, not reading
- Udemy: **Full Course on TensorRT, ONNX for Development and Production**, Fikrat Gasimov (paid, ~$15 on sale, about 23 hours), why: the C++ API, engine building inside Docker and deployment on a Jetson, shown end to end; check each quantization step against the pages above, since the course predates the current INT8 workflow

**Certification:** none specific to this course. NVIDIA's certification page listed no Physical AI exam in December 2026; the nearest credentials are the Jetson AI Specialist (free, project-based) and the NVIDIA-Certified Associate exams (paid, $125).

**Study approach:** TensorRT is a compiler, and understanding it that way is the course. Understand that it takes a graph and a target device and produces an engine specialized to that exact GPU, which is why an engine is not portable and must be rebuilt per device and per TensorRT version, a fact that shapes every deployment pipeline you will build. Understand the optimizations it performs, fusing layers so intermediate tensors never reach memory, selecting kernels by benchmarking candidates on your real shapes, and reducing precision, because knowing them tells you why the speedup appears and why it varies so much by model. Understand reduced precision properly: FP16 usually costs almost no accuracy, while INT8 maps a float range onto 256 levels and therefore needs calibration data to decide that range, and a calibration set that does not resemble production is how a fast model becomes a wrong one. Understand where that calibration now lives: in current releases it happens before export, when a quantization toolkit such as NVIDIA's Model Optimizer writes the chosen scales into quantize and dequantize nodes in the ONNX graph, and the builder-side calibrator that older tutorials rely on is deprecated. Understand dynamic shapes and optimization profiles, since a model built for one fixed batch size will refuse the input your application actually sends. Understand why the C++ API matters here: it is how the engine is embedded in a real application with controlled memory and no interpreter in the loop, and it is the part of this skill that is scarce. Finally understand that every precision change is an accuracy claim that has to be measured, not assumed.

**Project (KEYSTONE):** Quantize a YOLO model FP32 → FP16 → INT8 with calibration. Deploy on Jetson Orin Nano. Publish a blog post with the full benchmark table (latency, accuracy, model size, power draw). This is the single most career-defining portfolio project for the edge track.

### LiteRT & OpenVINO `desirable`
**Prerequisites:** ONNX & model export
**Unlocks:** Capstone: Edge inference
**Resources:**
- **Best match:** LiteRT documentation, three pages: ["Post-training quantization"](https://ai.google.dev/edge/litert/conversion/tensorflow/quantization/post_training_quantization), ["LiteRT Delegates"](https://ai.google.dev/edge/litert/performance/delegates) and ["LiteRT for Microcontrollers"](https://ai.google.dev/edge/litert/microcontrollers/overview) (free; LiteRT is the renamed TensorFlow Lite), why: dynamic-range, full-integer and float16 quantization and what each needs, how a delegate claims the operators it supports and leaves the rest on the CPU, and what inference looks like with no operating system and a fixed memory arena
- OpenVINO documentation, three pages: ["Convert to OpenVINO IR"](https://docs.openvino.ai/2026/openvino-workflow/model-preparation/convert-model-to-ir.html), ["Post-training Quantization"](https://docs.openvino.ai/2026/openvino-workflow/model-optimization-guide/quantizing-models-post-training.html) and ["CPU Device"](https://docs.openvino.ai/2026/openvino-workflow/running-inference/inference-devices-and-modes/cpu-device.html) (free), why: the intermediate representation, 8-bit quantization with a calibration set through NNCF, and what the CPU plugin does with threads and precision; this is the Intel path the safety track needs
- [MIT 6.5940 TinyML and Efficient Deep Learning Computing, Song Han, lectures 5 and 6 "Quantization (Part I and II)" and lecture 10 "MCUNet: TinyML on Microcontrollers"](https://hanlab.mit.edu/courses/2024-fall-65940) (free, about 75 minutes each), why: scale and zero point derived, post-training quantization against quantization-aware training, and peak activation memory as the real limit on a microcontroller; the pruning and distillation lectures are worth having but are not this course
- Book: *TinyML*, Pete Warden & Daniel Situnayake (paid, ~$50), why: the chapters "TensorFlow Lite for Microcontrollers", "Optimizing Latency", "Optimizing Energy Usage" and "Optimizing Model and Binary Size" are the part that has not aged, how inference is done with no heap to speak of and kilobytes of RAM; the worked Arduino examples in the first half use old board support and can be skimmed

**Study approach:** This course is about inference where resources are genuinely scarce, and the knowledge is a set of hard constraints rather than a set of techniques. Understand that a microcontroller has no dynamic allocation worth using, so memory is a fixed arena planned in advance, and that the model's size matters less than the peak activation memory a single layer needs. Understand integer quantization as a change of number system: weights and activations become 8-bit integers with a scale and zero point, so arithmetic becomes integer arithmetic, which is what makes it fast on hardware with no floating-point unit. Understand the difference between quantizing after training and training with quantization simulated in the loop, because for small models the second is often the difference between unusable and production-ready. Understand a delegate or plugin as a decision about which operators run on which silicon, and understand that an unsupported operator silently falls back to the slow path, which is the usual explanation for a disappointing benchmark. Understand that the real trade is four-dimensional, accuracy against latency against power against unit cost, and that only the deployment context can resolve it. Readers on the safety track should weight the Intel and OpenVINO material more heavily, because industrial PCs on a plant floor are the usual target there rather than microcontrollers.

**Project:** Deploy a small CV model to a Coral USB accelerator OR Raspberry Pi (CPU). Benchmark against the same model on Jetson. Document the tradeoffs (accuracy vs latency vs power vs cost). Safety track: make the second target an Intel CPU running OpenVINO.

### GPU kernels & profiling `desirable`
**Prerequisites:** CUDA & GPU computing, C++
**Unlocks:** ML compilers & runtimes
**Resources:**
- **Best match:** [Triton tutorials "Vector Addition", "Fused Softmax" and "Matrix Multiplication"](https://triton-lang.org/main/getting-started/tutorials/index.html) (free, three pages), why: how a kernel is written as a blocked tensor program, why fusing a softmax beats the library's separate passes, and how a kernel is benchmarked against a library baseline
- [NVIDIA CUTLASS documentation: "Efficient GEMM in CUDA"](https://docs.nvidia.com/cutlass/latest/media/docs/cpp/efficient_gemm.html) (free, one page), why: how a production matrix multiply is structured as thread-block, warp and instruction-level tiles with a pipelined main loop, which no tutorial conveys
- [NVIDIA Nsight Compute Profiling Guide, section 2.3 "Metrics Guide" and, within section 2.2, the "GPU Speed of Light Roofline Chart", "Memory Workload Analysis" and "Occupancy" report sections](https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html) (free), why: the hardware model the counters describe, the roofline view and what limits occupancy, so you can read a profile instead of guessing; the metrics reference tables are lookup material
- [GPU MODE lectures 8 "CUDA Performance Checklist" and 14 "Practitioner's Guide to Triton"](https://github.com/gpu-mode/lectures) (free, about an hour each), why: current practice in kernel work from people who do it daily, which moves faster than any published course

**Study approach:** Writing a fast kernel is the practice of deciding what lives where in the memory hierarchy, and the knowledge here is mostly about that decision. Understand tiling as the central idea: load a block of data into fast shared memory once, do as much arithmetic on it as possible, then move on, because the alternative is paying global-memory latency repeatedly for the same values. Understand operator fusion as the same thought at graph level, since a chain of elementwise operations that each read and write memory is bandwidth-bound and collapses into one pass. Understand why a domain-specific language like Triton exists: it lets you express the tiling and the memory movement while a compiler handles thread indexing and vectorization, which is where most hand-written CUDA bugs live. Understand occupancy and why more of it is not automatically better, since registers and shared memory are finite and a kernel that uses more of each per thread runs fewer threads at once. Understand the roofline model so you can tell before optimizing whether a kernel is limited by bandwidth or by compute, and therefore which changes could possibly help. The discipline the course is really teaching is that you do not reason about performance, you measure it.

**Project (KEYSTONE):** Write a Triton kernel that beats `torch.matmul` on a specific shape (e.g., long sequence × small head dim, common in transformer inference). Profile with Nsight Compute. Publish the kernel + benchmarks + profiling traces. This is the keystone portfolio project for the compiler half of the edge track.

### AI evaluation `critical`
**Prerequisites:** Deep learning & PyTorch, MLOps fundamentals
**Unlocks:** Perception verification, AI governance engineering
**Resources:**
- **Best match:** Book: *Designing Machine Learning Systems*, Chip Huyen, chapter 6 "Model Development and Offline Evaluation" (paid; the book is already on your shelf from MLOps fundamentals), why: baselines, slice-based evaluation, perturbation and invariance tests and calibration, which is this course in one chapter
- Book: *AI Engineering*, Chip Huyen, chapters 3 "Evaluation Methodology" and 4 "Evaluate AI Systems" (paid, about 100 pages), why: evaluating open-ended outputs, a model used as judge and how far to trust it, and designing an evaluation pipeline; needed only if your track works with LLM or VLM outputs
- [FiftyOne documentation: "Evaluating Models"](https://docs.voxel51.com/user_guide/evaluation.html) (free, one page), why: per-class and per-slice metrics for detection and segmentation, mAP and confusion matrices, and how to pull up the samples a metric is hiding
- [Breck et al., 2017: *The ML Test Score: A Rubric for ML Production Readiness and Technical Debt Reduction*](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/) (free, 10 pages), why: the checklist of tests on data, model and infrastructure that turns evaluation into something a CI job can fail on

**Study approach:** Evaluation is the discipline of knowing whether a change made the system better, and the knowledge that matters is why a single number almost never answers that. Understand that an aggregate metric averages over a population, so a model can gain two points overall while collapsing on night-time images or on the one class that carries the liability: slicing the test set by the conditions you actually care about is what exposes that. Understand the difference between a frozen evaluation set and a moving one, because a test set that quietly absorbs new data stops being comparable across versions, and that comparability is the entire point. Understand the choice of metric as an encoding of what a mistake costs, since precision and recall trade against each other and only the deployment decides which direction is safe. Understand regression testing applied to models: once a tolerance per slice is written down, quantization, pruning and a runtime change become decisions you can approve or reject automatically instead of arguing about. Where outputs are open-ended text, understand a model used as judge for what it is, a cheap correlated proxy that needs its agreement with human labels measured before it is trusted.

**Project:** A regression suite for the Phase 3 CV model: a frozen, sliced test set, per-slice metrics, and a CI job that fails when an INT8 or pruned build loses more than a set tolerance on any slice. If your track works with LLM or VLM outputs, add one LLM-as-judge check and document where it disagrees with human labels.

### Sensor fusion `desirable`
**Prerequisites:** Computer vision, Math for ML refresher
**Unlocks:** none in this graph
**Resources:**
- **Best match:** Coursera: **State Estimation and Localization for Self-Driving Cars**, University of Toronto (Coursera Plus), why: least squares, the Kalman, extended and unscented filters, and GNSS and IMU fusion on a vehicle; it is course 2 of the Self-Driving Cars Specialization and the only one this course needs
- [Cyrill Stachniss lectures "Kalman Filter & EKF" and "Particle Filter and Monte Carlo Localization"](https://www.ipb.uni-bonn.de/online-training-robotics/), YouTube, 2020 (free, about an hour each), why: the two filters derived slowly enough to follow, including where linearization fails
- Book: *Probabilistic Robotics*, Thrun, Burgard & Fox (paid, ~$65), why: chapters 2 "Recursive State Estimation", 3 "Gaussian Filters" and 4 "Nonparametric Filters", about 100 pages, are the theory the rest of this course rests on; the mapping and planning parts are a different course

**Study approach:** Sensor fusion is estimation under uncertainty, and the idea to hold is that a belief about the world is a probability distribution rather than a value. Understand the two-step recursion that follows: a prediction step pushes the belief forward through a motion model and makes it less certain, and an update step pulls it toward a measurement in proportion to how much that measurement is trusted. Understand that the Kalman filter is the exact solution when everything is linear and the noise is Gaussian, that the extended version linearises around the current estimate and therefore drifts or diverges when the system is sharply nonlinear, and that a particle filter abandons the Gaussian assumption entirely and represents the belief with samples, at a cost in compute. Understand the covariance matrix as the honest statement of what you do not know, since a filter that reports tight uncertainty while being wrong is far more dangerous in a vehicle than one that admits doubt. Understand why fusion wins at all: sensors fail in complementary ways, an inertial unit drifts but is fast, GPS is absolute but slow and blocked indoors, a camera is rich but scaleless. Understand time synchronization and frame alignment as first-class concerns, because fusing two correct measurements stamped at different instants produces a confidently wrong answer.

**Project:** Implement Kalman filter and EKF from scratch in C++ on simulated GPS+IMU data. Add a particle filter for non-Gaussian cases. Compare your output against a reference solution from Stachniss exercises.

### RL & imitation learning `critical`
**Prerequisites:** Deep learning & PyTorch
**Unlocks:** NVIDIA Isaac Sim; beyond this graph, modern policy-learning robotics and VLA models
**Resources:**
- **Best match:** [Berkeley CS 285 Deep Reinforcement Learning, Sergey Levine, lectures 2 and 3 "Behavioral Cloning", 4 "RL Basics", 5 "Policy Gradients", 6 "Actor Critic" and 7 "Value-Based RL"](https://rail.eecs.berkeley.edu/deeprlcourse/) (free, recordings linked from the course page), why: imitation and its compounding-error problem first, then the two families of algorithms and how actor-critic joins them; the later lectures on model-based, offline and theoretical RL are graduate depth you can return to
- OpenAI Spinning Up, ["Introduction to RL" parts 1 to 3](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html) and the ["Proximal Policy Optimization"](https://spinningup.openai.com/en/latest/algorithms/ppo.html) page (free, four pages), why: the notation, a taxonomy of algorithms, the policy gradient derived in full, and a readable PPO to compare your own against
- [David Silver's UCL course, lectures 2 "Markov Decision Processes" and 3 "Planning by Dynamic Programming"](https://davidstarsilver.wordpress.com/teaching/) (free, YouTube, 90 minutes each), why: value functions, Bellman equations and policy iteration, the vocabulary everything else assumes
- [Chi et al., 2023: *Diffusion Policy: Visuomotor Policy Learning via Action Diffusion*](https://arxiv.org/abs/2303.04137) (free, arXiv), why: how a policy came to be modeled as a denoising process, which is the shift that defines current manipulation work

**Study approach:** Reinforcement learning is what you use when there is no labeled right answer, only a reward that arrives late, and every difficulty in the field comes from that. Understand the Markov decision process as the frame, states, actions, transitions and reward, and understand the credit-assignment problem: when a reward arrives after a hundred actions, deciding which of them deserved it is the whole challenge. Understand a value function as the expected future reward from a state and a policy as the mapping from state to action, then understand why the two families exist, value-based methods learning what is worth doing and policy-gradient methods adjusting behaviour directly, with actor-critic combining them. Understand exploration against exploitation as an unavoidable tension, and understand on-policy against off-policy as a statement about whether old experience can still be learned from, which is exactly why sample efficiency differs so much between algorithms. Understand reward shaping as the most common source of disaster, since an agent optimises the reward you wrote rather than the behaviour you meant. Then understand why robotics largely moved to imitation: on real hardware, random exploration breaks things and samples are expensive, so behaviour cloning learns from demonstrations instead, and modeling the action distribution with a diffusion process is what makes that work for multimodal tasks where several different motions are all correct.

**Project (KEYSTONE):** Train PPO on Pendulum and CartPole. Then train Behavior Cloning + Diffusion Policy on Robomimic. Deploy at least one policy on Isaac Sim or a real robot arm. Public training curves, rollout videos, and ablations.

### 3D geometry & SLAM `critical`
**Prerequisites:** Computer vision, Math for ML refresher
**Unlocks:** Capstone: Physical AI
**Resources:**
- **Best match:** [Cyrill Stachniss lectures "Camera Parameters - Extrinsics and Intrinsics", "Camera Calibration using Zhang's Method", "Epipolar Geometry Basics" and "Graph-based SLAM using Pose Graphs"](https://www.ipb.uni-bonn.de/msr2-2021) (free, YouTube, about an hour each), why: the projection model, calibration, the two-view constraint and the back end that removes drift, in the clearest free lectures on the subject; the same page lists five-minute summaries of each for review
- [Gao & Zhang: *Introduction to Visual SLAM: From Theory to Practice*](https://github.com/gaoxiang12/slambook-en) (free PDF and code from the authors; Springer print edition paid), why: the chapters "3D Rigid Body Motion", "Lie Group and Lie Algebra", "Cameras and Images", "Visual Odometry: Part I" and "Loop Closure" are the implementation companion, each with working C++; the dense mapping chapter is optional
- [Barfoot: *State Estimation for Robotics*, second edition, the chapters "Primer on Three-Dimensional Geometry" and "Matrix Lie Groups"](https://asrl.utias.utoronto.ca/~tdb/bib/barfoot_ser24.pdf) (free PDF from the author), why: the rigorous treatment of rotations and poses, for when a derivation elsewhere moves too fast; the remaining 450 pages are a graduate estimation course

**Study approach:** This course is about recovering geometry and motion from images, and it rests on a small number of facts about projection. Understand the pinhole camera model and why calibration is non-negotiable: intrinsics turn pixels into rays, and lens distortion left uncorrected bends every straight line in your reconstruction. Understand that a single image cannot give depth, which is why two views are needed, and understand epipolar geometry as the constraint linking them: a point in one image must lie on a known line in the other, and that constraint is what makes matching tractable and triangulation possible. Understand monocular scale ambiguity, that one moving camera recovers the shape of a trajectory but not its size, and why stereo baselines and inertial measurements are the usual cures. Understand pose as an element of a group rather than a vector, because that is why rotations cannot be averaged naively and why Lie-group machinery appears at all. Understand drift as the defining failure: small per-frame errors compound, so a front end tracks locally while a back end optimises globally, and loop closure is the moment the system recognises a place it has been and corrects the accumulated error. Understand why absolute and relative trajectory error are both reported, since one measures global consistency and the other local accuracy.

**Project:** Calibrate a real camera with OpenCV, then build a minimal stereo or monocular visual odometry pipeline on a public dataset (KITTI or TUM RGB-D) and compare its trajectory against ground truth (ATE and RPE). Add bundle adjustment or loop closure and show the drift it removes.

### Functional safety for ML `critical`
**Prerequisites:** MLOps fundamentals, Computer vision
**Unlocks:** ML safety assurance; beyond the graph, senior roles in regulated industries (industrial, medical, automotive)
**Resources:**
- **Best match:** Book: *Embedded Software Development for Safety-Critical Systems*, Chris Hobbs, third edition (paid, ~$80, about 370 pages), why: how IEC 61508 and ISO 26262 requirements become real engineering; the opening background part on standards, safety cases and failure analysis and the design-patterns part on redundancy, diagnostics and watchdogs carry this course, while the coding and tool-verification parts are reference
- [IEC Advisory Committee on Safety: *IEC 61508 & Functional Safety*](https://assets.iec.ch/public/acos/IEC%2061508%20&%20Functional%20Safety-2022.pdf) (free, 24 slides, 2022), why: the standard's own short account of the safety lifecycle, hazard and risk analysis, safety integrity levels and the split between random hardware and systematic failures
- [Salay, Queiroz & Czarnecki, 2017: *An Analysis of ISO 26262: Using Machine Learning Safely in Automotive Software*](https://arxiv.org/abs/1709.02435) (free, arXiv), why: a clause-by-clause account of where a learned component breaks the assumptions of a classical safety standard, which is the open problem this course exists to frame

**Study approach:** Functional safety is an argument, not a feature, and the knowledge is the structure of that argument. Understand that it begins with hazard analysis rather than with design: you identify what harm the system could cause, how severe and how likely it is, and how easily it could be avoided, and only then does a required integrity level follow. Understand the distinction between random failure, a component breaking at a rate you can estimate, and systematic failure, a design being wrong in a way no amount of operating time reveals, because machine learning sits almost entirely in the second category and classical reliability numbers simply do not apply to it. Understand why the standards demand a specification you can verify against, which is precisely what a learned model lacks: its behaviour is defined by its training data, so the usual chain from requirement to test case is broken. Understand the standard mitigations that follow from accepting that, keeping the model outside the safety function, constraining it with a simpler monitor that can be verified, and designing a safe state the system falls into when confidence drops. Understand that documentation and traceability are not bureaucracy here but the deliverable itself. This node teaches the classical frame; the machine-learning methods that plug into it come in *Perception verification* and *ML safety assurance*.

**Project:** Write a safety case for a hypothetical industrial ML deployment (e.g., conveyor-belt defect detection at SIL-2). Map model components to IEC 61508 requirements. Identify gaps between current ML practice and standards. Publish as a public document: there are very few examples online, so this alone signals expertise.

---

## PHASE 5: Deploy & Build

*Multi-agent systems moved to the Applied AI roadmap.*

### Domain vertical `critical`
**Prerequisites:** Deep learning & PyTorch, MLOps fundamentals
**Unlocks:** OT & industrial security, Domain-specific models, AI systems architecture, Bio-digital / medical AI
**Resources by vertical:**
- **Best match:** Industrial and mining: [OPC UA Part 1 "Overview and Concepts"](https://reference.opcfoundation.org/Core/Part1/v105/docs/) (free online), why: the idea that a machine publishes a typed, browsable address space rather than raw registers, plus the security and subscription model every plant integration assumes; [Part 3 "Address Space Model"](https://reference.opcfoundation.org/Core/Part3/v105/docs/) is the reference to open when a node class is unclear. Pair it with Coursera **Advanced Manufacturing Process Analysis**, University at Buffalo (Coursera Plus), one course of the Digital Manufacturing & Design Technology Specialization, for how production data is captured and used
- Medical: Coursera **AI for Medical Diagnosis**, DeepLearning.AI (Coursera Plus), course 1 of the AI for Medicine Specialization, why: class imbalance, patient-level splits and sensitivity against specificity on real imaging data; plus [DICOM PS3.1 "Introduction and Overview"](https://dicom.nema.org/medical/dicom/current/output/html/part01.html) (free online, the shortest part of the standard), why: how an image carries its acquisition metadata and patient identity, which is what makes medical data both usable and legally heavy
- Automotive: Coursera **Introduction to Self-Driving Cars**, University of Toronto (Coursera Plus), course 1 of the Self-Driving Cars Specialization, why: the perception, planning and control stack and its module on safety assurance; plus [SAE J3016, *Taxonomy and Definitions for Terms Related to Driving Automation Systems*](https://www.sae.org/standards/content/j3016_202104/) (free download, about 40 pages), why: the levels of automation and the terms operational design domain and fallback, which every automotive requirement is written in
- Energy: [Mackiewicz, 2006: *Overview of IEC 61850 and Benefits*](https://library.e.abb.com/public/7ce525aadd2a42588ca676cf7d125a61/3BUS095131_en_IEC61850_Overview_and_Benefits_Paper_General.pdf) (free, 8 pages), why: substation data modeling with logical nodes, and the real-time messaging constraints that grid telemetry imposes on anything reading it

**Study approach:** This node exists because the hardest part of applied machine learning is usually not the model but knowing what the data means, and that knowledge is sector-specific. Pick exactly one vertical and understand its physical process well enough to say what a sensor reading physically represents, what a normal day looks like and what an abnormal one costs, because that is what lets you tell a real anomaly from an artifact. Understand who is accountable when the system is wrong and what evidence that person needs, since in every one of these sectors the decision to deploy is made by someone who will answer for it. Understand the regulatory frame as a design input rather than paperwork: it determines what you may log, how long you must keep it and what you must be able to prove afterwards. Understand the vocabulary precisely, not to sound fluent but because the same word means different things in different industries, and a mistranslated requirement is the expensive kind of error. Depth in one vertical is worth more than familiarity with four: it is the part of this profile that no model and no code assistant supplies.

**Project:** A vertical-specific demo that a non-ML expert in that vertical would recognize as their problem. Examples: industrial defect detection on synthetic factory imagery; medical chest X-ray classifier with FDA-aligned evaluation framework; automotive lane-keeping with ISO-26262-style failure-mode docs.

### Jetson & edge deploy `critical`
**Prerequisites:** TensorRT, Docker & CI/CD
**Unlocks:** Vision-language models, NVIDIA Isaac Sim, Capstone: Edge inference, AI fleet architect, Capstone: Physical AI, Neuromorphic computing
**Resources:**
- **Best match:** NVIDIA Jetson documentation, three pages: [Jetson Linux Developer Guide, "Platform Power and Performance" for the Orin Nano, Orin NX and AGX Orin series](https://docs.nvidia.com/jetson/archives/r36.5/DeveloperGuide/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html), Jetson AI Lab ["SSD + Docker Setup"](https://www.jetson-ai-lab.com/tutorials/ssd-docker-setup), and the DeepStream ["Quickstart Guide"](https://docs.nvidia.com/metropolis/deepstream/dev-guide/text/DS_Quickstart.html) with its ["GStreamer Plugin Overview"](https://docs.nvidia.com/metropolis/deepstream/dev-guide/text/DS_plugin_Intro.html) (free), why: `nvpmodel` power modes, `jetson_clocks` and thermal management, containers on NVMe storage matched to the JetPack release, and a decode, inference and tracking pipeline assembled from plugins
- NVIDIA DLI: **Getting Started with AI on Jetson Nano** (free, 8 hours), why: a guided first pass at collecting data, training and running inference on the board, and the course behind the Jetson AI Specialist certificate; written for the older Nano, so expect small differences on an Orin
- Book: *AI at the Edge*, Situnayake & Plunkett (paid, ~$50), why: chapters 3 "The Hardware of Edge AI", 8 "Designing Edge AI Applications" and 10 "Evaluating, Deploying, and Supporting Edge AI Applications" give the conceptual framing, how an edge deployment is designed around power, connectivity and physical access; the three use-case chapters at the end are optional
- Hardware: Jetson Orin Nano Super developer kit (~$399 since the mid-2026 price rise), why: an emulator cannot reproduce a thermal envelope, and that is where edge projects actually fail

**Study approach:** Deploying to a device is a different discipline from deploying to a server, and the knowledge is the list of things a datacentre quietly gave you for free. Understand that a Jetson shares one memory pool between CPU and GPU, which removes the copy you were used to paying for but makes memory a single hard ceiling your model and your video pipeline must fit inside together. Understand thermal throttling as the defining edge failure: the board meets its latency target for ten minutes and then silently slows down, so a benchmark that was not run to thermal equilibrium is not a benchmark. Understand the power modes as an explicit trade of watts for throughput, because an enclosure or a battery, not the model, usually sets the budget. Understand that the software stack is versioned as a whole, so the JetPack release pins the driver, CUDA and TensorRT versions together, which is why an engine built elsewhere will not load and why containers are how this is kept sane. Understand that the device is physically remote and occasionally unreachable, which makes over-the-air updates, a safe rollback and local buffering during a network outage part of the design rather than later additions. Understand that the camera and decode path often costs more than inference, so the pipeline, not the model, is what you profile first.

**Project:** End-to-end edge deployment pipeline on Jetson: TensorRT-optimized model + DeepStream pipeline + Docker container + remote OTA updates + basic monitoring (Prometheus). Public architecture diagram and a writeup of one production gotcha you discover.

### LLM serving & inference `critical`
**Prerequisites:** LLM fundamentals, Docker & CI/CD
**Unlocks:** none in this graph
**Resources:**
- **Best match:** [Kwon et al., 2023: *Efficient Memory Management for Large Language Model Serving with PagedAttention*](https://arxiv.org/abs/2309.06180) (free, arXiv), why: the vLLM paper; why the key-value cache fragments memory, how paging it in fixed blocks fixes that, and how continuous batching schedules requests on top
- vLLM documentation, two pages: ["Optimization and Tuning"](https://docs.vllm.ai/en/latest/configuration/optimization.html) and ["Automatic Prefix Caching"](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching.html) (free), why: the memory and scheduler settings that actually move the numbers, preemption when the cache runs out, and reuse of a shared prompt prefix; the rest of the site is an API listing
- [Zheng et al., 2023: *SGLang: Efficient Execution of Structured Language Model Programs*](https://arxiv.org/abs/2312.07104) (free, arXiv), why: RadixAttention for automatic cache reuse across requests and compressed state machines for constrained output; the sections on those two techniques are the part to read
- Book: *AI Engineering*, Chip Huyen, chapter 9 "Inference Optimization" (paid, about 45 pages), why: latency metrics, model-level against service-level optimization and what each costs, which puts these numbers in the context of a product decision

**Study approach:** Serving a language model is a memory-management problem disguised as a latency problem. Understand that generation has two distinct phases: a prefill pass that processes the whole prompt in parallel and is compute-bound, then decoding that emits one token at a time and is bound by memory bandwidth, which is why time to first token and tokens per second are separate numbers that respond to different fixes. Understand the key-value cache as the dominant consumer of GPU memory: it grows with sequence length and with every concurrent request, so it, not the weights, usually decides how many users one GPU can serve. Understand paged attention as the insight that this cache can be managed in fixed blocks like virtual memory, which removes the fragmentation that made naive serving waste most of its memory. Understand continuous batching as the scheduling counterpart, admitting and retiring requests mid-flight instead of waiting for a batch to finish together, and understand the trade it makes between throughput and tail latency. Understand prefix caching as the reason a shared system prompt should be paid for once. Understand quantization here as a memory decision rather than a speed one, since a smaller model leaves more room for cache and therefore more concurrency. Every tuning choice should move time to first token, tokens per second, or memory under concurrency, and if it moves none of them it was not a tuning choice.

**Project:** Serve a 4-bit quantized open model (AWQ or GPTQ) with vLLM on one GPU, load-test it at increasing concurrency, and publish latency percentiles, throughput and cost per million tokens against the FP16 baseline. Edge-track readers: repeat the measurement on a Jetson and compare.

### ML compilers & runtimes `desirable`
**Prerequisites:** GPU kernels & profiling, ONNX & model export
**Unlocks:** Capstone: Edge inference
**Resources:**
- **Best match:** [*Machine Learning Compiler* course notes, Tianqi Chen and others, chapters 2 "Tensor Program Abstraction", 3 "End to End Model Execution", 4 "Automatic Program Optimization" and 7 "Computational Graph Optimization"](https://book.mlc.ai/) with the matching [recorded lectures](https://mlc.ai/summer22/schedule) (free), why: the one open course that treats ML compilation as a subject, covering the program and schedule split, lowering a whole model, search-based tuning and graph rewrites; chapters 5 and 6 on framework integration and GPU targets can follow when needed
- [MLIR Toy tutorial, chapters 2 "Emitting Basic MLIR", 3 "High-level Language-Specific Analysis and Transformation", 5 "Partial Lowering to Lower-Level Dialects for Optimization" and 6 "Lowering to LLVM and CodeGeneration"](https://mlir.llvm.org/docs/Tutorials/Toy/) (free), why: what a dialect is and what happens at each lowering step, which is the structure every modern compiler stack now shares; chapters 1, 4 and 7 are language front-end detail
- ExecuTorch documentation, two pages: ["How ExecuTorch Works"](https://docs.pytorch.org/executorch/stable/intro-how-it-works.html) and ["Understanding Backends and Delegates"](https://docs.pytorch.org/executorch/stable/compiler-delegate-and-partitioner.html) (free), why: ahead-of-time export to a program file and the partitioner that hands subgraphs to a hardware backend, so the abstractions land on something you can actually ship to a device

**Study approach:** An ML compiler turns a description of what to compute into a decision about how, and the knowledge here is that separation. Understand that a model graph says nothing about loop order, tiling, memory layout or which hardware unit runs what, and that a schedule is exactly the set of those choices, which is why the same tensor program can differ by an order of magnitude in speed. Understand the lowering pipeline: a high-level graph is rewritten through progressively more hardware-specific representations until it becomes machine code, with each level able to apply the optimizations only it has the information for. Understand operator fusion and layout transformation as the passes that matter most in practice, because they are what remove memory traffic. Understand autotuning as a search over schedules measured on real hardware rather than predicted, and understand why that search exists at all: performance depends on cache sizes and memory behaviour no model captures. Understand the fundamental tension this field lives with, that a handwritten kernel beats a compiler on the shape it was written for while a compiler covers every other shape, which is why production stacks mix both. Keep a profiler open throughout, since a compiler pass is worth exactly what it measurably saves.

**Project:** Take one model through two compile paths to the same target (TensorRT and one of TVM or ExecuTorch), compare latency and memory, and explain the difference from the generated kernels or the profiler trace. Bonus: write one custom operator lowering or fusion pass and measure it.

### Data engine & synthetic data `desirable`
**Prerequisites:** Deep learning & PyTorch, MLOps fundamentals
**Unlocks:** none in this graph
**Resources:**
- **Best match:** [Andrej Karpathy: keynote at the CVPR 2021 Workshop on Autonomous Driving](https://www.youtube.com/watch?v=g6bOwQdCJrc), YouTube (free, about 30 minutes), why: the data engine as a loop, deploy in shadow mode, write triggers that find disagreement, mine those cases from the fleet, label and retrain, shown at the scale where it was invented
- [FiftyOne documentation: "FiftyOne Brain"](https://docs.voxel51.com/brain.html) (free, one page), why: uniqueness, mistakenness, hardness and near-duplicate detection as computable scores, which is where dataset improvement actually comes from
- [Tobin et al., 2017: *Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World*](https://arxiv.org/abs/1703.06907) (free, arXiv, 8 pages), why: the original argument that enough variation in simulation makes reality look like one more variation
- [NVIDIA Omniverse documentation: "Replicator"](https://docs.omniverse.nvidia.com/extensions/latest/ext_replicator.html) (free), why: randomizers, annotators and writers, the three objects that turn a scene into labelled images with exact depth, masks and poses; the getting-started and randomizer pages are enough, the API listing is reference

**Study approach:** The knowledge here is that a dataset is a system with a lifecycle, not a file you were given. Understand active learning as the core move: the samples worth labeling are the ones the current model is least sure about or that an ensemble disagrees on, so labeling effort is spent where it changes the model rather than uniformly. Understand label quality as a ceiling on achievable accuracy, since inconsistent or wrong labels cap performance no architecture can lift, which is why auditing a sample of labels is worth more than another training run. Understand near-duplicate and redundancy analysis, because a dataset that looks large and is actually one scene photographed repeatedly teaches far less than its size suggests. Understand the sim-to-real gap and why domain randomization addresses it: a model trained across wildly varied textures, lighting and camera poses is forced to rely on features that survive the change to reality. Understand that synthetic data's real advantage is perfect, free ground truth for things a human cannot label well, exact depth, segmentation masks, object poses, and its real limitation is that it only contains the failure modes you thought to simulate. Understand why every addition must be measured on a held-out real test slice: synthetic data that improves nothing is the normal outcome, and only measurement separates it from the case that works.

**Project:** Close the loop once on your CV model: mine a few hundred hard examples from unlabelled data, label them, retrain, and show the per-slice gain. Then add a synthetic set for one rare case generated with Omniverse Replicator and report whether it improved the real-data test slice.

### Perception verification `critical`
**Prerequisites:** Computer vision, AI evaluation
**Unlocks:** ML safety assurance
**Resources:**
- **Best match:** [Angelopoulos & Bates: *A Gentle Introduction to Conformal Prediction and Distribution-Free Uncertainty Quantification*](https://arxiv.org/abs/2107.07511), arXiv (free), why: how to turn any model's scores into prediction sets with a guaranteed coverage rate, with no assumption about the model; sections 1 and 2 are the method, the later sections are extensions
- [Guo et al., 2017: *On Calibration of Modern Neural Networks*](https://arxiv.org/abs/1706.04599) (free, arXiv), why: the measurement that modern networks are overconfident, expected calibration error as the metric, and temperature scaling as the one-parameter repair
- [Hendrycks & Dietterich, 2019: *Benchmarking Neural Network Robustness to Common Corruptions and Perturbations*](https://arxiv.org/abs/1903.12261) (free, arXiv), why: the corruption taxonomy and the finding that accuracy on clean data says little about accuracy in weather, blur and noise
- [Book: *Introduction to Neural Network Verification*, Aws Albarghouthi](https://arxiv.org/abs/2109.10317) (free, arXiv and verifieddeeplearning.com, about 150 pages), why: the clearest entry to formal methods for networks; the opening part on what a correctness property is and the part on abstraction-based verification are what the project needs, the constraint-solving part is optional

**Study approach:** This course answers a question evaluation cannot: not how often the model is right, but when its output may be relied upon. Understand calibration first, and the uncomfortable fact that a network's softmax score is not a probability, since modern networks are systematically overconfident and a reported 0.99 does not mean right ninety-nine times in a hundred. Understand conformal prediction as the repair: using a held-out set to convert raw scores into a set of labels that provably contains the truth at a chosen rate, where the width of that set, rather than a point prediction, is the honest statement of uncertainty. Understand out-of-distribution detection as a separate problem from accuracy, because the dangerous case is not a wrong answer on a familiar scene but a confident answer on a scene unlike anything in training, and a system that can say it does not know can fall back to a safe state. Understand corruption robustness as the operational version of the same concern, which is why a corruption suite should be matched to the site's real conditions rather than taken from a benchmark. Understand what formal verification can prove today and what it cannot: local robustness properties on small networks, not a global guarantee about a detector, so it is one piece of evidence in a safety argument rather than the argument itself.

**Project:** A verification report for your CV model: accuracy under a corruption suite matched to the site (dust, glare, low light), an OOD detector with its false-alarm rate, conformal prediction sets at a stated coverage, and one formally verified local robustness property on a small classifier head. Write it as evidence a safety case could cite.

### OT & industrial security `critical`
**Prerequisites:** Domain vertical, Security fundamentals & threat modeling
**Unlocks:** Capstone: Safety case
**Resources:**
- **Best match:** [ISA Global Cybersecurity Alliance: *Quick Start Guide: An Overview of ISA/IEC 62443 Standards*](https://21577316.fs1.hubspotusercontent-na1.net/hubfs/21577316/2023%20ISA%20Website%20Redesigns/ISAGCA/PDFs/ISAGCA%20Quick%20Start%20Guide%20FINAL.pdf) (free PDF, short), why: zones, conduits and security levels, and the division of responsibility between asset owner, integrator and product supplier
- [NIST SP 800-82 Rev. 3, *Guide to Operational Technology (OT) Security*, section 2 "OT Overview" and section 5 "OT Cybersecurity Architecture"](https://csrc.nist.gov/pubs/sp/800/82/r3/final) (free, two sections of a 300-page guide), why: how control systems are built and why their priorities differ from IT, then defence in depth, segmentation and the layered reference architecture; the control-catalogue appendices are lookup material
- [E-ISAC and SANS, 2016: *Analysis of the Cyber Attack on the Ukrainian Power Grid*](https://media.kasperskycontenthub.com/wp-content/uploads/sites/43/2016/05/20081514/E-ISAC_SANS_Ukraine_DUC_5.pdf) (free PDF), why: one real attack traced from a phishing mail through remote access to opened breakers, which teaches the realistic path better than any abstract threat model
- Book: *Industrial Network Security*, Eric Knapp, third edition (paid), why: chapter 6 "Industrial Network Protocols" for what Modbus, DNP3 and the fieldbuses do and do not authenticate, and chapter 11 "Implementing Security and Access Controls" for the segmentation designs that contain them

**Study approach:** Operational technology security is not enterprise security with different equipment, and understanding why is the course. Understand that the priorities invert: in an office, confidentiality usually comes first, while on a plant floor availability and safety come first, because stopping a process can be more dangerous than leaking data, and that single inversion explains why you cannot patch on a schedule, reboot for updates or run an intrusive scan on a live line. Understand the Purdue model as the layered picture of a plant, from sensors and controllers up through supervisory systems to the business network, and understand zones and conduits as the formalization of it: group assets by required security level and make every crossing an explicit, inspected path. Understand that industrial protocols were designed for trusted networks, so many carry no authentication at all, which is why segmentation and monitoring do the work that authentication cannot. Understand the realistic attack paths, remote maintenance access, an engineering workstation, the supply chain and a contractor's laptop, rather than the dramatic ones. Understand where machine learning changes the picture: an inference box is a new network participant with an update channel and often a camera feed, so a poisoned model or a spoofed feed becomes a plant-floor concern. Keep the distinction from functional safety explicit, since a safety case argues about faults and a security case argues about an adversary, and each needs its own evidence.

**Project:** A zone-and-conduit design for an ML inference box added to a plant cell: threat model, target security levels, segmentation, update path and remote-access policy, mapped to IEC 62443-3-3 requirements. Include how a compromised model or camera feed would be detected.

### AI safety & governance `desirable`
**Prerequisites:** Deep learning & PyTorch
**Unlocks:** none in this graph; background for AI governance engineering in Phase 6
**Why:** EU AI Act is in force. Vocabulary tier: pair with the implementation-oriented *AI governance engineering* node in Phase 6 for the full profile.
**Resources:**
- **Best match:** [Ethics of AI, University of Helsinki](https://ethics-of-ai.mooc.fi/) (free, seven short chapters)
- [EU AI Act, Chapter III Section 2 "Requirements for high-risk AI systems" (Articles 8 to 15)](https://artificialintelligenceact.eu/section/3-2/) with [Annex III](https://artificialintelligenceact.eu/annex/3/) (free, about 15 pages), why: the obligations themselves and the list of uses that trigger them, since secondary summaries paraphrase both badly; the rest of the Act is procedure
- [Goodfellow, Shlens & Szegedy, 2014: *Explaining and Harnessing Adversarial Examples*](https://arxiv.org/abs/1412.6572) (free, arXiv, 11 pages), why: why adversarial examples exist at all, a consequence of near-linear behaviour in high dimensions
- [Madry et al., 2017: *Towards Deep Learning Models Resistant to Adversarial Attacks*](https://arxiv.org/abs/1706.06083) (free, arXiv), why: adversarial training as the defence that holds, framed as a min-max problem, and what it costs in accuracy and compute

**Study approach:** The knowledge here has two halves that are usually taught apart and belong together. On the governance side, understand that regulation is organised by risk rather than by technology: a use case is classified, and that classification, not the model, determines the obligations, which is why the same network can be unregulated in one product and high-risk in another. Understand the recurring requirements across frameworks, data governance, documentation, human oversight, accuracy and robustness claims, logging, and post-market monitoring, because they are the same list in different wording and they mostly amount to being able to show afterwards what the system did and why. On the technical side, understand adversarial examples as a direct consequence of high-dimensional decision boundaries: a perturbation too small to see can cross one, so this is a property of the models rather than a bug in a particular one. Understand that adversarial training is the defence that holds up and that it costs accuracy, and understand data poisoning and prompt injection as the same lesson at different layers, that any input a model treats as instruction is an attack surface. Understand why these halves meet: the robustness claim a regulation requires you to make is exactly the one adversarial work shows is hard to support.

**Project:** Red-team an open model for adversarial inputs: prompt injection on an LLM, or an adversarial patch against your perception model. Document successful attacks, propose mitigations, validate them with an eval harness. Public writeup. Bonus: contribute a finding to a public AI red-teaming benchmark.

---

## PHASE 6: Integration

### Distributed systems `critical`
**Prerequisites:** MLOps fundamentals, Docker & CI/CD
**Unlocks:** AI systems architecture
**Resources:**
- **Best match:** Book: **Designing Data-Intensive Applications**, Martin Kleppmann (paid, ~$60; second edition with Chris Riccomini, 2026, 670 pages), why: read for its whole argument, but the five chapters on replication, partitioning (called sharding in the second edition), transactions, "The Trouble with Distributed Systems" and "Consistency and Consensus" are the ones that change how you think; they are chapters 5 to 9 of the first edition and sit one place later in the second. The storage-engine and batch-processing chapters are useful context
- [Martin Kleppmann: *Distributed Systems* lecture series, University of Cambridge](https://www.youtube.com/playlist?list=PLeKd45zvjcDFUEv_ohr_HdUFe97RItdiB), YouTube, with the [lecture notes](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf) (free, eight lectures), why: the same author on the theory the book compresses, physical and logical clocks, broadcast ordering, replication and consensus, each with the failure case that motivates it

**Study approach:** The knowledge here is a short list of impossibilities, and everything else in distributed systems is a response to them. Understand that a network can neither be trusted nor be distinguished from a slow machine, so a node cannot tell a dead peer from a late one, which is why timeouts are guesses and why consensus protocols exist at all. Understand replication as a trade rather than a feature: copying data buys availability and read capacity and costs you a single truth, which is what consistency models are for, and understand why strong consistency means coordination and therefore latency while eventual consistency means answering fast and reconciling later. Understand partitioning as the only way to scale writes, along with the costs it brings, a key that must be chosen well, hot spots when it is not, and queries that must now reach many nodes. Understand idempotency and at-least-once delivery, because a retry you cannot distinguish from a duplicate is the most common data-corrupting bug in a pipeline. Understand why time is unreliable across machines, which is why ordering is established with logical clocks rather than timestamps. Then read the whole of it with the edge case in mind: thousands of devices on bad networks, each with a local model, is the hardest version of every problem in the book.

**Project:** Design (in writing) a distributed inference system for 1000 concurrent users with sub-100ms latency. Cover replication, partitioning, drift detection, OTA model updates. Submit for peer review on a forum (e.g., HackerNews's "Show HN", or a serious engineering blog).

### Vision-language models `critical`
**Prerequisites:** Vision Transformers, Jetson & edge deploy, LLM fundamentals
**Unlocks:** none in this graph
**Resources:**
- **Best match:** [Jetson AI Lab: "TensorRT Edge-LLM on Jetson"](https://www.jetson-ai-lab.com/tutorials/tensorrt-edge-llm) (free, one tutorial), why: the fastest route to a vision-language model on real hardware, quantization, ONNX export, engine build and C++ inference, with the settings that make it fit
- [Liu et al., 2023: *Visual Instruction Tuning*](https://arxiv.org/abs/2304.08485) (free, arXiv), why: the LLaVA paper; a vision encoder, a learned projection and a language model joined into one, which is the architecture nearly every edge VLM still follows
- [TensorRT Edge-LLM documentation: "Overview"](https://nvidia.github.io/TensorRT-Edge-LLM/overview.html) and the feature pages "FP8 KV Cache" and "KV Cache Reuse" (free), why: the export, build and runtime stages, the supported model list and the cache settings that decide memory; the C++ API listing is reference, and where the pages are thin the source is the documentation
- [NVIDIA technical blog: "Getting Started with Edge AI on NVIDIA Jetson: LLMs, VLMs, and Foundation Models for Robotics"](https://developer.nvidia.com/blog/getting-started-with-edge-ai-on-nvidia-jetson-llms-vlms-and-foundation-models-for-robotics/) (free, one article), why: which model sizes fit which Jetson module, and how the pieces are assembled into one pipeline

**Study approach:** A vision-language model is two models joined by a projection, and understanding that join is what makes its behaviour and its cost predictable. Understand that a vision encoder turns an image into a set of tokens, a small learned projection maps them into the language model's embedding space, and the language model then treats them as if they were words, which is why an image can cost hundreds or thousands of tokens of context and why resolution is a direct cost decision rather than a quality setting. Understand what that buys at the edge: open-ended questions about a scene without a trained class list, which is exactly what classical detection cannot do. Understand the three resources that bind on a device, weights, key-value cache and the vision encoder's activations, competing for one memory pool, and understand why the usual response is an aggressively quantized language model paired with a reduced number of image tokens. Understand the latency structure, a largely fixed cost to encode the image and then token-by-token generation, so prompt-to-first-word and words-per-second are separate measurements. Understand the honest limits before building on it: these models hallucinate detail that is not in the image, read small text poorly and give no calibrated confidence, which is why they belong in assistive and triage roles rather than in a control loop.

**Project:** Deploy a recent VLM from the TensorRT Edge-LLM SDK's supported list (Qwen3, InternVL3 or Phi-4-Multimodal when this was written) on Jetson Orin. Benchmark prompt-to-output latency and memory under realistic loads. Document end-to-end on a blog post.

### Domain-specific models `desirable`
**Prerequisites:** LLM fundamentals, Domain vertical
**Unlocks:** none in this graph
**Resources:**
- **Best match:** Hugging Face PEFT documentation, three pages: the [LoRA conceptual guide](https://huggingface.co/docs/peft/conceptual_guides/lora), the ["LoRA" developer guide](https://huggingface.co/docs/peft/developer_guides/lora) and the ["Quantization" guide](https://huggingface.co/docs/peft/developer_guides/quantization) (free), why: LoRA and QLoRA are what you will actually run, so take rank and target-module selection, adapter merging, and loading a 4-bit base model under an adapter
- [Hu et al., 2021: *LoRA: Low-Rank Adaptation of Large Language Models*](https://arxiv.org/abs/2106.09685) (free, arXiv), why: why a low-rank update is enough, and the result that the adapter can be merged back with no inference cost
- [Dettmers et al., 2023: *QLoRA: Efficient Finetuning of Quantized LLMs*](https://arxiv.org/abs/2305.14314) (free, arXiv), why: 4-bit base weights with a higher-precision adapter, which is what puts this work on one ordinary GPU
- [Hugging Face LLM Course, chapter 11 on supervised fine-tuning](https://huggingface.co/learn/llm-course/chapter11/1) (free, a few hours), why: chat templates and dataset formatting, the training loop, LoRA in practice and evaluation, which is where most of the practical difficulty sits

**Study approach:** Fine-tuning changes how a model talks, rarely what it knows, and understanding that distinction saves most of the wasted effort in this subject. Understand parameter-efficient tuning concretely: a low-rank adapter freezes the original weights and learns a small pair of matrices alongside them, which is why it needs a fraction of the memory, produces an artifact of megabytes rather than gigabytes, and can be swapped or merged per domain. Understand that quantized training pushes this further by holding the base model in 4-bit while the adapter stays in higher precision, which is what puts this work on one ordinary GPU. Understand catastrophic forgetting and why adapters mitigate it, since the base weights are never touched. Understand how to decide whether you need this at all: a better prompt or retrieval usually fixes missing facts, while fine-tuning is the right instrument for format, tone, a specialized vocabulary and a task the base model performs inconsistently. Understand that the dataset is the project, because a few thousand clean, consistent, in-domain examples beat a large noisy set, and that you need a domain evaluation written before training or you cannot tell whether anything improved. For this path, understand the deployment constraint from the start: pick a model that fits the target device, and plan the quantization step together with the fine-tune, because an adapter that only works in FP16 never ships. General instruction tuning and preference tuning for applications live in the Applied AI roadmap.

**Project:** Fine-tune a small open LLM or VLM (1-4B parameters) with LoRA on a curated domain dataset, build a custom domain eval, and compare against the base model. Then quantize the adapted model, deploy it on Jetson, and report the accuracy retained and the latency. Open everything (dataset, training code, eval results, model card) on HuggingFace Hub.

### NVIDIA Isaac Sim `desirable`
**Prerequisites:** ROS2, Jetson & edge deploy, RL & imitation learning
**Unlocks:** none in this graph
**Resources:**
- **Best match:** NVIDIA Physical AI Learning: [**Getting Started With Isaac Sim**](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-sim/latest/index.html) and [**Getting Started With Isaac Lab**](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-lab/latest/index.html) (free, self-paced, about 5 hours each)
- NVIDIA Physical AI Learning: [**Train an SO-101 Robot From Sim-to-Real With NVIDIA Isaac**](https://docs.nvidia.com/learning/physical-ai/sim-to-real-so-101/latest/index.html) (free, 6 to 10 hours), why: one policy taken from simulation to a low-cost real arm, which is the transfer problem this course is about
- Isaac Lab documentation, two pages: ["Creating a Manager-Based RL Environment"](https://isaac-sim.github.io/IsaacLab/main/source/how-to/create_manager_rl_env.html) and the [concept page comparing the direct and manager-based workflows](https://isaac-sim.github.io/IsaacLab/main/source/concepts/task_workflows.html) (free), why: how observations, actions, rewards and randomization events are declared, and when to drop to the direct workflow for speed
- [Rudin et al., 2021: *Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning*](https://arxiv.org/abs/2109.11978) (free, arXiv), why: what thousands of parallel GPU environments change about training, and the randomization that made the result transfer to a real robot

**Study approach:** Simulation exists because robot learning needs far more experience than real hardware can safely or affordably supply, and the knowledge here is about the price that bargain carries. Understand why GPU-accelerated physics changes the economics: thousands of environments stepping in parallel turn years of robot time into hours, which is what makes reinforcement learning viable for manipulation at all. Understand the reality gap precisely rather than as a slogan: contact and friction are the parts physics engines model worst, sensor noise and latency are usually absent, and actuators in simulation respond instantly while real ones lag, so a policy that exploits any of these learns something that does not exist. Understand domain randomization as the standard answer, varying masses, friction, lighting and textures during training so the policy is forced to rely on what survives the move to hardware, and understand that randomizing too narrowly transfers nothing while randomizing too widely trains a policy too cautious to be useful. Understand the observation and action gaps as engineering problems in their own right: the real robot must produce the same observation vector in the same units and frames, and the control delay the simulation lacked has to be modeled or compensated. Understand why evaluation must happen on hardware, because simulated success rates are optimistic by construction. Budget more time for transfer than for training, since that is where the work actually is.

**Project:** Train a manipulation policy in Isaac Sim, deploy on Jetson with TensorRT, evaluate on a real or simulated robot arm. Document sim2real transfer challenges in a writeup (domain randomization, observation gap, action delay).

### ML safety assurance `critical`
**Prerequisites:** Functional safety for ML, Perception verification
**Unlocks:** Capstone: Safety case
**Resources:**
- **Best match:** [AMLAS: *Guidance on the Assurance of Machine Learning in Autonomous Systems*, Hawkins et al., University of York](https://www.york.ac.uk/assuring-autonomy/guidance/amlas/) (free, also at [arXiv 2102.01564](https://arxiv.org/abs/2102.01564)): a published end-to-end method for an ML safety case in six stages, with argument patterns you can reuse
- ISO/PAS 8800:2024, *Road vehicles: Safety and artificial intelligence* (paid), why: the automotive answer to the same question, with its clauses on data-related safety considerations, verification and validation of AI systems and measures during operation; buy it only if your vertical is road vehicles
- ISO/IEC TR 5469:2024, *Artificial intelligence: Functional safety and AI systems* (paid), why: the cross-sector technical report, with its classification of how AI is used in or around a safety function and the properties to argue for each class; the one to buy outside automotive

**Study approach:** A safety case is a structured argument that a system is acceptably safe in a stated context, supported by evidence, and this course teaches how that argument is built when part of the system was learned rather than specified. Understand the chain that AMLAS makes explicit: a system-level safety requirement is decomposed into requirements on the machine-learning component, those become requirements on the data and on the model, and every stage must be traceable back up, because a claim with no evidence behind it is where a safety case fails review. Understand why the data is treated as a safety artifact: its coverage of the operating conditions, its relevance, its balance and its completeness are the real argument about when the model will work, which is why dataset documentation carries weight here that it carries nowhere else. Understand the distinction that separates this from classical safety: the hazard is usually not a broken component but a correct component with an insufficient specification, performing exactly as trained in a situation nobody anticipated, which is what safety of the intended functionality names and why it needs its own treatment. Understand the operational design domain as the honest boundary of the claim, and runtime monitoring plus a defined safe state as what you do when the system leaves it. Understand that residual risk is stated rather than eliminated: a credible safety case says plainly what it has not shown. The two ISO documents are paid and neither is needed before AMLAS has been worked through once: ISO/PAS 8800 is the one for road vehicles, TR 5469 the one for every other sector.

**Project:** An AMLAS-structured safety case for the perception function you verified in Phase 5: safety requirements traced to data and model requirements, the verification report as evidence, a runtime monitor with a defined safe state, and an explicit list of residual risks.

### AI governance engineering `critical`
**Prerequisites:** MLOps fundamentals, AI evaluation
**Unlocks:** none in this graph; beyond it, compliance engineering roles in regulated industries, where the EU AI Act's high-risk obligations (Dec 2027 / Aug 2028) make this work a legal requirement
**Why:** Regulation-driven and durable. EU AI Act high-risk system requirements take full effect between Dec 2027 and Aug 2028; ISO/IEC 42001 adoption is accelerating; NIST AI RMF is being baked into US federal procurement. Every company shipping AI under these regimes needs engineers who can *implement* the standards, not just cite them.
**Resources:**
- **Best match:** [EU AI Act, Chapter III Section 2 (Articles 8 to 15)](https://artificialintelligenceact.eu/section/3-2/) and [Annex IV](https://artificialintelligenceact.eu/annex/4/) (free, about 15 pages), why: the technical obligations themselves and the itemized list of what technical documentation for a high-risk system must include, which is the specification for your model card and registry
- ISO/IEC 42001:2023, *AI management system* (paid), why: clause 6 on planning, with its AI risk assessment, risk treatment and system impact assessment, clause 7.5 on documented information, clause 9.2 on internal audit, and the Annex A controls, which together define what an auditable AI management system must contain
- [NIST AI Risk Management Framework 1.0 (NIST AI 100-1), Part 2 "Core and Profiles"](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) (free), why: the govern, map, measure and manage functions and their subcategories; the companion [Playbook](https://airc.nist.gov/airmf-resources/playbook/) translates each subcategory into suggested actions and is reference to open per task
- [Mitchell et al., 2019: *Model Cards for Model Reporting*](https://arxiv.org/abs/1810.03993) (free, arXiv, 10 pages), why: the original definition of a model card, intended use, evaluation by subgroup and caveats, which the Annex IV documentation generalizes

**Study approach:** This node is about turning legal text into running software, and the knowledge is the mapping between the two. Understand that the technical obligations in Articles 9 to 15 of the EU AI Act are each satisfiable by an engineering artifact rather than by a policy document: continuous risk management by a register tied to releases, data governance by dataset documentation and lineage, technical documentation by a model card generated from the training run, record-keeping by an immutable audit log of inputs, outputs and deployment decisions, human oversight by an interface that lets a person actually intervene rather than merely watch, and accuracy and robustness by an evaluation suite whose thresholds are written down. Understand why provenance is the hard part: to answer which model version produced a given decision, on what data it was trained and who approved its release, the registry and the log must be built before the question is asked, never after. Understand the difference in kind between the frameworks, that ISO/IEC 42001 is a management system describing how an organisation governs this work and the AI Act is law imposing obligations on a product, which is why the first is an overlay on the second rather than an alternative. Understand post-market monitoring as the recognition that compliance is continuous: a model that drifts out of its stated accuracy is a compliance event, not just an engineering one. Understand conformity assessment as the deliverable all of this feeds, and read the Act's articles directly, because secondary summaries lose exactly the specificity you need.

**Project:** Build a reference governance stack for a single ML model: a model registry with provenance metadata, an audit log of deployment decisions, an eval harness mapped to specific Annex IV requirements, and a written conformity-assessment document. Public repo + a writeup explaining how each component maps to a specific clause of the EU AI Act or ISO 42001. Examples in this space are scarce, so a working reference is high-signal.

### AI safety research `desirable`
**Prerequisites:** LLM fundamentals
**Unlocks:** none in this graph; beyond it, frontier-lab research engineering and model evaluations roles
**Why:** Distinct from governance (compliance) and red-teaming (adversarial probing). Research-grade safety = understanding model internals and measuring dangerous capabilities. Hiring concentrated at Anthropic, OpenAI, DeepMind, plus a growing tier of evals-focused orgs (METR, Apollo, MATS alumni).
**Resources:**
- **Best match:** [ARENA curriculum, chapter 1 "Transformer Interpretability"](https://learn.arena.education/chapter1_transformer_interp/), its first two exercise sets plus the toy-models set on superposition and sparse autoencoders, and [chapter 3 "LLM Evaluations"](https://learn.arena.education/chapter3_llm_evals/) (free), why: the de-facto on-ramp for alignment research engineering; you build a transformer, find a circuit, train a sparse autoencoder and go from a threat model to a running evaluation
- [Elhage et al., 2022: *Toy Models of Superposition*](https://transformer-circuits.pub/2022/toy_model/index.html) (free), why: why a network stores more features than it has neurons, shown in a model small enough to see whole
- [Bricken et al., 2023: *Towards Monosemanticity: Decomposing Language Models With Dictionary Learning*](https://transformer-circuits.pub/2023/monosemantic-features/index.html) (free), why: sparse autoencoders on a one-layer transformer, the result the project below reproduces; the feature-browsing appendices are optional
- [Hubinger et al., 2024: *Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training*](https://arxiv.org/abs/2401.05566) (free, arXiv), why: a backdoored behaviour that survives fine-tuning and adversarial training, which is the case for inspecting internals rather than trusting behaviour

**Study approach:** This field asks what a model is actually computing, and the knowledge is a small set of findings that reframe the question. Understand superposition first: a network represents more features than it has neurons by encoding them in overlapping directions, which is why a single neuron is usually not interpretable and why early attempts to read one failed. Understand sparse autoencoders as the response, learning an overcomplete basis in which those directions separate into features that mean one thing, and understand the honest caveats, that the number of features is chosen rather than discovered and that a feature's label is a human interpretation of what activates it. Understand a circuit as a claim about mechanism, a path through specific attention heads and layers that implements a behaviour, and understand why such a claim must be tested causally, by ablating or patching an activation and seeing whether the behaviour disappears, since correlation with an output proves nothing. Understand probing as the cheap version of the same question: train a small classifier on internal activations to ask whether some property is represented there at all. On the evaluation side, understand that measuring a dangerous capability is a question about an upper bound on what the model can be made to do, which is why elicitation effort matters and why a negative result is weak evidence. Understand that behaviour under training can diverge from behaviour at deployment, which is what the backdoored-model work demonstrates and why interpretability is treated as a safety tool rather than a curiosity. Reading without implementing does not transfer here: build one technique yourself.

**Project:** Reproduce one published interpretability or evals result on a small open model. Examples: train sparse autoencoders on a tiny transformer and verify monosemantic features; build a capability-eval harness measuring a specific behavior. Public repo with notebooks, plus a writeup framing the result against the original paper.

---

## PHASE 7: Architecture & Capstones

### AI systems architecture `critical`
**Prerequisites:** Distributed systems, Domain vertical
**Unlocks:** Technical leadership, AI fleet architect
**Resources:**
- **Best match:** Book: *System Design Interview: An Insider's Guide*, Alex Xu, volume 1 (paid, ~$40), why: chapters 1 "Scale From Zero to Millions of Users", 3 "A Framework for System Design Interviews", 5 "Design Consistent Hashing" and 6 "Design a Key-Value Store" teach the method and the building blocks; the remaining chapters are worked cases to practise on. Volume 2 (paid, ~$40) is worth buying for its metrics monitoring chapter and for interview preparation
- Coursera: **Software Architecture**, University of Alberta (Coursera Plus), why: the architectural vocabulary, patterns and quality attributes, so a design discussion has shared terms in it
- Book: *Building Machine Learning Powered Applications*, Emmanuel Ameisen (paid, ~$45, about 250 pages), why: how a model becomes a product, including the parts around it that decide whether it is useful
- [Sculley et al., 2015: *Hidden Technical Debt in Machine Learning Systems*](https://research.google/pubs/hidden-technical-debt-in-machine-learning-systems/) (free, 9 pages), why: why the model is the small box in the diagram, and the entanglement, feedback loops and glue code that make an ML system degrade silently

**Study approach:** Architecture is the practice of choosing which problems to have, and the knowledge is about trade-offs rather than components. Understand that every quality attribute trades against another: latency against cost, consistency against availability, flexibility against simplicity, and that a design with no stated trade-off has simply not been thought through. Understand what makes an architecture an ML architecture rather than a web one, that the model is a dependency which degrades silently rather than failing loudly, so the system needs evaluation, monitoring and a defined fallback as first-class parts, and that training and serving are two systems with different shapes sharing one definition of a feature. Understand where the boundaries go and why: what runs on the device, what runs at the edge, what runs in the cloud, decided by latency requirements, bandwidth cost, privacy and what must keep working when the network does not. Understand the update problem as the one unique to a fleet, that models and software versions must roll out gradually with a way back, because a bad model reaching ten thousand devices at once is the failure that defines this role. Understand that the deliverable is a written document someone can disagree with, naming the requirements, the options rejected and the reasons, which is why writing designs by hand is the actual exercise here and why interview preparation and real practice are the same activity.

**Project:** Design (in writing) an edge-cloud system for a fleet of 10k devices. Cover fleet management, federated learning, OTA model updates, drift detection, observability. Submit for peer review (interactive review on EngineeringBlogs or similar).

### Technical leadership `desirable`
**Prerequisites:** AI systems architecture
**Unlocks:** none in this graph
**Resources:**
- **Best match:** Book: *Staff Engineer: Leadership Beyond the Management Track*, Will Larson (paid, ~$30; the guides that make up its first half are [free online](https://staffeng.com/guides/))
- Book: *The Manager's Path*, Camille Fournier (paid, ~$35), why: read it for what the other side of the table is optimizing for, even if you never manage anyone

**Study approach:** Technical leadership is influence without authority, and the knowledge is about where that influence comes from. Understand that the senior individual contributor's output is other people's decisions, which means the work is choosing which problems the team should have and making the reasoning behind a direction legible enough that others can act on it without you in the room. Understand writing as the primary instrument: a design document, a postmortem or a well-argued proposal scales across time and people in a way a conversation does not, which is why the engineers who are listened to are usually the ones who write. Understand that technical disagreement is mostly a disagreement about priorities or about unstated assumptions, so surfacing the assumption resolves more arguments than being right does. Understand the trap specific to this field, that a technically superior solution nobody adopts has produced nothing, so adoption cost is part of the design. Understand what you are accountable for when a system you argued for fails, and understand mentoring and review as leverage rather than overhead. Both books are worth reading alongside the capstone rather than before it, because the ideas only land against a real situation.

**Project:** Write 6 technical blog posts in 12 months, all on your own domain expertise. Speak at one meetup or conference (NVIDIA GTC, PyDay/PyCon Latam, local AI meetup). Make one substantive open-source contribution to a project you actually use.

### Capstone: Edge inference `critical`
**Prerequisites:** Jetson & edge deploy, LiteRT & OpenVINO, ML compilers & runtimes
**Unlocks:** none in this graph
**Resources:**
- **Best match:** No course. Publish the benchmark table (latency, accuracy, memory, power) and the profiler traces behind every optimization.

**Study approach:** A capstone teaches a different kind of knowledge from a course: how the parts interact, and which of your beliefs about them were wrong. Understand that the point of taking one model to two different targets is that the optimizations do not transfer, since what wins on a Jetson's GPU is not what wins on a CPU or an NPU, and discovering that first-hand is the lesson. Understand that the accuracy budget has to be fixed before any optimization begins, because deciding afterwards how much accuracy was acceptable is how a project talks itself into a result. Understand why a profiler trace must sit behind every claimed speed-up: in a real pipeline the decode, the preprocessing or a memory copy often costs more than inference, so an optimization applied to the wrong stage changes nothing while appearing to be work. Reuse the TensorRT keystone model so the time goes into depth rather than setup, and treat what did not pay off as a result worth publishing, because it is the part nobody else writes down.

**Project:** One model taken from a training checkpoint to measured deployments on two targets (a Jetson plus a CPU, NPU or MCU target through LiteRT, OpenVINO or ExecuTorch): exported, quantized, profiled, with a custom kernel or compiler pass where the profiler shows it pays. Public repo, benchmark table, and a writeup of what did not pay off. The proof for an edge inference and compilers profile.

### AI fleet architect `frontier`
**Prerequisites:** AI systems architecture, Jetson & edge deploy
**Unlocks:** none in this graph
**Why:** Once single-device deployment works, the next problem is the fleet: rolling out models and updates to many robots or edge devices, monitoring them, sharing what one learns with the rest, and keeping the whole fleet inside its safety case. Emerging role, no formal courses yet.
**Resources:**
- **Best match:** [Book: *Programming Multiple Robots with ROS 2*, the Open-RMF handbook](https://osrf.github.io/ros2multirobotbook/) (free online), why: task allocation across heterogeneous robots, traffic negotiation and shared resources such as lifts, doors and chargers, which is the core problem of the role; there is no formal course, and this is the nearest thing to a text
- [Google SRE Workbook, chapter "Canarying Releases"](https://sre.google/workbook/canarying-releases/) (free, one chapter), why: staged rollout stated rigorously, how large a canary population must be, which metrics judge it and when to roll back automatically; written for servers and directly applicable to devices
- [Reeves & Neilson, 2005: *The Mars Rover Spirit FLASH Anomaly*](https://www.cs.princeton.edu/courses/archive/spr08/cos333/mars.rover.pdf) (free, IEEE Aerospace Conference paper), why: diagnosing and recovering an autonomous machine you cannot reach, with latency, limited power and no second chance; the best available model of disciplined remote operation
- [McMahan et al., 2017: *Communication-Efficient Learning of Deep Networks from Decentralized Data*](https://arxiv.org/abs/1602.05629) (free, arXiv), why: federated averaging, the baseline for learning from a fleet without moving its data, and the communication cost that bounds it

**Study approach:** A fleet is not a device multiplied, and the knowledge is the set of problems that only appear above one unit. Understand that the fundamental resource is shared: robots compete for the same corridors, lifts, charging points and network bandwidth, so coordination and task allocation become the system's real intelligence while each robot's autonomy becomes a component. Understand staged rollout as the central safety mechanism, that a model or firmware update must reach a small cohort first, be measured against a defined health signal, and roll back automatically when that signal degrades, because the alternative is one bad artifact bricking every unit at once. Understand that devices will be offline, half-updated and running different versions simultaneously, so the fleet's true state is a distribution rather than a value and every operation has to be safe to retry and safe to interrupt. Understand observability at this scale as an aggregation problem: per-device logs are unusable, so the useful signals are fleet-wide distributions and per-cohort comparisons that reveal the one site behaving differently. Understand that learning from the fleet, whether through central retraining on mined hard cases or through federated updates, must respect bandwidth, privacy and the safety case the fleet was approved under. Understand why postmortem discipline matters here more than anywhere else: a fault that occurs once per device per year occurs daily across ten thousand of them.

**Project:** Contribute to Open-RMF OR build a simulated fleet of 5+ robots with central orchestration (task allocation, charging coordination, failure recovery). Edge-track alternative: a fleet of edge devices with staged over-the-air model rollout and automatic rollback. Document architecture decisions. Open-source the result.

### Capstone: Physical AI `critical`
**Prerequisites:** Jetson & edge deploy, ROS2, 3D geometry & SLAM
**Unlocks:** none in this graph
**Resources:**
- **Best match:** No course. Ship it, document it publicly, and report the numbers that matter: latency, accuracy, power draw, and what broke.

**Study approach:** This capstone exists to teach the thing simulation cannot: that in a physical system the model is rarely what fails. Understand that end-to-end latency, not inference latency, is what the robot experiences, and that it accumulates across exposure, transfer, preprocessing, inference and actuation, so a fast model inside a slow loop still misses the object. Understand that timing and geometry cause most failures here, a transform in the wrong frame, a timestamp from the wrong clock, a camera calibration that drifted, and that these produce behaviour that looks like a bad model and is not. Understand why the failure behaviour has to be designed rather than discovered: the system must have a defined response to a dropped frame, a late detection and a low-confidence output, because a physical actuator acting on a stale decision is the hazard. Pick a task with a physical outcome you can measure, start from the ROS2 graph and the calibration rather than the model, and record what broke, since that account is the evidence that you have actually done this.

**Project:** One deployed perception-to-action system on real hardware: a calibrated sensor rig, an optimized model on Jetson, a ROS 2 control or decision loop, and measured latency and failure behaviour. Video, repo and a writeup of what broke. The proof for a Physical AI profile.

### Capstone: Safety case `critical`
**Prerequisites:** ML safety assurance, OT & industrial security
**Unlocks:** none in this graph
**Resources:**
- **Best match:** No course. Publish the safety case and the evidence behind it, and state plainly which claims the evidence does not yet support.

**Study approach:** The knowledge this capstone adds is that a safety argument is about a specific system in a specific place, not about a model. Understand that moving the function onto its real industrial target changes the claims you can support, because the hardware's timing, its failure modes and its update path are now part of the argument, and an assurance claim made against a development machine does not transfer. Understand why the security design belongs in the same document: an adversary who can reach the device can invalidate every safety claim made about it, which is why the zone and conduit design is evidence rather than an appendix. Understand the runtime monitor as the part that makes the whole case tractable, since a bounded, verifiable check with a defined safe state lets you argue about the system even where you cannot argue about the model. Understand that stating residual risk plainly strengthens the case rather than weakening it. Build on the Phase 6 safety case rather than starting over, and have someone who works in functional safety review it, because outside review is the test a safety case exists to pass.

**Project:** One assured perception function on an industrial edge target (OpenVINO or LiteRT on an industrial PC): a hazard analysis, an ML safety case built with AMLAS, verification evidence from your own test suite, an IEC 62443 zone and conduit design for the device, and a runtime monitor with a defined safe state. Published as a document plus repo. The proof for an industrial safety and ML assurance profile.

### Neuromorphic computing `frontier`
**Prerequisites:** C++, Jetson & edge deploy
**Unlocks:** none in this graph
**Why:** Event-driven spiking hardware targets power budgets that conventional edge accelerators cannot reach. It suits an electronics, C++ and embedded background, and the tooling is still young, so treat it as a long bet rather than an established job category.
**Resources:**
- **Best match:** [snnTorch tutorials 1 "Spike Encoding", 2 "The Leaky Integrate-and-Fire Neuron", 3 "A Feedforward Spiking Neural Network", 5 "Training Spiking Neural Networks with snntorch" and 6 "Surrogate Gradient Descent in a Convolutional SNN"](https://snntorch.readthedocs.io/en/latest/tutorials/index.html) (free), why: the actively maintained framework and the practical sandbox now; these five take you from a spike train to a trained convolutional network, and tutorial 7 adds event-camera datasets
- [Eshraghian et al., 2023: *Training Spiking Neural Networks Using Lessons From Deep Learning*](https://arxiv.org/abs/2109.12894) (free, arXiv), why: the companion paper to those tutorials, covering encoding, the non-differentiable spike and surrogate gradients, with the argument behind each choice
- [Davies et al., 2021: *Advancing Neuromorphic Computing With Loihi: A Survey of Results and Outlook*](https://doi.org/10.1109/JPROC.2021.3067593), Proceedings of the IEEE, why: where spiking hardware has actually beaten conventional accelerators on energy and latency and where it has not, from the team that built the chip
- [Gallego et al., 2020: *Event-based Vision: A Survey*](https://arxiv.org/abs/1904.08405) (free, arXiv), why: how an event camera works and what algorithms it needs; sections 1 to 3 on the sensor and event representations are enough

**Study approach:** Neuromorphic computing replaces the clocked, dense arithmetic of a conventional accelerator with something closer to how nervous systems compute, and understanding that difference is the whole bet. Understand the spiking neuron model: a unit accumulates input until it crosses a threshold, emits a single event and resets, so information is carried in the timing and rate of discrete events rather than in continuous activation values. Understand why that is the source of the power advantage, because a neuron that is not spiking costs almost nothing, so energy scales with activity rather than with model size, which is the opposite of a GPU running at a fixed rate whatever the input. Understand event-driven sensing as the natural partner, since an event camera reports only pixels that changed and so produces almost no data from a static scene, and the pairing is where the real latency and power wins have been demonstrated. Understand the central difficulty honestly: a spike is not differentiable, so ordinary backpropagation does not apply, and the field works around it with surrogate gradients or by converting a conventional network, both of which give up something. Understand why this is marked frontier rather than desirable: the tooling is immature and Intel's framework is archived, so treat it as a long bet justified by an electronics and embedded background rather than by a current job market.

**Project:** Implement a small SNN model in snnTorch. If you get hardware access through INRC, deploy on Loihi 2. Publish on a niche blog or arxiv. The community is small enough that one good blog post gets noticed.

### Quantum-AI hybrids `frontier`
**Prerequisites:** Math for ML refresher, Machine learning
**Unlocks:** none in this graph
**Why:** An alternative frontier bet to neuromorphic computing. See the Quantum AI roadmap for the full path.
**Resources:**
- **Best match:** IBM Quantum Learning: [**Basics of quantum information**](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information), John Watrous, then [**Variational algorithm design**](https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design) (free; the platform absorbed the retired Qiskit Textbook), why: states, measurement, circuits and entanglement done properly in four lessons, then the hybrid quantum-classical loop that QAOA is an instance of
- [Qiskit documentation: "Introduction to transpilation"](https://quantum.cloud.ibm.com/docs/en/guides/transpile) (free, one page), why: the stages that map a circuit onto a device's real gate set and connectivity, and why depth grows when they do
- [Scott Aaronson, 2015: "Read the fine print"](https://www.scottaaronson.com/papers/qml.pdf), Nature Physics (free, 4 pages), why: the four caveats, data loading first among them, that decide whether a quantum machine-learning speedup is real
- Book: *Quantum Computation and Quantum Information*, Nielsen & Chuang (paid, ~$75), why: a multi-year reference rather than a course; chapters 1 to 6 carry the model and the canonical algorithms

**Study approach:** The knowledge worth having at this level is where a quantum advantage could possibly come from and why it is so hard to realise. Understand superposition and entanglement as statements about the state space: n qubits carry a state described by 2 to the n amplitudes, but you cannot read those amplitudes, you can only sample from them, which is why the whole game is arranging interference so the amplitude concentrates on the answer before you measure. Understand that measurement collapses the state and destroys the rest of the information, which is why algorithms are designed to be measured once at the end. Understand the shape of the known speedups and their limits: a quadratic improvement for unstructured search, exponential only for narrowly structured problems such as factoring and certain simulations, and essentially nothing for loading a large classical dataset, which is the constraint that quietly defeats most proposed quantum machine learning. Understand decoherence and gate error as the binding limit today, which is why circuits must be shallow, why transpilation to a real device's limited connectivity inflates depth, and why error correction is the field's central project rather than a detail. Understand variational algorithms as the current compromise, a shallow quantum circuit optimized by a classical loop, and understand the barren-plateau problem as the reason that compromise does not simply scale. Be honest about the horizon: this is a frontier bet, and the full path is the Quantum AI roadmap.

**Project:** Implement Grover's search and a quantum-classical hybrid optimization (QAOA) in Qiskit. Run on free IBM Quantum hardware. Blog the experience including the gap between theory and current hardware noise.

### Bio-digital / medical AI `frontier`
**Prerequisites:** Computer vision, Domain vertical
**Unlocks:** none in this graph
**Why:** An alternative frontier bet. Healthcare informatics > $127B by 2034. High moat from domain compliance.
**Resources:**
- **Best match:** Coursera: **AI for Medical Diagnosis**, DeepLearning.AI (Coursera Plus), course 1 of the AI for Medicine Specialization, why: chest X-ray and MRI models with class imbalance, patient-level splits, sensitivity, specificity and calibration; courses 2 and 3 on prognosis and treatment effects are worth it only if you leave imaging
- [MONAI tutorial: "Spleen 3D segmentation with MONAI"](https://github.com/Project-MONAI/tutorials/blob/main/3d_segmentation/spleen_segmentation_3d.ipynb) (free, one notebook), why: 3D volumes with physical spacing, medical transforms, sliding-window inference and the Dice metric, in one runnable example
- [FDA, Health Canada and MHRA: *Good Machine Learning Practice for Medical Device Development: Guiding Principles*](https://www.fda.gov/medical-devices/software-medical-device-samd/good-machine-learning-practice-medical-device-development-guiding-principles) (free, one page), why: the ten principles a regulator expects, including independent test sets, representative data and monitoring after deployment
- [Zech et al., 2018: *Variable generalization performance of a deep learning model to detect pneumonia in chest radiographs*](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1002683), PLOS Medicine (free), why: the canonical demonstration of a model learning the hospital rather than the disease, and why validation on unseen sites is required

**Study approach:** Medical AI is ordinary machine learning under unusual constraints, and the constraints are the subject. Understand why evaluation differs most: a clinical decision is asymmetric, since a missed cancer and a false alarm are not comparable errors, so sensitivity at a fixed specificity is the meaningful number and overall accuracy is close to meaningless on a dataset where disease prevalence is low. Understand that calibration matters more here than almost anywhere, because a predicted probability is used to decide what happens to a person. Understand the characteristic data traps: a model that learns the scanner rather than the disease, a label derived from a report rather than from a confirmed outcome, and subgroup performance that varies by age, sex or skin tone in ways an aggregate metric conceals, which is why stratified reporting is required rather than advisable. Understand that medical images are 3D volumes with physical spacing and acquisition metadata attached, so standard 2D pipelines quietly discard information that matters. Understand the regulatory frame as the real differentiator in this field: intended use is a formal statement that bounds the claim, validation must be prospective and on data from sites the model never saw, and a model that updates itself is a regulatory problem rather than a feature. Understand that clinical adoption turns on workflow and on whether a clinician can see why the output is what it is, not on a benchmark score.

**Project:** Train a medical imaging classifier on a public dataset (e.g., NIH ChestX-ray). Document with an FDA-aligned evaluation framework (intended use, performance metrics by subgroup, failure modes). Optional: contribute to MONAI or similar open medical AI project.

---

## CERTIFICATIONS: PRIORITY ORDER

### Tier 1, High signal:
1. **NVIDIA Jetson AI Specialist**: free, project-based. Low effort, decent signal.
2. **NVIDIA-Certified Associate: AI Infrastructure and Operations**: paid, $125, a one-hour exam. Good second cert.

NVIDIA listed no Physical AI exam in December 2026, although its certification page has a Simulation and Physical AI category and an OpenUSD Development professional exam. Check that page before planning around one.

### Tier 2, Good signal, included in Coursera Plus:
3. **Duke MLOps Specialization**: Finish first.
4. **Google Cloud Machine Learning Engineer**: After MLOps, and only if your edge work also trains or serves models in the cloud.

The IBM RAG and Agentic AI Professional Certificate moved with the RAG and agent courses to the Applied AI roadmap.

### Tier 3, Optional:
5. AWS Certified Machine Learning Engineer, Associate: only if using AWS at work. It replaces the ML Specialty exam, which AWS retired on 31 March 2026.
6. Cambridge B2 First (English): high signal for international jobs.
7. ISO 42001 awareness: for governance roles.

---

## CRITICAL PATH (Summary)

In priority order; these are the courses and projects that matter most:

1. **Finish Duke MLOps** (Phase 2)
2. **TensorRT** (Phase 4): edge and robotics tracks
3. **Transformer CV: ViT/CLIP/SAM** (Phase 3): modern transformer-era CV
4. **Perception verification and ML safety assurance** (Phases 5 and 6): required for the safety track
5. **English B2** (continuous from Phase 0): highest ROI non-technical
6. **Read Chip Huyen's *Designing ML Systems*** (Phase 2)
7. **ROS2** (Phase 1): required for the robotics path
8. **Read Kleppmann's *Designing Data-Intensive Applications*** (Phase 6)
9. **NVIDIA Jetson AI Specialist**: the free, project-based credential, earned with the Jetson deployment project

Everything else is supporting material.

---

## BOOKS: ESSENTIAL READING LIST

In priority order:

| # | Book | Phase | Priority | Cost | Why |
|---|------|-------|----------|------|-----|
| 1 | **Designing Machine Learning Systems**, Chip Huyen | P2 | critical | ~$50 | Production ML lifecycle. The first book to read. |
| 2 | **Designing Data-Intensive Applications**, Kleppmann | P6 | critical | ~$60 | Most important technical book in this roadmap. Read Year 2. |
| 3 | **System Design Interview Vol 1 & 2**, Alex Xu | P7 | desirable | ~$80 | Essential for senior/staff interviews. Buy before job hunting. |
| 4 | **AI at the Edge**, Situnayake & Plunkett | P5 | desirable | ~$50 | Good reference for non-NVIDIA edge stacks. Skim if Jetson is your default. |
| 5 | **Deep Learning for Vision Systems**, Elgendy | P3 | desirable | ~$50 | Detection families and running a vision project. Chapters 4 and 7 only. |
| 6 | **Staff Engineer**, Will Larson | P7 | desirable | ~$30 | For IC leadership path. Read alongside the capstone. |
| 7 | **A Tour of C++**, Stroustrup | P0 | desirable | ~$40 | Modern C++17/20 refresh. For TensorRT C++ API. |
| 8 | **Embedded Software Development for Safety-Critical Systems**, Hobbs | P4 | desirable | ~$80 | Safety-track essential. |
| 9 | **A Concise Intro to ROS2**, Martín Rico | P1 | desirable | ~$40 | Best ROS2 book. Companion to Udemy course. |
| 10 | **Probabilistic Robotics**, Thrun et al. | P4 | frontier | ~$65 | Only if going deep into SLAM. Academic. |
| 11 | **Quantum Computation**, Nielsen & Chuang | P7 | frontier | ~$75 | Only for the quantum frontier path. |

---

## COST ESTIMATE

| Category | Cost | Notes |
|----------|------|-------|
| Coursera Plus | varies | Covers ~70% of online courses |
| Essential books (first 3-4) | ~$160 | Chip Huyen + Kleppmann + Alex Xu + one CV book |
| Udemy courses (TensorRT + ROS2) | ~$30 | Buy on sale only ($12-15 each) |
| NVIDIA DLI courses (2-3) | ~$0-90 | The Jetson course is free; the self-paced price of the CUDA course was not confirmed, so check it before budgeting |
| NVIDIA certifications (Associate exam + Jetson AI) | ~$125 | Jetson AI Specialist is free |
| italki English tutoring (6 months, 1hr/week) | ~$240-360 | **Highest ROI investment** |
| Cambridge B2 First exam | ~$200-250 | Optional, formal credential |
| **Total: first cycle (Phase 0-2)** | **~$755-1,015** | |

**Money-saving tips:**
- Udemy courses go on sale every 2-3 weeks (~$12-15 each). Never pay full price.
- O'Reilly Learning subscription ($49/month) gives digital access to Chip Huyen, Kleppmann, and most O'Reilly books. Consider 2-3 months to cover the reading list.
- DeepLearning.AI short courses are all free.
- Several NVIDIA DLI self-paced courses are free, the Jetson one among them; check the price of any other before enrolling.

---

## TIME ALLOCATION: WEEKLY BUDGET

Assuming 10-15 hours/week outside work, which is what makes each phase about a quarter:

### Phase 1-2
| Activity | Hours/week |
|----------|-----------|
| Finish Duke MLOps cert | 3 |
| Chip Huyen book (2 chapters/week) | 2 |
| Deep learning course (Andrew Ng or fast.ai) | 3 |
| italki English (1hr/week) | 1 |
| Build first portfolio project (ML pipeline, then containerized) | 2 |
| Total | ~11 |

### Phase 3-4
| Activity | Hours/week |
|----------|-----------|
| Hugging Face CV Course | 3 |
| TensorRT quick-start samples, then the Udemy deep dive | 2 |
| NVIDIA Physical AI cert prep | 2 |
| italki English | 1 |
| TensorRT keystone: INT8 YOLO on Jetson | 2 |
| Write first English blog post | 1 |
| Total | ~11 |

### Phase 5-6 (edge track shown)
| Activity | Hours/week |
|----------|-----------|
| Jetson deployment pipeline (DeepStream, OTA) | 3 |
| Machine Learning Compilation course (mlc.ai) | 2 |
| Domain vertical: standards and the vertical's readings | 2 |
| Deploy a VLM on Jetson | 3 |
| italki English | 1 |
| Total | ~11 |

The other tracks swap the track-specific rows for their own Phase 5-6 courses at the same hours: data engine and Isaac Sim for robotics, perception verification and ML safety assurance for safety.

---

*Compiled: 2026. Reassess and update every 6 months.*
*Sources: demand evidence as cited in the Executive Summary (WEF Future of Jobs Report 2025, BLS Employment Projections 2025-35, McKinsey Technology Trends Outlook 2026, Gartner Top Strategic Technology Trends 2026 for technology direction only, Stanford AI Index 2026, CENIA and ECLAC ILIA 2025, Consejo de Competencias Mineras and Fundación Chile 2025-2034); course resources from NVIDIA DLI, Coursera and the verified platforms listed per node.*
