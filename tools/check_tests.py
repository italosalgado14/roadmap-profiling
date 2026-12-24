#!/usr/bin/env python3
"""Structural checks for the course tests under tests/<roadmap>/.

A test is one JSON file per course, named after the course id in that
roadmap's graph. The site loads it only when a reader opens the test, so a
malformed file is not a build error: it is a test page that renders wrong or
marks a correct answer as wrong. This script catches the shape problems; it
cannot tell whether an answer key is true, which is what review is for.

Run from the repo root:

    python3 tools/check_tests.py

Exits non-zero on any error. Warnings do not fail the run.
"""
import collections
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

# Roadmap directory under tests/ and the graph it belongs to.
GRAPHS = {
    "edge-ai": "edge_ai_malla_v3.js",
    "control-robotics": "control_robotics_malla.js",
    "applied-ai": "applied_ai_malla.js",
    "quantum-ai": "quantum_ai_malla.js",
    "fintech": "fintech_malla.js",
    "data-platform": "data_platform_malla.js",
    "fpga-hardware": "fpga_hardware_malla.js",
    "ai-security": "ai_security_malla.js",
    "ai-research": "ai_research_malla.js",
}

MCQ_COUNT = (8, 10)
OPEN_COUNT = (4, 5)
OPTIONS = 4
RUBRIC_POINTS = (3, 4)
MINUTES = 60


def graph_courses(path):
    text = (ROOT / path).read_text()
    text = text[text.index("export const COURSES"):]
    found = re.findall(r'\{\s*id:\s*"([^"]+)",.*?label:\s*"([^"]+)"', text, re.S)
    return dict(found)


def text_ok(value, min_words=1):
    return isinstance(value, str) and len(value.split()) >= min_words and value == value.strip()


def check_test(path, course_id, label):
    errors, warnings = [], []
    try:
        data = json.loads(path.read_text())
    except json.JSONDecodeError as exc:
        return [f"not valid JSON: {exc}"], warnings

    if data.get("course") != course_id:
        errors.append(f'"course" is {data.get("course")!r}, expected {course_id!r}')
    if data.get("label") != label:
        errors.append(f'"label" is {data.get("label")!r}, the graph says {label!r}')
    if data.get("minutes") != MINUTES:
        errors.append(f'"minutes" must be {MINUTES}')

    mcq = data.get("mcq") or []
    opened = data.get("open") or []
    if not MCQ_COUNT[0] <= len(mcq) <= MCQ_COUNT[1]:
        errors.append(f"{len(mcq)} multiple-choice questions, expected {MCQ_COUNT[0]} to {MCQ_COUNT[1]}")
    if not OPEN_COUNT[0] <= len(opened) <= OPEN_COUNT[1]:
        errors.append(f"{len(opened)} open questions, expected {OPEN_COUNT[0]} to {OPEN_COUNT[1]}")

    longest_is_answer = 0
    for i, item in enumerate(mcq, 1):
        where = f"mcq {i}"
        for field, words in (("concept", 1), ("q", 6), ("why", 12)):
            if not text_ok(item.get(field), words):
                errors.append(f'{where}: "{field}" is missing or too short')
        options = item.get("options")
        if not isinstance(options, list) or len(options) != OPTIONS or not all(text_ok(o) for o in options):
            errors.append(f"{where}: needs exactly {OPTIONS} non-empty options")
            continue
        if len({o.lower() for o in options}) != OPTIONS:
            errors.append(f"{where}: two options are identical")
        answer = item.get("answer")
        if not isinstance(answer, int) or isinstance(answer, bool) or not 0 <= answer < OPTIONS:
            errors.append(f'{where}: "answer" must be an option index from 0 to {OPTIONS - 1}')
            continue
        if re.search(r"\b(all|none) of the above\b", " ".join(options), re.I):
            errors.append(f'{where}: "all/none of the above" is not a real option')
        lengths = [len(o) for o in options]
        if lengths[answer] == max(lengths) and lengths.count(max(lengths)) == 1:
            longest_is_answer += 1

    answers = [m.get("answer") for m in mcq if isinstance(m.get("answer"), int)]
    if answers:
        top, count = collections.Counter(answers).most_common(1)[0]
        if count > len(answers) / 2:
            warnings.append(f"the correct answer is option {top} in {count} of {len(answers)} questions")
        if len(set(answers)) < 3:
            warnings.append("the correct answer only ever sits in one or two positions")
        if longest_is_answer > len(answers) * 0.6:
            warnings.append(f"the correct option is the longest one in {longest_is_answer} of {len(answers)} questions")

    for i, item in enumerate(opened, 1):
        where = f"open {i}"
        for field, words in (("concept", 1), ("q", 8), ("reference", 30)):
            if not text_ok(item.get(field), words):
                errors.append(f'{where}: "{field}" is missing or too short')
        rubric = item.get("rubric")
        if (not isinstance(rubric, list) or not RUBRIC_POINTS[0] <= len(rubric) <= RUBRIC_POINTS[1]
                or not all(text_ok(r, 3) for r in rubric)):
            errors.append(f"{where}: rubric needs {RUBRIC_POINTS[0]} to {RUBRIC_POINTS[1]} points of at least three words")

    blob = json.dumps(data)
    if "—" in blob or "–" in blob:
        warnings.append("contains an em or en dash; the documents do not use them")
    return errors, warnings


def main():
    failed = False
    for roadmap, graph in GRAPHS.items():
        folder = ROOT / "tests" / roadmap
        courses = graph_courses(graph)
        skipped_path = folder / "_skipped.json"
        skipped = json.loads(skipped_path.read_text()) if skipped_path.exists() else {}
        files = {p.stem: p for p in sorted(folder.glob("*.json")) if not p.name.startswith("_")}

        problems = []
        for name in files:
            if name not in courses:
                problems.append(f"{name}.json matches no course id in {graph}")
        for name in skipped:
            if name not in courses:
                problems.append(f"_skipped.json names {name}, which is not a course id in {graph}")
            if name in files:
                problems.append(f"{name} is both tested and listed in _skipped.json")
        for course_id in courses:
            if course_id not in files and course_id not in skipped:
                problems.append(f"{course_id} has neither a test nor a reason in _skipped.json")

        notes = []
        for name, path in files.items():
            if name not in courses:
                continue
            errors, warnings = check_test(path, name, courses[name])
            problems += [f"{name}.json: {e}" for e in errors]
            notes += [f"{name}.json: {w}" for w in warnings]

        for note in notes:
            print(f"warn {roadmap}: {note}")
        if problems:
            failed = True
            print(f"FAIL tests/{roadmap}")
            for problem in problems:
                print(f"     {problem}")
        else:
            print(f"ok   tests/{roadmap} ({len(files)} tests, {len(skipped)} courses without one)")

    if failed:
        sys.exit(1)
    print("\ntest check passed")


if __name__ == "__main__":
    main()
