// Decides whether merge.yml holds a factory or research PR for the owner. No AI, no network: merge-check.mjs calls it.
//
// A PR is held when:
//   - it touches the factory's machinery, deploy files or test settings (under either name, for a rename)
//   - it deletes or renames an existing test file, removes a line from one that isn't part of an import, or adds a
//     line that can switch existing tests off, unless it has the `tests-change-approved` label. merge-check.mjs
//     also passes that label on from the PR's issue. Adding tests to an existing file is fine.
//   - it's a research PR and touches anything but notes: research/<lane>/<name>.md
//   - GitHub may have cut its file list short
//
// Tests: node --test scripts/factory/holds.test.mjs

// Any case, because Windows treats .Claude/ and .claude/ as the same folder. Claude Code also reads CLAUDE.md and
// .claude/ in subfolders. Vite, Vitest and Playwright settings decide which tests run.
export const MACHINERY = new RegExp([
  /(^|\/)\.claude\//, /(^|\/)claude(\.local)?\.md$/, /(^|\/)\.mcp\.json$/, /(^|\/)\.npmrc$/,
  /^\.github\//, /^scripts\/factory\//, /^(package|package-lock|npm-shrinkwrap)\.json$/, /^render\.yaml$/, /^\.node-version$/,
  /^(vite|vitest|playwright)\.(config|workspace)\./,
].map((r) => r.source).join('|'), 'i')
const TEST = /(\.test\.(ts|mjs)|\.spec\.ts)$/
const NOTE = /^research\/[\w-]+\/[\w.-]+\.md$/
// GitHub's comparison lists at most this many files.
const MAX_FILES = 300

/** Both names of a file: the old one too, for a rename. */
const namesOf = (f) => [f.filename, f.previous_filename].filter(Boolean)

/**
 * Lines a patch removes that aren't part of an import statement or blank. Reads the old file's side of the
 * patch (context and removed lines) to know when an import spans several lines.
 * A missing patch (GitHub leaves it out for large diffs) counts as one unknown removal.
 */
export const removedLines = (patch) => {
  if (patch == null) return ['(no patch available)']
  const removed = []
  let inImport = false
  for (const line of patch.split('\n')) {
    if (line.startsWith('@@')) { inImport = false; continue }
    const mark = line[0]
    if (mark !== ' ' && mark !== '-') continue
    const text = line.slice(1)
    // An import starts with `import ` (not `import.meta` or `import(`). Its later lines hold only names,
    // commas and braces, then `} from '...'`. Anything else ends it, so it can't swallow the code after it.
    const starts = /^\s*import(\s|\{|\*|$)/.test(text)
    const continues = inImport && (/^[\s\w$,{}*]*$/.test(text) || /^\s*\}\s*from\s*['"][^'"]*['"];?\s*$/.test(text))
    const importLine = starts || continues
    if (mark === '-' && !importLine && text.trim() !== '') removed.push(text)
    inImport = importLine && !/['"];?\s*$/.test(text)
  }
  return removed
}

// Added lines that stop existing tests from running or checking anything. New `return x` and helpers are fine.
const SWITCHES_OFF = [/\.(skip|only|todo|fixme|fails|skipIf|runIf)\b/, /\b(vi|vitest|jest)\.(mock|doMock)\b/, /^\s*return\s*;?\s*$/]
const sourcesOf = (lines) => new Set(lines.flatMap((l) => [...l.matchAll(/\bfrom\s*['"]([^'"]+)['"]/g)].map((m) => m[1])))

/**
 * True when a patch adds something that can switch existing tests off: a skip, a mock, a bare return, a comment
 * left open, or an import moved to another module. A coarse check: the verifier still reads every changed test.
 */
export const switchesOff = (patch) => {
  const lines = (patch ?? '').split('\n')
  const added = lines.filter((l) => l.startsWith('+')).map((l) => l.slice(1))
  if (added.some((l) => SWITCHES_OFF.some((r) => r.test(l)))) return true
  // Each run of added lines must close the comments it opens.
  const runs = lines.map((l) => (l.startsWith('+') ? l.slice(1) : '\0')).join('\n').split('\0')
  if (runs.some((run) => /^\s*\/\*/m.test(run.replace(/^\s*\/\*[\s\S]*?\*\//gm, '')))) return true
  const before = sourcesOf(lines.filter((l) => l.startsWith('-')))
  const after = sourcesOf(added)
  return [...before].some((x) => !after.has(x)) && [...after].some((x) => !before.has(x))
}

/** The hold reasons for a PR, or [] when it may merge. */
export const holdsFor = ({ files, ref, labels }) => {
  const reasons = []
  if (files.length >= MAX_FILES) reasons.push(`it changes ${MAX_FILES} or more files, and GitHub doesn't list the rest`)
  const machinery = files.flatMap(namesOf).filter((n) => MACHINERY.test(n))
  if (machinery.length) reasons.push(`it changes files only the owner merges: ${machinery.join(' ')}`)

  if (!labels.includes('tests-change-approved')) {
    const existing = files.filter((f) => f.status !== 'added' && namesOf(f).some((n) => TEST.test(n)))
    const name = (f) => f.previous_filename ?? f.filename
    const changed = existing.filter((f) => f.status === 'removed' || f.status === 'renamed' || removedLines(f.patch).length > 0)
    if (changed.length) reasons.push(`it changes or deletes existing tests without tests-change-approved: ${changed.map(name).join(' ')}`)
    const off = existing.filter((f) => !changed.includes(f) && switchesOff(f.patch))
    if (off.length) reasons.push(`it adds lines that may switch off or change existing tests, without tests-change-approved: ${off.map(name).join(' ')}`)
  }

  if (ref.startsWith('research/')) {
    const outside = files.flatMap(namesOf).filter((n) => !NOTE.test(n))
    if (outside.length) reasons.push(`a research PR changes more than notes (research/<lane>/<name>.md): ${outside.join(' ')}`)
  }
  return reasons
}
