import { Suspense, lazy, useEffect, useState } from 'react'
import { HashRouter, Routes, Route, NavLink, Navigate, useLocation } from 'react-router-dom'
import OptionsPage from './pages/OptionsPage.jsx'
import { PATHS } from './paths.js'

// Only the wide map ships in the first download. Every other page is a lazy
// route: a graph page pulls its own data module, a roadmap page pulls its own
// markdown and the markdown renderer, and nothing else comes with them.
const StrategyPage = lazy(() => import('./pages/StrategyPage.jsx'))
const TestPage = lazy(() => import('./pages/TestPage.jsx'))

const MyPathPage = lazy(async () => {
  const [{ default: Page }, ...modules] = await Promise.all([
    import('./pages/MyPathPage.jsx'),
    ...PATHS.map(p => p.loadGraph()),
  ])
  const graphs = modules.map(m => m.default)
  return { default: () => <Page graphs={graphs} /> }
})

const PAGES = PATHS.map(path => ({
  path,
  Graph: lazy(async () => {
    const [{ default: Shell }, { default: graph }, { fileOverlayFor }] = await Promise.all([
      import('./components/MallaPageShell.jsx'),
      path.loadGraph(),
      import('./lib/myPath.js'),
    ])
    return { default: () => <Shell graph={graph} path={path} overlay={fileOverlayFor(path.id)} /> }
  }),
  Roadmap: lazy(async () => {
    const [{ default: View }, { default: source }, { default: graph }, { fileOverlayFor }] = await Promise.all([
      import('./components/RoadmapView.jsx'),
      path.loadRoadmap(),
      path.loadGraph(),
      import('./lib/myPath.js'),
    ])
    return {
      default: () => (
        <View
          source={source}
          title={`${path.short}: full roadmap`}
          subtitle={path.roadmapSubtitle}
          route={path.roadmap}
          graphRoute={path.graph}
          graph={graph}
          overlay={fileOverlayFor(path.id)}
        />
      ),
    }
  }),
}))

// Routes with a real hierarchy: two catalog entries, eight career paths with
// two views each, and one personal page. As a flat row of buttons that
// wrapped onto three lines and flattened the structure away. A sidebar shows
// the grouping, keeps the current page visible while scrolling, collapses when
// a graph needs the horizontal room, and has space to grow.
const CATALOG = [
  { to: '/options', label: 'Wide map', hint: 'All career options' },
  { to: '/strategy', label: 'Career strategy', hint: 'Which path to commit to' },
]

const PERSONAL = [
  { to: '/my-path', label: 'My path', hint: 'One reader’s overlay' },
]

const NAV_KEY = 'roadmap-profiling:nav-open'
const NARROW = 900

function readNavOpen() {
  try {
    const stored = window.localStorage.getItem(NAV_KEY)
    if (stored !== null) return stored === '1'
    return window.innerWidth > NARROW
  } catch {
    return true
  }
}

const activeClass = ({ isActive }) => (isActive ? 'active' : undefined)

function SideNav({ onNavigate }) {
  return (
    <nav className="side-nav" aria-label="Primary">
      <p className="side-group">Catalog</p>
      <ul className="side-list">
        {CATALOG.map(item => (
          <li key={item.to}>
            <NavLink to={item.to} className={activeClass} onClick={onNavigate}>
              <span>{item.label}</span>
              <small>{item.hint}</small>
            </NavLink>
          </li>
        ))}
      </ul>

      <p className="side-group">Career paths</p>
      <ul className="side-list side-paths">
        {PATHS.map(path => (
          <li key={path.name}>
            <span className="side-path-name">{path.name}</span>
            <span className="side-path-links">
              <NavLink to={path.graph} className={activeClass} onClick={onNavigate}>Graph</NavLink>
              <NavLink to={path.roadmap} className={activeClass} onClick={onNavigate}>Roadmap</NavLink>
            </span>
          </li>
        ))}
      </ul>

      <p className="side-group">Personal</p>
      <ul className="side-list">
        {PERSONAL.map(item => (
          <li key={item.to}>
            <NavLink to={item.to} className={activeClass} onClick={onNavigate}>
              <span>{item.label}</span>
              <small>{item.hint}</small>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Shell() {
  const [navOpen, setNavOpen] = useState(readNavOpen)
  const location = useLocation()

  useEffect(() => {
    try { window.localStorage.setItem(NAV_KEY, navOpen ? '1' : '0') } catch { /* storage unavailable */ }
  }, [navOpen])

  // On a narrow screen the sidebar stacks above the content, so following a
  // link should close it. On a wide screen it is a permanent column and stays.
  const closeOnNarrow = () => {
    try { if (window.innerWidth <= NARROW) setNavOpen(false) } catch { /* no window */ }
  }

  return (
    <div className={`app-shell ${navOpen ? '' : 'nav-collapsed'}`}>
      <header className="app-header">
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={navOpen}
          aria-controls="site-nav"
          onClick={() => setNavOpen(v => !v)}
        >
          <span aria-hidden="true">{navOpen ? '[-]' : '[+]'}</span>
          <span className="sr-only">{navOpen ? 'Hide navigation' : 'Show navigation'}</span>
        </button>
        <div className="app-brand">
          <strong>Engineering Roadmaps</strong>
          <span>A catalog of engineering career paths, and one reader&apos;s path through it</span>
        </div>
      </header>

      <div className="app-body">
        {navOpen && (
          <aside id="site-nav" className="app-sidebar">
            <SideNav onNavigate={closeOnNarrow} />
          </aside>
        )}

        <main key={location.pathname}>
          <Suspense fallback={<p className="page-loading" role="status">loading</p>}>
            <Routes>
              <Route path="/" element={<Navigate to="/options" replace />} />
              <Route path="/options" element={<OptionsPage />} />
              <Route path="/my-path" element={<MyPathPage />} />
              <Route path="/strategy" element={<StrategyPage />} />
              <Route path="/test/:pathId/:courseId" element={<TestPage />} />
              {PAGES.flatMap(page => [
                <Route key={page.path.graph} path={page.path.graph} element={<page.Graph />} />,
                <Route key={page.path.roadmap} path={`${page.path.roadmap}/:tab?`} element={<page.Roadmap />} />,
              ])}
              <Route path="*" element={<Navigate to="/options" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>

      <footer className="app-footer">
        <span>
          Built with Vite + React. <a href="https://github.com/italosalgado14/roadmap-profiling" target="_blank" rel="noreferrer">Source on GitHub</a>
        </span>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  )
}
