import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { slug } from '../lib/slug.js'
import { effectiveOverlay, saveProgress } from '../lib/overlay.js'
import { PASS_PERCENT, hasTest, lastResult } from '../lib/tests.js'

// Progress reaches the course headings through context rather than through
// the markdown components themselves: a new components object on every toggle
// would remount every heading and drop keyboard focus from the checkbox.
const ProgressContext = createContext(null)

function DoneToggle({ slugId, name }) {
  const progress = useContext(ProgressContext)
  const id = progress?.idBySlug.get(slugId)
  if (!id) return null
  const isDone = progress.done.has(id)
  return (
    <button
      type="button"
      className={`course-done-toggle ${isDone ? 'is-done' : ''}`}
      aria-pressed={isDone}
      aria-label={`Mark ${name} as done`}
      title="Mark as done. The curriculum graph shows the same progress."
      onClick={() => progress.toggle(id)}
    >{isDone ? '[x]' : '[ ]'}</button>
  )
}

// The way into a course's written test. It is the only place the test is
// reachable from: the questions are not part of the roadmap, and a reader
// should arrive at them on purpose, after studying. Once a test has been
// marked, the box shows the last result instead.
function TestLink({ slugId, name }) {
  const progress = useContext(ProgressContext)
  const courseId = progress?.idBySlug.get(slugId)
  if (!courseId || !hasTest(progress.graphId, courseId)) return null
  const percent = lastResult(progress.graphId, courseId)
  const state = percent === null ? '' : percent >= PASS_PERCENT ? 'is-passed' : 'is-below'
  return (
    <a
      className={`course-test-link ${state}`}
      href={`#/test/${progress.graphId}/${courseId}`}
      title={`A one-hour written test on the theory of ${name}`}
    >{percent === null ? 'Take a test' : `Test: ${percent}%`}</a>
  )
}

function CourseHeading({ id, name, isTarget, graphRoute, children }) {
  const progress = useContext(ProgressContext)
  const courseId = progress?.idBySlug.get(id)
  const isDone = Boolean(courseId && progress.done.has(courseId))
  const cls = [isTarget && 'course-target', isDone && 'course-done'].filter(Boolean).join(' ')
  return (
    <h3 id={`course-${id}`} className={cls || undefined}>
      <DoneToggle slugId={id} name={name} />
      <span className="course-name">{children}</span>
      {graphRoute && (
        <a className="course-graph-link" href={`#${graphRoute}?course=${id}`}
          title="Show this course and its prerequisites in the curriculum graph">graph</a>
      )}
      <TestLink slugId={id} name={name} />
    </h3>
  )
}

function splitSections(md) {
  const lines = md.split('\n')
  const sections = []
  let current = null
  for (const line of lines) {
    if (line.startsWith('## ')) {
      if (current) sections.push(current)
      current = { heading: line.slice(3).trim(), lines: [line] }
    } else if (current) {
      current.lines.push(line)
    }
  }
  if (current) sections.push(current)
  return sections.map((s) => ({ ...s, body: s.lines.join('\n').trim() }))
}

// Every roadmap opens with "# Title" then "## Subtitle", and the subtitle
// section carries no prose of its own, only a horizontal rule. Detect that
// shape instead of matching the subtitle text: renaming a heading in the
// markdown should not silently dump it into the Reference tab.
function isDocSubtitle(section) {
  const body = section.lines.slice(1).join('\n')
  return body.replace(/-{3,}/g, '').trim() === ''
}

// A course heading is "### Name `priority`". The name, slugged, is the
// course's address: the same slug the graph derives from the node's label.
const COURSE_HEADING = /^### (.+?)\s*`(?:critical|desirable|frontier)`\s*$/gm

function courseSlugs(body) {
  return [...body.matchAll(COURSE_HEADING)].map(m => slug(m[1]))
}

// Turn the `## `-delimited sections into tabs:
//   - the document subtitle (one empty H2 right under the H1 title) is skipped
//   - "Executive Summary" becomes the Overview tab
//   - "PHASE N: ..." sections each become a phase tab
//   - everything else is concatenated into a single Reference tab
function buildTabs(sections) {
  const tabs = []
  const phaseRe = /^PHASE (\d+):\s*(.+)$/i
  const referenceBodies = []

  sections.forEach((s, i) => {
    if (i === 0 && isDocSubtitle(s)) return
    if (s.heading === 'Executive Summary') {
      tabs.push({ id: 'overview', short: 'Overview', title: s.heading, body: s.body, courses: [] })
      return
    }
    const m = s.heading.match(phaseRe)
    if (m) {
      tabs.push({
        id: `phase-${m[1]}`,
        short: `Phase ${m[1]}`,
        title: s.heading,
        subtitle: m[2].trim(),
        body: s.body,
        courses: courseSlugs(s.body),
      })
      return
    }
    referenceBodies.push(s.body)
  })

  if (referenceBodies.length) {
    tabs.push({
      id: 'reference',
      short: 'Reference',
      title: 'Reference & Resources',
      body: referenceBodies.join('\n\n---\n\n'),
      courses: [],
    })
  }
  return tabs
}

// Course headings carry their priority as inline code (`critical`,
// `desirable`, `frontier`). Tag exactly those three so the document's tags use
// the same colours as the graph's cards; every other inline code is untouched.
const PRIORITY_TAGS = new Set(['critical', 'desirable', 'frontier'])

