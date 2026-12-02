import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CurriculumGraph from './CurriculumGraph.jsx'
import {
  effectiveOverlay, saveProgress, clearProgress, downloadOverlay, readOverlayFile,
  normalizeOverlayFile, sanitizeGraphOverlay,
} from '../lib/overlay.js'
import { slug } from '../lib/slug.js'

// Page frame shared by every curriculum graph.
//
// The counts in the subtitle are derived from the data rather than typed in, so
// adding a phase, a topic or a track cannot leave the page describing a graph
// that no longer exists.
//
// This is also where the catalog meets the personal layer. The graph itself is
// neutral; this shell owns the reader's overlay on it (progress, selected
// tracks, priority overrides), persists it and exports it. Every graph gets
// one. `overlay` is the default from my_path.js, which exists for one graph
// only; the others start from the catalog.
export default function MallaPageShell({ graph, path, overlay }) {
  const phases = graph.phases.length
  const topics = graph.courses.length
  const trackCount = Object.keys(graph.tracks).length
  const note = path?.note

  // Restore in the state initializers. Each graph page is its own route and
  // <main> is keyed by path, so this component mounts fresh per graph and the
  // initializers are enough.
  const [initial] = useState(() => effectiveOverlay(graph.id, overlay))
  const [done, setDone] = useState(() => new Set(initial.done))
  const [activeTracks, setActiveTracks] = useState(() => new Set(initial.tracks))
  const [overrides, setOverrides] = useState(initial.priorityOverrides)
  const [sequence, setSequence] = useState(initial.storedSequence)
  const [status, setStatus] = useState('')

  const overrideCount = Object.keys(overrides).length

  // A roadmap document links here with ?course=<slug of the course name>.
  const [searchParams] = useSearchParams()
  const linked = searchParams.get('course')
  const linkedId = useMemo(
    () => (linked ? graph.courses.find(c => slug(c.label) === linked)?.id : undefined),
    [linked, graph.courses],
  )

  // Persist as an effect rather than inside the state updaters, so a rapid
  // sequence of toggles cannot write a stale set. `sequence` is only what the
  // reader imported; it is written back untouched so this page cannot lose it.
  useEffect(() => {
    saveProgress(graph.id, {
      done: [...done], tracks: [...activeTracks], priorityOverrides: overrides, sequence,
    })
  }, [graph.id, done, activeTracks, overrides, sequence])

  const toggleDone = useCallback((id) => {
    setDone(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }, [])

  const toggleTrack = useCallback((id) => {
    setActiveTracks(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }, [])

  const clearTracks = useCallback(() => setActiveTracks(new Set()), [])

  // A null priority, or the catalog's own rating, removes the override.
  const setPriority = useCallback((id, priority) => {
    setOverrides(prev => {
      const next = { ...prev }
      const catalog = graph.courses.find(c => c.id === id)?.priority
      if (!priority || priority === catalog) delete next[id]
      else next[id] = priority
      return next
    })
  }, [graph.courses])

  const roadmapHref = useCallback(
    (course) => `#${path.roadmap}?course=${slug(course.label)}`,
    [path],
  )

  const exportOverlay = () => {
    downloadOverlay(`${graph.id}-my-path.json`, {
      version: 1,
      graph: graph.id,
      tracks: [...activeTracks],
      priorityOverrides: overrides,
      done: [...done],
      ...(sequence ? { sequence } : {}),
    })
    setStatus('Exported. That file is a complete overlay for this graph: edit it, share it, or import it on another machine.')
  }

  const importOverlay = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const { graphs, loose } = normalizeOverlayFile(await readOverlayFile(file))
      const entry = graphs[graph.id] ?? loose
      if (!entry) {
        const others = Object.keys(graphs).join(', ') || 'no graph'
        setStatus(`That overlay is for "${others}", not this graph. Nothing changed.`)
      } else {
        const next = sanitizeGraphOverlay(entry, graph)
        setDone(new Set(next.done))
        setActiveTracks(new Set(next.tracks))
        setOverrides(next.priorityOverrides)
        setSequence(next.sequence.length ? next.sequence : undefined)
        const n = Object.keys(next.priorityOverrides).length
        setStatus(`Imported ${next.done.length} completed topics and ${n} priority ${n === 1 ? 'override' : 'overrides'}.`)
      }
    } catch (err) {
      setStatus(`Could not read that file: ${err.message}`)
    }
    event.target.value = ''
  }

  const reset = () => {
    clearProgress(graph.id)
    setDone(new Set(overlay?.done ?? []))
    setActiveTracks(new Set(overlay?.tracks ?? []))
    setOverrides(overlay?.priorityOverrides ?? {})
    setSequence(undefined)
    setStatus(overlay
      ? 'Your changes on this device are cleared. The defaults from the overlay file are back.'
      : 'Your changes on this device are cleared. This graph is back to the neutral catalog.')
  }

  return (
    <section aria-labelledby="malla-title">
      <h1 id="malla-title" className="page-title">{graph.name ?? 'Curriculum graph'}</h1>
      <p className="page-subtitle">
        Curriculum graph: {phases} phases of about three months each, {topics} topics, {trackCount} specializations.
        {note ? ` ${note}` : ''} Toggle a track to filter the graph; click a node to
        highlight its dependency chain, read it in the roadmap or give it your own rating;
        tick [ ] to mark progress.
      </p>

      <div className="overlay-bar">
        <div>
          <strong>{done.size}</strong> marked done on this device.
          {overrideCount > 0 && (
            <> Showing <strong>{overrideCount}</strong> personal priority {overrideCount === 1 ? 'override' : 'overrides'} on top of the neutral catalog.</>
          )}
          {' '}<a href={`#${path.roadmap}`}>Full roadmap</a>
        </div>
        <div className="overlay-actions">
          <button type="button" onClick={exportOverlay}>Export my path</button>
          <label className="overlay-import">
            Import
            <input type="file" accept="application/json,.json" onChange={importOverlay} />
          </label>
          <button type="button" onClick={reset}>Reset</button>
        </div>
      </div>
      {status && <p className="overlay-status" role="status">{status}</p>}
      {linked && !linkedId && (
        <p className="overlay-status" role="status">No course in this graph matches that link.</p>
      )}

      <CurriculumGraph
        phases={graph.phases}
        tracks={graph.tracks}
        courses={graph.courses}
        srLabel={graph.srLabel}
        priorityOverrides={overrides}
        onSetPriority={setPriority}
        roadmapHref={roadmapHref}
        initialSelected={linkedId}
        done={done}
        onToggleDone={toggleDone}
        activeTracks={activeTracks}
        onToggleTrack={toggleTrack}
        onClearTracks={clearTracks}
      />
    </section>
  )
}
