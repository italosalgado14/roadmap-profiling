---
name: career-roadmaps
description: Standards and requirements for all roadmaps in this repo. Use when you edit, create, or update a roadmap.
---

# General Idea
These Roadmaps are built for people who have some degree in engineering or another STEM field.
The general idea is to recommend future profiles with high demand in the medium term (2 to 5 years aprox) and the long term (5 to 10 years or to 15 years aprox).

# How to Do It
To do that, we present roadmaps in the style of university career paths, made up of Courses, Phases (like university semesters, but each Phase lasts 3 months and contains a few Courses), and Roadmaps/Careers (each with several Phases). Every Course has optional prerequisites; take care to respect them.

# Composition of Roadmaps
The roadmaps are career paths, each with an interactive prerequisite graph and a long-form reference document, plus a career-strategy essay that argues which path to commit to. Every path has Specializations when necessary. It is normal for some paths to share courses, since roadmaps sometimes have shared knowledge. However, if more than 50% of a roadmap is shared with another, it may be a specialization of that Roadmap. Merge them into one if necessary.
The hierarchy is Roadmap (a few roadmaps) -> Specialization (2 to 4 per Roadmap) -> Phase (5 to 8 per Specialization) -> Course (2 to 5 per Phase).

# Objective
The generated roadmaps must be usable by people to study and acquire the knowledge and valuable skills needed to perform in that area/roadmap.
Every Course must include a reference for how to acquire the knowledge: books, courses, videos, etc. Present the best match.
Classify every course in critical, desirable or frontier, for every Roadmap.

# Optional
Based on current knowledge of the market, try to identify the most useful knowledge for every roadmap.
Before making any claim about market demand, read `references/market-sources.md` and follow its usage rules.

# Naming the Knowledge, Not the Reading
A reader who finishes a course must know *what they now understand*, not merely *what they opened*. Two rules follow, and they apply to every course in every roadmap and in every `*_malla.js` `res` string.

**Resources must say which knowledge they carry.** A reference to a body of material (official documentation, a user guide, a reference manual, a labs site, a video channel, a long book) is useless on its own, because the reader cannot tell which part of it is the point. Every such resource carries a `why:` clause that names the specific concepts to take from it, and where it helps, what to leave alone:

    - PostgreSQL manual, chapters 11 "Indexes" and 13 "Concurrency Control" (free), why: indexes, EXPLAIN plans and MVCC; the administration chapters are not the point

**A `why:` clause on a whole manual is not enough.** Documentation is a reference a person consults when they need it, often thousands of pages, and nobody reads it through. So a resource is never an entire body of material. It is a finite unit a person can actually read or watch: one course, one paper, one talk, one page, or the named chapters and sections of a larger work, linked to that exact place in the `.md`:

    - [PostgreSQL manual, chapter 11 "Indexes" and section 14.1 "Using EXPLAIN"](https://www.postgresql.org/docs/current/indexes.html) (free), why: which predicates an index can serve and how to read the plan the engine chose

The same holds for long books (name the chapters unless the whole book is the course) and for video series and multi-course specializations (name the course or the lectures). Placeholders are not resources either: "provider documentation", "papers on X", "practitioner write-ups", "any structured program". Name the specific paper, page or course, or leave the line out.

**Recommendations are verified, not remembered.** Before a resource is added or kept in a review, confirm on the web that it still exists under that name, that the chapter numbers and section titles cited are real in the current edition, that the link lands on that section, and that the free or paid label is right. Courses are retired, documentation is restructured and tools are deprecated; a chapter number that cannot be confirmed is cited by title only, and a resource that cannot be confirmed is replaced.

A finite, self-describing unit (a single named course, one paper, one talk, a book read for its whole argument) does not need the clause. Never write "visit", "browse", "see the documentation" or "follow the guide": those tell the reader to go somewhere instead of telling them what to learn.

**`Study approach` states the knowledge, not a reading order.** It is not a sequence of resources ("read X cover to cover, then take Y"), and it is not a checklist of tasks. It explains the concepts the course is built on, why each one matters, what breaks when it is missing, and what is safe to skip. A reader should finish the paragraph able to say what the course is *about* before touching any resource. Resources may be named inside it only when a specific one is the right instrument for a specific idea.

Both fields are prose, not lists, so that the reader ends up understanding the subject rather than following instructions.

**`Study approach` and `Project` each need a blank line before them.** The site renders these documents as CommonMark, where a `**Study approach:**` line placed directly under the last `Resources` bullet is a lazy continuation of that bullet and is rendered *inside* it, so the most important part of the course disappears into a list item. A `**Project:**` line directly under the study approach merges into the same paragraph. Both get a blank line before them so each is its own block. The compact `Prerequisites` / `Unlocks` / `Tracks` / `Resources` header lines are deliberately left joined.

# Course Tests
The project proves a reader can build; a written test lets them find out whether they hold the theory. A course may have one test, a JSON file at `tests/<roadmap id>/<course id>.json`, reached only from the "Take a test" box on the course's heading in the roadmap document. It is never shown inside the roadmap or the graph.

A test is about an hour, closed-book: 9 multiple-choice questions and 4 short written ones. The reader answers, then sees the correct options with their reasons and a reference answer for each written question, and marks their own written answers against a rubric of three or four points. `tests/edge-ai/GIT.json` is the exemplar.

- **Questions come from `Study approach`,** never from a detail of a particular resource, so a test stays valid when a resource is replaced. No version numbers, dates, flags or other things documentation answers.
- **Understanding, not recall:** scenarios, diagnoses and "what breaks" over definitions. Distractors are real misconceptions, and the correct option is not recognisable by its length or position.
- **A wrong answer key is worse than no test.** Every multiple-choice question is answered blind by a second reader before it ships, and a disagreement is settled by rewriting the question.
- **No test where there is no theory to examine:** capstones, language fluency, a domain vertical, leadership. Those are listed with the reason in `tests/<roadmap id>/_skipped.json`.

Run `python3 tools/check_tests.py` after any change; it checks the shape, not whether the key is true.
