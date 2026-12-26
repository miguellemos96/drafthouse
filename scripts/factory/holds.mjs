#!/usr/bin/env node
// Decides whether merge.yml holds a factory or research PR for the owner. No AI, no network.
//
// A PR is held when:
//   - it touches the factory's machinery or deploy files (under either name, for a rename)
//   - it deletes or renames an existing test file, or removes a line from one that isn't part of an import,
//     unless it has the `tests-change-approved` label. merge.yml also passes that label on from the PR's issue.
//     Adding tests to an existing file is fine.
//   - it's a research PR and touches anything outside research/
//   - the file list is incomplete: GitHub lists at most 3,000 files
//
// Usage (from merge.yml): gh api repos/R/pulls/N/files --paginate --jq '.[]' |
//   REF=<head ref> LABELS="<one per line>" CHANGED=<the PR's changed file count> node scripts/factory/holds.mjs
// Prints the reasons joined by "; ", or nothing when the PR may merge.
//
// Tests: node --test scripts/factory/holds.test.mjs
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'

export const MACHINERY = /^(\.claude\/|\.github\/|scripts\/factory\/|package\.json$|package-lock\.json$|CLAUDE\.md$|render\.yaml$|\.node-version$)/
const TEST = /(\.test\.(ts|mjs)|\.spec\.ts)$/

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

/** The hold reasons for a PR, or [] when it may merge. */
export const holdsFor = ({ files, ref, labels, changed = files.length }) => {
  const reasons = []
  if (files.length !== changed) reasons.push(`GitHub lists ${files.length} of its ${changed} changed files, so the rest can't be checked`)
  const machinery = files.flatMap(namesOf).filter((n) => MACHINERY.test(n))
  if (machinery.length) reasons.push(`it changes files only the owner merges: ${machinery.join(' ')}`)

  if (!labels.includes('tests-change-approved')) {
    const tests = files
      .filter((f) => f.status !== 'added' && namesOf(f).some((n) => TEST.test(n)))
      .filter((f) => f.status === 'removed' || f.status === 'renamed' || removedLines(f.patch).length > 0)
      .map((f) => f.previous_filename ?? f.filename)
    if (tests.length) reasons.push(`it changes or deletes existing tests without tests-change-approved: ${tests.join(' ')}`)
  }

  if (ref.startsWith('research/')) {
    const outside = files.flatMap(namesOf).filter((n) => !n.startsWith('research/'))
    if (outside.length) reasons.push(`a research PR changes files outside research/: ${outside.join(' ')}`)
  }
  return reasons
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const files = readFileSync(0, 'utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l))
  const labels = (process.env.LABELS ?? '').split('\n').map((l) => l.trim()).filter(Boolean)
  process.stdout.write(holdsFor({ files, ref: process.env.REF ?? '', labels, changed: parseInt(process.env.CHANGED, 10) }).join('; '))
}
