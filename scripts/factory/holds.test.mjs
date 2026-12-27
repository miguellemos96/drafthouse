import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { holdsFor, removedLines } from './holds.mjs'

const pr = (files, { ref = 'factory/1-x', labels = [] } = {}) => holdsFor({ files, ref, labels })
const file = (filename, status = 'modified', patch = '@@ -1 +1,2 @@\n line\n+added', extra = {}) => ({ filename, status, patch, ...extra })

test('adding tests to an existing test file merges', () => {
  assert.deepEqual(pr([file('src/a.ts'), file('src/a.test.ts', 'modified', '@@ -3,2 +3,6 @@\n })\n+\n+it("new", () => {\n+  expect(1).toBe(1)\n+})')]), [])
})

test('changing an import line to import the new function merges', () => {
  const patch = "@@ -1,3 +1,4 @@\n-import { HOME_KEY, loadHome } from './autosave.ts'\n+import { BACKUP_KEY, HOME_KEY, loadHome } from './autosave.ts'\n+import { createStore } from './store.ts'"
  assert.deepEqual(removedLines(patch), [])
  const multi = "@@ -1,5 +1,5 @@\n import {\n-  checkUrl, createRateLimiter, type FetchDeps,\n+  checkUrl, createRateLimiter, rateLimitKey, type FetchDeps,\n } from './safety.ts'\n-\n"
  assert.deepEqual(removedLines(multi), [])
})

test('removing or changing an assertion holds', () => {
  const patch = "@@ -1,4 +1,4 @@\n import { a } from './a.ts'\n it('x', () => {\n-  expect(a()).toBe(2)\n+  expect(a()).toBeDefined()\n })"
  assert.deepEqual(removedLines(patch), ['  expect(a()).toBe(2)'])
  assert.match(pr([file('src/a.test.ts', 'modified', patch)]).join(), /changes or deletes existing tests.*src\/a\.test\.ts/)
})

test('an import block ends at the first line that is not part of it', () => {
  const patch = "@@ -1,4 +1,3 @@\n const url = import.meta.url\n-expect(x).toBe(1)\n import {\n a,\n-})\n-expect(y).toBe(2)"
  assert.deepEqual(removedLines(patch), ['expect(x).toBe(1)', '})', 'expect(y).toBe(2)'])
})

test('a missing patch counts as a change', () => {
  assert.equal(removedLines(undefined).length, 1)
})

test('deleting or renaming an existing test holds, unless approved', () => {
  assert.equal(pr([file('e2e/a.spec.ts', 'removed')]).length, 1)
  assert.equal(pr([file('src/b.test.ts', 'renamed', '', { previous_filename: 'src/a.test.ts' })]).length, 1)
  assert.deepEqual(pr([file('e2e/a.spec.ts', 'removed')], { labels: ['tests-change-approved'] }), [])
})

test('machinery and deploy files hold, under either name of a rename', () => {
  for (const name of ['.claude/settings.json', '.github/workflows/merge.yml', 'scripts/factory/x.mjs', 'package.json', 'package-lock.json', 'CLAUDE.md', 'render.yaml', '.node-version']) {
    assert.match(pr([file(name)]).join(), /only the owner merges/, name)
  }
  const moved = file('research/catalog/x.json', 'renamed', '', { previous_filename: '.claude/settings.json' })
  assert.match(pr([moved], { ref: 'research/catalog-1' }).join(), /only the owner merges: \.claude\/settings\.json/)
  assert.deepEqual(pr([file('docs/CLAUDE.md.notes'), file('src/render.yaml.ts')]), [])
})

test('a research PR holds when it touches anything outside research/, under either name', () => {
  assert.deepEqual(pr([file('research/drawing/README.md')], { ref: 'research/drawing-1' }), [])
  assert.equal(pr([file('src/a.ts')], { ref: 'research/drawing-1' }).length, 1)
  const out = file('research/x.md', 'renamed', '', { previous_filename: 'docs/spec.md' })
  assert.match(pr([out], { ref: 'research/drawing-1' }).join(), /outside research\/: docs\/spec\.md/)
})

test('a file list shorter than the PR holds: GitHub lists at most 3,000 files', () => {
  const files = [file('src/a.ts')]
  assert.deepEqual(holdsFor({ files, ref: 'factory/1-x', labels: [], changed: 1 }), [])
  assert.match(holdsFor({ files, ref: 'factory/1-x', labels: [], changed: 3001 }).join(), /lists 1 of its 3001 changed files/)
})

test('the command holds when it is not told how many files changed', () => {
  const run = (env) => spawnSync(process.execPath, [fileURLToPath(new URL('./holds.mjs', import.meta.url))],
    { input: JSON.stringify(file('src/a.ts')), encoding: 'utf8', env: { ...process.env, REF: 'factory/1-x', LABELS: '', ...env } }).stdout
  assert.equal(run({ CHANGED: '1' }), '')
  assert.match(run({ CHANGED: '' }), /changed files/)
})
