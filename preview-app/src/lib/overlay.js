// Persistence and file exchange for the personal overlay.
//
// The overlay lives in localStorage on the reader's own device and never
// reaches a server: one entry per graph (progress, selected tracks, priority
// overrides, an optional personal sequence) and one entry for the verdicts,
// which are about career options rather than about any one graph. Every access
// is wrapped because localStorage throws rather than returning null in private
// windows and when site data is blocked, and a graph that cannot render because
// storage is disabled would be a poor trade for a convenience feature.

const KEY = (graphId) => `roadmap-profiling:overlay:${graphId}`
const VERDICTS_KEY = 'roadmap-profiling:verdicts'

export const PRIORITIES = ['critical', 'desirable', 'frontier']
const VERDICTS = ['primary', 'hedge', 'ignore']

const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v)

export function loadProgress(graphId) {
  try {
    const raw = window.localStorage.getItem(KEY(graphId))
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return {
      done: Array.isArray(parsed.done) ? parsed.done : [],
      tracks: Array.isArray(parsed.tracks) ? parsed.tracks : [],
      // Absent in entries saved before overrides were editable in the browser.
      // Left undefined so the caller falls back to the overlay file.
      priorityOverrides: isObject(parsed.priorityOverrides) ? parsed.priorityOverrides : undefined,
      sequence: Array.isArray(parsed.sequence) ? parsed.sequence : undefined,
    }
  } catch {
    return null
  }
}

export function saveProgress(graphId, value) {
  try {
    window.localStorage.setItem(KEY(graphId), JSON.stringify(value))
  } catch {
    // Storage unavailable or full. The session still works, it just will not
    // survive a reload, which is the correct thing to degrade to.
  }
}

export function clearProgress(graphId) {
  try {
    window.localStorage.removeItem(KEY(graphId))
  } catch {
    // nothing to do
  }
}

export function loadVerdicts() {
  try {
    const raw = window.localStorage.getItem(VERDICTS_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    return isObject(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function saveVerdicts(verdicts) {
  try {
    window.localStorage.setItem(VERDICTS_KEY, JSON.stringify(verdicts))
  } catch {
    // see saveProgress
  }
}

export function clearVerdicts() {
  try {
    window.localStorage.removeItem(VERDICTS_KEY)
  } catch {
    // nothing to do
  }
}

// What a graph page actually shows: what the reader stored, and under it the
// overlay file's defaults for that graph. A stored value wins, so a reader who
// has made the path their own is not reset by a redeploy.
export function effectiveOverlay(graphId, fileOverlay) {
  const stored = loadProgress(graphId)
  return {
    done: stored?.done ?? fileOverlay?.done ?? [],
    tracks: stored?.tracks ?? fileOverlay?.tracks ?? [],
    priorityOverrides: stored?.priorityOverrides ?? fileOverlay?.priorityOverrides ?? {},
    sequence: stored?.sequence ?? fileOverlay?.sequence ?? [],
    // Kept apart so a save can write back only what the reader owns.
    storedSequence: stored?.sequence,
  }
}

// Keep only what this graph actually has. An imported file is someone's
// hand-edited JSON, or an export from before a course was renamed, and an id
// that points at nothing should be dropped here, not rendered as a blank chip.
export function sanitizeGraphOverlay(data, graph) {
  const courses = new Map(graph.courses.map(c => [c.id, c]))
  const strings = (v) => (Array.isArray(v) ? v.filter(x => typeof x === 'string') : [])

  const priorityOverrides = {}
  if (isObject(data.priorityOverrides)) {
    for (const [id, priority] of Object.entries(data.priorityOverrides)) {
      // An override equal to the catalog's own rating is not an override.
      if (courses.has(id) && PRIORITIES.includes(priority) && courses.get(id).priority !== priority) {
        priorityOverrides[id] = priority
      }
    }
  }

  const sequence = (Array.isArray(data.sequence) ? data.sequence : [])
    .filter(isObject)
    .map(step => ({
      window: String(step.window ?? ''),
      focus: String(step.focus ?? ''),
      items: strings(step.items).filter(id => courses.has(id)),
      note: String(step.note ?? ''),
    }))
    .filter(step => step.items.length > 0)

  return {
    done: [...new Set(strings(data.done).filter(id => courses.has(id)))],
    tracks: [...new Set(strings(data.tracks).filter(id => id in graph.tracks))],
    priorityOverrides,
    sequence,
  }
}

export function sanitizeVerdicts(data, optionIds) {
  const out = {}
  if (!isObject(data)) return out
  for (const [id, v] of Object.entries(data)) {
    if (optionIds.includes(id) && isObject(v) && VERDICTS.includes(v.verdict)) {
      out[id] = { verdict: v.verdict, why: String(v.why ?? '') }
    }
  }
  return out
}

// Two file shapes are accepted. Version 1 is one graph's overlay, the shape of
// my_path.js and of a graph page's export. Version 2 is the whole personal
// layer: verdicts plus one entry per graph. Both come out of here as
// { verdicts, graphs: { [graphId]: entry }, loose } where `loose` is a version
// 1 file that names no graph, which a graph page may apply to itself.
export function normalizeOverlayFile(data) {
  const verdicts = isObject(data.verdicts) ? data.verdicts : null
  if (isObject(data.graphs)) {
    const graphs = Object.fromEntries(Object.entries(data.graphs).filter(([, v]) => isObject(v)))
    return { verdicts, graphs, loose: null }
  }
  if (typeof data.graph === 'string') return { verdicts, graphs: { [data.graph]: data }, loose: null }
  return { verdicts, graphs: {}, loose: data }
}

export function downloadOverlay(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function readOverlayFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('the file could not be read'))
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result))
        if (!isObject(parsed)) throw new Error('not an overlay object')
        resolve(parsed)
      } catch (err) {
        reject(new Error(err.message || 'not valid JSON'))
      }
    }
    reader.readAsText(file)
  })
}
