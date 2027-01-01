#!/usr/bin/env python3
"""Structural checks for the curriculum data modules at the repo root.

The eight *_malla.js files are data only, so a mistake in them is not a syntax
error the build would catch: it is a node pointing at a prerequisite that does
not exist, two nodes stacked on the same row, or a track nobody uses. Those
render as a silently wrong graph. This script catches them before deploy.

Run from the repo root:

    python3 tools/check_curriculum.py

Exits non-zero if any file has an error. Warnings do not fail the run.
"""

from __future__ import annotations

import collections
import pathlib
import re
import sys

FILES = [
    "edge_ai_malla_v3.js",
    "applied_ai_malla.js",
    "fpga_hardware_malla.js",
    "control_robotics_malla.js",
    "ai_security_malla.js",
    "quantum_ai_malla.js",
    "fintech_malla.js",
    "data_platform_malla.js",
    "ai_research_malla.js",
]

# Each graph and the long-form document that describes the same courses. The
# site links a node to its section in the document, and a section back to its
# node, by the course name, so the two must name every course identically.
ROADMAPS = {
    "edge_ai_malla_v3.js": "final_roadmap_reference.md",
    "applied_ai_malla.js": "applied_ai_roadmap.md",
    "fpga_hardware_malla.js": "fpga_hardware_roadmap.md",
    "control_robotics_malla.js": "control_robotics_roadmap.md",
    "ai_security_malla.js": "ai_security_roadmap.md",
    "quantum_ai_malla.js": "quantum_ai_roadmap.md",
    "fintech_malla.js": "fintech_roadmap.md",
    "data_platform_malla.js": "data_platform_roadmap.md",
    "ai_research_malla.js": "ai_research_roadmap.md",
}

VALID_PRIORITIES = {"critical", "desirable", "frontier"}
VALID_KINDS = {"spine", "branch", "elective"}

# Shape rules from .claude/skills/career-roadmaps/SKILL.md: a roadmap has 2 to
# 4 specializations, a specialization runs through 5 to 8 phases, a phase holds
# 2 to 5 courses, and a roadmap sharing more than half its courses with another
# is really a specialization of it. The catalog meets them, so a shape problem
# fails the build; set this to False to demote them to warnings while a larger
# restructure is in progress.
SHAPE_RULES_ARE_ERRORS = True
TRACKS_PER_ROADMAP = (2, 4)
# The owner allowed one roadmap past the limit: Applied AI carries a fifth
# specialization, Full-stack product engineering, added in December 2026.
TRACKS_EXCEPTIONS = {"applied_ai_malla.js": 5}
PHASES_PER_TRACK = (5, 8)
COURSES_PER_PHASE = (2, 5)
MAX_SHARED_FRACTION = 0.5


def block(src: str, decl: str, close: str) -> str:
    start = src.index(decl)
    end = src.index(close, start)
    return src[start + len(decl):end]


def parse_phases(src: str) -> list[str]:
    return re.findall(r'id:\s*"([^"]+)"', block(src, "export const PHASES = [", "\n];"))


def parse_tracks(src: str) -> list[str]:
    return re.findall(r"^\s{2}(\w+):", block(src, "export const TRACKS = {", "\n};"), re.M)


def parse_courses(src: str) -> list[dict]:
    body = block(src, "export const COURSES = [", "\n];") + "\n];"
    entries = re.findall(
        r'\{\s*id:\s*"([^"]+)"(.*?)\n\s*(?=\{\s*id:|\]\s*;)', body, re.S
    )
    courses = []
    for cid, rest in entries:
        label = re.search(r'label:\s*"([^"]+)"', rest)
        phase = re.search(r'phase:\s*"([^"]+)"', rest)
        row = re.search(r"row:\s*(\d+)", rest)
        priority = re.search(r'priority:\s*"([^"]+)"', rest)
        kind = re.search(r'kind:\s*"([^"]+)"', rest)
        tracks = re.search(r"tracks:\s*\[([^\]]*)\]", rest)
        prereqs = re.search(r"prereqs:\s*\[([^\]]*)\]", rest)
        courses.append(
            {
                "id": cid,
                "label": label.group(1) if label else None,
                "phase": phase.group(1) if phase else None,
                "row": int(row.group(1)) if row else None,
                "priority": priority.group(1) if priority else None,
                "kind": kind.group(1) if kind else None,
                "tracks": re.findall(r'"([^"]+)"', tracks.group(1)) if tracks else None,
                "prereqs": re.findall(r'"([^"]+)"', prereqs.group(1)) if prereqs else None,
                "has_desc": bool(re.search(r'desc:\s*"', rest)),
                "has_res": bool(re.search(r'res:\s*"', rest)),
            }
        )
    return courses


