import { useState } from 'react'
import { OPTIONS } from '../../../career_options.js'
import { PATHS } from '../paths.js'
import { fileOverlayFor, fileVerdicts } from '../lib/myPath.js'
import {
  effectiveOverlay, saveProgress, clearProgress, loadVerdicts, saveVerdicts, clearVerdicts,
  downloadOverlay, readOverlayFile, normalizeOverlayFile, sanitizeGraphOverlay, sanitizeVerdicts,
} from '../lib/overlay.js'

const OPTION_IDS = OPTIONS.map(o => o.id)
const optionName = (id) => OPTIONS.find(o => o.id === id)?.name ?? id
const pathOf = (graphId) => PATHS.find(p => p.id === graphId)

// The whole personal layer as it stands in this browser: the verdicts, and one
// overlay per graph. Each part is what the reader stored, and under that the
// defaults from my_path.js.
function readAll(graphs) {
  return {
    verdicts: loadVerdicts() ?? fileVerdicts,
    graphs: Object.fromEntries(graphs.map(g => {
      const o = effectiveOverlay(g.id, fileOverlayFor(g.id))
      return [g.id, { done: o.done, tracks: o.tracks, priorityOverrides: o.priorityOverrides, sequence: o.sequence }]
    })),
  }
}

// `graphs` is every curriculum graph, in the order of PATHS. This page is the
// one place that needs all of them at once, so the route loads them together.
export default function MyPathPage({ graphs }) {
  const [layer, setLayer] = useState(() => readAll(graphs))
  const [status, setStatus] = useState('')

  const verdicts = Object.entries(layer.verdicts)
  const primary = verdicts.filter(([, v]) => v.verdict === 'primary')
  const hedges = verdicts.filter(([, v]) => v.verdict === 'hedge')
  const ruledOut = verdicts.filter(([, v]) => v.verdict === 'ignore')

  const rows = graphs.map(g => {
    const mine = layer.graphs[g.id]
    return {
      graph: g,
      path: pathOf(g.id),
      mine,
      done: mine.done.filter(id => g.courses.some(c => c.id === id)).length,
      overrides: Object.entries(mine.priorityOverrides),
    }
  })
  const totalDone = rows.reduce((n, r) => n + r.done, 0)
  const started = rows.filter(r => r.done > 0).length
  const withSequence = rows.filter(r => r.mine.sequence.length > 0)
  const withOverrides = rows.filter(r => r.overrides.length > 0)

  const exportAll = () => {
    downloadOverlay('my-path.json', { version: 2, verdicts: layer.verdicts, graphs: layer.graphs })
    setStatus('Exported the whole personal layer: verdicts, and progress, tracks, ratings and sequence for every graph. Edit that file and import it back to make this path yours.')
  }

  const importAll = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const incoming = normalizeOverlayFile(await readOverlayFile(file))
      const known = graphs.filter(g => incoming.graphs[g.id])
      const unknown = Object.keys(incoming.graphs).filter(id => !graphs.some(g => g.id === id))
      const nextVerdicts = incoming.verdicts ? sanitizeVerdicts(incoming.verdicts, OPTION_IDS) : null
      const hasVerdicts = Boolean(nextVerdicts && Object.keys(nextVerdicts).length)

      if (known.length === 0 && !hasVerdicts) {
        setStatus(unknown.length
          ? `That overlay is for "${unknown.join(', ')}", which is not a graph on this site. Nothing changed.`
          : 'That file names no graph and carries no verdicts. Import it on the graph page it belongs to. Nothing changed.')
      } else {
        const nextGraphs = { ...layer.graphs }
        for (const g of known) {
          nextGraphs[g.id] = sanitizeGraphOverlay(incoming.graphs[g.id], g)
          saveProgress(g.id, nextGraphs[g.id])
        }
        if (hasVerdicts) saveVerdicts(nextVerdicts)
        setLayer({ verdicts: hasVerdicts ? nextVerdicts : layer.verdicts, graphs: nextGraphs })
        const parts = []
        if (known.length) parts.push(`${known.length} ${known.length === 1 ? 'graph' : 'graphs'} (${known.map(g => pathOf(g.id).short).join(', ')})`)
        if (hasVerdicts) parts.push(`${Object.keys(nextVerdicts).length} verdicts`)
        setStatus(`Imported ${parts.join(' and ')}.${unknown.length ? ` Skipped unknown graph "${unknown.join(', ')}".` : ''}`)
      }
    } catch (err) {
      setStatus(`Could not read that file: ${err.message}`)
    }
    event.target.value = ''
  }

  const reset = () => {
    graphs.forEach(g => clearProgress(g.id))
    clearVerdicts()
    setLayer(readAll(graphs))
    setStatus('Everything stored on this device is cleared, on every graph. The page is back to the overlay file.')
  }

  return (
    <section aria-labelledby="mypath-title">
      <h1 id="mypath-title" className="page-title">My path</h1>
      <p className="page-subtitle">
        The personal layer. Everything here is an overlay on top of the neutral catalog:
        which options were chosen and which were ruled out, progress and personal ratings on
        every curriculum graph, and a personal calendar shorter than a full specialization.
      </p>

      <div className="verdict-notice">
        <strong>This page starts as one person's path.</strong> The catalog it sits on is meant for
        everyone; this overlay is not. Mark progress and rate courses on any graph, or export
        the file, change it and import it, and it becomes yours. It is kept in this browser
        only and is never uploaded.
      </div>

      <div className="overlay-bar">
        <div>
          <strong>{totalDone}</strong> topics done across <strong>{started}</strong> of {graphs.length} graphs.
        </div>
        <div className="overlay-actions">
          <button type="button" onClick={exportAll}>Export my path</button>
          <label className="overlay-import">
            Import
            <input type="file" accept="application/json,.json" onChange={importAll} />
          </label>
          <button type="button" onClick={reset}>Reset</button>
        </div>
      </div>
      {status && <p className="overlay-status" role="status">{status}</p>}

      <h2 className="section-title">The decision</h2>
      <p className="section-note">
        The <a href="#/options">wide map</a> ranks nothing, because what counts as a good path
        depends on circumstances it cannot know. This is where the ranking lives instead: one
        reader's primary bet, the hedges kept alongside it, and the options that were considered
        and set aside, with the reason in each case. Set aside is not the same as bad. To
        replace these with your own, edit <code>verdicts</code> in an exported file and import it.
      </p>
      <div className="verdict-columns">
        {[['Primary', primary], ['Hedges', hedges], ['Ruled out on purpose', ruledOut]].map(([heading, list]) => (
          <div key={heading}>
            <h3>{heading}</h3>
            {list.map(([id, v]) => (
              <div key={id} className="verdict-item"><strong>{optionName(id)}</strong><p>{v.why}</p></div>
            ))}
          </div>
        ))}
      </div>

      <h2 className="section-title">Progress by path</h2>
      <p className="section-note">
        Every graph keeps its own overlay. Tracks picked, courses ticked and ratings changed on
        a graph page all show up here.
      </p>
      <table className="overrides progress-table">
        <thead>
          <tr><th>Path</th><th>Done</th><th>Tracks picked</th><th>Your ratings</th></tr>
        </thead>
        <tbody>
          {rows.map(({ graph, path, mine, done, overrides }) => (
            <tr key={graph.id}>
              <td><a href={`#${path.graph}`}>{path.name}</a></td>
              <td>
                {done} of {graph.courses.length}
                {' '}({Math.round((done / graph.courses.length) * 100)}%)
              </td>
              <td>{mine.tracks.map(t => graph.tracks[t]?.short ?? t).join(', ') || 'none'}</td>
              <td>{overrides.length || 'none'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className="section-title">Sequence</h2>
      <p className="section-note">
        Each phase in a graph is a quarter of a full, two-year specialization. A sequence is a
        personal calendar that picks fewer courses across tracks. Anything a course needs is
        either already done or scheduled before it.
      </p>
      {withSequence.length === 0 && <p className="section-note">No sequence in this overlay.</p>}
      {withSequence.map(({ graph, path, mine }) => (
        <div key={graph.id}>
          {withSequence.length > 1 && <h3 className="sequence-path">{path.name}</h3>}
          <ol className="sequence">
            {mine.sequence.map(step => (
              <li key={step.window}>
                <div className="sequence-head">
                  <strong>{step.window}</strong>
                  <span>{step.focus}</span>
                </div>
                <div className="sequence-items">
                  {step.items.map(id => (
                    <span key={id} className={`chip ${mine.done.includes(id) ? 'chip-done' : ''}`}>
                      {graph.courses.find(c => c.id === id)?.label ?? id}
                    </span>
                  ))}
                </div>
                <p>{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      ))}

      <h2 className="section-title">Priority overrides</h2>
      <p className="section-note">
        Where this reader's priorities differ from the neutral catalog. These are exactly the
        judgements that were wrong to encode globally. Change one from any graph: click a
        course and pick your rating.
      </p>
      {withOverrides.length === 0
        ? <p className="section-note">No overrides: every course carries the catalog's rating.</p>
        : (
          <table className="overrides">
            <thead>
              <tr><th>Path</th><th>Topic</th><th>Catalog</th><th>This overlay</th></tr>
            </thead>
            <tbody>
              {withOverrides.flatMap(({ graph, path, overrides }) => overrides.map(([id, priority]) => {
                const course = graph.courses.find(c => c.id === id)
                return (
                  <tr key={`${graph.id}:${id}`}>
                    <td><a href={`#${path.graph}`}>{path.short}</a></td>
                    <td>{course?.label ?? id}</td>
                    <td>{course?.priority ?? 'unknown'}</td>
                    <td><strong>{priority}</strong></td>
                  </tr>
                )
              }))}
            </tbody>
          </table>
        )}

      <p className="section-note">
        The reasoning behind the catalog itself is on the <a href="#/options">wide map</a> and in
        the <a href="#/strategy">career strategy</a>.
      </p>
    </section>
  )
}
