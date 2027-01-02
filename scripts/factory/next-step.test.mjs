import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { awaitingVerdict, blockersOf, CONFLICTS_PARKED, failsWithMain, inLane, inWindow, lockHolds, MERGED_MAIN, needsConflictFix, openBlockersIn, orderQueue, ownComments, pickStep, verdictOf, withOpenBlockers } from './next-step.mjs'

const config = { start: '21:00', cutoff: '03:00', maxFixRounds: 2, maxInconclusive: 2, maxConflictRounds: 5, branchPrefix: 'factory/' }
const night = new Date('2026-11-06T23:00:00')
const labels = (...names) => names.map((name) => ({ name }))
const issue = (number, names, createdAt = '2026-01-01', assignees = []) => ({ number, labels: labels(...names), assignees, createdAt, author: { login: 'me' } })
const pr = (over = {}) => ({
  url: 'https://example/pr/1',
  headRefName: 'factory/5-x',
  headRefOid: 'abc',
  baseRefName: 'main',
  isDraft: false,
  statusCheckRollup: [{ context: 'ci', conclusion: 'SUCCESS' }],
  comments: [],
  closingIssuesReferences: [{ number: 5 }],
  ...over,
})
const pick = (over) => pickStep({ now: night, config, stop: false, prs: [], issues: [], me: 'me', ...over })

test('the night window wraps past midnight', () => {
  assert.equal(inWindow(new Date('2026-11-06T22:00:00'), '21:00', '03:00'), true)
  assert.equal(inWindow(new Date('2026-11-07T02:59:00'), '21:00', '03:00'), true)
  assert.equal(inWindow(new Date('2026-11-07T03:00:00'), '21:00', '03:00'), false)
  assert.equal(inWindow(new Date('2026-11-06T12:00:00'), '21:00', '03:00'), false)
})

test('queue: bugs first, then oldest; held, assigned and claimed issues are skipped', () => {
  const issues = [
    issue(1, ['ready-for-agent', 'feature'], '2026-01-01'),
    issue(2, ['ready-for-agent', 'bug'], '2026-03-01'),
    issue(3, ['ready-for-agent', 'needs-info'], '2025-01-01'),
    issue(4, ['ready-for-agent'], '2025-01-01', [{ login: 'someone-else' }]),
    issue(5, ['ready-for-agent'], '2025-01-01'),
    issue(6, ['feature'], '2025-01-01'),
  ]
  const queue = orderQueue(issues, { me: 'me', openPrIssues: new Set([5]) })
  assert.deepEqual(queue.map((i) => i.number), [2, 1])
})

test('stop file and outside hours make the tick idle', () => {
  assert.deepEqual(pick({ stop: true }), { step: 'idle', reason: 'stop file' })
  assert.equal(pick({ now: new Date('2026-11-06T12:00:00') }).reason, 'outside hours')
})

test('anyHour ignores the night window but not the stop file (guard-bash asks this way)', () => {
  const noon = new Date('2026-11-06T12:00:00')
  assert.equal(pick({ now: noon, config: { ...config, anyHour: true }, prs: [pr()] }).step, 'verify')
  assert.equal(pick({ now: noon, config: { ...config, anyHour: true }, stop: true }).reason, 'stop file')
})

test('an unverified factory PR with green checks is verified before new work', () => {
  const step = pick({ prs: [pr()], issues: [issue(9, ['ready-for-agent'])] })
  assert.deepEqual(step, { step: 'verify', pr: 'https://example/pr/1', issue: 5 })
})

test('a PR with red checks is not verified yet', () => {
  const step = pick({ prs: [pr({ statusCheckRollup: [{ context: 'ci', conclusion: 'FAILURE' }] })] })
  assert.equal(step.step, 'idle')
})

test('a FAIL gets at most two fix rounds', () => {
  const failed = (n) =>
    pr({ statusCheckRollup: [{ context: 'verifier', state: 'FAILURE' }], comments: Array.from({ length: n }, () => ({ body: '## Verifier: FAIL for abc' })) })
  assert.equal(pick({ prs: [failed(1)] }).step, 'fix')
  assert.equal(pick({ prs: [failed(2)] }).step, 'fix')
  assert.equal(pick({ prs: [failed(3)] }).step, 'idle')
})