def find_cycles(courses: list[dict]) -> list[list[str]]:
    """Return prerequisite cycles, if any. A cycle is unsatisfiable."""
    graph = {c["id"]: list(c["prereqs"] or []) for c in courses}
    state: dict[str, int] = {}
    cycles: list[list[str]] = []

    def walk(node: str, path: list[str]) -> None:
        state[node] = 1
        for nxt in graph.get(node, []):
            if nxt not in graph:
                continue
            if state.get(nxt) == 1:
                cycles.append(path[path.index(nxt):] + [nxt])
            elif state.get(nxt) is None:
                walk(nxt, path + [nxt])
        state[node] = 2

    for cid in graph:
        if state.get(cid) is None:
            walk(cid, [cid])
    return cycles


def check(path: pathlib.Path) -> tuple[list[str], list[str]]:
    src = path.read_text(encoding="utf-8")
    phases = parse_phases(src)
    tracks = parse_tracks(src)
    courses = parse_courses(src)

    errors: list[str] = []
    warnings: list[str] = []

    if not courses:
        return ([f"{path.name}: parsed zero courses, the file shape changed"], [])

    ids = [c["id"] for c in courses]
    idset = set(ids)
    phase_index = {p: i for i, p in enumerate(phases)}

    for cid, count in collections.Counter(ids).items():
        if count > 1:
            errors.append(f"duplicate course id {cid!r} appears {count} times")

    rows_by_phase: dict[str, list[tuple[int, str]]] = collections.defaultdict(list)
    used_tracks: set[str] = set()

    for c in courses:
        cid = c["id"]
        if c["phase"] not in phase_index:
            errors.append(f"{cid}: unknown phase {c['phase']!r}")
        if c["priority"] not in VALID_PRIORITIES:
            errors.append(f"{cid}: unknown priority {c['priority']!r}")
        if c["kind"] not in VALID_KINDS:
            errors.append(f"{cid}: unknown kind {c['kind']!r}")
        if c["row"] is None:
            errors.append(f"{cid}: missing row")
        if c["tracks"] is None:
            errors.append(f"{cid}: missing tracks")
        if c["prereqs"] is None:
            errors.append(f"{cid}: missing prereqs")
        if not c["has_desc"]:
            errors.append(f"{cid}: missing desc")
        if not c["has_res"]:
            errors.append(f"{cid}: missing res")

        for t in c["tracks"] or []:
            if t == "all":
                continue
            if t not in tracks:
                errors.append(f"{cid}: unknown track {t!r}")
            used_tracks.add(t)

        if c["kind"] == "spine" and c["tracks"] != ["all"]:
            errors.append(f"{cid}: kind is spine but tracks is {c['tracks']}, expected ['all']")
        if c["kind"] == "branch" and c["tracks"] == ["all"]:
            errors.append(f"{cid}: kind is branch but tracks is ['all']")

        for p in c["prereqs"] or []:
            if p not in idset:
                errors.append(f"{cid}: prereq {p!r} does not exist")
                continue
            parent = next(x for x in courses if x["id"] == p)
            if c["phase"] in phase_index and parent["phase"] in phase_index:
                if phase_index[parent["phase"]] > phase_index[c["phase"]]:
                    errors.append(
                        f"{cid} ({c['phase']}): prereq {p} sits in a later phase "
                        f"({parent['phase']}), so it can never be satisfied"
                    )

        if c["phase"] is not None and c["row"] is not None:
            rows_by_phase[c["phase"]].append((c["row"], cid))

    for phase, rows in rows_by_phase.items():
        counts = collections.Counter(r for r, _ in rows)
        for row, n in counts.items():
            if n > 1:
                stacked = [cid for r, cid in rows if r == row]
                errors.append(f"phase {phase}: row {row} used by {n} nodes {stacked}, they would overlap")
        got = {r for r, _ in rows}
        expected = set(range(len(rows)))
        if got != expected:
            errors.append(
                f"phase {phase}: rows are {sorted(got)}, expected a contiguous "
                f"{sorted(expected)} so the column has no holes"
            )

    for cycle in find_cycles(courses):
        errors.append(f"prerequisite cycle: {' -> '.join(cycle)}")

    for t in tracks:
        if t not in used_tracks:
            warnings.append(f"track {t!r} is defined but no course uses it")

    return errors, warnings


