---
name: course-tests
description: Rules for the one-hour written test attached to a course. Use whenever you write, edit, review or extend a course test, add tests to another roadmap, or touch the test page or the "Take a test" box.
---

# What a Test Is For
Every course ends in a project, and the project proves the reader can build. The test answers a different question: does the reader hold the theory? It is a self-assessment. The reader sits it closed-book, then sees a reference result and judges their own answers against it. Nothing is graded by anyone else and nothing leaves the browser. The value is that the reader finds out honestly whether they have the knowledge, so a test that can be passed by recognition, or whose key is wrong, defeats its purpose.

`tests/edge-ai/GIT.json` is the exemplar for format, tone and difficulty. Read it before writing a test.

# Decisions Already Made
These were settled with the owner. Do not reopen them without being asked.

- **A web page, not a PDF.** The test is a page inside the site. A print stylesheet covers anyone who wants paper.
- **About one hour:** exactly 9 multiple-choice questions and exactly 4 short written questions.
- **Self-marked.** Multiple choice is corrected by the page, with the reason for the answer. Each written question shows a reference answer and a rubric of 3 or 4 points that the reader ticks.
- **Scoring:** a multiple-choice question is worth 1 point, a written question 3 points split across its rubric. 70% passes; 50% to 69% is borderline. The page lists the concepts to restudy.
- **The clock is a guide.** 60 minutes are shown and never lock the reader out.
- **Hidden from the roadmap.** The questions never appear in the roadmap document. The only way in is the box labelled "Take a test" on the course heading inside its Phase tab. It is not in the curriculum graph, and must not be added there. After a marked attempt the box shows the last result.
- **Questions come from `Study approach`,** not from the details of any resource. A test must stay valid when a book or course is replaced.
- **No test where there is no theory to examine:** capstones, language fluency, a domain vertical the reader chooses, technical leadership. Each such course is listed with its reason in `tests/<roadmap id>/_skipped.json`.
- **One roadmap at a time.** Edge AI (47 tests, 6 skipped), Control & Robotics (51 tests, 4 skipped), Applied AI (41 tests, 7 skipped), Quantum AI (58 tests, 5 skipped), Fintech (68 tests, 6 skipped), Data Platform (56 tests, 7 skipped), FPGA Hardware (49 tests, 6 skipped), AI Security (54 tests, 5 skipped) and AI Research (53 tests, 5 skipped) are complete: every roadmap has its tests. A new or changed course gets its test when the course is written.
- **A shared course gets its own test in each roadmap.** Python, Git, Linux and C++ appear in several roadmaps, each with a Study approach written from that path's angle, so each roadmap's test is written from its own paragraph and never copied from another roadmap's. This is how Control & Robotics was built after Edge AI. The owner was told and may still prefer a single shared test; if they say so, that replaces this rule.
- **The business block is the exception.** The six Phase 8 courses (`BIZFIN`, `BIZMODEL`, `ENGAGE`, `NEGOT`, `PROJMGMT`, `VENTURE`) have the same Study approach in all nine roadmaps, so each has one test, copied byte for byte into every roadmap's folder. Change a test in one folder and copy it to the other eight. Its questions must not depend on any one technical field or on one country's law.

# Where Questions Come From
Read the course's `**Study approach:**` paragraph in the roadmap document. It names the concepts the course rests on, why each matters and what breaks without it. Every question tests one of those concepts, and its short name goes in `concept`, because the result page uses it to tell the reader what to restudy.