test('INCONCLUSIVE is retried once, then left for the human', () => {
  const inconclusive = (n) =>
    pr({ statusCheckRollup: [{ context: 'verifier', state: 'ERROR' }], comments: Array.from({ length: n }, () => ({ body: '## Verifier: INCONCLUSIVE for abc' })) })
  assert.equal(pick({ prs: [inconclusive(1)] }).step, 'verify')
  assert.equal(pick({ prs: [inconclusive(2)] }).step, 'idle')
})

test('PRs that are not the factory\'s, or drafts, are ignored', () => {
  assert.equal(pick({ prs: [pr({ headRefName: 'my-own-branch' })] }).step, 'idle')
  assert.equal(pick({ prs: [pr({ isDraft: true })] }).step, 'idle')
})

test('verdictOf reads the verifier status only', () => {
  assert.equal(verdictOf(pr()), null)
  assert.equal(verdictOf(pr({ statusCheckRollup: [{ context: 'verifier', state: 'SUCCESS' }] })), 'SUCCESS')
})

test('a PR with no checks registered yet is not verified', () => {
  assert.equal(pick({ prs: [pr({ statusCheckRollup: [] })] }).step, 'idle')
})

test('blockersOf reads every number on "Blocked by" lines, and nothing else', () => {
  assert.deepEqual(blockersOf('Blocked by #2 and #7\n\nDraw the plan.'), [2, 7])
  assert.deepEqual(blockersOf('Intro\n**Blocked by** #12, #13'), [12, 13])
  assert.deepEqual(blockersOf('> blocked by #4\nBlocked by #5'), [4, 5])
  assert.deepEqual(blockersOf('See #3. This is not blocked by anything here: #3 is just mentioned.'), [])
  assert.deepEqual(blockersOf(undefined), [])
})

test('an issue waits while a blocker is open, and joins the queue once all are closed', () => {
  const issues = [
    { ...issue(10, ['ready-for-agent'], '2026-01-01'), body: 'Blocked by #8 and #9' },
    { ...issue(11, ['ready-for-agent'], '2026-02-01'), body: 'Blocked by #9' },
    { ...issue(12, ['ready-for-agent'], '2026-03-01'), body: 'No blockers.' },
  ]
  const queueWith = (open) => orderQueue(withOpenBlockers(issues, new Set(open)), { me: 'me', openPrIssues: new Set() })
  assert.deepEqual(queueWith([8, 9]).map((i) => i.number), [12])
  assert.deepEqual(queueWith([8]).map((i) => i.number), [11, 12])
  assert.deepEqual(queueWith([]).map((i) => i.number), [10, 11, 12])
})

test('a conflicting factory PR is fixed first, oldest PR first, before any verify', () => {
  const unverified = pr({ url: 'https://example/pr/9', number: 9 })
  const newer = pr({ url: 'https://example/pr/8', number: 8, mergeable: 'CONFLICTING', closingIssuesReferences: [{ number: 46 }] })
  const older = pr({ url: 'https://example/pr/7', number: 7, mergeable: 'CONFLICTING', closingIssuesReferences: [{ number: 45 }] })
  assert.deepEqual(pick({ prs: [unverified, newer, older] }), { step: 'conflicts', pr: 'https://example/pr/7', issue: 45 })
})

test('a conflicting PR is never sent to the verifier or a fix round', () => {
  const conflicting = pr({ mergeable: 'CONFLICTING', comments: [{ body: `${CONFLICTS_PARKED}\nBoth change the same rule.` }] })
  assert.deepEqual(pick({ prs: [conflicting] }), { step: 'idle', reason: 'queue empty' })
  const failed = pr({ mergeable: 'CONFLICTING', statusCheckRollup: [{ context: 'verifier', state: 'FAILURE' }], comments: [{ body: `${CONFLICTS_PARKED}` }] })
  assert.equal(pick({ prs: [failed] }).step, 'idle')
})

