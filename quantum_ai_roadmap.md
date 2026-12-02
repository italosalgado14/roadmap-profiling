# Quantum AI Learning Roadmap
## Quantum Machine Learning & Quantum Systems Engineer Path

---

## Executive Summary

**Assumed starting point.** This roadmap assumes a STEM degree and somewhere between little professional experience and solid adjacent software experience, but no particular background in quantum mechanics or quantum computing. The degree-level math is compressed into two P0 courses: one refresher for calculus, optimization and probability, and a full course on complex linear algebra, because Dirac notation, complex Hilbert spaces and tensor products go beyond a typical STEM curriculum and everything after rests on them. If you already work in part of this, tick those nodes off in the curriculum graph and start where the gaps are: clicking a node shows the dependency chain it rests on, so the graph doubles as a gap analysis.

**How the plan is paced.** Each phase is a quarter, about 3 months of study, so a full specialization is 8 phases (P0 to P7), about 2 years. Every specialization takes 2 to 5 courses per phase: the shared spine courses plus that specialization's own branch courses. Electives (only C++ here) are optional extras and do not count toward that load. Each phase opens with a short list of what each specialization takes that quarter.

**Quantum AI** sits at the intersection of two fields that are each hard on their own: quantum computing (manipulating qubits to run algorithms that classical machines cannot efficiently simulate) and machine learning (parameterized models trained on data). This roadmap targets not the physicist chasing a postdoc, but the **Quantum Machine Learning & Quantum Systems Engineer**: the person who can reason about variational quantum circuits and quantum kernels *and* about the warm, noisy, RF- and FPGA-driven control hardware those circuits actually run on. For an engineer arriving with an electronics, embedded/C++ or edge-AI background, that second half is the rare, high-moat differentiator. Almost everyone entering quantum comes from CS or physics and treats the QPU as a black box; very few can speak control electronics, cryogenic and RF signal chains, and real-time FPGA control loops. That is exactly the **Quantum hardware & control stack** specialization, and it is where an existing hardware skill set transfers directly. It is the most practical wedge into the industry, with QML as the application layer on top.

**Honest horizon: read this first.** Practical, *commercial* quantum advantage for machine learning is broadly **5-10+ years out**, and may never arrive for some problem classes. Today's hardware is NISQ (noisy, intermediate-scale, no error correction at useful depth); most "quantum ML" results are small, brittle, or matched by classical methods. Treat this as a **long-horizon bet layered on top of a paying classical ML / edge career: not a near-term job switch.** The realistic near-term roles that *do* exist are in hardware and control engineering (the shortest hop for an electronics or embedded background), in quantum software/compiler tooling, and in the small applied-research teams at hardware companies and national labs. Keep classical ML and edge skills sharp and current; let quantum compound in the background. Every node below is written to be honest about what works now versus what is still a research promise.

**Four specializations** (pick one; each is a full 8-phase plan):
- **Quantum ML researcher**: variational circuits, quantum kernels, QML expressivity/trainability (barren plateaus), and where quantum may or may not beat classical ML.
- **Quantum algorithms**: the algorithmic canon (Grover, QFT/phase estimation, Shor, HHL, QSVT, VQE/QAOA), complexity, and honest speedup analysis.
- **Quantum hardware & control stack**: *the differentiator:* qubit modalities, cryogenics, microwave/RF control chains, pulse-level control, calibration and FPGA-based real-time control (e.g. QICK), plus the compiler and control software between a circuit and the device (transpilation, dynamic circuits).
- **Quantum error correction**: stabilizer codes, surface codes, decoders, and the fault-tolerance roadmap that gates any long-term advantage.

**Where the demand evidence points.** Every figure here comes from the sources registered in the roadmap standards (`market-sources.md`, checked on 2026-09-26) and carries its date, horizon and geography. Job titles are translated into the courses in this graph that serve them.

