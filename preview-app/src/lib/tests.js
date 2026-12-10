// Course tests: one JSON file per course under tests/<path id>/, named after
// the course id in that path's graph.
//
// The glob gives the list of tests at build time without loading any of them,
// so a roadmap page knows which courses have one and still downloads nothing.
// A test arrives when its page is opened. Files starting with "_" are notes
// for the checker (which courses have no test, and why), not tests.

const LOADERS = import.meta.glob(['../../../tests/*/*.json', '!../../../tests/*/_*.json'])

const loaderFor = (pathId, courseId) => LOADERS[`../../../tests/${pathId}/${courseId}.json`]

export const hasTest = (pathId, courseId) => Boolean(loaderFor(pathId, courseId))

export async function loadTest(pathId, courseId) {
  const load = loaderFor(pathId, courseId)
  if (!load) return null
  const module = await load()
  return module.default
}

// An open question is worth three multiple-choice questions: it asks for a
// paragraph of explanation, and the rubric splits that credit into the points
// the reader ticks against the reference answer.
const OPEN_WEIGHT = 3
export const PASS_PERCENT = 70
const BORDERLINE_PERCENT = 50

const rubricKey = (question, point) => `${question}:${point}`

export function emptyAttempt() {
  return { phase: 'intro', startedAt: null, finishedAt: null, choices: {}, texts: {}, ticks: {} }
}

export function scoreAttempt(test, attempt) {
  const missed = []
  let earned = 0

  test.mcq.forEach((item, i) => {
    if (attempt.choices[i] === item.answer) earned += 1
    else missed.push(item.concept)
  })

  test.open.forEach((item, i) => {
    const ticked = item.rubric.filter((_, j) => attempt.ticks[rubricKey(i, j)]).length
    earned += OPEN_WEIGHT * (ticked / item.rubric.length)
    if (ticked < item.rubric.length) missed.push(item.concept)
  })

  const total = test.mcq.length + OPEN_WEIGHT * test.open.length
  const percent = Math.round((earned / total) * 100)
  const verdict = percent >= PASS_PERCENT ? 'pass' : percent >= BORDERLINE_PERCENT ? 'borderline' : 'fail'
  return { earned, total, percent, verdict, missed: [...new Set(missed)] }
}

export { rubricKey }

// An attempt lives in localStorage on the reader's device, like course
// progress: answers in progress survive a reload, and the last marked result
// is what the roadmap shows next to the course. Storage can throw in private
// windows; the test still works for the session when it does.
const KEY = (pathId, courseId) => `roadmap-profiling:test:${pathId}:${courseId}`

export function loadAttempt(pathId, courseId) {
  try {
    const raw = window.localStorage.getItem(KEY(pathId, courseId))
    const parsed = raw ? JSON.parse(raw) : null
    if (!parsed || typeof parsed !== 'object') return null
    return { ...emptyAttempt(), ...parsed }
  } catch {
    return null
  }
}

export function saveAttempt(pathId, courseId, attempt) {
  try {
    window.localStorage.setItem(KEY(pathId, courseId), JSON.stringify(attempt))
  } catch {
    // Storage unavailable or full: the attempt lasts for this session only.
  }
}

// The percentage of the last marked attempt, or null when there is none.
export function lastResult(pathId, courseId) {
  const attempt = loadAttempt(pathId, courseId)
  if (attempt?.phase !== 'review' || typeof attempt.percent !== 'number') return null
  return attempt.percent
}
