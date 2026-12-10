#!/usr/bin/env python3
"""Blind review of the multiple-choice answer keys.

A wrong answer key is worse than no test, and the person who wrote a question
is the worst judge of its key. So a second reader answers every
multiple-choice question without seeing the keys, and each disagreement or
doubt is settled by rewriting the question.

    python3 tools/blind_tests.py export  <roadmap> <dir> [course ids...]
    python3 tools/blind_tests.py compare <roadmap> <dir>

`export` writes <dir>/questions/<ID>.json: questions and options only, no
key, no explanation. Put <dir> outside the repo, and keep the second reader
out of tests/. The reader writes <dir>/answers/<ID>.json:

    {"answers": [2, 0, 3, ...], "notes": {"4": "options 1 and 3 are both defensible because ..."}}

with one 0-based option index per question, and a note only where the
question itself is faulty. `compare` lists every disagreement and every note,
and exits non-zero when a test has no answers file or any key is disputed.
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def tests_in(roadmap, only=()):
    folder = ROOT / "tests" / roadmap
    paths = [p for p in sorted(folder.glob("*.json")) if not p.name.startswith("_")]
    return [p for p in paths if not only or p.stem in only]


def export(roadmap, out, only):
    questions = out / "questions"
    questions.mkdir(parents=True, exist_ok=True)
    (out / "answers").mkdir(exist_ok=True)
    paths = tests_in(roadmap, only)
    for path in paths:
        test = json.loads(path.read_text())
        blind = {
            "course": test["course"],
            "label": test["label"],
            "mcq": [{"n": i, "q": m["q"], "options": m["options"]} for i, m in enumerate(test["mcq"], 1)],
        }
        (questions / path.name).write_text(json.dumps(blind, indent=1))
    print(f"{len(paths)} tests exported to {questions}")


def compare(roadmap, out):
    total = disputed = missing = 0
    for path in tests_in(roadmap):
        answers_path = out / "answers" / path.name
        if not (out / "questions" / path.name).exists():
            continue
        if not answers_path.exists():
            missing += 1
            print(f"{path.stem}: no answers file")
            continue
        test = json.loads(path.read_text())
        given = json.loads(answers_path.read_text())
        notes = given.get("notes") or {}
        for i, item in enumerate(test["mcq"], 1):
            total += 1
            answer = given["answers"][i - 1] if i <= len(given["answers"]) else None
            note = notes.get(str(i))
            if answer != item["answer"]:
                disputed += 1
            if answer != item["answer"] or note:
                print(f"{path.stem} q{i}: key={item['answer']} blind={answer}" + (f"  NOTE: {note}" if note else ""))
    print(f"\n{total} questions compared, {disputed} disputed keys, {missing} tests without answers")
    return 1 if disputed or missing else 0


def main():
    if len(sys.argv) < 4 or sys.argv[1] not in ("export", "compare"):
        sys.exit(__doc__)
    command, roadmap, out = sys.argv[1], sys.argv[2], pathlib.Path(sys.argv[3])
    if command == "export":
        export(roadmap, out, set(sys.argv[4:]))
    else:
        sys.exit(compare(roadmap, out))


if __name__ == "__main__":
    main()