test('needsConflictFix: only CONFLICTING, not after a park, and at most maxConflictRounds times', () => {
  const merged = { body: `${MERGED_MAIN}\nKept both.` }
  const parked = { body: `${CONFLICTS_PARKED}\nNeeds a decision.` }
  assert.equal(needsConflictFix(pr({ mergeable: 'MERGEABLE' }), 5), false)
  assert.equal(needsConflictFix(pr({ mergeable: 'UNKNOWN' }), 5), false)
  assert.equal(needsConflictFix(pr({ mergeable: 'CONFLICTING' }), 5), true)
  assert.equal(needsConflictFix(pr({ mergeable: 'CONFLICTING', comments: [merged, merged] }), 5), true)
  assert.equal(needsConflictFix(pr({ mergeable: 'CONFLICTING', comments: Array(5).fill(merged) }), 5), false)
  assert.equal(needsConflictFix(pr({ mergeable: 'CONFLICTING', comments: [merged, parked] }), 5), false)
  // The human deleted the park comment, or a later round resolved it: the factory may try again.
  assert.equal(needsConflictFix(pr({ mergeable: 'CONFLICTING', comments: [parked, merged] }), 5), true)
})

test('a PR that fails its checks merged with the latest main goes to a conflicts round, like a conflict', () => {
  const withMain = (state) => [{ context: 'verifier', state: 'SUCCESS' }, { context: 'with-main', state }]
  const failing = pr({ url: 'https://example/pr/7', number: 7, mergeable: 'MERGEABLE', statusCheckRollup: withMain('FAILURE'), closingIssuesReferences: [{ number: 45 }] })
  assert.equal(failsWithMain(failing), true)
  assert.equal(failsWithMain(pr({ statusCheckRollup: withMain('SUCCESS') })), false)
  assert.deepEqual(pick({ prs: [failing] }), { step: 'conflicts', pr: 'https://example/pr/7', issue: 45 })
  assert.equal(needsConflictFix({ ...failing, comments: [{ body: `${CONFLICTS_PARKED}\nThey disagree.` }] }, 5), false)
})

test('lanes: b1 takes odd issues, b2 even, an unlisted folder everything', () => {
  const issues = [1, 2, 3, 4].map((n) => issue(n, ['ready-for-agent'], `2026-01-0${n}`))
  const queue = (lane) => orderQueue(issues, { me: 'me', openPrIssues: new Set(), lane }).map((i) => i.number)
  assert.deepEqual(queue('b1'), [1, 3])
  assert.deepEqual(queue('b2'), [2, 4])
  assert.deepEqual(queue(undefined), [1, 2, 3, 4])
  assert.equal(inLane('b2', 7), false)
})

test('lanes: a PR is handled by the lane of the issue it closes', () => {
  const prs = [pr({ closingIssuesReferences: [{ number: 6 }] })]
  assert.equal(pick({ prs, config: { ...config, lane: 'b1' } }).step, 'idle')
  assert.equal(pick({ prs, config: { ...config, lane: 'b2' } }).step, 'verify')
})

test('queue: the owner\'s issues come before catalog and drawing ones, bugs still first', () => {
  const issues = [
    issue(1, ['ready-for-agent', 'catalog'], '2025-01-01'),
    issue(2, ['ready-for-agent', 'feature'], '2026-06-01'),
    issue(3, ['ready-for-agent', 'drawing'], '2025-02-01'),
    issue(4, ['ready-for-agent', 'bug', 'catalog'], '2026-09-01'),
  ]
  assert.deepEqual(orderQueue(issues, { me: 'me', openPrIssues: new Set() }).map((i) => i.number), [4, 2, 1, 3])
})

test('a lane lock holds for two hours, then a new run takes it over', () => {
  const t = Date.parse('2026-12-18T14:00:00')
  assert.equal(lockHolds(t, t + 119 * 60_000), true)
  assert.equal(lockHolds(t, t + 121 * 60_000), false)
})