// The heading's name without its priority tag, read from the syntax tree so
// emphasis or a link inside a heading cannot change the slug.
function headingName(node) {
  const text = (n) => {
    if (n.type === 'text') return n.value
    if (n.tagName === 'code') return ''
    return (n.children ?? []).map(text).join('')
  }
  return text(node).trim()
}

const isCourseHeading = (node) =>
  node.children?.some(c => c.tagName === 'code' && PRIORITY_TAGS.has(c.children?.[0]?.value))

function markdownComponents({ graphRoute, course }) {
  return {
    code(props) {
      // react-markdown passes its AST node along; it is not a DOM attribute.
      const { className, children } = props
      const rest = { ...props }
      delete rest.node
      const text = typeof children === 'string' ? children : null
      if (!className && text && PRIORITY_TAGS.has(text)) {
        return <code {...rest} className={`tag tag-${text}`} />
      }
      return <code {...rest} />
    },
    // Each course heading gets an address, and a way back to its node in the
    // graph, where the prerequisite chain is.
    h3({ node, children }) {
      if (!isCourseHeading(node)) return <h3>{children}</h3>
      const name = headingName(node)
      const id = slug(name)
      return (
        <CourseHeading id={id} name={name} isTarget={id === course} graphRoute={graphRoute}>
          {children}
        </CourseHeading>
      )
    },
  }
}

// The open tab lives in the URL (`<route>/phase-3`), so a phase can be linked
// and the back button walks tabs. A graph links to one course with
// `<route>?course=<slug>`; the tab holding that course opens and it is
// scrolled to.
//
// Progress is the graph's own: the same localStorage entry, read and written
// through lib/overlay.js, so a course ticked here is ticked on the graph and
// the other way round. Only `done` changes here; everything else in the entry
// (tracks, priority overrides, an imported sequence) is written back as read.
export default function RoadmapView({ source, title, subtitle, route, graphRoute, graph, overlay }) {
  const tabs = useMemo(() => buildTabs(splitSections(source)), [source])
  const { tab } = useParams()
  const [searchParams] = useSearchParams()
  const course = searchParams.get('course')
  const navigate = useNavigate()

  const active = tabs.find(t => t.id === tab)
    ?? (course && tabs.find(t => t.courses.includes(course)))
    ?? tabs[0]
  const courseFound = Boolean(course && active?.courses.includes(course))

  const idBySlug = useMemo(
    () => new Map((graph?.courses ?? []).map(c => [slug(c.label), c.id])),
    [graph],
  )
  const [initial] = useState(() => (graph ? effectiveOverlay(graph.id, overlay) : null))
  const [done, setDone] = useState(() => new Set(initial?.done ?? []))
  const [dirty, setDirty] = useState(false)

  useEffect(() => {
    if (!graph || !dirty) return
    saveProgress(graph.id, {
      done: [...done],
      tracks: initial.tracks,
      priorityOverrides: initial.priorityOverrides,
      sequence: initial.storedSequence,
    })
  }, [graph, dirty, done, initial])

  const toggle = useCallback((id) => {
    setDirty(true)
    setDone(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }, [])

  const progress = useMemo(
    () => (graph ? { graphId: graph.id, idBySlug, done, toggle } : null),
    [graph, idBySlug, done, toggle],
  )

  const phaseIds = useMemo(
    () => (active?.courses ?? []).map(s => idBySlug.get(s)).filter(Boolean),
    [active, idBySlug],
  )
  const phaseDone = phaseIds.filter(id => done.has(id)).length

  const components = useMemo(() => markdownComponents({ graphRoute, course }), [graphRoute, course])

  useEffect(() => {
    if (!courseFound) return
    document.getElementById(`course-${course}`)?.scrollIntoView({ block: 'start' })
  }, [courseFound, course, active?.id])

  return (
    <section aria-labelledby="roadmap-title">
      <h1 id="roadmap-title" className="page-title">{title}</h1>
      <p className="page-subtitle">
        {subtitle}{' '}
        {graphRoute && <a href={`#${graphRoute}`}>Curriculum graph</a>}
      </p>

      <nav className="roadmap-tabs" aria-label="Roadmap sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`roadmap-tab ${t.id === active?.id ? 'active' : ''}`}
            onClick={() => navigate(`${route}/${t.id}`)}
            aria-current={t.id === active?.id ? 'page' : undefined}
            title={t.subtitle ? `${t.short}: ${t.subtitle}` : t.title}
          >
            {t.short}
          </button>
        ))}
      </nav>

      {course && !courseFound && !tab && (
        <p className="overlay-status" role="status">No course in this roadmap matches that link.</p>
      )}

      {graph && phaseIds.length > 0 && (
        <p className="phase-progress" role="status">
          <strong>{phaseDone}</strong>/{phaseIds.length} done in this phase.
          Tick [ ] next to a course to mark it; the curriculum graph shows the same progress.
        </p>
      )}

      <ProgressContext.Provider value={progress}>
        <article className="markdown roadmap-section">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
            {active?.body ?? ''}
          </ReactMarkdown>
        </article>
      </ProgressContext.Provider>
    </section>
  )
}