def check_shape(path: pathlib.Path) -> list[str]:
    """How far a graph is from the roadmap shape the career-roadmaps skill sets.

    A specialization is read the way a learner walks it: every spine course plus
    the branch courses of that track. Electives are optional, so they do not
    count toward a phase's load. A phase with none of the track's courses is
    not one of its phases.
    """
    src = path.read_text(encoding="utf-8")
    phases = parse_phases(src)
    tracks = parse_tracks(src)
    courses = parse_courses(src)
    problems: list[str] = []

    lo, hi = TRACKS_PER_ROADMAP
    hi = TRACKS_EXCEPTIONS.get(path.name, hi)
    if not lo <= len(tracks) <= hi:
        problems.append(f"{len(tracks)} specializations, the skill allows {lo} to {hi}")

    for t in tracks:
        load = [
            sum(
                1
                for c in courses
                if c["phase"] == p
                and c["kind"] != "elective"
                and (c["tracks"] == ["all"] or t in (c["tracks"] or []))
            )
            for p in phases
        ]
        used = [(p, n) for p, n in zip(phases, load) if n]
        # A phase is a quarter of study, so a hole in the middle of a track is
        # three months with nothing on the plan.
        span = [i for i, n in enumerate(load) if n]
        holes = [phases[i] for i in range(span[0], span[-1] + 1) if not load[i]] if span else []
        if holes:
            problems.append(f"track {t!r} skips {', '.join(holes)} in the middle of its path")
        lo, hi = PHASES_PER_TRACK
        if not lo <= len(used) <= hi:
            problems.append(f"track {t!r} runs through {len(used)} phases, the skill allows {lo} to {hi}")
        lo, hi = COURSES_PER_PHASE
        off = [f"{p}={n}" for p, n in used if not lo <= n <= hi]
        if off:
            problems.append(f"track {t!r} has phases outside {lo} to {hi} courses: {', '.join(off)}")

        # A learner following one track only takes that track's courses, so a
        # prerequisite that belongs to another track is one they never reach.
        taken = {
            c["id"]
            for c in courses
            if c["kind"] != "elective" and (c["tracks"] == ["all"] or t in (c["tracks"] or []))
        }
        for c in courses:
            if c["id"] in taken:
                for p in c["prereqs"] or []:
                    if p not in taken:
                        problems.append(f"track {t!r}: {c['id']} needs {p}, which this track does not take")

    return problems


def check_overlap(root: pathlib.Path) -> list[str]:
    """Flag a graph that shares more than half its course ids with another."""
    ids = {}
    for name in FILES:
        path = root / name
        if path.exists():
            ids[name] = {c["id"] for c in parse_courses(path.read_text(encoding="utf-8"))}
    problems = []
    for a in ids:
        for b in ids:
            if a == b or not ids[a]:
                continue
            shared = ids[a] & ids[b]
            if len(shared) / len(ids[a]) > MAX_SHARED_FRACTION:
                problems.append(
                    f"{a} shares {len(shared)} of its {len(ids[a])} courses with {b} "
                    f"({len(shared) / len(ids[a]):.2f}), above {MAX_SHARED_FRACTION}: "
                    f"either a specialization of it, or carrying topics that belong there"
                )
    return problems


def check_shared_ids(root: pathlib.Path) -> list[str]:
    """A course id used in more than one graph must mean the same thing.

    The graphs deliberately share foundation topics: Python is Python whether
    you reach it through security or through robotics. What is not allowed is
    the same id standing for two different topics, which is how CLOUD came to
    mean both "Cloud ML platforms" and "Cloud security fundamentals". Left
    alone that blocks ever carrying progress across paths, and it quietly
    misleads anyone reading two graphs side by side.
    """
    labels: dict[str, dict[str, str]] = collections.defaultdict(dict)
    for name in FILES:
        path = root / name
        if not path.exists():
            continue
        for course in parse_courses(path.read_text(encoding="utf-8")):
            label = course.get("label")
            if label:
                labels[course["id"]][name] = label

    errors = []
    for cid, per_file in sorted(labels.items()):
        distinct = set(per_file.values())
        if len(distinct) > 1:
            detail = "; ".join(f"{f} says {l!r}" for f, l in sorted(per_file.items()))
            errors.append(
                f"id {cid!r} means different things in different graphs ({detail}). "
                f"Either align the labels or give one of them its own id."
            )
    return errors