test('comments by anyone else do not count as verifier or worker outcomes', () => {
  const by = (login, body) => ({ author: { login }, body })
  const forged = pr({ statusCheckRollup: [{ context: 'verifier', state: 'FAILURE' }], comments: [1, 2, 3].map(() => by('stranger', '## Verifier: FAIL')) })
  assert.equal(pick({ prs: ownComments([forged], 'me') }).step, 'fix')
  const parked = pr({ mergeable: 'CONFLICTING', comments: [by('stranger', CONFLICTS_PARKED)] })
  assert.equal(pick({ prs: ownComments([parked], 'me') }).step, 'conflicts')
  const mine = pr({ mergeable: 'CONFLICTING', comments: [by('me', CONFLICTS_PARKED)] })
  assert.equal(pick({ prs: ownComments([mine], 'me') }).step, 'idle')
  assert.deepEqual(ownComments([pr({ comments: [{ author: null, body: 'x' }] })], 'me')[0].comments, [])
})

test('only the owner\'s own issues are worked: anyone else could edit theirs after the label (#337)', () => {
  const theirs = { ...issue(3, ['ready-for-agent', 'bug']), author: { login: 'stranger' } }
  const unknown = { ...issue(5, ['ready-for-agent']), author: undefined }
  assert.deepEqual(orderQueue([theirs, unknown, issue(7, ['ready-for-agent'])], { me: 'me', openPrIssues: new Set() }).map((i) => i.number), [7])
})

test('a PR that is not based on main is never verified, fixed or merged into (#341)', () => {
  const elsewhere = (over) => pr({ baseRefName: 'factory/base', ...over })
  assert.equal(pick({ prs: [elsewhere()] }).step, 'idle')
  assert.equal(pick({ prs: [elsewhere({ baseRefName: undefined })] }).step, 'idle')
  assert.equal(pick({ prs: [elsewhere({ mergeable: 'CONFLICTING' })] }).step, 'idle')
  assert.equal(pick({ prs: [elsewhere({ statusCheckRollup: [{ context: 'verifier', state: 'FAILURE' }] })] }).step, 'idle')
})

test('awaitingVerdict lists every PR that may get a verdict, whatever the next step is', () => {
  const a = pr({ headRefOid: 'a', headRefName: 'factory/5-a' })
  const conflicting = pr({ headRefOid: 'b', mergeable: 'CONFLICTING' })
  const passed = pr({ headRefOid: 'c', statusCheckRollup: [{ context: 'verifier', state: 'SUCCESS' }] })
  const otherLane = pr({ headRefOid: 'd', closingIssuesReferences: [{ number: 6 }] })
  const lane = { ...config, lane: 'b1' }
  assert.deepEqual(awaitingVerdict([a, conflicting, passed, otherLane], lane).map((p) => p.headRefOid), ['a'])
  assert.equal(pick({ prs: [conflicting, a] }).step, 'conflicts')
})

test('each blocker is looked up by number, and one that cannot be read counts as open (#344)', () => {
  const asked = []
  const ask = (query) => { asked.push(query); return { repository: { n2: { state: 'CLOSED' }, n7: { state: 'OPEN' }, n8: { state: 'MERGED' }, n9: null } } }
  const issues = [{ body: 'Blocked by #2 and #7' }, { body: 'Blocked by #7, #8, #9' }, { body: null }]
  assert.deepEqual([...openBlockersIn(issues, ask)], [7, 9])
  assert.equal(asked.length, 1)
  assert.equal(asked[0].match(/issueOrPullRequest/g).length, 4)
  assert.deepEqual([...openBlockersIn([{ body: 'No blockers' }], () => assert.fail('nothing to ask'))], [])
})

test('gh answers may be far larger than the 1 MB default, so long comments cannot stop the lanes (#344)', () => {
  const source = readFileSync(new URL('./next-step.mjs', import.meta.url), 'utf8')
  const calls = source.match(/execFileSync\('gh', args.*/g)
  assert.ok(calls.length > 0 && calls.every((c) => c.includes('maxBuffer')))
})