*Medium term (2 to 5 years):* the evidence is thin and mixed, and should be read that way.
- The [WEF Future of Jobs Report 2025](https://www.weforum.org/publications/the-future-of-jobs-report-2025/) (Jan 2025; employer survey, global, 2025 to 2030) finds employers attributing about 0.3 million net new jobs to quantum and encryption technologies by 2030, small against the 1.8 million net they attribute to AI and information processing.
- The [McKinsey Technology Trends Outlook 2026](https://www.mckinsey.com/~/media/mckinsey/business%20functions/mckinsey%20digital/our%20insights/the%20top%20trends%20in%20tech%202026/mckinsey%20technology%20trends%20outlook%202026.pdf) (Sep 2026, mainly English-speaking countries) counts quantum technology job postings down 46% in 2024 to 2025: hiring "has contracted from its earlier peak, even as investment has accelerated", while demand strengthened for quantum scientists and engineers, now the largest role.
- The [McKinsey Quantum Technology Monitor 2026](https://www.mckinsey.com/~/media/mckinsey/business%20functions/technology/our%20insights/mckinsey%20quantum%20technology%20monitor%202026%20a%20commercial%20tipping%20point/quantum-technology-monitor-2026.pdf) (Apr 2026, global) still lists a talent gap, "few employees are knowledgeable about QT", among the pain points of companies adopting quantum.
- **Qubit modalities & device physics, Control electronics & cryo/RF, Real-time control & FPGA feedback** (Quantum hardware & control stack): no source isolates demand for quantum control engineers. The transferable base does have evidence: [BLS](https://www.bls.gov/ooh/architecture-and-engineering/computer-hardware-engineers.htm) (2025 to 2035, US) projects computer hardware engineers to grow 9% and electrical engineers 10%, and the [SIA and Oxford Economics study](https://www.oxfordeconomics.com/resource/chipping-away-assessing-and-addressing-the-labor-market-gap-facing-the-us-semiconductor-industry/) (Jul 2023, US) finds 58% of about 115,000 new semiconductor jobs to 2030 at risk of going unfilled. That is why the hardware specialization is the practical hedge: its skills pay outside quantum too.

*Long term (5 to 15 years):* this is the horizon where the path's case lives, and it is a scenario, not a forecast; no quantitative labour forecast reaches past 2035. Whether quantum becomes a large engineering job market depends on fault-tolerant hardware arriving on a useful timescale, which is exactly the uncertainty the *Honest horizon* note above describes.

**Three priority levels** run throughout, shown as a tag after each course title:
- `critical`: the non-negotiable spine for your chosen specialization.
- `desirable`: high-ROI competitive edge, but not blocking.
- `frontier`: long-horizon research bets; exciting, but unproven.

**Resource tags:** every node's resource list opens with a **Best match**, the one resource to start with (it is also the first resource listed on that node in the graph); the rest are alternatives and depth. Cost is marked as (free), (paid), or (paid, ~$N) when a price is known; (Coursera Plus) marks a course included in a Coursera Plus subscription, and "free audit" means its videos can also be watched without paying.

**Per-node sections:** every node lists `Prerequisites`, `Tracks` (the specializations that take it), `Resources`, a `Study approach`, and a `Project`. The project is the proof of competence: a circuit you ran, a control loop you closed, or a decoder you benchmarked beats any certificate.

**What `Study approach` and `why:` are for.** `Study approach` is the knowledge itself: the concepts a course rests on, why each one matters and what breaks without it, so you can say what the course is about before opening a single resource. It is not a reading order and not a checklist. Where a resource is a body of material rather than one finite unit, such as official documentation or a reference manual, a `why:` clause names the specific parts to take from it, and sometimes the parts to leave alone.

---

## PHASE 0: Foundations, Math, CS & programming

**This phase by specialization.** All four specializations take the same 5 courses: Python; Complex linear algebra; Calculus, optimization & probability refresher; Algorithms & complexity; Classical machine learning. C++ is an optional elective for the hardware track and does not count toward the load.

### Python `critical`
**Prerequisites:** none (start here)
**Tracks:** All specializations
**Resources:**
- **Best match:** Jake VanderPlas, *Python Data Science Handbook*, NumPy and Matplotlib chapters (free, online), why: vectorized array thinking, broadcasting and fancy indexing, which is the mental model a state vector and a density matrix are manipulated with
- NumPy / SciPy: official documentation and tutorials (free), why: complex dtypes, the Kronecker product, `scipy.linalg`'s eigenvalue and matrix-exponential routines, and sparse matrices, which together are the whole numerical toolkit of this path
- Project Jupyter: JupyterLab documentation (free), why: enough to keep a notebook reproducible, namely kernel state, execution order and why a notebook that works top to bottom is the only one that counts
- Nicolas Rougier, *From Python to NumPy*, vectorization patterns (free)
- Robert Johansson, *Numerical Python*, Apress (author of QuTiP) (paid)

**Study approach:** You already program, so treat this as fluency drilling, not a from-scratch course: skip syntax tutorials. Go straight to vectorized NumPy (broadcasting, einsum, complex dtypes) and scipy.linalg, because quantum state vectors and operators are literally complex arrays and Kronecker products. Live in Jupyter notebooks: every quantum SDK assumes that workflow and renders circuits and Bloch spheres inline. The one habit that matters is to vectorize and then verify each result against a known closed-form answer instead of trusting a loop.

**Project:** Build a tiny state-vector simulator from scratch in a NumPy notebook: represent an n-qubit state as a complex vector and apply gates via Kronecker products. The full spec is self-contained: start the 2-qubit register in |00> = [1,0,0,0], apply Hadamard H = (1/sqrt(2))*[[1,1],[1,-1]] to qubit 0 (as H ⊗ I), then apply CNOT = [[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], and sample outcomes using the Born rule p(x)=|<x|psi>|^2 over the basis states. Validate your distribution against Qiskit's Aer simulator on the identical circuit. Warning: Aer uses little-endian qubit ordering while a naive Kronecker build is big-endian, so reconcile the bit ordering (or compare sorted probability vectors / the raw statevector under one fixed convention) before concluding the outputs match.

### Complex linear algebra `critical`
**Prerequisites:** none (start here)
**Tracks:** All specializations
**Resources:**
- **Best match:** Nielsen & Chuang, *Quantum Computation and Quantum Information*, Ch. 2 linear-algebra primer (paid)
- 3Blue1Brown, *Essence of Linear Algebra* (free, YouTube)
- Gilbert Strang: MIT 18.06 *Linear Algebra* (free, OCW / YouTube)
- Sheldon Axler, *Linear Algebra Done Right*, Springer (paid)
- IBM Quantum Learning, *Basics of Quantum Information*, single/multi-system math (free)

**Study approach:** This is the single most leveraged math node: quantum mechanics is just linear algebra over complex Hilbert spaces, so over-invest here rather than rushing past it. If your engineering linear algebra was real-valued, refit every concept to the complex case: the conjugate transpose (dagger), Hermitian versus unitary operators, the spectral theorem, and above all the Kronecker product, which is how multi-qubit systems compose. Use 3Blue1Brown for geometric intuition, then Nielsen & Chuang's Chapter 2 or Axler for rigor. The habit that matters: for every gate you meet later, write out its matrix and confirm by hand that it is unitary.

**Project:** Write a short notebook plus a one-page note proving the identities you will lean on constantly: that the Pauli matrices are both Hermitian and unitary, that any single-qubit gate is a 2x2 unitary, and that the tensor product of two unitaries is unitary. Add an SVD-based Schmidt decomposition of a two-qubit state and use the Schmidt rank to detect entanglement, checked numerically against NumPy.

### Calculus, optimization & probability refresher `critical`
**Prerequisites:** none (start here)
**Tracks:** All specializations
**Resources:**
- **Best match:** Marc Peter Deisenroth, A. Aldo Faisal & Cheng Soon Ong, *Mathematics for Machine Learning*, Cambridge University Press, ch. 5-7 on vector calculus, probability and continuous optimization (free PDF from the authors)
- Joseph Blitzstein, Harvard *Stat 110: Introduction to Probability*, lectures + book (free)
- PennyLane, *Quantum gradients and the parameter-shift rule* demo (free)
- 3Blue1Brown, *Essence of Calculus* (free, YouTube)
- Boyd & Vandenberghe, *Convex Optimization* (free PDF)
- Allen Downey, *Think Stats* and *Think Bayes* (free)
- Cerezo et al., *Variational Quantum Algorithms*, Nature Reviews Physics (free, arXiv)
- IBM Quantum Learning: measurement and expectation-value material (free), why: the Born rule, expectation values as averages over shots, and variance as the reason shot counts matter

**Study approach:** Treat this as a refresher, not a first course: a STEM degree already covered the material, so spend the time re-tooling the two pieces quantum work leans on hardest. For the calculus and optimization half, you need just enough analysis to train variational circuits, so prioritize gradients and optimization over integration theory. Be fluent with the chain rule and gradient descent, then learn why noisy quantum cost landscapes are hard: gradient-free optimizers (COBYLA, SPSA) and the parameter-shift rule that gives analytic quantum gradients. Skim convex optimization for vocabulary (convexity, Lagrange multipliers, KKT) but don't go deep, since quantum loss surfaces are generally non-convex and prone to barren plateaus. For the probability half, frame everything around the measurement problem: a circuit's output is a probability distribution you sample with finitely many shots, so you are always doing statistical estimation. Solidify expectation, variance, the binomial/multinomial distributions, and how standard error shrinks as 1/sqrt(shots): this number directly sets how many shots an experiment needs. Pick up Bayesian estimation and maximum likelihood for the calibration and tomography you will meet on the hardware track. The two habits that matter: always ask how a parameter's gradient is actually estimated on real hardware, and never report a measured expectation value without its shot-noise error bar.

**Project:** One notebook in two parts. Part one: minimize a simple two-parameter function three ways (analytic gradient descent, finite differences, and the parameter-shift rule) and plot their loss curves, then use the parameter-shift gradient to train a one-qubit PennyLane circuit to prepare a target state, and compare convergence and shot cost against the classical baselines. Part two: estimate a qubit observable's expectation value by sampling, plot the estimate with its error bar against shot count, and empirically confirm the 1/sqrt(N) scaling. Extend it to single-qubit state tomography by reconstructing a Bloch vector from X, Y, and Z measurement statistics, and compare the reconstruction to the known prepared state.

### Algorithms & complexity `critical`
**Prerequisites:** none (start here)
**Tracks:** All specializations
**Resources:**
- **Best match:** Cormen, Leiserson, Rivest & Stein, *Introduction to Algorithms* (CLRS) (paid)
- Tim Roughgarden, *Algorithms Illuminated* / Stanford algorithms lectures (free lectures; paid book), why: asymptotic analysis, divide and conquer, graph search and NP-completeness: the classical baseline every quantum speedup is measured against
- Scott Aaronson, *Quantum Computing Since Democritus* (paid) and lecture notes (free), why: complexity classes as the language for what quantum computers can and cannot do; the philosophy chapters are optional
- Ronald de Wolf, *Quantum Computing: Lecture Notes*, complexity sections (free, arXiv)
- Complexity Zoo: online complexity-class reference (free), why: a lookup for BQP, BPP, NP and QMA and their known relationships, which is how you judge whether a claimed quantum speedup is plausible

**Study approach:** Your goal is to judge quantum-speedup claims honestly, so center complexity theory, not coding-interview drills. Get fluent with big-O, the main classical algorithm families, and the complexity landscape around quantum: P, NP, BQP, and why BQP is not known to contain NP. Understand what polynomial-versus-exponential speedup actually means, and why most advertised speedups are merely quadratic (Grover) and easily erased by classical hardware advantages. The habit that matters: for every quantum algorithm, write the best known classical runtime next to it before you believe the advantage.

**Project:** Produce a short, well-sourced write-up comparing three problems, unstructured search, integer factoring, and one BQP-flavored problem of your choice (acceptable concrete targets: Simon's problem, Forrelation, or HHL-style quantum linear systems with the usual caveats about state-preparation and readout), listing the best known classical complexity, the quantum complexity, and the resource cost. For the resource column, cite published resource estimates with their source rather than deriving them yourself (for factoring, anchor on the Gidney-Ekerå 2021 estimate, '~20 million noisy qubits to factor RSA-2048 in ~8 hours'). Close with an honest verdict, resting on those sourced figures, on which problems (if any) offer practical near-term advantage rather than asymptotic-only wins.

### Classical machine learning `critical`
**Prerequisites:** Python, Calculus, optimization & probability refresher
**Tracks:** All specializations
**Resources:**
- **Best match:** Aurélien Géron, *Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow*, 3rd ed. (paid, ~$60)
- Andrew Ng, *Machine Learning Specialization*, DeepLearning.AI on Coursera (free audit; Coursera Plus)
- scikit-learn: official documentation and user guide (free)
- Hastie, Tibshirani & Friedman, *The Elements of Statistical Learning*, free author PDF (free)
- Christopher Bishop, *Pattern Recognition and Machine Learning*, free PDF (free)

**Study approach:** For anyone arriving with edge-AI or ML experience this is targeted consolidation rather than a first pass. Nail the two ideas QML actually reuses: the kernel trick, because quantum kernels are a direct analog, and the gradient-descent training loop, because variational quantum circuits are trained exactly like a neural net by a classical optimizer in the loop. Be ruthless about establishing strong classical baselines: most QML papers underwhelm precisely because they never beat a well-tuned scikit-learn model. The habit that matters: for every dataset, fit a linear, kernel, and small-NN baseline and log its score before you ever reach for a quantum model.

**Project:** A benchmark repo that trains logistic regression, an RBF-kernel SVM, and a small MLP on a tabular dataset, with clean train/val/test splits, cross-validation, and a single metrics table. Structure the training loop as a reusable, model-agnostic optimize-and-evaluate host so that a variational quantum classifier can later be dropped in and compared head-to-head against these classical baselines.

### C++ `desirable`
**Prerequisites:** none (start here)
**Tracks:** Elective for Quantum hardware & control stack
**Resources:**
- **Best match:** Bjarne Stroustrup, *A Tour of C++* (paid)
- learncpp.com: modern C++ tutorial (free), why: ownership, RAII and references, enough to read and extend a simulator's performance-critical core
- Krantz et al., *A Quantum Engineer's Guide to Superconducting Qubits*, arXiv:1904.06560 (free), why: what a control stack must do to a real qubit (pulses, readout, timing), which is the work the performance-critical code serves
- QICK: Quantum Instrumentation Control Kit, open-source RFSoC/FPGA control stack + paper (free)
- Qiskit Aer: C++ high-performance simulator source and docs (free)

**Study approach:** You already own this from embedded work, so treat it as a differentiator to keep sharp rather than something to relearn. Concentrate where it pays off in quantum: modern C++ (RAII, move semantics, templates) for the high-performance simulator backends like Qiskit Aer and QuTiP's compiled core, and real-time/FPGA firmware for qubit control electronics, exactly the niche pure software engineers lack. Skip the fundamentals and instead read the C++ source of one quantum simulator and one open control stack such as QICK on RFSoC. The habit that matters: profile before optimizing, and know where every microsecond of a control loop's latency budget goes.

**Project:** Build a minimal C++ state-vector simulator and benchmark it against your NumPy version from the Python node as the primary, self-contained deliverable. Make the benchmark fair: fix the qubit count and gate sequence, pin compiler flags (e.g. -O3 -march=native), and remember NumPy already dispatches to optimized BLAS, so the win has to come from cache-friendly in-place gate application that avoids ever materializing the full Kronecker-product matrix, not from 'C++ is faster' alone. Publish the code with timing comparisons and a short note on what the optimization changed. Optional stretch goal: contribute a small, benchmarked custom gate or noise channel to an open-source quantum codebase with a C++ core such as Qiskit Aer, but treat the upstream PR as a bonus, since merge timing is outside your control and 'shipped' should not depend on it.

---

## PHASE 1: Quantum mechanics & qubits

**This phase by specialization.** All four specializations take the same 3 courses: Quantum mechanics foundations; Qubits & the Bloch sphere; Multi-qubit systems & entanglement.

### Quantum mechanics foundations `critical`
**Prerequisites:** Complex linear algebra
**Tracks:** All specializations
**Resources:**
- **Best match:** IBM Quantum Learning, *Basics of Quantum Information* course, quantum.cloud.ibm.com/learning (free), why: state vectors, measurement, unitary operations, and multiple systems and entanglement in the circuit picture
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, ch. 2 is the canonical postulates treatment (paid)
- Umesh Vazirani, *Quantum Mechanics and Quantum Computation*, UC Berkeley (free; the edX run is archived, use the surviving lecture notes and videos), why: qubits, superposition and measurement built from the postulates with minimal physics, then entanglement and Bell inequalities
- John Preskill, *Ph219/CS219 Lecture Notes*, Caltech, for postulate-level depth (free), why: states, observables, measurement and time evolution stated as postulates, and the density operator
- 3Blue1Brown, *Essence of Linear Algebra*, YouTube, to lock the prerequisite intuition (free)

**Study approach:** You have the math, so skip the historical wave-particle and Schrödinger-PDE material that physics courses open with and go straight to the linear-algebra formulation. Learn the four postulates as concrete operations: states are complex unit vectors, observables are Hermitian matrices, evolution is a unitary, and the Born rule turns amplitudes into probabilities. Do not let Dirac notation intimidate you: a ket is just a column vector and a bra its conjugate transpose. The one habit that matters: re-derive every postulate as a small NumPy computation on 2- and 4-dimensional vectors until the abstraction feels like matrix algebra you already know.

**Project:** A from-scratch NumPy notebook that implements the postulates: represent states as complex column vectors, observables as Hermitian matrices, and evolution as unitary matrices. Verify normalization, compute expectation values ⟨ψ|A|ψ⟩, and reproduce Born-rule probabilities by Monte Carlo sampling that matches the analytic |amplitude|² to within statistical error. Ship it as a documented notebook that doubles as your reference card for the formalism.

### Qubits & the Bloch sphere `critical`
**Prerequisites:** Quantum mechanics foundations
**Tracks:** All specializations
**Resources:**
- **Best match:** IBM Quantum Learning, *Single Systems* (Basics of Quantum Information), free and interactive (free)
- PennyLane Codebook, *Introduction to Quantum Computing* nodes on qubits and the Bloch sphere (free)
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, §1.2 and §4.2 on the Bloch sphere (paid)
- Microsoft, *Quantum Katas*, single-qubit gate exercises in Q# (free)
- Qiskit, *Qiskit Global Summer School* lectures, YouTube (free), why: single-qubit states as points on the Bloch sphere, and gates as rotations of it

**Study approach:** Overlearn the Bloch sphere: it is the one mental model that makes single-qubit reasoning automatic. Map every state and every gate to a rotation: Pauli X/Y/Z, H, S, and T each become a specific rotation you should be able to picture. Internalize that global phase is physically unobservable while relative phase is everything, because conflating the two is the classic beginner mistake. Your RF and control background is a direct advantage here: single-qubit gates are literally calibrated microwave pulses (Rabi, Ramsey), so connect the sphere geometry to pulse-level control from day one. The habit that matters: before running any gate, predict where the Bloch vector moves.

**Project:** An interactive Bloch-sphere simulator (Python with QuTiP or Qiskit plus matplotlib) that takes a sequence of single-qubit gates, animates the state-vector trajectory on the sphere, and reports measurement statistics in a chosen basis. Demonstrate that H followed by a Z-basis measurement gives 50/50, and that two states differing only by relative phase are indistinguishable in the Z basis but separated cleanly in the X basis.

### Multi-qubit systems & entanglement `critical`
**Prerequisites:** Qubits & the Bloch sphere
**Tracks:** All specializations
**Resources:**
- **Best match:** IBM Quantum Learning, *Multiple Systems* (Basics of Quantum Information), tensor products and entanglement (free)
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, Box 12.1 (no-cloning theorem) and §2.4-2.5 (density operators, partial trace) (paid)
- John Watrous, *The Theory of Quantum Information*, free PDF, rigorous tensor-product and entanglement treatment (free)
- PennyLane Codebook: entanglement and Bell-state demo nodes (free)
- Ronald de Wolf, *Quantum Computing: Lecture Notes*, arXiv (free), why: tensor products, entangled states, and the EPR-pair and Bell-inequality chapters

**Study approach:** Make peace with the fact that an n-qubit state lives in a 2ⁿ-dimensional tensor-product space; that 2ⁿ-dimensional state space is what makes generic classical simulation hard and is a prerequisite for quantum advantage, but dimension alone is not sufficient: entanglement structure and non-stabilizerness (magic) matter, since stabilizer states in the same space are classically simulable (Gottesman-Knill). Construct the four Bell states by hand and learn to test separability: a product state factors as a tensor product, an entangled one provably does not. Treat partial measurement concretely: measuring one half of a Bell pair instantly determines the marginal of the other, which is best understood via the reduced density matrix (partial trace). The habit that matters: for a two-qubit pure state, compute the reduced density matrix and check its purity, the reduced state is mixed (purity < 1) iff the state is entangled; for mixed states this test fails, so reach for the PPT / Peres-Horodecki criterion or concurrence instead.

**Project:** A from-scratch NumPy multi-qubit engine that builds states via Kronecker products, applies CNOT to generate all four Bell states from product inputs, and includes a separability checker that, for pure states, computes the reduced density matrix and reports entanglement through its eigenvalues and purity (assume pure inputs, or implement the PPT / Peres-Horodecki criterion to also handle mixed states). Add a short numerical demonstration of no-cloning: define the unitary that correctly clones the computational basis (a CNOT with a blank ancilla, copying |0⟩→|00⟩ and |1⟩→|11⟩) then apply that same unitary to the non-orthogonal input |+⟩ and show the output is the entangled (|00⟩+|11⟩)/√2 rather than the desired product |+⟩|+⟩. Optionally show numerically that any candidate cloning unitary must preserve inner products, so |⟨0|+⟩| would have to equal |⟨0|+⟩|², a contradiction.

---

## PHASE 2: Circuits, SDKs & QPUs

**This phase by specialization.** All four specializations take the same 4 courses: Quantum gates & the circuit model; Quantum SDKs & simulators; Cloud QPUs & real hardware; Oracles & early algorithms.

### Quantum gates & the circuit model `critical`
**Prerequisites:** Multi-qubit systems & entanglement
**Tracks:** All specializations
**Resources:**
- **Best match:** IBM Quantum Learning, *Basics of Quantum Information*, gates & circuits modules, quantum.cloud.ibm.com/learning (free)
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, ch. 4 (quantum circuits, universal gate sets) (paid)
- PennyLane, *Codebook*, single- and multi-qubit gate modules, pennylane.ai (free)
- Microsoft, *Quantum Katas*, BasicGates module, Q#/Azure Quantum (free)
- Ronald de Wolf, *Quantum Computing: Lecture Notes*, arXiv (free, concise gate/circuit treatment)

**Study approach:** Treat every single-qubit gate as a 2x2 unitary and watch what it does on the Bloch sphere before memorizing names. Get fluent with the controlled gates (CNOT, CZ, Toffoli) because the two-qubit gates are where entanglement and all the hardware cost live. The one habit that matters: prove circuit identities by hand and then verify them numerically (HXH=Z, three CNOTs make a SWAP via CNOT(a→b)·CNOT(b→a)·CNOT(a→b); note that two CNOTs in the same direction just square to the identity). Skip the Solovay-Kitaev universality proof for now: know that {H, T, CNOT} is universal and move on.

**Project:** A notebook that builds a tiny gate library from raw matrices, asserts each gate is unitary (and therefore reversible), and numerically verifies five circuit identities. Then decompose a Toffoli into one- and two-qubit gates and confirm the composed unitary matches the ideal CCX, printing the statevector before and after for a couple of inputs.

### Quantum SDKs & simulators `critical`
**Prerequisites:** Quantum gates & the circuit model, Python
**Tracks:** All specializations
**Resources:**
- **Best match:** IBM, *Quantum Learning* and Qiskit docs (free), why: circuit construction, the gate set, measurement and the primitives, plus how a job is submitted and its counts interpreted; this is the SDK reference you will return to constantly
- Xanadu, *PennyLane Codebook* & demos, best once you reach variational/QML (free)
- IBM, *Qiskit Global Summer School*, recorded lectures + labs (free), why: building, transpiling and simulating circuits, and reading results as distributions of counts
- Google, *Cirq* docs (free), why: how a circuit is written against a specific device's qubit grid and native gates, which makes hardware constraints visible in a way a device-agnostic SDK hides
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, theory grounding (paid)

**Study approach:** Pick one SDK and get fluent before sampling the others: Qiskit is the safe default. This is the keyboard-time node, so build circuits, run them on both Aer statevector and sampling backends, and read counts and Bloch/histogram plots every day rather than reading theory. The one habit that matters: reproduce every textbook circuit you learn as runnable code immediately. Add PennyLane the moment you hit variational/QML work, and Cirq only when you need Google-device idioms. Skip multi-SDK comparisons until you can write a clean circuit from memory in at least one.

**Project:** A repo of 8-10 canonical circuits (Bell/GHZ, teleportation, Deutsch-Jozsa, 3-qubit Grover) in Qiskit, each with a statevector check, a sampled-counts histogram, and an assertion that simulated output matches the analytic expectation. Port two of them to PennyLane to demonstrate cross-SDK fluency. Ship with a README that shows the histograms and explains how each circuit was validated.

### Cloud QPUs & real hardware `critical`
**Prerequisites:** Quantum SDKs & simulators
**Tracks:** All specializations
**Resources:**
- **Best match:** IBM Quantum Learning: quantum.cloud.ibm.com/learning, including the Qiskit Runtime *Sampler* and *Estimator* primitives (free)
- Qiskit documentation (free), why: the transpilation, backend and primitives pages, so you understand that the circuit you wrote is not the circuit that runs, and that a primitive hides a layer of batching and error handling
- AWS, *Amazon Braket* documentation and example notebooks on GitHub (paid, per shot), why: one program expressed against several vendors' hardware, which is how you see what is genuinely portable and what is device-specific
- Microsoft, *Azure Quantum* documentation and Q# tooling (free tooling; providers charge per job), why: Q# treats qubits as managed resources with explicit borrowing and release, which is a clearer model of quantum memory than a circuit diagram gives
- Qiskit Global Summer School lectures, YouTube (free), why: how a circuit is mapped to a device's native gates and connectivity, and what queueing, shots and calibration data mean for a result

**Study approach:** Get one real job running on free IBM hardware in your first session: that single queue-and-results loop teaches more about shots, sampling noise and readout error than weeks of theory. Learn the primitives, not just gates: Sampler returns measurement samples/quasi-probabilities of bitstrings and Estimator returns expectation values of observables. In Qiskit Runtime, the Estimator exposes the resilience/error-mitigation options, while SamplerV2 returns raw shot data (a BitArray of counts) and does not apply mitigation by default. Internalize the real constraints: limited qubit connectivity forces SWAP overhead during transpilation, and gate plus readout error and decoherence cap usable circuit depth. The habit: run noiseless simulator, then a noisy fake backend, then real hardware, and explain every discrepancy. Stay honest that today's devices are NISQ: small, noisy, and not yet error-corrected.

**Project:** A reproducible notebook that takes one circuit (e.g. a GHZ state now, and a small VQE once you reach that node) and runs it across a local simulator, a noisy fake backend, and real IBM hardware, comparing results and applying Estimator-level error mitigation. Tabulate how transpilation to the device coupling map changes depth and gate count, and quantify the simulator-versus-hardware gap.

### Oracles & early algorithms `critical`
**Prerequisites:** Quantum gates & the circuit model
**Tracks:** All specializations
**Resources:**
- **Best match:** IBM Quantum Learning, *Fundamentals of Quantum Algorithms* course, Deutsch-Jozsa & oracle lessons (free), why: the query model, Deutsch-Jozsa and Bernstein-Vazirani, and phase kickback as the mechanism behind them
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, ch. 1.4 on early algorithms (paid)
- Ronald de Wolf, *Quantum Computing: Lecture Notes*, arXiv, oracle & query-model treatment (free)
- Microsoft, *Quantum Katas*, Deutsch-Jozsa and oracle implementation exercises in Q# (free)
- Qiskit Global Summer School lectures on YouTube: phase kickback walkthroughs (free), why: phase kickback worked through on small circuits

**Study approach:** Start by hand-deriving phase kickback on a single controlled gate until it is muscle memory: it is the one idea that unlocks every algorithm that follows. Do not get lost debating whether oracles are 'cheating'; treat them as a query-cost abstraction and move on. Code Deutsch-Jozsa and Bernstein-Vazirani in Qiskit, then trace the statevector after each gate to *see* the interference cancel the wrong answers. These algorithms are toy problems with no practical payoff, so spend your time on the mechanism, not the applications. The habit that matters: always ask 'where did the destructive interference happen?' for any speedup you study later.

**Project:** Build a single Qiskit (or PennyLane) notebook that implements Deutsch-Jozsa and Bernstein-Vazirani for n-bit oracles, with a statevector trace after every gate showing how phase kickback writes the answer into the input register's phases. Add a markdown cell that explains, in your own words, exactly where the classical-to-quantum query advantage comes from, and run it on a real IBM backend for n=3 to compare ideal vs. noisy output.

---

## PHASE 3: Algorithms, VQCs & devices

**This phase by specialization.** Shared by all four: QFT & phase estimation; Variational & parameterized circuits.
- **Quantum ML researcher** (4 courses): adds Quantum data encoding; Quantum kernels & quantum SVM.
- **Quantum algorithms** (5 courses): adds Core protocols; Grover search & amplitude amplification; Quantum complexity theory.
- **Quantum hardware & control stack** (5 courses): adds Core protocols; Circuit compilation & transpilation; Qubit modalities & device physics.
- **Quantum error correction** (2 courses): the shared courses only.

### QFT & phase estimation `critical`
**Prerequisites:** Quantum gates & the circuit model
**Tracks:** All specializations
**Resources:**
- **Best match:** IBM Quantum Learning, *Fundamentals of Quantum Algorithms*, QFT and QPE units with Qiskit code (free)
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, ch. 5 on QFT & phase estimation (paid)
- Andrew Childs, *Lecture Notes on Quantum Algorithms*, UMD, phase estimation chapter (free), why: the quantum Fourier transform circuit, and phase estimation with its precision and success-probability analysis
- Ronald de Wolf, *Quantum Computing: Lecture Notes*, arXiv, clean QFT derivation (free)
- PennyLane: QPE demos and the *Codebook* Fourier-transform module (free)

**Study approach:** Build the QFT bottom-up from controlled-phase rotations and convince yourself it is just the classical DFT acting on amplitudes: then immediately pivot, because QPE is what you will actually reuse. Spend most of your effort on phase estimation: what it reads out, how the inverse QFT turns a phase into a measurable bitstring, and how precision trades against ancilla count. Implement QPE on a trivial unitary (a single-qubit phase gate) where you know the eigenvalue, so you can verify the readout exactly. Note the practical sting early: full QFT needs exponentially fine rotation angles, which is brutal on noisy hardware, motivating approximate QFT. The one habit: for any algorithm, identify whether QPE is hiding inside it.

**Project:** Implement quantum phase estimation from scratch in Qiskit for a small unitary with known eigenvalues, sweep the number of counting qubits, and plot estimated phase error vs. ancilla count and vs. shot noise. Include an approximate-QFT variant that drops small-angle rotations and quantify the accuracy-vs-depth tradeoff on a noisy simulator and one real backend run.

### Variational & parameterized circuits `critical`
**Prerequisites:** Quantum SDKs & simulators, Calculus, optimization & probability refresher
**Tracks:** All specializations
**Resources:**
- **Best match:** PennyLane / Xanadu: variational-circuit and QML training tutorials, pennylane.ai (free)
- Cerezo et al., *Variational Quantum Algorithms*, Nature Reviews Physics / arXiv:2012.09265 (free)
- IBM Quantum Learning and Qiskit docs (free), why: the variational-workflow modules, where an ansatz, a cost estimator and a classical optimizer are wired into one loop; that loop's structure is the subject
- Schuld & Petruccione, *Machine Learning with Quantum Computers*, Springer (paid)

**Study approach:** PennyLane is the cleanest on-ramp: define a parameterized circuit, attach a cost function, and train it with an optimizer in a dozen lines. The habit that matters is treating the circuit as a single differentiable function of its parameters, and being crystal clear about the hybrid loop: the quantum device only evaluates a cost, the classical optimizer does all the updating. Read the Cerezo VQA review once for the whole landscape (VQE, QAOA, QNNs are all the same template). Resist scaling qubits before the training loop is solid. Every specialization takes this node, not just QML: it is the hybrid loop that Hybrid quantum-classical architecture builds on, and it is the near-term workload that hardware and QEC engineers will most often see running on the devices they build and protect.

**Project:** Implement and train a small variational classifier from scratch in PennyLane on a two-feature toy dataset, showing the loss curve and the learned decision boundary. Then run a single trained circuit on a real device and document the gap between simulator and hardware results: use IBM Quantum's free Open plan as the default path, scoping one small circuit since the free tier caps QPU time (~10 min/month) and queues can be long. AWS Braket is paid (per-task plus per-shot charges) and only an optional alternative if you choose to incur the cost.

### Core protocols `desirable`
**Prerequisites:** Multi-qubit systems & entanglement, Quantum gates & the circuit model
**Tracks:** Quantum algorithms · Quantum hardware & control stack
**Resources:**
- **Best match:** Nielsen & Chuang, *Quantum Computation and Quantum Information*, ch.1-2 (paid)
- IBM, *Quantum Learning*, protocol tutorials with runnable circuits (free), why: teleportation, superdense coding and entanglement swapping, each built and run as a circuit
- John Watrous, *The Theory of Quantum Information*, rigorous treatment (free)
- Ronald de Wolf, *Quantum Computing Lecture Notes*, clean protocol derivations (free), why: teleportation, superdense coding and the no-cloning argument derived on paper

**Study approach:** Derive each protocol on paper before touching code: teleportation and superdense coding are two faces of the same Bell-basis manipulation, and seeing that duality matters far more than memorizing the circuits. Then implement each on a simulator and confirm the conditional corrections and decoding actually recover the right state. Treat BB84 as your entry point into eavesdropping and security reasoning, not just another circuit. Skip the heavy QKD-hardware and finite-key-analysis literature at this stage; you only need the conceptual core that feeds QEC and quantum networking. On the hardware specialization, treat teleportation as your first dynamic circuit: its corrections need a mid-circuit measurement and a classically conditioned gate, which the control stack must execute before the qubit decoheres, so build it with Qiskit's `if_test` feed-forward rather than the deferred-measurement shortcut.

**Project:** A notebook implementing teleportation, superdense coding, and entanglement swapping in Qiskit, each validated by recovering the input state (fidelity or state/process tomography) over many shots. Add a BB84 simulation with an optional eavesdropper that demonstrates the quantum bit-error-rate rising when interception occurs. The write-up should explain why each protocol consumes entanglement as a resource. On the hardware specialization, add a short note on what latency the measure-then-correct step of teleportation demands from the control electronics.

### Grover search & amplitude amplification `critical`
**Prerequisites:** Oracles & early algorithms
**Tracks:** Quantum algorithms
**Resources:**
- **Best match:** IBM Quantum Learning, *Fundamentals of Quantum Algorithms*, Grover's algorithm unit (free)
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, ch. 6 on quantum search (paid)
- PennyLane, *Codebook* Grover module and amplitude-amplification demos (free)
- Andrew Childs, *Lecture Notes on Quantum Algorithms*, amplitude amplification & estimation (free), why: amplitude amplification as a generalization of Grover, amplitude estimation, and the optimality bound
- Microsoft, *Quantum Katas*, Grover's search and oracle-construction exercises (free)

**Study approach:** Internalize Grover as a geometric rotation in the 2D plane spanned by the 'good' and 'bad' states: that picture tells you why you need about sqrt(N) iterations and why over-rotating makes it worse. Build the diffusion operator yourself rather than calling a library Grover, so you understand the reflection-about-the-mean. Then generalize: amplitude amplification is the real prize, since it speeds up any subroutine with a checkable success condition, and amplitude estimation underlies quantum Monte Carlo. Stay honest about the limit: quadratic, not exponential, and the oracle must be cheap to implement or the speedup evaporates. The habit: count oracle calls, not raw gates, when reasoning about advantage.

**Project:** Write a Grover search in Qiskit for a tiny, fully specified instance (e.g. a 3-variable, 2-to-3-clause SAT formula, or 2-coloring of a 3-4 node graph) via a hand-built phase oracle and explicit diffusion operator. Build the oracle first and verify it in isolation (confirm it flips the phase of exactly the known solution states) before wiring in the diffusion operator, since a sloppy multi-clause oracle silently breaks the curve. Plot success probability vs. iteration count to confirm the sqrt(N) optimum and the over-rotation dip. Then extend it with a count-the-solutions routine using iterative or maximum-likelihood amplitude estimation (cheaper, and within reach of the phase estimation you learn alongside it in this phase, rather than full canonical QAE), and document where the oracle cost would erase the speedup on real hardware.

### Quantum complexity theory `desirable`
**Prerequisites:** Oracles & early algorithms, Algorithms & complexity
**Tracks:** Quantum algorithms
**Resources:**
- **Best match:** Ronald de Wolf, *Quantum Computing: Lecture Notes*, arXiv, complexity & query-complexity chapters (free)
- John Preskill: Caltech *Ph219/CS219* lecture notes, complexity-theory sections (free)
- Scott Aaronson, *Quantum Computing Since Democritus* (paid) and his complexity lecture notes (free), why: BQP and its relation to P, NP and PSPACE, oracle separations, and what the lower bounds rule out
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, computational-complexity chapter (paid)
- Umesh Vazirani: UC Berkeley *Quantum Mechanics and Quantum Computation*, complexity lectures (free; the edX run is archived, the lectures survive)

**Study approach:** Build a clear mental map first: BQP sits between P and PSPACE, is believed to *not* contain NP-complete problems, and is not known to be strictly larger than P, so 'quantum solves NP-hard problems fast' is simply wrong. Focus on query complexity, where the provable separations (Deutsch-Jozsa, Simon, Grover lower bounds) actually live, since that is where you can rigorously say 'quantum needs fewer queries.' Skip trying to prove the deep results; aim instead to articulate the speedup taxonomy: exponential for structured problems like factoring, only quadratic for unstructured search, none for many others. This node is your hype vaccine, so treat it as the lens you carry into every QML and 'quantum advantage' claim. The habit: classify each speedup claim by problem structure before believing the marketing.

**Project:** Write a concise, well-cited explainer (blog post or repo README) that maps the quantum-speedup landscape: a diagram of P/NP/BQP relationships with the actual conjectures stated correctly, a table of known speedups by class (exponential vs. quadratic vs. none) with one canonical algorithm each, and a 'red flags' checklist for spotting overstated quantum-advantage claims. Include a Simon's-algorithm notebook demonstrating a provable exponential query separation.

### Quantum data encoding `critical`
**Prerequisites:** Quantum gates & the circuit model, Classical machine learning
**Tracks:** Quantum ML researcher
**Resources:**
- **Best match:** PennyLane / Xanadu: embedding & feature-map demos and the Codebook, pennylane.ai (free)
- Schuld & Petruccione, *Machine Learning with Quantum Computers*, Springer, encoding chapters (paid)
- Cerezo et al., *Variational Quantum Algorithms*, Nature Reviews Physics / arXiv:2012.09265 (free)
- IBM Quantum Learning: quantum.cloud.ibm.com/learning, QML modules (free)

**Study approach:** Start in PennyLane: implement basis, angle, and amplitude encoding on the same toy dataset so you feel the differences in your hands. The one habit that matters is asking, for every scheme, 'how does the data physically get into the state, and what does loading cost in depth and qubits?': amplitude encoding looks free in big-O but hides expensive state preparation. Skip the QRAM hype; assume you cannot load classical data for free. Internalize that this single bottleneck is why most claimed exponential QML speedups evaporate.

**Project:** Build a notebook that encodes one small dataset (e.g. Iris, downsampled) three ways (basis, angle, and amplitude) and benchmarks each on qubit count, circuit depth, and state-preparation cost. Note that basis encoding maps bitstrings, so you must first discretize each continuous feature (threshold or k-bin it) before encoding: expect this step rather than misreading it as a bug. The three schemes will land on very different qubit counts (e.g. 4 Iris features → ~2 qubits for amplitude, ~4 for angle, many more for basis after binarization); that asymmetry is part of the lesson, not an error. Visualize the resulting feature states and write a short honest paragraph on which encoding you would use for a real classifier and why the loading cost matters more than the model.

### Quantum kernels & quantum SVM `desirable`
**Prerequisites:** Quantum data encoding
**Tracks:** Quantum ML researcher
**Resources:**
- **Best match:** Havlíček et al., *Supervised learning with quantum-enhanced feature spaces*, Nature 2019 / arXiv:1804.11326 (free)
- Schuld & Killoran, *Quantum machine learning in feature Hilbert spaces*, PRL 2019 / arXiv:1803.07128 (free)
- Liu, Arunachalam & Temme, *A rigorous and robust quantum speed-up in supervised machine learning*, Nature Physics 2021 / arXiv:2010.02174 (free)
- PennyLane / Xanadu: quantum-kernels demo, pennylane.ai (free)

**Study approach:** Nail the classical kernel trick first, then see a quantum feature map as computing inner products in an exponentially large Hilbert space: the kernel matrix is just state overlaps you estimate on hardware. Build one in PennyLane or Qiskit and feed it straight into a classical SVM (scikit-learn does the rest). The habit that matters is measuring kernel-target alignment and always comparing against a tuned RBF kernel. Read Havlíček and the Liu et al. speedup result, but stay sober: generic quantum kernels rarely help, and the contrived problems where they provably do are narrow.

**Project:** Build a quantum-kernel SVM on a small dataset: compute the kernel (Gram) matrix on simulator, train a classical SVM on it, and benchmark accuracy and kernel-target alignment against a tuned classical RBF SVM. Optionally estimate a few kernel entries on real hardware to show how shot noise corrupts the matrix, and conclude with an honest verdict on whether the quantum kernel earned its keep.

### Circuit compilation & transpilation `critical`
**Prerequisites:** Quantum SDKs & simulators
**Tracks:** Quantum hardware & control stack
**Resources:**
- **Best match:** IBM, *Qiskit transpiler* docs and pass-manager guide (free), why: the pass-manager stages, initial layout and qubit routing, gate translation to the native basis, and optimization levels, which is where circuit depth is won or lost
- IBM, *Quantum Learning*, transpilation and ISA-targeting modules (free)
- Google, *Cirq* docs (free), why: the device and routing model, for comparison, since a different connectivity graph changes which layouts are cheap

**Study approach:** Start by transpiling circuits you already wrote against a real backend's basis set and coupling map, then read the output and watch SWAP count and depth explode. Learn the pass-manager stages (decompose, route, optimize, schedule) by toggling optimization_level and diffing the results. Internalize that qubit routing on a sparse coupling map is the expensive, hardware-specific part, not gate decomposition. The habit that matters: judge a circuit by its transpiled two-qubit-gate count and depth, never the abstract version.

**Project:** Take a fixed algorithm (a 5-7 qubit QFT or a single Trotter step) and transpile it across optimization levels 0-3 against a real IBM backend coupling map. Produce a short report with plots of two-qubit-gate count and circuit depth versus optimization level, and annotate where and why SWAPs were inserted. Conclude with the lowest-depth result you achieved and the routing choice that drove it.

### Qubit modalities & device physics `critical`
**Prerequisites:** Quantum mechanics foundations
**Tracks:** Quantum hardware & control stack
**Resources:**
- **Best match:** Krantz et al., *A Quantum Engineer's Guide to Superconducting Qubits*, arXiv:1904.06560 (free), why: the transmon as an anharmonic oscillator, coupling and readout through a resonator, and where coherence is lost
- Kjaergaard et al., *Superconducting Qubits: Current State of Play*, Annual Reviews / arXiv (free)
- Bruzewicz et al., *Trapped-Ion Quantum Computing: Progress and Challenges*, arXiv (free)
- Slussarenko & Pryde, *Photonic quantum information processing: A concise review*, Applied Physics Reviews / arXiv (free)
- Henriet et al., *Quantum computing with neutral atoms*, Quantum 4, 327 / arXiv:2006.12326 (free)
- Burkard et al., *Semiconductor spin qubits*, Rev. Mod. Phys. 95, 025003 / arXiv:2112.08863 (free)
- Metriq / Unitary Fund: community benchmark pages for current best coherence and gate-fidelity numbers, metriq.info (free, for comparable up-to-date figures)
- Blais et al., *Circuit Quantum Electrodynamics*, Rev. Mod. Phys. (free)
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, Ch. 7 on physical realizations (paid)

**Study approach:** Do not try to master all five platforms at once; build a single comparison table keyed to the DiVincenzo criteria (scalable well-defined qubits, initialization, long coherence, a universal gate set, qubit-specific measurement) plus the two communication criteria. Go deep on superconducting first, since that is where most cloud hardware and the control-electronics niche live: read the Krantz guide as the spine. Skim the trapped-ion and neutral-atom reviews mainly for contrast: coherence time versus gate speed versus native connectivity. Even for the platforms you only skim, pull each one's headline numbers (coherence, gate fidelity, connectivity, clock speed) from its canonical review (or an aggregated benchmark page) so your comparison table is sourced rather than guessed. The habit that matters: for every platform write down what the qubit physically is, what drives a gate, and what sets T1 and T2.

**Project:** A platform-comparison repo or short write-up that scores superconducting, trapped-ion, photonic, neutral-atom and spin qubits against the DiVincenzo criteria with cited numbers: coherence times, single- and two-qubit gate fidelities, native connectivity and clock speed. Close it with a one-page, defensible argument for which platform a control-electronics career should bet on, and why.

---

## PHASE 4: Noise & advanced algorithms

**This phase by specialization.** Shared by all four: Density matrices & open systems.
- **Quantum ML researcher** (5 courses): adds HHL & quantum linear algebra; Hamiltonian simulation & Trotterization; Quantum neural networks & gradients; Noise, decoherence & NISQ.
- **Quantum algorithms** (5 courses): adds Shor's algorithm & quantum arithmetic; HHL & quantum linear algebra; Hamiltonian simulation & Trotterization; Stabilizer formalism & classical simulation.
- **Quantum hardware & control stack** (3 courses): adds Noise, decoherence & NISQ; Control electronics & cryo/RF.
- **Quantum error correction** (4 courses): adds Stabilizer formalism & classical simulation; Quantum information theory; Noise, decoherence & NISQ.

### Density matrices & open systems `critical`
**Prerequisites:** Quantum mechanics foundations, Multi-qubit systems & entanglement
**Tracks:** All specializations
**Resources:**
- **Best match:** Nielsen & Chuang, *Quantum Computation and Quantum Information*, ch.2 (density operators) & ch.8 (quantum operations) (paid)
- John Preskill, *Caltech Ph219/CS219 Lecture Notes*, ch.2 (density operators, partial trace) & ch.3 (quantum channels, Kraus operators) (free), why: mixed states, the partial trace, and noise as a quantum channel written with Kraus operators
- John Watrous, *The Theory of Quantum Information*, free PDF, rigorous treatment of channels and partial trace (free)
- QuTiP: open-source simulator docs & tutorials, build and evolve density matrices numerically (free)
- IBM Quantum Learning, *Basics of Quantum Information* unit on density matrices (free)

**Study approach:** Start from a single qubit: convince yourself why a probabilistic mixture of pure states is NOT the same as a superposition, then build the density matrix that captures it. Learn partial trace by computing the reduced state of one half of a Bell pair by hand once, then trust QuTiP for everything bigger. Treat Kraus operators as the central object (every gate, every noise process, every measurement is a channel) and verify your Sigma(K_i† K_i)=I for each one you write. Complete positivity comes for free with any valid set of Kraus operators, but if you ever want to check it numerically, form the Choi matrix and confirm it is positive semidefinite. The habit that matters: simulate, do not just read; spin up QuTiP and watch a Bloch vector shrink under a channel. Skip the deep C*-algebra formalism for now.

**Project:** Build a small QuTiP notebook that models a single qubit as a density matrix and applies depolarizing, amplitude-damping, and dephasing channels via their Kraus operators. Animate the Bloch vector contracting under each channel (via matplotlib's FuncAnimation, or a static before/after multi-panel plot if you prefer the lower-effort route) and verify trace preservation numerically; CP is automatic for valid Kraus operators, but check it once by forming the Choi matrix and confirming it is positive semidefinite. Add a partial-trace demo showing a maximally entangled pair reduces to the maximally mixed state, and write a short README explaining why noisy hardware forces the density-matrix picture.

### Shor's algorithm & quantum arithmetic `desirable`
**Prerequisites:** QFT & phase estimation
**Tracks:** Quantum algorithms
**Resources:**
- **Best match:** Nielsen & Chuang, *Quantum Computation and Quantum Information*, ch. 5.3 order finding & factoring (paid)
- IBM Quantum Learning, *Fundamentals of Quantum Algorithms*, order-finding & phase-estimation lessons with current Qiskit (free; avoid the archived Qiskit Textbook, whose Shor code targets a removed API)
- Andrew Childs, *Lecture Notes on Quantum Algorithms*, UMD, factoring & hidden-subgroup view (free), why: order finding reduced to phase estimation, modular-arithmetic circuits, and the hidden-subgroup framing
- Ronald de Wolf, *Quantum Computing: Lecture Notes*, arXiv, Shor derivation (free)
- NIST: Post-Quantum Cryptography standards FIPS 203/204/205 (ML-KEM, ML-DSA, SLH-DSA) for the defensive side (free)

**Study approach:** Separate the two halves cleanly: the classical reduction from factoring to order-finding (continued fractions, gcd) is just number theory you can do on paper, while the quantum core is QPE applied to modular multiplication, so lean on your QFT/QPE node here. Do not try to factor large numbers on hardware; the resource estimates run to millions of physical qubits, and tiny demos like factoring 15 are mostly compiled-in cheating, so be skeptical of any '21 factored' headline. Focus instead on why modular-exponentiation circuits dominate the qubit and depth cost. Tie it forward to PQC: the real-world takeaway is that NIST's ML-KEM/ML-DSA exist precisely because of this algorithm. The habit: always quote resource estimates, not just asymptotic complexity, when discussing the RSA threat.

**Project:** Implement a textbook order-finding subroutine by hand (a modular-multiplication unitary plus the QPE circuit from your prior node) for a small N such as 15 or 21, and do the continued-fraction post-processing classically. Note explicitly that the old qiskit.algorithms.Shor was deprecated and removed in the Qiskit 1.0 transition, so there is no library call to lean on; you build the period-finding circuit yourself and follow a maintained order-finding tutorial rather than the archived Qiskit Textbook. Produce a notebook plus short write-up that clearly separates the classical continued-fraction post-processing from the quantum period-finding circuit and honestly annotates where the demo is compiled/simplified. Pair it with a one-page brief estimating fault-tolerant qubit counts to break RSA-2048 and mapping the NIST PQC migration response.

### HHL & quantum linear algebra `desirable`
**Prerequisites:** QFT & phase estimation
**Tracks:** Quantum ML researcher · Quantum algorithms
**Resources:**
- **Best match:** Scott Aaronson: 'Read the Fine Print', Nature Physics 11, 291-293 (2015), free PDF on scottaaronson.com (free on the author's website, not arXiv)
- Harrow, Hassidim & Lloyd: original *Quantum algorithm for linear systems of equations* paper, arXiv (free)
- Andrew Childs, *Lecture Notes on Quantum Algorithms*, UMD, linear-systems & Hamiltonian-simulation context (free), why: the linear-systems algorithm, its dependence on sparsity and condition number, and the input and output caveats
- IBM Quantum Learning / Qiskit textbook archive: HHL walkthrough with worked example (free)
- Maria Schuld & Francesco Petruccione, *Machine Learning with Quantum Computers*, Springer, on QML linear-algebra primitives (paid)

**Study approach:** Learn HHL as a composition you already half-know: QPE to extract eigenvalues, a controlled rotation to invert them, then uncompute; the novelty is the conditional 1/lambda rotation. But the single most important thing to internalize is the fine print, so read Aaronson before you read the algorithm: it outputs a quantum state proportional to the solution, not the solution vector. State the four caveats consistently as (1) efficient preparation of |b>, (2) A sparse or otherwise efficiently Hamiltonian-simulable / low-rank: because the QPE step depends on simulating e^{iAt} efficiently: (3) A well-conditioned, with small condition number kappa since the runtime scales with kappa, and (4) the answer must be extractable from a single measurement/expectation value rather than reading out the full solution vector. Treat the advertised exponential speedup as conditional and frequently illusory once those costs are counted; the sparsity caveat is the one most often glossed over in QML hype. Connect it to QML, where the same caveats sink many 'quantum advantage' claims. The habit: for any quantum-linear-algebra claim, check all four caveats before believing the speedup.

**Project:** Build HHL manually in Qiskit: note up front that qiskit.algorithms.linear_solvers.HHL was deprecated and removed in the Qiskit 1.0 transition, so there is no library call and you assemble the whole circuit yourself. Pin a fixed small, well-conditioned 2x2 matrix (the canonical eigenvalues-on-a-grid example) so the conditional 1/lambda (arcsin-angle) rotation (the one genuinely new sub-circuit the QPE prerequisite does not cover, and the easiest to get wrong) can be precomputed and hardcoded exactly, isolating the new concept. Use a checkpoint: verify the QPE eigenvalue readout alone before adding the controlled-reciprocal rotation and uncompute, then verify the output expectation value against the exact classical solution. As a stretch goal, write a critical analysis that sweeps the condition number and shows accuracy and resource cost degrading. Conclude with a clear statement of which real ML problems do or do not satisfy the four caveats, demonstrating you can tell genuine speedup from hype.

### Hamiltonian simulation & Trotterization `critical`
**Prerequisites:** Quantum gates & the circuit model, QFT & phase estimation
**Tracks:** Quantum ML researcher · Quantum algorithms
**Resources:**
- **Best match:** Andrew Childs, *Lecture Notes on Quantum Algorithms*, rigorous Trotter error analysis (free), why: product formulas, and how their error scales with step count and commutators
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, simulation chapter (paid)
- Xanadu, *PennyLane* Hamiltonian-simulation demos (free), why: runnable spin-chain examples, where you can watch Trotter step size trade circuit depth against simulation error
- Childs & Wiebe: Hamiltonian-simulation papers (product formulas, post-Trotter) on arXiv (free)

**Study approach:** Anchor on the first-order Trotter formula and derive its error bound by hand, then see how the second-order/Suzuki construction improves the scaling. Implement a small spin chain (transverse-field Ising or Heisenberg) and watch Trotter error shrink as you add steps. Use Childs' notes for the rigorous error analysis, then only skim post-Trotter methods (LCU, qubitization, QSVT) as forward pointers; don't rabbit-hole there yet. This is the algorithm with the strongest evidence for quantum advantage (no efficient classical algorithm is known, and one would imply BPP=BQP), so spend the time understanding why product-formula error scales the way it does.

**Project:** Simulate time evolution of a 4-6 site transverse-field Ising or Heisenberg chain with first- and second-order Trotter on a simulator, benchmarking the Trotterized state against the exact matrix exponential e^{-iHt}. Plot fidelity (or observable error) versus Trotter step count and confirm the expected error-scaling slope for each order. The write-up should state the measured scaling and contrast first- versus second-order cost at fixed accuracy.

### Quantum neural networks & gradients `critical`
**Prerequisites:** Variational & parameterized circuits, Quantum data encoding
**Tracks:** Quantum ML researcher
**Resources:**
- **Best match:** Schuld, Bergholm, Gogolin, Izaac & Killoran, *Evaluating analytic gradients on quantum hardware*, PRA 2019 / arXiv:1811.11184 (free)
- Pérez-Salinas et al., *Data re-uploading for a universal quantum classifier*, Quantum 2020 / arXiv:1907.02085 (free)
- PennyLane / Xanadu: parameter-shift and QNN demos, pennylane.ai (free)
- Schuld & Petruccione, *Machine Learning with Quantum Computers*, Springer (paid)

**Study approach:** Focus on the parameter-shift rule: it gives exact analytic gradients by evaluating the circuit at shifted parameter values, which is fundamentally different from a finite-difference approximation. Derive and code it by hand once for a single rotation gate, then let PennyLane's autodiff handle it at scale. Study data re-uploading as a concrete trick that makes even a single qubit a nonlinear classifier. The habit that matters: always cross-check your analytic gradient against finite difference, and never assume you can backpropagate through a real device; you can't.

**Project:** Implement the parameter-shift rule from scratch and verify it matches finite-difference gradients on a small circuit. Then train a data-reuploading single-qubit classifier on a nonlinear 2D dataset (e.g. concentric circles), visualize the learned decision boundary, and show how adding re-uploading layers improves separability.

### Stabilizer formalism & classical simulation `desirable`
**Prerequisites:** Quantum gates & the circuit model, Density matrices & open systems
**Tracks:** Quantum algorithms · Quantum error correction
**Resources:**
- **Best match:** Daniel Gottesman, *Stabilizer codes and quantum error correction* notes/thesis (free), why: stabilizer groups, Clifford operations, and the Gottesman-Knill theorem on efficient classical simulation
- Aaronson & Gottesman, *Improved simulation of stabilizer circuits* (CHP), arXiv (free)
- Google, *Stim*, fast stabilizer-circuit simulator (free)
- quimb / ITensor: tensor-network & MPS simulation libraries (free)
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, stabilizer chapter (paid)

**Study approach:** Learn the stabilizer/Clifford picture as tracking a set of Pauli generators instead of exponentially many amplitudes, then prove to yourself why Gottesman-Knill makes Clifford circuits classically efficient. Use a CHP/Stim stabilizer simulator and verify it reproduces a Clifford circuit's measurement statistics. Separately, get hands-on with one tensor-network/MPS library to feel the other simulability frontier. The key insight worth internalizing: this formalism is the shared language of QEC, randomized benchmarking and quantum-advantage claims, so it pays compound interest across later nodes.

**Project:** Use a stabilizer simulator (Stim) on an n-qubit Clifford circuit and confirm it matches a statevector simulator's measurement statistics: Stim accepts only Clifford operations, so a T gate has to move to a stabilizer-rank simulator. Switch to Qiskit Aer's extended_stabilizer method and insert a single non-Clifford T gate to show the stabilizer tableau can no longer represent the (now non-stabilizer) state, then add more T gates and watch runtime/term-count grow exponentially in the T-count. As a bonus, simulate the same circuit with an MPS library (quimb) and compare runtime scaling versus bond dimension. The write-up should pinpoint exactly what makes a circuit classically easy or hard.

### Quantum information theory `desirable`
**Prerequisites:** Density matrices & open systems
**Tracks:** Quantum error correction
**Resources:**
- **Best match:** John Watrous, *The Theory of Quantum Information*, free PDF (free), why: the chapters on distance measures and entropy, for fidelity and trace distance as the two ways of asking how different two states are, and what each one guarantees
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, ch.9 (distance measures), ch.11 (entropy), ch.12 (capacities) (paid)
- Ronald de Wolf, *Quantum Computing: Lecture Notes*, arXiv, compact treatment of information measures (free)
- John Preskill, *Caltech Ph219/CS219 Lecture Notes*, ch.10 on quantum Shannon theory (free), why: von Neumann entropy, quantum channel capacities, and the limits on compressing and sending quantum information
- Mark Wilde, *Quantum Information Theory* (Cambridge), free arXiv preprint version, for capacities depth (free preprint; paid print)

**Study approach:** This is a desirable branch, not a critical spine: learn it for fluency in the literature, not to derive coding theory from scratch. Anchor everything in two distance measures: fidelity and trace distance, and know how they bound each other (Fuchs-van de Graaf), because every error-correction and benchmarking paper uses them. Compute von Neumann entropy as the Shannon entropy of the density matrix's eigenvalues: that one fact demystifies most of it. Read Watrous selectively for definitions and skip the channel-capacity coding theorems unless you go toward QEC theory. The habit that matters: when you meet a new quantity, immediately ask what it reduces to for a pure state and for the maximally mixed state.

**Project:** Write a short notebook that computes fidelity, trace distance, and von Neumann entropy for parameterized families of states, and reproduces the Fuchs-van de Graaf inequalities numerically. Include an entanglement-entropy plot for a two-qubit state as you sweep from product to maximally entangled, and a one-page write-up connecting these measures to how people report gate fidelity and benchmark NISQ devices.

### Noise, decoherence & NISQ `critical`
**Prerequisites:** Density matrices & open systems
**Tracks:** Quantum ML researcher · Quantum hardware & control stack · Quantum error correction
**Resources:**
- **Best match:** John Preskill, *Quantum Computing in the NISQ era and beyond*, Quantum journal / arXiv:1801.00862, the paper that named the era (free), why: what noisy devices of tens to hundreds of qubits can plausibly do, and why fault tolerance remains the long-term goal
- Krantz et al., *A Quantum Engineer's Guide to Superconducting Qubits*, arXiv:1904.06560, where T1/T2 and gate error come from physically (free), why: relaxation and dephasing times, their physical sources, and how they bound gate fidelity
- Kjaergaard et al., *Superconducting Qubits: Current State of Play*, honest survey of real device error rates (free)
- Qiskit: Aer noise-model docs & IBM Quantum Learning hardware unit, build noise models from device data (free)
- Microsoft: Azure Quantum / Q# documentation and quantum-simulator noise-model guides (free)

**Study approach:** This is a differentiator node for anyone with an electronics background: tie every abstract channel back to physical hardware. Nail the distinction between T1 (energy relaxation, amplitude damping) and T2 (dephasing) first, including why T2 <= 2*T1, then map dephasing to the phase-flip channel and relaxation to amplitude damping. Pull real numbers off IBM/IonQ devices so the constraints feel concrete: how circuit depth times error rate kills your signal long before you reach interesting size. The habit that matters: every time you design a circuit, estimate its error budget (gates * per-gate error + readout error) before you run it. Read Preskill's NISQ paper once end-to-end to calibrate your expectations against the hype. On the QML specialization the point is practical: know which channels bias your expectation values and flatten your cost landscape, because that is what Error mitigation and every hardware run of a variational model have to fight.

**Project:** Take one real algorithm (e.g. a small Grover or a 4-qubit GHZ-state prep) and run it on a noise-free simulator, a calibrated Qiskit Aer noise model built from a real IBM backend's T1/T2 and gate-error data, and ideally one free-tier run on actual hardware. Plot output fidelity versus circuit depth across the three, and write a short report quantifying the error budget and explaining exactly which noise channel dominates and why.

### Control electronics & cryo/RF `critical`
**Prerequisites:** Qubit modalities & device physics
**Tracks:** Quantum hardware & control stack
**Resources:**
- **Best match:** Krantz et al., *A Quantum Engineer's Guide to Superconducting Qubits*, arXiv:1904.06560, control wiring & cryogenic setup sections (free), why: attenuation and filtering down the cryostat stages, microwave drive and flux lines, and the readout chain
- Stefanazzi et al., *The QICK (Quantum Instrumentation Control Kit)*, Rev. Sci. Instrum. / arXiv (free, open RFSoC-FPGA control platform), why: direct digital synthesis of control pulses on an RFSoC, readout, and timing control
- Krinner et al., *Engineering cryogenic setups for 100-qubit-scale superconducting circuits*, EPJ Quantum Technology (free)
- Bardin et al.: cryo-CMOS qubit controller papers, IEEE J. Solid-State Circuits (free preprints)
- Vendor documentation: Quantum Machines, Zurich Instruments and Qblox RF control hardware (free docs)

**Study approach:** This is the differentiator node, and it is where an EE background pays off directly: the room-temperature signal chain (AWG → IQ mixer → up-conversion → fridge → amplifier → down-conversion → digitizer) and the cryogenic wiring and attenuation budget that delivers mK-temperature microwave control without dumping thermal noise on the qubit. Read the Krantz control sections and the Krinner cryo-wiring paper as your spine, then get hands-on with QICK on an RFSoC eval board (or via a software signal-chain model) to understand real FPGA-timed pulse and readout sequences. Understand why low-latency FPGA feedback is the gating technology for active reset and real-time error correction. The habit that matters: treat every dB of attenuation, every noise temperature, and every nanosecond of feedback latency as a budget you must close.

**Project:** Two independent, genuinely shippable deliverables: no lab hardware required. (1) A paper RF-chain and cryogenic attenuation/noise-temperature budget from 300 K down to the mixing chamber: the full signal chain (AWG → IQ mixer → up-conversion → fridge → amplifier → down-conversion → digitizer) with every dB of attenuation and noise temperature accounted for; this leans directly on an EE background and is the strongest learning payoff. (2) A plain Python/NumPy software model of the signal chain: synthesize shaped IQ pulses, drive a simulated transmon, demodulate the readout, and apply a thresholded conditional X reset based on the measured state. Minimal shippable artifact: a closed attenuation/noise budget table plus a NumPy notebook that demodulates a simulated readout and applies a conditional reset. Real-time feedback latency cannot be demonstrated in an untimed software model, so reason about it analytically instead: count clock cycles and the ADC→DSP→DAC pipeline depth to show the latency budget closes. If you want to run real FPGA-timed feedback, the cheapest credible path is an RFSoC 4x2 with the QICK academic bundle (~$2k): treat that as fully optional.

---

## PHASE 5: Variational methods, QEC & pulses

**This phase by specialization.** No shared course this phase; each specialization takes its own:
- **Quantum ML researcher** (5 courses): Variational quantum eigensolver; QAOA & quantum optimization; Dequantization & quantum-inspired limits; Trainability & barren plateaus; Error mitigation.
- **Quantum algorithms** (4 courses): Variational quantum eigensolver; QAOA & quantum optimization; Dequantization & quantum-inspired limits; QSP, QSVT & qubitization.
- **Quantum hardware & control stack** (2 courses): Error mitigation; Pulse-level control.
- **Quantum error correction** (2 courses): Quantum error correction; Implementing QEC codes & decoders.

### Variational quantum eigensolver `critical`
**Prerequisites:** Variational & parameterized circuits
**Tracks:** Quantum ML researcher · Quantum algorithms
**Resources:**
- **Best match:** PennyLane: qchem VQE demos, pennylane.ai (free)
- Peruzzo et al., *A variational eigensolver on a photonic quantum processor*, Nature Communications 2014 / arXiv:1304.3061 (free)
- Qiskit Nature: documentation and VQE tutorials (free), why: how a molecular Hamiltonian is mapped onto qubits and how an active space is chosen, which is the step that decides whether the problem fits on hardware
- McArdle et al., *Quantum computational chemistry*, Rev. Mod. Phys. 2020 / arXiv:1808.10402 (free)

**Study approach:** Learn the three moving parts separately: the ansatz (hardware-efficient vs chemistry-inspired UCCSD), mapping a molecular Hamiltonian to qubits (Jordan-Wigner or Bravyi-Kitaev), and estimating expectation values by grouping commuting Pauli terms. Use PennyLane qchem or Qiskit Nature on H2 first: small enough to check against exact diagonalization. The habit that matters is tracking where shot noise and the number of measurements dominate the real cost. Stay honest: VQE is the NISQ chemistry flagship but has not yet beaten classical methods at useful scale.

**Project:** Compute the H2 dissociation curve with VQE in PennyLane qchem or Qiskit Nature, comparing your energies against exact diagonalization across bond lengths. Analyze how ansatz choice and measurement count drive accuracy and cost, and as a stretch repeat for LiH to feel the qubit and shot-budget growth.

### QAOA & quantum optimization `critical`
**Prerequisites:** Variational & parameterized circuits
**Tracks:** Quantum ML researcher · Quantum algorithms
**Resources:**
- **Best match:** Farhi, Goldstone & Gutmann, *A Quantum Approximate Optimization Algorithm*, arXiv:1411.4028 (free)
- PennyLane / Xanadu: QAOA and max-cut demos, pennylane.ai (free)
- IBM Quantum Learning & Qiskit: optimization / QAOA tutorials (free), why: encoding an optimization problem as a cost Hamiltonian, the alternating ansatz, and the classical optimizer loop
- Cerezo et al., *Variational Quantum Algorithms*, Nature Reviews Physics / arXiv:2012.09265 (free)

**Study approach:** Start with max-cut: encode it as a cost Hamiltonian, build the alternating cost and mixer layers, and optimize the angles with a classical routine. Use the PennyLane or Qiskit walkthroughs rather than reinventing them. Understand the adiabatic connection (large p approaches the optimum) and, just as importantly, why small-p QAOA struggles to beat strong classical heuristics like Goemans-Williamson. The habit that matters: always benchmark approximation ratio against a good classical solver before claiming anything.

**Project:** Implement QAOA for max-cut on a set of small random graphs, sweep the depth p, and plot the approximation ratio versus p. Benchmark against the brute-force optimum as your primary, mandatory baseline: the graphs are small enough to enumerate. As an optional stronger comparison, add the classical Goemans-Williamson SDP (use cvxpy for the semidefinite relaxation plus the random-hyperplane rounding step, or an existing GW snippet, rather than coding it from scratch). Write an honest note on where (if anywhere) the quantum result is competitive at the depths real hardware can run.

### Dequantization & quantum-inspired limits `desirable`
**Prerequisites:** HHL & quantum linear algebra
**Tracks:** Quantum ML researcher · Quantum algorithms
**Resources:**
- **Best match:** Scott Aaronson, *Read the Fine Print*, on the I/O caveats of quantum linear algebra (free)
- Ewin Tang: dequantization papers (recommendation systems, low-rank linear algebra), arXiv (free)
- Schuld & Petruccione, *Machine Learning with Quantum Computers*, QML grounding (paid)
- Aaronson, *Quantum Computing Since Democritus* / lecture notes, complexity framing (free), why: when a claimed quantum speedup survives a careful classical comparison, and the input assumptions that decide it

**Study approach:** Start with Aaronson's Read the Fine Print to understand the input/output (state-preparation and readout) bottleneck that quietly kills many advertised exponential speedups. Then study Tang's dequantization results: given matched sample-and-query access, classical algorithms match QML and quantum-linear-algebra speedups up to polynomial factors. The habit that matters: for any claimed QML speedup, ask what the input model is and whether the classical baseline is granted the same access. Don't memorize the algorithms: internalize the proof template and exactly where it does and doesn't apply (low-rank versus sparse, condition-number dependence).

**Project:** A technical brief with a small numerical demo that takes one well-known 'exponential' quantum-linear-algebra or QML claim (quantum recommendation systems or HHL-based regression) and walks through its I/O assumptions. For the default, build a bounded toy: a low-rank sample-and-query recommendation/regression demo (or an HHL-vs-classical baseline on a fixed low-rank, well-conditioned matrix) that shows the speedup collapses to polynomial; treat a faithful full reproduction of Tang's sample-and-query algorithm as an optional stretch. End with a reusable checklist for vetting future quantum-advantage claims. The deliverable is the checklist plus the worked example behind it.

### QSP, QSVT & qubitization `desirable`
**Prerequisites:** QFT & phase estimation, HHL & quantum linear algebra
**Tracks:** Quantum algorithms
**Resources:**
- **Best match:** Martyn, Rossi, Tan & Chuang, *Grand Unification of Quantum Algorithms*, arXiv, the map (free)
- Gilyén, Su, Low & Wiebe, *Quantum singular value transformation* paper, arXiv (free), why: block encodings, polynomial transformations of singular values, and how search, simulation and linear systems fall out as special cases
- Low & Chuang, *Hamiltonian simulation by qubitization*, arXiv (free)
- Xanadu, *PennyLane* QSP and QSVT demos (free), why: runnable block-encoding examples, which make concrete the idea that a matrix can be embedded in a unitary and then have a polynomial applied to it

**Study approach:** This is the hardest theory node on the roadmap, so budget for it. Start with single-qubit quantum signal processing and convince yourself that a product of parametrized rotations realizes a polynomial in cos θ, then lift that to QSVT via block-encodings. Use Martyn et al.'s Grand Unification paper as the map and Gilyén et al. for rigor. Implement a small QSVT polynomial with existing PennyLane/Qiskit tooling, and skip the phase-angle-finding internals: use a solver. The payoff is seeing search, phase estimation, HHL and Hamiltonian simulation as one construction.

**Project:** A notebook that block-encodes a small Hermitian matrix using qml.qsvt or Qiskit's block-encoding utilities (so block-encoding and phase-angle computation are delegated rather than hand-rolled) and applies a QSVT polynomial to implement Hamiltonian simulation (or a simple projector/sign polynomial) on a well-conditioned matrix, validated against the exact linear-algebra result. As an optional stretch, attempt matrix inversion on a matrix with a fixed small condition number. Include a half-page written derivation showing how the same QSVT/qubitization framework reduces to Grover search and to phase estimation. Report the polynomial degree needed for a target accuracy.

### Trainability & barren plateaus `desirable`
**Prerequisites:** Quantum neural networks & gradients
**Tracks:** Quantum ML researcher
**Resources:**
- **Best match:** McClean, Boixo, Smelyanskiy, Babbush & Neven, *Barren plateaus in quantum neural network training landscapes*, Nature Communications 2018 / arXiv:1803.11173 (free)
- Cerezo et al., *Cost function dependent barren plateaus in shallow parametrized quantum circuits*, Nature Communications 2021 / arXiv:2001.00550 (free)
- Holmes et al., *Connecting ansatz expressibility to gradient magnitudes and barren plateaus*, PRX Quantum 2022 / arXiv:2101.02138 (free)
- PennyLane / Xanadu: barren-plateaus demo, pennylane.ai (free)

**Study approach:** Read McClean et al. first: random deep circuits have gradients whose variance vanishes exponentially in qubit count, so the optimizer sees a flat landscape and training stalls. Map the known causes (too much expressibility, global cost functions, excess entanglement, and hardware noise) to concrete circuit design choices. Then study the mitigations: local cost functions, shallow or problem-structured ansätze, layerwise training, and smart initialization. The habit that matters is estimating gradient variance versus qubit count before committing to any architecture, because this is the single biggest reason naive QML does not scale.

**Project:** Numerically reproduce a barren plateau: for a random hardware-efficient ansatz, measure the variance of a cost gradient as you increase qubit count and plot it on a log scale to expose the exponential decay. Then demonstrate a mitigation (swap to a local cost function or a shallow structured ansatz) and show the variance no longer collapses, with a short write-up on what this means for scaling any QNN you build.

### Error mitigation `desirable`
**Prerequisites:** Noise, decoherence & NISQ
**Tracks:** Quantum ML researcher · Quantum hardware & control stack
**Resources:**
- **Best match:** Unitary Fund, *Mitiq* library, docs and tutorials (free), why: zero-noise extrapolation and probabilistic error cancellation, read for what each technique assumes about the noise and what it costs in extra shots
- Temme, Bravyi & Gambetta, *Error Mitigation for Short-Depth Quantum Circuits*, PRL/arXiv, the foundational ZNE & PEC paper (free), why: zero-noise extrapolation and probabilistic error cancellation, and their sampling overhead
- IBM Quantum Learning: error-suppression and error-mitigation course, plus Qiskit Runtime resilience-level docs (free)
- Cai et al., *Quantum Error Mitigation*, Rev. Mod. Phys., the comprehensive review (free, arXiv)
- Kandala et al., *Error mitigation extends the computational reach of a noisy quantum processor*, Nature, real-hardware demonstration (free, arXiv)

**Study approach:** Frame mitigation honestly: it is not error correction; it trades exponentially more shots for a better expectation-value estimate, and it buys time until real QEC arrives. Learn measurement-error mitigation first (it is cheap, a calibration matrix you invert), then zero-noise extrapolation (scale noise up by stretching gates or folding, extrapolate the expectation value back to zero), then probabilistic error cancellation (more powerful, far costlier in shots and noticeably harder to set up, since it needs an explicit noise representation). Use Mitiq rather than reimplementing: it wraps Qiskit/Cirq/Braket and lets you compare methods quickly. The habit that matters: always report the shot-cost overhead alongside the accuracy gain, because that trade-off is the whole point. Connect ZNE's gate-folding to the control-electronics intuition about pulse stretching.

**Project:** Pick a concrete observable (the H2 ground-state energy from a 2-qubit VQE ansatz) and use Mitiq to apply measurement-error mitigation and zero-noise extrapolation on a realistic Aer noise model (mixing amplitude damping, dephasing and readout error), and ideally one real-hardware run. For probabilistic error cancellation, scope it to a local-depolarizing noise model so a ready-made representation exists (Mitiq's represent_operation_with_local_depolarizing_noise), because a realistic mixed-noise model has no out-of-the-box PEC representation; treat full-noise PEC as a stretch goal. Produce a benchmark plot of mitigated versus raw versus ideal expectation values and tabulate the shot-cost overhead of each method, with a write-up on when each is worth it.

### Quantum error correction `critical`
**Prerequisites:** Quantum information theory, Stabilizer formalism & classical simulation
**Tracks:** Quantum error correction
**Resources:**
- **Best match:** Joschka Roffe, *Quantum Error Correction: An Introductory Guide*, arXiv, the best modern on-ramp (free)
- Daniel Gottesman, *Stabilizer Codes and Quantum Error Correction* (thesis) and Caltech lecture notes (free), why: the stabilizer formalism, CSS codes, code distance and syndrome measurement
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, ch.10 on quantum error correction (paid)
- Lidar & Brun (eds.), *Quantum Error Correction*, Cambridge (paid), why: a reference to consult rather than read; the stabilizer-code and threshold chapters are the load-bearing ones
- IBM Quantum Learning / Qiskit: surface-code and stabilizer tutorials, plus Google's surface-code experiment papers (free)

**Study approach:** Build the ladder rung by rung: 3-qubit bit-flip code to grasp syndrome measurement without collapsing the logical state, then Shor/Steane for combined bit- and phase-flip protection, then the surface code as the one that actually matters for hardware. Invest hard in the stabilizer formalism early: once you think in stabilizer generators and the check matrix, codes stop being a zoo and become linear algebra over GF(2). Keep distance, threshold, and overhead in view: a distance-d code corrects floor((d-1)/2) errors, and the threshold theorem is why scaling is even possible. The habit that matters: for any code, write its stabilizer generators and trace one error through to its syndrome by hand. Skip fault-tolerant gate constructions on the first pass.

**Project:** Implement the 3-qubit bit-flip code in Qiskit or Stim as the mandatory, hand-traced milestone: encode a logical qubit, inject Pauli errors, perform syndrome extraction with ancillas, decode, and confirm the logical state survives. The 7-qubit Steane code's full encode-and-decode-with-ancillas is a noticeably heavier lift, so treat it as an optional stretch goal. Then use Stim with a matching decoder (PyMatching, driven through Stim's Sinter for the sampling sweep) to simulate surface-code memories at distances d=3, 5 and 7 under a depolarizing noise model (note that Stim only samples syndromes and does not decode, so the decoder is the key dependency) and plot logical error rate versus physical error rate across distances so the threshold crossing is actually visible. Stim's *Getting Started* / Sinter surface-code example does exactly this. Include a short write-up of code distance and overhead.

### Implementing QEC codes & decoders `critical`
**Prerequisites:** Quantum error correction
**Tracks:** Quantum error correction
**Resources:**
- **Best match:** Joschka Roffe, *Quantum Error Correction: An Introductory Guide*, arXiv (free), why: the repetition code up to the surface code, syndrome-extraction circuits and the decoding problem
- Google, *Stim*, detector-error-model generation and syndrome sampling (free)
- Oscar Higgott, *PyMatching*, minimum-weight perfect-matching decoder (free), why: how syndrome measurements become a matching problem, which is the clearest concrete picture of what a decoder actually does
- Daniel Gottesman: stabilizer-codes notes, CSS/surface-code grounding (free), why: how CSS and surface codes follow from the stabilizer formalism
- IBM, *Qiskit* QEC tutorials, repetition and surface-code walkthroughs (free), why: repetition and surface-code circuits run with a noise model, and logical error rate against distance

**Study approach:** Climb the ladder in order: repetition code first (bit-flip only), then Steane as a full CSS code, then the rotated surface code. For each, implement syndrome extraction explicitly and feed the syndromes to a decoder, but match the decoder to the code: MWPM via PyMatching fits the repetition and surface codes, whose errors form a matching graph (each error flips at most two detectors), while the Steane [[7,1,3]] code lacks that structure and wants a lookup-table / syndrome-table decoder instead. Reach for union-find only after MWPM. Use Stim to build detector-error models and sample syndromes at scale rather than hand-rolling noisy simulation. The habit that matters: always sweep the physical error rate and plot the logical error rate, because the threshold crossing is the whole point of QEC.

**Project:** Using Stim and PyMatching, simulate a rotated surface code across several code distances and physical error rates, run MWPM decoding, and produce the logical-error-rate-versus-physical-error-rate plot whose curves cross near the surface-code threshold (~1%). Include the repetition code (also MWPM-decoded) and the Steane code (decoded with a lookup table, since its syndromes do not form a matching graph) as warm-ups in the same repo. The write-up should report your observed threshold and how distance suppresses logical error below it.

### Pulse-level control `critical`
**Prerequisites:** Quantum gates & the circuit model, Noise, decoherence & NISQ
**Tracks:** Quantum hardware & control stack
**Resources:**
- **Best match:** Krantz et al., *A Quantum Engineer's Guide to Superconducting Qubits*, arXiv:1904.06560, single-qubit drive & DRAG pulse sections (free), why: resonant drive as rotation, pulse envelopes, and DRAG as the correction for leakage to the third level
- Qiskit Dynamics documentation (free; Qiskit Pulse was removed in Qiskit 2.0, so pulse work is simulation-first now), why: solving the time-dependent Schrodinger equation for a driven qubit, which is what connects a pulse shape to the gate it implements
- Khaneja et al., *Optimal Control of Coupled Spin Dynamics (GRAPE)*, J. Magn. Reson. 2005 (free, the classic paper), why: gradient-based numerical optimization of a pulse shape against a target unitary
- QuTiP: open-source quantum dynamics simulator with the optimal-control module, qutip.org (free)
- Qiskit Global Summer School: pulse-level control lectures, YouTube (free), why: pulse schedules, calibrating amplitude and frequency, and Rabi and Ramsey experiments

**Study approach:** Start from the physics, not the API: a gate is a rotation generated by driving the qubit at its transition frequency. Pulse area (integrated Rabi frequency) sets the rotation angle; the drive phase sets the rotation axis in the xy-plane and a finite detuning tilts that axis toward z. Use a Rabi sweep to calibrate amplitude→angle and a Ramsey sequence to measure detuning and T2*. Reproduce a Rabi and a Ramsey numerically in QuTiP before touching cloud hardware so the parameters mean something. Then build pulse schedules in Qiskit Dynamics (Qiskit Pulse itself was removed in Qiskit 2.0) and shape DRAG pulses, and study GRAPE/CRAB as the optimization layer that finds high-fidelity, leakage-suppressed waveforms, but note they suppress leakage only when the leakage levels (e.g. the transmon |2⟩ state) are part of the simulated Hilbert space. The one habit: always connect a pulse parameter (amplitude, duration, detuning, phase) to the Bloch-sphere rotation it produces.

**Project:** A QuTiP notebook that simulates a driven transmon: extract a Rabi frequency, run a Ramsey to measure detuning and T2*, then calibrate a DRAG pulse for a high-fidelity X gate, reporting the gate fidelity; that single-qubit loop is the shippable core. Stretch goal: use GRAPE to optimize a two-qubit gate, reporting process fidelity versus pulse duration. Replaying the calibration on real IBM hardware is optional and increasingly infeasible: IBM has deprecated Qiskit Pulse/OpenPulse access on its cloud backends, so do not waste time hunting for a free pulse-enabled backend; instead use a simulator-only fallback (qiskit-dynamics pulse simulation, or a Lindblad model in QuTiP with injected noise) to exercise the full calibration loop end to end.

---

## PHASE 6: Hybrid systems & applications

**This phase by specialization.** Shared by all four: Hybrid quantum-classical architecture.
- **Quantum ML researcher** (3 courses): adds Quantum chemistry & simulation; Industrial quantum optimization.
- **Quantum algorithms** (4 courses): adds Quantum chemistry & simulation; Industrial quantum optimization; Post-quantum cryptography.
- **Quantum hardware & control stack** (2 courses): adds Characterization & calibration.
- **Quantum error correction** (3 courses): adds Fault-tolerance & resource estimation; Characterization & calibration.

### Hybrid quantum-classical architecture `critical`
**Prerequisites:** Cloud QPUs & real hardware, Variational & parameterized circuits
**Tracks:** All specializations
**Resources:**
- **Best match:** IBM Quantum, *Qiskit Runtime: primitives, sessions & error mitigation* documentation (free)
- PennyLane / Xanadu, *Hybrid computation* demos, pennylane.ai (free)
- Cerezo et al., *Variational Quantum Algorithms*, Nature Reviews Physics / arXiv (free)
- AWS, *Amazon Braket Hybrid Jobs* documentation (paid, per shot), why: how a classical optimization loop is co-located with the quantum device, since queue latency between iterations is what makes a naive hybrid loop unusable
- IBM Quantum Learning: quantum.cloud.ibm.com/learning courses (free), why: where the classical optimizer, error mitigation and circuit execution sit in a hybrid workflow, and what batching and sessions cost

**Study approach:** Start by treating the QPU as a slow, noisy, expensive accelerator sitting behind a classical control loop: that framing kills most magical thinking. Build one end-to-end hybrid job on a real cloud QPU and instrument everything: queue time, transpilation, shot count, classical-optimizer iterations. Read the Qiskit Runtime primitives docs to see how IBM actually productionizes this with sessions, batching, and error mitigation. Mind the free tier: IBM's Open Plan now caps real-QPU use at roughly 10 minutes of execution time per month, and error mitigation (resilience levels / ZNE) multiplies the number of circuit executions, so iterate on a simulator and spend hardware time only on a final, deliberately tiny run. The one habit that matters: always benchmark the same problem on a strong classical baseline first, so you can state precisely what (if anything) quantum buys you. Edge-AI orchestration instincts transfer directly here: this is MLOps with a weirder accelerator.

**Project:** Build a reproducible hybrid-pipeline repo: a classical driver that formulates a small problem, calls a parameterized circuit via Qiskit Runtime primitives (sessions + error mitigation), post-processes the results, and logs latency, shots, and cost. Do all iteration and optimization on a simulator first, then demonstrate it on a real IBM QPU using a single, deliberately tiny circuit (few qubits, low depth, modest shots) with error mitigation enabled only for that final hardware run: keeping you inside IBM's ~10 min/month free-tier budget. Log cost as QPU execution-time in seconds for the IBM path, noting that a dollar figure only applies if you opt into the paid Braket Hybrid Jobs path. Ship a README that compares wall-clock time and solution quality against a pure-classical solver and states honestly when quantum was worth it.

### Quantum chemistry & simulation `desirable`
**Prerequisites:** Variational quantum eigensolver, Hamiltonian simulation & Trotterization
**Tracks:** Quantum ML researcher · Quantum algorithms
**Resources:**
- **Best match:** IBM Quantum, *Qiskit Nature* tutorials and documentation (free), why: the second-quantized Hamiltonian, the fermion-to-qubit mappings and active-space reduction, which is where chemistry becomes a circuit
- PennyLane / Xanadu, *Quantum chemistry* demos, pennylane.ai (free)
- Google, *OpenFermion* library and tutorials (free), why: fermionic operator algebra and the Jordan-Wigner and Bravyi-Kitaev transforms, and why the choice between them changes circuit depth
- Cerezo et al., *Variational Quantum Algorithms*, Nature Reviews Physics / arXiv (free)
- McClean et al.: barren-plateaus paper, on ansatz trainability limits (free)

**Study approach:** Don't relearn chemistry: learn just enough second quantization to understand fermionic creation/annihilation operators, because the Jordan-Wigner and Bravyi-Kitaev mappings are the whole game. Run VQE on H2 first with Qiskit Nature or PennyLane qchem before touching anything larger; the toolchain hides a lot of detail until it breaks. Work the tutorials so you see the Hamiltonian, the mapping, the ansatz, and the classical optimizer as separate, swappable pieces. Stay honest: chemistry is the strongest quantum-advantage candidate, but current devices still cannot beat classical methods like CCSD(T) or DMRG on genuinely useful molecules.

**Project:** Build a VQE notebook that computes the dissociation curve of a small molecule (H2 or LiH): construct the molecular Hamiltonian, apply a Jordan-Wigner mapping, run a UCCSD or hardware-efficient ansatz, and plot energy vs bond length against an exact or classical reference. Execute at least one point on real hardware with error mitigation and document the noise gap honestly in the write-up.

### Industrial quantum optimization `desirable`
**Prerequisites:** QAOA & quantum optimization
**Tracks:** Quantum ML researcher · Quantum algorithms
**Resources:**
- **Best match:** PennyLane / Xanadu, *QAOA & combinatorial optimization* demos (free)
- IBM, *qiskit-addon-opt-mapper* documentation (free; IBM archived the old Qiskit Optimization module in July 2026, so do not build new work on it), why: how a constrained optimization problem becomes an unconstrained quadratic one, and what the penalty weights do to the solution landscape
- D-Wave, *Ocean SDK* docs and QUBO/Ising formulation guides (free), why: expressing a problem as a quadratic binary model, and the embedding step where a logical variable becomes a chain of physical qubits, which is the real constraint on problem size
- Cerezo et al., *Variational Quantum Algorithms*, Nature Reviews Physics / arXiv (free)
- Andrew Childs, *Lecture Notes on Quantum Algorithms*, UMD (free), why: the adiabatic and optimization chapters, to judge which claimed speedups have proofs

**Study approach:** The transferable skill is modeling: learn to rewrite scheduling, routing, and portfolio problems as QUBO/Ising, because that formulation is reusable whether you target QAOA, a D-Wave annealer, or a classical solver. Implement QAOA on a small Max-Cut by hand once so you understand the cost and mixer layers and the parameter landscape before leaning on libraries. The habit that matters: always run a strong classical baseline (simulated annealing (dimod/neal in the Ocean stack), Google OR-Tools CP-SAT, python-mip with CBC, or a specialized heuristic) on the exact same instance, because most published 'quantum optimization' wins evaporate under fair benchmarking. Gurobi or CPLEX are stronger still but commercial; reach for them only via a free academic license if you qualify. Read the QAOA and annealing literature critically; current evidence for practical advantage here is weak.

**Project:** Take one real-ish combinatorial problem (portfolio selection or shift scheduling), encode it as a QUBO, and solve it three ways: QAOA on a simulator/QPU, an annealer (use D-Wave's free hybrid/simulated samplers for the bulk of the sweep and reserve real Leap QPU calls (capped at roughly 1 minute of annealing time per month on the free tier) for one or two representative instances), and a free classical solver (OR-Tools CP-SAT or CBC). Ship a repo with a benchmarking harness reporting solution quality, time-to-solution, and scaling, plus a candid write-up of where, if anywhere, the quantum approach was competitive.

### Post-quantum cryptography `desirable`
**Prerequisites:** Shor's algorithm & quantum arithmetic
**Tracks:** Quantum algorithms
**Resources:**
- **Best match:** NIST, *FIPS 203 (ML-KEM), 204 (ML-DSA), 205 (SLH-DSA)* post-quantum standards (free), why: what each standard is for (key encapsulation versus signatures), parameter sets, and key and signature sizes; the algorithm internals are reference
- Open Quantum Safe, *liboqs* library and OQS OpenSSL provider (free), why: the standardized key-encapsulation and signature schemes with their real key and signature sizes, which is what actually breaks protocols when you migrate
- Andrew Childs, *Lecture Notes on Quantum Algorithms*, UMD (period finding / Shor) (free), why: period finding and Shor's algorithm, the attack these standards answer
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, Shor's-algorithm chapter (paid, ~$75)
- Ronald de Wolf, *Quantum Computing: Lecture Notes*, arXiv (free), why: the Shor and hidden-subgroup chapters, to see exactly which hardness assumptions break

**Study approach:** Split this cleanly in two: the threat (why Shor's algorithm kills RSA and elliptic-curve crypto given a large fault-tolerant machine) and the response (lattice- and hash-based schemes that resist it). You don't need to re-derive Shor: know its resource requirements well enough to argue timelines honestly (millions of physical qubits, not yet here). Spend most of your time on the NIST standards FIPS 203/204/205 and actually run a PQC library (liboqs / OQS OpenSSL) to do a hybrid key exchange. The habit that matters: think in terms of harvest-now-decrypt-later and crypto-agility, migration is a multi-year engineering problem that must start before the quantum computer exists.

**Project:** Build a demo that performs a hybrid (classical + ML-KEM) TLS-style key exchange using liboqs / OQS OpenSSL, plus a signature example with ML-DSA. Pair it with a written migration assessment: inventory where RSA/ECC is used in a sample system, classify data by harvest-now-decrypt-later exposure, and lay out a crypto-agility roadmap citing FIPS 203/204/205.

### Fault-tolerance & resource estimation `desirable`
**Prerequisites:** Quantum error correction
**Tracks:** Quantum error correction
**Resources:**
- **Best match:** Beverland et al., *Assessing requirements to scale to practical quantum advantage*, arXiv (free)
- Microsoft, *Azure Quantum Resource Estimator*, runnable estimation tool (free)
- Joschka Roffe, *Quantum Error Correction: An Introductory Guide*, overhead context (free)
- Andrew Childs, *Lecture Notes on Quantum Algorithms*, for the algorithm-side T-counts (free), why: the T-counts and query complexities of the algorithms being costed

**Study approach:** Treat this as the reality-check node. Read Beverland et al. to learn the standard methodology (logical-qubit counts, T-counts, code distance, and magic-state-distillation overhead) then run the Azure Quantum Resource Estimator on a couple of real algorithms. Internalize that physical-qubit counts for useful chemistry or Shor land in the millions, and why the overhead multipliers (distance, distillation, routing) drive that. Don't get lost in code-construction details. The habit that matters: pair every estimate with its assumed physical error rate, because the numbers are meaningless without it.

**Project:** Use the Azure Quantum Resource Estimator (and/or a hand-calculation following Beverland et al.) to estimate logical qubits, T-count, code distance and physical-qubit footprint for two targets: for example, Shor-factoring a meaningful RSA key size and a small-molecule ground-state estimation. Write a short memo comparing them and stating, under explicit assumptions, how far each sits from current hardware. The value is the honest gap analysis, not the absolute numbers.

### Characterization & calibration `critical`
**Prerequisites:** Noise, decoherence & NISQ, Cloud QPUs & real hardware
**Tracks:** Quantum hardware & control stack · Quantum error correction
**Resources:**
- **Best match:** IBM Quantum, *Qiskit Experiments* library and docs (free), why: the T1 and T2 relaxation and dephasing measurements, randomized benchmarking and tomography, read for what each experiment can and cannot tell you about a device
- Krantz et al., *A Quantum Engineer's Guide to Superconducting Qubits*, arXiv:1904.06560, characterization section (free), why: T1, T2 and Ramsey measurements, readout calibration and randomized benchmarking
- Magesan, Gambetta & Emerson, *Scalable and Robust Randomized Benchmarking of Quantum Processes*, PRL / arXiv (free)
- Sandia, *pyGSTi* gate-set tomography toolkit, pygsti.info (free)
- Nielsen & Chuang, *Quantum Computation and Quantum Information*, quantum process tomography (paid)

**Study approach:** Learn the metrology ladder in order of cost and rigor: T1, T2-echo and Ramsey first, then randomized benchmarking for an average gate error that is robust to state-prep-and-measurement (SPAM) errors, then full process or gate-set tomography only when you must diagnose which errors dominate. Use Qiskit Experiments to run all of these on real backends so you see actual fitted decay curves and confidence intervals rather than idealized ones. Understand why RB is preferred in practice (it scales and is SPAM-robust) and why GST exists (self-consistent and model-violation aware). The habit: never quote a fidelity without stating how it was measured and what it does and does not capture.

**Project:** An automated single-qubit calibration notebook that defaults to a noisy simulator for the expensive steps and reserves real IBM hardware for the cheap ones. Run T1 and T2-echo on a real backend so you see actual fitted decay curves: these are quota-light. Run interleaved randomized benchmarking (to extract per-gate error), single-qubit process tomography, and drift tracking on a noisy simulator, since interleaved RB and tomography multiply circuits quickly and would exhaust the free Open-plan QPU allotment (~10 minutes/month). Keep process tomography to a single qubit (or one gate) and note the circuit-count scaling (two-qubit process tomography already needs thousands of circuits) which reinforces the 'tomography only when you must' rule. Wrap it as a re-runnable routine that tracks drift across repeated runs and flags qubits that fall out of spec.

---

## PHASE 7: Frontier & leadership

**This phase by specialization.** Shared by all four: Technical leadership.
- **Quantum ML researcher** (4 courses): adds Quantum advantage & benchmarking; Quantum computing in finance; QML research frontier.
- **Quantum algorithms** (3 courses): adds Quantum advantage & benchmarking; Quantum computing in finance.
- **Quantum hardware & control stack** (2 courses): adds Real-time control & FPGA feedback.
- **Quantum error correction** (3 courses): adds Fault-tolerant quantum computing; QEC & decoder research.

### Technical leadership `desirable`
**Prerequisites:** Hybrid quantum-classical architecture
**Tracks:** All specializations
**Resources:**
- **Best match:** arXiv **quant-ph** and the journal *Quantum* (open access): your daily preprint + open-access reading flow; learn to skim abstracts and read 1-2 deeply per week (free)
- Qiskit / PennyLane / Cirq on GitHub: contributing guides and good-first-issues; in quantum, merged OSS PRs *are* the portfolio (free)
- Google, *Technical Writing One & Two*, developers.google.com/tech-writing (free), short and high-ROI for clear written results
- Will Larson, *Staff Engineer: Leadership Beyond the Management Track*, staffeng.com (free web; paid print, ~$25)
- IEEE Quantum Week (QCE), Q2B and the QIP conference: venues to give talks, post posters and build a network (paid registration; many talks later free on YouTube)

**Study approach:** Treat this as a slow, applied spine layered on real quantum work, not a course to grind. The one habit that compounds: read one quant-ph or *Quantum* paper every week and re-derive its key result by hand, then write a short plain-language summary of it. Practice output relentlessly: a monthly technical blog post or internal brown-bag explaining a paper or your own project does more than any reading. Contribute to one OSS project (Qiskit, PennyLane, Stim) starting from good-first-issues, because a merged PR is the most credible signal in this field. Lean into the differentiator: an engineer who can explain control-electronics and hardware-error results has a translation niche for stakeholders that pure-software researchers cannot fill.

**Project:** Make a non-trivial contribution to a major quantum OSS project (e.g. a Qiskit/PennyLane/Stim feature, bug fix, or new demo) AND deliver a paired communication artifact: a 15-20 minute recorded talk plus a short expository write-up that explains one frontier result (ideally a hardware/QEC paper in the chosen niche) to non-specialists and to stakeholders deciding whether to fund it. Because merging is gated by maintainer review cycles outside your control, scope the deliverable as an open PR that passes CI and receives substantive maintainer review (merge is the stretch outcome), and bias your first contribution toward documentation, a new demo, or a good-first-issue, which maintainers merge far more reliably than feature changes. Deliverable: the PR link (with CI green and review thread), the recorded talk, and the article.

### Quantum advantage & benchmarking `frontier`
**Prerequisites:** Cloud QPUs & real hardware, QAOA & quantum optimization
**Tracks:** Quantum ML researcher · Quantum algorithms
**Resources:**
- **Best match:** QED-C, *Application-Oriented Performance Benchmarks for Quantum Computing*, GitHub suite + arXiv (free), runnable on simulators and real devices
- Arute et al. (Google), *Quantum supremacy using a programmable superconducting processor*, Nature 2019 (free), with its classical-simulation rebuttals (Pan & Zhang tensor-network spoofing, arXiv)
- Kim et al. (IBM), *Evidence for the utility of quantum computing before fault tolerance*, Nature 2023 (free), paired with its classical follow-ups: Tindall et al. tensor-network simulation of the kicked Ising circuit, and Begusic & Chan sparse Pauli / Clifford-perturbation methods (arXiv); read the claim with its rebuttal stapled on, exactly as with the Google supremacy result
- Cross et al., *Quantum Volume* and IBM volumetric benchmarking / CLOPS, arXiv (free)
- *PRX Quantum* and the journal *Quantum*, the venues where current advantage claims and rebuttals are argued; track both sides (free)

**Study approach:** The core skill is distinguishing a real, falsifiable advantage claim from marketing: read every claim with its classical-baseline rebuttal stapled to it. Study the random-circuit-sampling supremacy results and the tensor-network spoofing counter-results together, because the goalposts genuinely move year to year. Learn the metrics and what each hides: quantum volume, CLOPS, and application-level QED-C benchmarks all beat a single hero number. Actually run the QED-C suite on a noisy simulator and a real device so the gap is concrete, not abstract. The discipline that matters: for any claim, always name the classical baseline, the exact problem, and the resource being counted.

**Project:** Run the QED-C application-oriented benchmark suite primarily on a noisy simulator (the full volumetric sweep across widths and depths lives here), then spot-check on real hardware within a defined budget: restrict the real-device run to 1-2 benchmark applications at low qubit width and modest shot counts chosen to fit IBM Quantum's free Open-plan allotment (now ~10 min QPU/month), and treat the IonQ-via-AWS-Braket path as explicitly paid (estimate the per-shot cost before committing). Generate volumetric/performance plots and write a short report that (1) defines what 'advantage' would mean for one chosen application, (2) names the strongest classical baseline, and (3) quantifies how far current hardware is from it. Deliverable: the benchmark repo, the plots, and an honest, baseline-anchored assessment.

### Quantum computing in finance `desirable`
**Prerequisites:** QAOA & quantum optimization, HHL & quantum linear algebra
**Tracks:** Quantum ML researcher · Quantum algorithms
**Resources:**
- **Best match:** IBM Quantum, *Qiskit Finance* tutorials: amplitude estimation, option pricing, portfolio optimization (free)
- IBM Quantum Learning: amplitude-estimation course material, quantum.cloud.ibm.com/learning (free), why: amplitude estimation and its variants that avoid phase estimation, as used for pricing and risk
- Andrew Childs, *Lecture Notes on Quantum Algorithms*, UMD (amplitude amplification) (free), why: amplitude amplification, the source of the quadratic speedup
- Nielsen & Chuang, *Quantum Computation and Quantum Information* (amplitude-estimation foundations) (paid, ~$75)
- Ronald de Wolf, *Quantum Computing: Lecture Notes*, arXiv (free), why: the amplitude amplification and estimation chapters behind the quadratic Monte Carlo speedup

**Study approach:** Anchor on one idea: quantum amplitude estimation promises a quadratic speedup over classical Monte-Carlo for pricing and risk, understand exactly where the O(1/ε) vs O(1/ε²) scaling comes from and what it costs in circuit depth. Work the Qiskit Finance tutorials for option pricing and value-at-risk to see amplitude estimation and QUBO portfolio models concretely. Pair every demo with resource counting: qubit and depth requirements push real advantage well past current hardware, so be precise about the crossover point. The habit: separate 'asymptotically faster' from 'faster on a machine that exists', and always say which you mean.

**Project:** Build a notebook that prices a European option two ways (classical Monte-Carlo and iterative quantum amplitude estimation via Qiskit) comparing convergence of the estimate against the number of samples/queries. Pull IterativeAmplitudeEstimation and EstimationProblem from the qiskit-algorithms package (they migrated there after the Qiskit 1.0 split), and verify qiskit-finance compatibility with your installed Qiskit version (or implement the amplitude-loading circuit directly if qiskit-finance lags) recording exact package versions in the repo to keep the notebook reproducible. Add a small QUBO portfolio-optimization example, then close with a resource estimate (qubits, circuit depth) showing what fault-tolerant hardware would be needed for a real speedup.

### QML research frontier `frontier`
**Prerequisites:** Quantum neural networks & gradients, Trainability & barren plateaus
**Tracks:** Quantum ML researcher
**Resources:**
- **Best match:** Maria Schuld & Francesco Petruccione, *Machine Learning with Quantum Computers*, Springer (paid), the QML text
- PennyLane demos: geometric/equivariant QML, quantum kernels and quantum embeddings (free), the best hands-on resource
- Huang et al., *Power of data in quantum machine learning* (Nature Comms 2021) and *Quantum advantage in learning from experiments* (Science 2022), arXiv (free), the strongest provable-separation results
- Ewin Tang: dequantization / quantum-inspired algorithms, arXiv (free), the essential skepticism anchor showing many speedups vanish classically
- Cerezo et al. *Variational Quantum Algorithms* review and McClean et al. barren-plateaus paper, arXiv (free), why: ansatz design, cost functions and optimizers, and why gradients vanish as circuits grow

**Study approach:** The defining skill here is calibrated skepticism: most QML advantage claims collapse under scrutiny, and Tang's dequantization results show exactly why heuristic speedups are not enough. Read the proven-separation papers (Huang et al. on quantum data and learning from experiments) alongside the dequantization literature so you can tell provable from hopeful. Geometric and equivariant QML is the most principled current direction: work the PennyLane demos hands-on rather than just reading. Keep barren plateaus front and center as the central trainability obstacle that bounds what is realistically learnable. Your honest, baseline-anchored take is itself a research asset: most of the field needs more of it.

**Project:** Write a critical reproduction study: pick ONE claimed QML advantage (a quantum-kernel classifier or a QNN result), reproduce it in PennyLane on a real dataset, then stress-test it against a strong classical baseline (SVM/MLP) and a dequantized or classical-shadow alternative, reporting where the claimed advantage holds, shrinks, or disappears. Deliverable: a notebook plus a short write-up with the honest verdict and the conditions under which quantum would actually help.

### Fault-tolerant quantum computing `frontier`
**Prerequisites:** Quantum error correction
**Tracks:** Quantum error correction
**Resources:**
- **Best match:** Daniel Gottesman, *An Introduction to Quantum Error Correction and Fault-Tolerant Quantum Computation*, arXiv (free), the canonical fault-tolerance primer and threshold theorem
- Joschka Roffe, *Quantum Error Correction: An Introductory Guide*, arXiv (free), modern and readable
- Nielsen & Chuang ch.10 + John Preskill: Ph219/CS219 notes on fault tolerance and the threshold theorem (free notes; paid book)
- Fowler, Mariantoni, Martinis & Cleland, *Surface codes: Towards practical large-scale quantum computation*, arXiv:1208.0928 (free), lattice surgery and magic-state injection
- Microsoft **Azure Quantum Resource Estimator** (free): logical/physical qubit counts, T-factory cost and runtime for real algorithms

**Study approach:** Be honest from the start: this is the regime beyond NISQ and almost none of it runs at scale on today's hardware, its value is showing what it will cost and what error rates it demands. Lock down the prerequisites first (stabilizer formalism, the threshold theorem) using Gottesman and Preskill, since everything here builds on them. Then make *resource estimation* your practical, marketable skill: magic-state distillation overhead, lattice surgery for logical gates, and how code distance trades against physical qubit count. Use the Azure Resource Estimator to build intuition rather than deriving everything by hand. Connect it to your hardware edge: the physical two-qubit gate (and measurement) error rate is the dominant input deciding whether you are below threshold, while the physical-qubit overhead it implies decides whether fault tolerance is affordable; practical feasibility is jointly set with measurement/reset error, connectivity, and cycle time.

**Project:** Produce a full fault-tolerant resource estimate for one real algorithm (e.g. Shor factoring RSA-2048, or a quantum-chemistry ground-state estimate (FeMoco / a small molecule)) using the Azure Quantum Resource Estimator (or an open-source equivalent). Sweep physical error rate and code distance, report logical qubit count, magic-state-factory cost, and wall-clock runtime, and reproduce/compare against a published estimate. Ship a notebook + write-up that states clearly which hardware error rate would make it practical.

### QEC & decoder research `frontier`
**Prerequisites:** Quantum error correction
**Tracks:** Quantum error correction
**Resources:**
- **Best match:** Joschka Roffe, *Quantum Error Correction: An Introductory Guide*, arXiv (free), why: the common vocabulary of codes, thresholds and decoders that research papers assume
- Craig Gidney, **Stim** (fast stabilizer/circuit simulator) and Oscar Higgott, **PyMatching** (MWPM decoder), open source with tutorials (free), why: simulating noisy stabilizer circuits at scale, and decoding them with minimum-weight perfect matching to estimate logical error rates
- Higgott & Gidney *Sparse Blossom* and Delfosse & Nickerson union-find decoder, arXiv (free), the real-time decoder frontier
- Google Quantum AI, *Suppressing quantum errors by scaling a surface code logical qubit*, Nature 2023 / arXiv (free), the first demonstration that scaling the surface code (d=3 to d=5) reduces the logical error rate, operating near threshold; and *Quantum error correction below the surface code threshold* (Willow), Nature 2024 / arXiv (free), the actual below-threshold milestone with sustained exponential suppression (Λ>1 across d=3,5,7)
- Bravyi et al. (IBM) *High-threshold and low-overhead fault-tolerant quantum memory*, Nature 2024 / arXiv, and Panteleev-Kalachev good qLDPC codes (free)

**Study approach:** This is the hottest and best-funded near-term area, and decoders are exactly where your real-time/FPGA/embedded background is a genuine, rare edge. Master the surface code and stabilizer simulation with Stim first, then implement decoding yourself: MWPM via PyMatching, then a union-find decoder so you understand the speed/accuracy trade. The live research frontier is latency (you must decode faster than the ~1 µs QEC cycle), qLDPC codes that slash qubit overhead, and ML decoders: track these on arXiv. The habit that matters: reproduce a threshold plot from circuit-level noise, because that single skill underpins every result in the area. Frame your work around hardware latency, where an FPGA decoder is an open engineering-and-research problem few software researchers can attack. If you want to build that decoder in gateware yourself, Real-time control & FPGA feedback from the hardware specialization is the natural extra course.

**Project:** Build a surface-code decoding benchmark: use Stim to generate circuit-level (depolarizing + measurement) noise detector data, decode it with PyMatching (MWPM) and a union-find decoder you implement, sweep physical error rate against code distances d=3,5,7, and plot logical error rate to locate the threshold. Stretch goals: a small neural-network decoder, or a latency budget arguing FPGA real-time feasibility. Ship a reproducible repo with one-command figure generation.

### Real-time control & FPGA feedback `critical`
**Prerequisites:** Control electronics & cryo/RF, Noise, decoherence & NISQ. Outside this graph: digital design, an HDL and the FPGA toolchain, taken from the [FPGA & Digital Hardware](#/fpga-roadmap) path (digital logic through timing closure)
**Tracks:** Quantum hardware & control stack
**Resources:**
- **Best match:** Fermilab, *QICK*, open-source FPGA/RFSoC qubit-control framework (free)
- Krantz et al., *A Quantum Engineer's Guide to Superconducting Qubits*, arXiv:1904.06560 (free), why: the readout, reset and feedback timing budgets that coherence times impose
- Qiskit Dynamics docs (free; Qiskit Pulse is retired), why: pulse-level simulation, where a drive amplitude and duration become a rotation and calibration stops being abstract
- QuTiP: open-systems and control simulation toolkit (free)
- Zurich Instruments / Quantum Machines OPX: control-hardware documentation (free vendor docs), why: the signal chain from arbitrary waveform generator through mixer to the fridge, and the real-time feedback latency budget, which is the physical reality a circuit abstracts away

**Study approach:** This node converts an embedded/FPGA background directly into a quantum-hardware differentiator. Start with QICK to see real open-source FPGA qubit control (pulse generation, readout, fast feedback) on RFSoC, and read Krantz et al. to ground the control problem in superconducting-qubit physics. Frame the QEC feedback loop as a real-time-systems latency budget: measurement → decode → feedforward must close inside the coherence/round time, often sub-microsecond to a few microseconds. Treat decode latency as deterministic-gateware and pipelining engineering, which is ordinary embedded work in unfamiliar clothes. Skip cloud-only abstractions here.

**Project:** An HLS/RTL decoder demo: a repetition-code syndrome-decode step (lookup-table or union-find-lite) implemented in gateware and driven by a synthetic-syndrome testbench, with no real measurement in the loop since there is no QPU. Time the decode path in clock cycles/nanoseconds against a stated QEC round-time budget; with no hardware, target a cycle-accurate RTL/HLS simulation. The deliverable is a latency study (the decoder plus a written analysis comparing achieved decode time to the coherence/round budget) not a closed physical feedback loop. Read QICK to see how a real measure-decode-correct loop is wired, but note QICK execution needs RFSoC hardware you will not be driving here.

---

## Critical Path (Summary)

In priority order, the nodes and skills that matter most:

1. `critical` **Complex linear algebra** (P0): vectors, inner products, unitary/Hermitian operators, tensor products and eigendecomposition. The native language of quantum states and gates; nothing downstream parses without it.
2. `critical` **Quantum mechanics foundations** (P1): superposition, measurement, the Born rule and unitary evolution. Turns the linear algebra into physical predictions and grounds every later abstraction.
3. `critical` **Qubits → multi-qubit systems & entanglement** (P1): the Bloch sphere, then tensor-product state spaces, Bell states and entanglement. The core resource that makes quantum computing more than parallel classical bits.
4. `critical` **Quantum gates & the circuit model + SDKs/simulators** (P2): universal gate sets, the circuit picture, and hands-on Qiskit/PennyLane/Cirq simulation. Where theory becomes runnable code; the daily working surface.
5. `critical` **QFT & phase estimation → Grover search** (P3): the Fourier/phase-estimation engine behind most speedups, plus amplitude amplification. The canonical algorithms that teach how quantum advantage is actually constructed.
6. `critical` **Density matrices, open systems & noise/NISQ** (P4): mixed states, decoherence and the realities of near-term hardware. The bridge from idealized circuits to what real devices actually do.
7. `critical` **Variational & parameterized circuits (VQC), then VQE/QAOA** (P3→P5): data encoding, trainable ansätze and hybrid optimization loops. Every specialization takes VQC; the variational algorithms built on it follow in P5. The keystone node: the dominant paradigm for useful work on today's noisy machines.
8. `critical` **Cloud QPUs / real hardware → hybrid quantum-classical architecture** (P2→P6): running circuits on a real QPU and wiring it into a classical pipeline. The step that separates a simulator exercise from a shippable quantum-AI system.
9. `critical` **Quantum error correction → implementing codes & decoders** (P5): stabilizer codes, the surface code, syndrome extraction and decoding. Critical for the field even though only the error-correction specialization takes it as coursework: hardware roadmaps are now written in logical qubits, so every specialization should at least be able to read a code distance and a logical error rate.

Everything else is supporting material.

---

## Books: Essential Reading

| # | Book | Phase | Priority | Cost | Why |
|---|------|-------|----------|------|-----|
| 1 | Bernhardt, *Quantum Computing for Everyone* | P1 | `desirable` | ~$20-30 | Gentle on-ramp; builds intuition with minimal prerequisites before the heavy theory. |
| 2 | Nielsen & Chuang, *Quantum Computation and Quantum Information* | P1 | `critical` | ~$60-90 | The canonical, comprehensive reference for the field; foundational from day one. |
| 3 | Hidary, *Quantum Computing: An Applied Approach* | P2 | `desirable` | ~$40-60 | Bridges theory to hands-on practice with real frameworks and applied examples. |
| 4 | Kaye, Laflamme & Mosca, *An Introduction to Quantum Computing* | P3 | `desirable` | ~$50-70 | Rigorous yet accessible algorithmic grounding to deepen core understanding. |
| 5 | Aaronson, *Quantum Computing Since Democritus* | P3 | `frontier` | ~$25-40 | Broadens conceptual and complexity-theoretic perspective; enriching companion reading. |
| 6 | Lidar & Brun, *Quantum Error Correction* | P5 | `frontier` | varies | The reference text for the QEC specialization; deep dive into fault tolerance. |
| 7 | Schuld & Petruccione, *Machine Learning with Quantum Computers* | P3 | `critical` | ~$50-80 | Essential for the QML specialization; the definitive treatment of quantum machine learning. |

---

## Certifications

Be honest with yourself here: the quantum-computing certification landscape is **thin**, and there is no widely recognized, vendor-neutral "quantum engineer" credential the way cloud or networking have. In this field the real signal is **shipped projects, open-source contributions, and arXiv preprints**: a public repo implementing a VQE/QAOA solver, a Qiskit/PennyLane/Cirq pull request, or a preprint reproducing a quantum-ML result says far more than any badge. (This mirrors the controls world, where there is no single recognized ROS 2 certification and competence is shown through work, not a certificate.) Treat everything below as an optional credential booster, not a substitute for a portfolio.

**What genuinely exists:**

- **IBM Qiskit developer certification**: the one real exam-based credential in the space. Note that IBM has revised and retired versions over time: the older *IBM Certified Associate Developer, Quantum Computation using Qiskit v0.2X* was retired on 30 September 2025 and replaced by the *IBM Certified Quantum Computation using Qiskit v2.X Developer, Associate* (Credly-issued digital badge). Because the version and exam details change, **verify the current status and exam objectives on IBM Training before relying on it.**
- **Vendor learning credentials (not certifications).** *IBM Quantum Learning* badges and *Q-CTRL Black Opal* are **learning tools**: useful for building and signposting foundational skill, but they are completions, not proctored certifications. Don't present them as more than that.
- **Big-cloud quantum training.** Microsoft (Azure Quantum / Q#), AWS (Braket), and Google (Cirq) all publish solid training material and tutorials, but **none currently offers a widely recognized standalone quantum certification.** Use their docs to learn the SDKs; don't expect a credential out of them.

Bottom line: take the Qiskit certification if it fits your stack and you want one structured milestone, lean on the free learning badges to scaffold fundamentals, and put your real effort into public code and writeups.

Sources:
- [Register for the new Qiskit v2.X developer certification, IBM Quantum](https://www.ibm.com/quantum/blog/qiskit-v2x-developer-certification)
- [IBM Certified Associate Developer, Quantum Computation using Qiskit v0.2X (IBM Training)](https://www.ibm.com/training/certification/ibm-certified-associate-developer-quantum-computation-using-qiskit-v02x-C0010300)
- [IBM offers quantum industry's first developer certification, IBM Quantum](https://www.ibm.com/quantum/blog/quantum-developer-certification)

---

## Cost & Time

Quantum computing is one of the cheapest technical fields to self-study: nearly every canonical resource is free. **IBM Quantum Learning** and the **Qiskit** textbook/docs, **PennyLane** (codebook, demos, datasets), university lecture notes (e.g. Nielsen & Chuang companion notes, Preskill's Caltech notes), and **arXiv** preprints together cover the entire theory and software stack at no cost. Local and cloud **simulators** (Qiskit Aer, PennyLane `default.qubit`/`lightning`, Cirq) run every small-to-mid project for free, and IBM Quantum's **free-tier real hardware** (open-plan QPUs, monthly minute allotment) is enough to run and validate most circuits on actual devices. Paid spend is essentially optional and concentrated in two places: **1-3 reference textbooks** and **occasional paid QPU time** when you outgrow the free tier (AWS Braket bills pay-per-shot/per-task, so cost scales only with what you actually run).

| Category | Cost | Notes |
|----------|------|-------|
| IBM Quantum Learning / Qiskit / PennyLane / lecture notes / arXiv | Free | Core curriculum, tutorials, codebooks, papers: the bulk of all study |
| Cloud + local simulators | Free | Qiskit Aer, PennyLane Lightning, Cirq: cover most projects |
| IBM Quantum free-tier hardware | Free | Open-access QPUs with a monthly time allotment; runs most real-device experiments |
| Reference textbooks (1-3) | ~$50-200 | e.g. Nielsen & Chuang, plus one applied/algorithms title; buy used or as needed |
| Optional paid QPU time (AWS Braket) | ~$0-50 (pay-per-shot) | Only when free tier is exhausted; scale shots to stay in budget |
| Optional cloud compute for large simulations | ~$0-30 | Occasional GPU/large-memory instances for big statevector sims |
| **Total: first cycle** | **~$50-250** | Mostly textbooks; everything else stays near zero if you lean on free tiers |

**Money-saving tips:**
- Stay on simulators and the IBM free tier until a project genuinely requires more shots than the allotment allows: most learning never leaves them.
- Buy textbooks used, or start with the free online lecture notes and only purchase a book once you know you'll reference it repeatedly.
- On AWS Braket, prototype on the simulator, then cap shot counts and batch tasks before touching a real QPU; pay-per-shot means small experiments cost cents, not dollars.

**Weekly time allocation (~8-12 hrs/week):** Budget roughly **40-50% to hands-on coding** (Qiskit/PennyLane notebooks, building and running circuits, simulator and free-tier hardware experiments), **30-40% to theory** (lecture notes, textbook chapters, the linear-algebra and quantum-mechanics foundations), and the remaining **~15-20% to a running project** (a small algorithm implementation or paper reproduction you push toward each week). At 8-12 hrs/week, plan on one phase per quarter (about 3 months), so a full specialization runs about two years; the 5-course quarters are the tight ones, so let their projects run a little long rather than skipping them. Protect at least one longer 2-3 hr block per week for deep work on the project, since context-switching is expensive in quantum work.

---

## Sources & Notes

This roadmap is compiled from canonical quantum-computing curricula and primary resources rather than a single course. Core references include **IBM Quantum / Qiskit** (textbook, Learning platform, and SDK docs), **PennyLane / Xanadu** (quantum machine learning and differentiable-programming demos), and **Microsoft Azure Quantum** (Q# and the Quantum Katas). Foundational theory leans on **Nielsen & Chuang**, *Quantum Computation and Quantum Information* (the standard graduate text), **John Preskill's Caltech lecture notes** (Ph219/CS219) for quantum information and fault tolerance, and **Schuld & Petruccione**, *Machine Learning with Quantum Computers*, for the QML specialization. Frontier and specialty topics (error correction, variational algorithms, hardware-specific results) are sourced from the **arXiv quant-ph** literature.

**Treat this as a long-horizon, frontier bet.** Quantum computing is a 5-10+ year horizon where the payoff timeline and the dominant platforms are genuinely uncertain. Plan accordingly and **reassess the whole roadmap every 6 months**: the order of nodes, the choice of stack, and even whether to keep pushing on this track should all be revisited at each checkpoint.

**Re-verify node resources before committing time or money.** Quantum tooling, SDK APIs, hosted-hardware access, and online courses change unusually fast: links rot, courses get deprecated, free tiers change, and SDKs introduce breaking changes between versions. Before purchasing a book/course or building against a specific API, confirm the resource still exists, is current, and matches the version assumed by the node.

---

*Compiled: 2026. A long-horizon (5-10+ year) frontier bet: reassess and update every 6 months.*