def slug(text: str) -> str:
    """The same slug preview-app/src/lib/slug.js derives; keep the two in step."""
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def check_documents(root: pathlib.Path) -> list[str]:
    """Every course must carry the same name in its graph and in its document.

    The graph links a node to `<roadmap>?course=<slug of the label>` and the
    document links a `### Name `priority`` heading back the same way. A label
    renamed on one side only leaves both links pointing at nothing, and nothing
    else would notice. A course must also sit under a `## PHASE N:` heading,
    because that is the tab the link opens.
    """
    errors: list[str] = []
    heading = re.compile(r"^### (.+?)\s*`(?:critical|desirable|frontier)`\s*$")
    for graph_name, doc_name in ROADMAPS.items():
        doc_path = root / doc_name
        if not doc_path.exists():
            errors.append(f"{doc_name}: file not found (document for {graph_name})")
            continue
        labels = [c["label"] for c in parse_courses((root / graph_name).read_text(encoding="utf-8")) if c["label"]]

        in_phase = False
        headings: list[str] = []
        for line in doc_path.read_text(encoding="utf-8").splitlines():
            if line.startswith("## "):
                in_phase = bool(re.match(r"## PHASE \d+:", line, re.I))
                continue
            m = heading.match(line)
            if not m:
                continue
            if not in_phase:
                errors.append(f"{doc_name}: course {m.group(1)!r} is not under a '## PHASE N:' heading")
            headings.append(m.group(1))

        for names, where in ((labels, graph_name), (headings, doc_name)):
            seen = collections.Counter(slug(n) for n in names)
            for s, n in sorted(seen.items()):
                if n > 1:
                    errors.append(f"{where}: {n} courses share the link address {s!r}")

        label_slugs = {slug(n): n for n in labels}
        heading_slugs = {slug(n): n for n in headings}
        for s in sorted(label_slugs.keys() - heading_slugs.keys()):
            errors.append(f"{graph_name}: course {label_slugs[s]!r} has no matching heading in {doc_name}")
        for s in sorted(heading_slugs.keys() - label_slugs.keys()):
            errors.append(f"{doc_name}: course {heading_slugs[s]!r} has no matching label in {graph_name}")
    return errors


