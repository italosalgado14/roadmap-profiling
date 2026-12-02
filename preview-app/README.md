# preview-app

The Vite and React wrapper that renders the roadmap site. It holds no content:
the curriculum graphs, roadmap documents and the personal overlay live at the
repo root and are imported from there. See the [root README](../README.md) for
how the pieces fit together.

```sh
npm ci
npm run dev        # http://localhost:5173/roadmap-profiling/
npm run lint       # also runs in CI before the build
npm run build      # set BASE_PATH=/ to build for a root-served preview
npm run preview
```

- `src/components/CurriculumGraph.jsx` renders every prerequisite graph from a `*_malla.js` data module.
- `src/components/MallaPageShell.jsx` frames a graph page and owns saved progress, import and export.
- `src/components/RoadmapView.jsx` splits a roadmap markdown file into tabs by its headings.
- `src/paths.js` is the registry of the eight paths (routes, page copy, lazy loaders); `src/App.jsx` turns it into routes and the sidebar.
- `src/pages/` holds the three pages that are not a path: the wide map, My path and the strategy essay.
- `src/lib/overlay.js` is the localStorage and file exchange for the personal layer.
