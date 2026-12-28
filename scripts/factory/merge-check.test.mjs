// Tests for merge-check.mjs: run with `npm run test:factory`.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { checkCommit } from './merge-check.mjs'

const SHA = 'a'.repeat(40)
const MAIN = 'f'.repeat(40)
const OWNER = 'owner'
const REPO = 'owner/repo'

const pull = (over = {}) => ({
  number: 7, state: 'open', user: { login: OWNER }, labels: [],
  head: { ref: 'factory/5-x', sha: SHA, repo: { full_name: REPO } }, base: { ref: 'main' }, ...over,
})
const status = (state, login = OWNER, context = 'verifier') => ({ context, state, creator: { login } })
const code = [{ filename: 'src/a.ts', status: 'modified', patch: '@@ -1 +1 @@\n-a\n+b' }]

/** Answers as GitHub does. Fails on any call a test doesn't expect. */
const github = ({ check = 'success', statuses = [status('success')], pulls = [pull()], files = code, closes = [5], issueLabels = [] } = {}) => (...args) => {
  const call = args.join(' ')
  const answers = {
    [`api repos/${REPO}/commits/${SHA}/check-runs`]: { check_runs: [{ name: 'other', conclusion: 'failure' }, { name: 'check', conclusion: check }] },
    [`api repos/${REPO}/commits/${SHA}/statuses?per_page=100`]: statuses,
    [`api repos/${REPO}/commits/${SHA}/pulls`]: pulls,
    [`api repos/${REPO}/commits/main`]: { sha: MAIN },
    [`api repos/${REPO}/compare/${MAIN}...${SHA}`]: { files },
    [`pr view 7 --repo ${REPO} --json closingIssuesReferences`]: { closingIssuesReferences: closes.map((number) => ({ number })) },
    [`issue view 5 --repo ${REPO} --json labels`]: { labels: issueLabels.map((name) => ({ name })) },
  }
  if (!(call in answers)) throw new Error(`unexpected call: gh ${call}`)
  return answers[call]
}
const decide = (over) => checkCommit(SHA, { gh: github(over), repo: REPO, owner: OWNER, main: 'main' })
const research = (over = {}) => pull({ head: { ref: 'research/drawing-1', sha: SHA, repo: { full_name: REPO } }, ...over })

test('a green, verified factory PR is tested with main; a green research PR merges', () => {
  assert.deepEqual(decide(), { action: 'test', pr: 7, sha: SHA, main: MAIN })
  const notes = [{ filename: 'research/drawing/a.md', status: 'added', patch: '@@ -0,0 +1 @@\n+a' }]
  assert.equal(decide({ pulls: [research()], statuses: [], files: notes }).action, 'merge')
})

test('nothing happens before check and verifier are green', () => {
  assert.equal(decide({ check: 'failure' }).action, 'none')
  assert.equal(decide({ check: null }).action, 'none')
  assert.equal(decide({ statuses: [] }).action, 'none')
  assert.equal(decide({ statuses: [status('failure')] }).action, 'none')
  assert.equal(decide({ statuses: [status('success', OWNER, 'with-main')] }).action, 'none')
})

test('a verifier status posted by any other account does not count (#338)', () => {
  assert.equal(decide({ statuses: [status('success', 'github-actions[bot]')] }).action, 'none')
  assert.equal(decide({ statuses: [{ context: 'verifier', state: 'success', creator: null }] }).action, 'none')
  // Newest first, as GitHub lists them: the owner's last word counts.
  assert.equal(decide({ statuses: [status('success', 'github-actions[bot]'), status('failure'), status('success')] }).action, 'none')
})

test('a PR whose base is not main is not used (#339)', () => {
  assert.equal(decide({ pulls: [pull({ base: { ref: 'research/base' } })] }).action, 'none')
})

test('a PR that contains the commit but has moved past it is not used (#340)', () => {
  assert.equal(decide({ pulls: [pull({ head: { ...pull().head, sha: 'b'.repeat(40) } })] }).action, 'none')
})

test('forks, other authors, closed PRs and other branches are not used', () => {
  assert.equal(decide({ pulls: [pull({ head: { ...pull().head, repo: { full_name: 'x/repo' } } })] }).action, 'none')
  assert.equal(decide({ pulls: [pull({ head: { ...pull().head, repo: null } })] }).action, 'none')
  assert.equal(decide({ pulls: [pull({ user: { login: 'x' } })] }).action, 'none')
  assert.equal(decide({ pulls: [pull({ state: 'closed' })] }).action, 'none')
  assert.equal(decide({ pulls: [pull({ head: { ...pull().head, ref: 'fix/x' } })] }).action, 'none')
})

test('the hold rules read what the commit would change on main, not the PR\'s own file list (#339, #340)', () => {
  const held = decide({ files: [{ filename: '.github/workflows/x.yml', status: 'added', patch: '@@ -0,0 +1 @@\n+a' }] })
  assert.equal(held.action, 'hold')
  assert.equal(held.pr, 7)
  assert.match(held.reason, /only the owner merges: \.github\/workflows\/x\.yml/)
})

test('the approval label on the issue counts only for a PR that names and closes that issue', () => {
  const files = [{ filename: 'src/a.test.ts', status: 'removed', patch: '@@ -1 +0,0 @@\n-a' }]
  assert.equal(decide({ files }).action, 'hold')
  assert.equal(decide({ files, issueLabels: ['tests-change-approved'] }).action, 'test')
  assert.equal(decide({ files, issueLabels: ['tests-change-approved'], closes: [6] }).action, 'hold')
  assert.equal(decide({ files, pulls: [pull({ labels: [{ name: 'tests-change-approved' }] })] }).action, 'test')
})

test('merge.yml checks again right before it merges, with the scripts from main (#339)', () => {
  const yml = readFileSync(new URL('../../.github/workflows/merge.yml', import.meta.url), 'utf8')
  const job = yml.slice(yml.indexOf('\n  merge:\n'))
  assert.ok(job.includes('node scripts/factory/merge-check.mjs'))
  assert.ok(job.indexOf('node scripts/factory/merge-check.mjs') < job.indexOf('gh pr merge'))
  assert.match(job, /ref: \$\{\{ github\.event\.repository\.default_branch \}\}/)
  assert.doesNotMatch(yml, /commits\/\$SHA\/status"/)
})