- Cover the paragraph's concepts broadly. The central ones may get two questions.
- Going one step past the literal sentences is fine, to what anyone who holds the concept must know. State the conditions in the stem when you do.
- Never ask about a resource (a chapter, an author, a course's structure) or about the Project.
- Never ask version numbers, dates, prices, flag names, API signatures or anything documentation answers.
- Stay at the level of the course. Its prerequisites are assumed; later courses are not.
- If a paragraph is too thin for thirteen sound questions, test its concepts from more than one angle. Do not pad with trivia, and say so in your report.

# What Makes a Question Good
- **Understanding, not recall.** Prefer a scenario: something was done, what happens, what broke, which reading of this result is suspicious, which design is wrong and why. A definition question is acceptable only when the definition is the thing commonly misunderstood.
- **One defensibly correct option.** An expert must agree the key is right and each distractor wrong without arguing about wording. No "all of the above", no "none of the above", no "both A and C". Avoid negative stems ("which is not...") unless the limitation is the point.
- **No hidden dependence.** If the truth depends on a tool version or on context, put that context in the stem or drop the question. Both questions the blind review flagged in the pilot were of this kind.
- **Distractors are real misconceptions,** what a person who half-learned the topic would believe. Not jokes, not absurdities.
- **No tells.** Keep the four options similar in length and style. Spread the correct index over 0 to 3, with no position holding more than 4 of the 9. First drafts reliably make the correct option the longest; check for it and lengthen distractors.
- **`why`, 35 to 80 words:** why the key is right, then why the tempting distractors fail. It teaches; it does not restate the answer.
- **Written questions** ask for an explanation, a diagnosis, a comparison or a design judgement that takes a paragraph, 5 to 8 minutes of writing. The `reference` is 60 to 130 words of prose: what a competent answer contains.
- **Rubric points are checkable content,** phrased as "Says X because Y", never as quality ("Answer is clear"). A reader must be able to tick each one honestly or not.
- **Correctness comes first.** Do not build a question on a fact you are not certain of. Where the field moved recently, follow the Study approach paragraph, which is kept current.
- **Maths is plain text.** The page renders no formulas, so expressions are short ASCII inside backticks (`x_dot = A x + B u`, `G(s) = 1/(s + 1)`). Prefer what a result means, what breaks and which design is wrong over long calculations. A short calculation is fine when its conditions are in the stem: sign convention, continuous or discrete time, units, which form of the controller.
- **Style:** plain, direct English as in the roadmap documents. No em dashes, no emoji. Plain text only; backticks for inline code are the single piece of markup the page renders. Write maths in words or ASCII (`x^2`, `sqrt(n)`).

# File Format
One file per course at `tests/<roadmap id>/<COURSE ID>.json`, named after the course `id` in that roadmap's graph. `label` must equal the course name exactly.

```json
{
  "course": "GIT",
  "label": "Git & version control",
  "minutes": 60,
  "mcq": [
    { "concept": "...", "q": "...", "options": ["...", "...", "...", "..."], "answer": 2, "why": "..." }
  ],
  "open": [
    { "concept": "...", "q": "...", "reference": "...", "rubric": ["...", "...", "..."] }
  ]
}
```

`answer` is the 0-based index of the correct option. Courses without a test go in `tests/<roadmap id>/_skipped.json` as `"COURSE ID": "reason"`. Every course in the graph must be in one place or the other.

# How to Build Tests
1. **Write.** For more than a few courses, split them among parallel writers, about ten courses each. Give each writer the rules above, the exemplar and its list of course ids. Writers do not spawn further agents and write each file as soon as it is finished, so an interruption loses nothing.
2. **Check the shape.** `python3 tools/check_tests.py` must pass with no warnings on the new files. It verifies counts, the answer index, the label, coverage of every course, and the length and position tells. It cannot tell whether a key is true.
3. **Blind review, always.** A second reader answers every multiple-choice question without seeing the keys:

       python3 tools/blind_tests.py export <roadmap id> <dir outside the repo>
       python3 tools/blind_tests.py compare <roadmap id> <dir outside the repo>

   The reader works only inside that directory, must not open `tests/`, and writes `answers/<ID>.json` as the tool's header describes, with a note wherever a question is faulty as an exam item. Confirm the answer files exist before trusting a reader's report: in the pilot one reader reported 22 files and had written 6.
4. **Recompute every numeric key yourself.** Blind readers answer quickly and tend to agree with a plausible number. List the questions whose key is a calculation and work each one independently before accepting it.
5. **Settle every disagreement and every note by rewriting the question,** not by arguing for the key. Re-run the shape check afterwards.
6. **Say what was not verified.** The blind review covers multiple choice only. Written questions and rubrics are reviewed only by their author, and readers of the same kind as the writers can share a mistake. Report that plainly, and recommend that the owner sit a few tests in courses they know.

# The Page
- Route `/test/:pathId/:courseId`, in `preview-app/src/pages/TestPage.jsx`. Loading, scoring and storage are in `preview-app/src/lib/tests.js`.
- Tests are found with a build-time glob over `tests/*/*.json`, so adding a file is enough: the box appears on that course and the test loads only when opened. No registration step, and nothing to change in `paths.js`.
- The box is `TestLink` in `preview-app/src/components/RoadmapView.jsx`, rendered on the course heading.
- An attempt is kept in `localStorage` under `roadmap-profiling:test:<pathId>:<courseId>`: answers in progress, rubric ticks and the last percentage.
- To add tests to another roadmap, add its folder and graph to `GRAPHS` in `tools/check_tests.py`. The folder name is the roadmap `id` from `preview-app/src/paths.js`.
- Follow the `roadmap-ui` skill for any visual change. After changing the page, build it and take a test through in a browser, including a reload mid-test and the marked view.
