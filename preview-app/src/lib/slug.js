// A course is the same thing in two places: a node in a graph (`label`) and a
// `### Heading` in the roadmap document. The two are kept identical, and
// tools/check_curriculum.py fails the build when they drift, so the slug of
// the name is a stable address that works from either side without the
// document having to know graph ids.
export function slug(text) {
  return String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