def check_overlay(root: pathlib.Path) -> list[str]:
    """The personal overlay must only reference things the catalog actually has.

    This is the drift the catalog/personal split introduces: rename a course or
    an option and the overlay silently points at nothing.
    """
    errors: list[str] = []
    overlay_path = root / "my_path.js"
    options_path = root / "career_options.js"
    if not overlay_path.exists() or not options_path.exists():
        return ["my_path.js or career_options.js is missing"]

    overlay = overlay_path.read_text(encoding="utf-8")
    options_src = options_path.read_text(encoding="utf-8")

    option_ids = set(re.findall(r'^\s{4}id:\s*"([^"]+)"', options_src, re.M))
    if not option_ids:
        return ["career_options.js: parsed zero options, the file shape changed"]

    graph_match = re.search(r'graph:\s*"([^"]+)"', overlay)
    graph_id = graph_match.group(1) if graph_match else None
    course_ids: set[str] = set()
    graph_file = None
    for name in FILES:
        src = (root / name).read_text(encoding="utf-8")
        if re.search(r'id:\s*"%s"' % re.escape(graph_id or ""), src.split("export default")[-1]):
            graph_file = name
            courses = parse_courses(src)
            course_ids = {c["id"] for c in courses}
            prereqs_of = {c["id"]: c["prereqs"] or [] for c in courses}
            break
    if graph_file is None:
        return [f"my_path.js targets graph {graph_id!r}, which no data module declares"]

    verdict_block = block(overlay, "verdicts: {", "\n  },")
    for oid in re.findall(r'"([^"]+)":\s*\{\s*verdict:', verdict_block):
        if oid not in option_ids:
            errors.append(f"my_path.js: verdict for unknown option {oid!r}")
    # Every option gets a verdict: an option with none simply vanishes from
    # the My path page, which hides exactly the "considered and set aside" part.
    judged = set(re.findall(r'"?([\w-]+)"?:\s*\{\s*verdict:', verdict_block))
    for oid in sorted(option_ids - judged):
        errors.append(f"my_path.js: option {oid!r} has no verdict")
    for verdict in re.findall(r'verdict:\s*"([^"]+)"', verdict_block):
        if verdict not in {"primary", "hedge", "ignore"}:
            errors.append(f"my_path.js: unknown verdict {verdict!r}")

    override_block = block(overlay, "priorityOverrides: {", "\n  },")
    for cid, priority in re.findall(r'(\w+):\s*"([^"]+)"', override_block):
        if cid not in course_ids:
            errors.append(f"my_path.js: priority override for unknown course {cid!r}")
        if priority not in VALID_PRIORITIES:
            errors.append(f"my_path.js: override {cid} has unknown priority {priority!r}")

    done_match = re.search(r'^\s*done:\s*\[([^\]]*)\]', overlay, re.M)
    done = set(re.findall(r'"([^"]+)"', done_match.group(1))) if done_match else set()
    for item in sorted(done - course_ids):
        errors.append(f"my_path.js: done lists unknown course {item!r}")

    # The sequence is a calendar, so it has to be walkable: a course's
    # prerequisites must be done already or scheduled in the same window or an
    # earlier one. Without this the plan can promise ONNX export before any
    # deep learning.
    windows = [re.findall(r'"([^"]+)"', w) for w in re.findall(r'items:\s*\[([^\]]*)\]', overlay)]
    reached = set(done)
    for items in windows:
        reached |= set(items)
        for item in items:
            if item not in course_ids:
                errors.append(f"my_path.js: sequence references unknown course {item!r}")
                continue
            missing = [p for p in prereqs_of[item] if p not in reached]
            if missing:
                errors.append(
                    f"my_path.js: sequence schedules {item} before its prerequisites ({', '.join(missing)})"
                )

    return errors


def main() -> int:
    root = pathlib.Path(__file__).resolve().parent.parent
    failed = False

    for name in FILES:
        path = root / name
        if not path.exists():
            print(f"FAIL {name}: file not found")
            failed = True
            continue

        errors, warnings = check(path)
        courses = parse_courses(path.read_text(encoding="utf-8"))
        phases = parse_phases(path.read_text(encoding="utf-8"))
        tracks = parse_tracks(path.read_text(encoding="utf-8"))
        summary = f"{len(phases)} phases, {len(courses)} topics, {len(tracks)} tracks"

        if errors:
            failed = True
            print(f"FAIL {name} ({summary})")
            for e in errors:
                print(f"       {e}")
        else:
            print(f"ok   {name} ({summary})")
        for w in warnings:
            print(f"     warning: {w}")
        for s in check_shape(path):
            failed = failed or SHAPE_RULES_ARE_ERRORS
            print(f"     {'error' if SHAPE_RULES_ARE_ERRORS else 'shape'}: {s}")

    overlap = check_overlap(root)
    if overlap:
        failed = failed or SHAPE_RULES_ARE_ERRORS
        print(f"{'FAIL' if SHAPE_RULES_ARE_ERRORS else 'warn'} roadmap overlap")
        for o in overlap:
            print(f"       {o}")
    else:
        print("ok   no roadmap shares more than half its courses with another")

    shared_errors = check_shared_ids(root)
    if shared_errors:
        failed = True
        print("FAIL shared course ids")
        for e in shared_errors:
            print(f"       {e}")
    else:
        print("ok   ids shared between graphs agree on what they mean")

    document_errors = check_documents(root)
    if document_errors:
        failed = True
        print("FAIL graphs and roadmap documents")
        for e in document_errors:
            print(f"       {e}")
    else:
        print("ok   every course has the same name in its graph and its document")

    overlay_errors = check_overlay(root)
    if overlay_errors:
        failed = True
        print("FAIL my_path.js / career_options.js")
        for e in overlay_errors:
            print(f"       {e}")
    else:
        print("ok   my_path.js overlay matches the catalog")

    print()
    print("curriculum check failed" if failed else "curriculum check passed")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
