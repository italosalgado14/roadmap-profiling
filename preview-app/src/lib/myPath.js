import OVERLAY from '../../../my_path.js'

// my_path.js is one person's overlay and it targets one graph. Every other
// graph starts from the neutral catalog, and a reader builds their own overlay
// on it in the browser.
export const fileOverlayFor = (graphId) => (OVERLAY.graph === graphId ? OVERLAY : null)
export const fileVerdicts = OVERLAY.verdicts ?? {}
