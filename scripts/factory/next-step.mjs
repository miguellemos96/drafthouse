#!/usr/bin/env node
// Decides the factory's next step from GitHub state. No AI, no writes to GitHub.
// Prints one JSON line: {"step":"idle|conflicts|verify|fix|work", ...}.
//
// Two builder lanes run side by side, each in its own clone. `lanes` in ~/.factory/config.json maps a clone's
// folder name to its lane: "b1" takes odd issue numbers, "b2" even ones, so they never pick the same work.
// A folder that isn't listed takes everything.
//
// Usage:
//   node scripts/factory/next-step.mjs            next step as JSON
//   node scripts/factory/next-step.mjs --dry-run  human-readable queue view
//   node scripts/factory/next-step.mjs --any-hour next step as if inside the working hours
//   node scripts/factory/next-step.mjs --verifiable the PRs that wait for a verdict, at any hour, as [{sha, branch}]: guard-bash
//                                                   lets the verifier post a status on these commits only
//   node scripts/factory/next-step.mjs --lane-start  "ok" and takes this clone's lane lock, or "busy" if another run holds it
//   node scripts/factory/next-step.mjs --lane-end    releases the lane lock
//   node scripts/factory/next-step.mjs --lock-changed   "yes" if package-lock.json changed since the last successful npm ci
//   node scripts/factory/next-step.mjs --lock-installed npm ci succeeded: remember this package-lock.json
//
// The pure functions (pickStep, orderQueue, verdictOf) are exported for tests:
//   node --test scripts/factory/next-step.test.mjs
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HOME = join(homedir(), '.factory')
const DEFAULTS = { start: '14:00', cutoff: '21:00', maxFixRounds: 2, maxInconclusive: 2, maxConflictRounds: 5, branchPrefix: 'factory/' }

const HOLD_LABELS = new Set(['needs-info', 'human', 'needs-triage'])

// ── pure decision logic ─────────────────────────────────────────────

/** Minutes since midnight for "HH:MM". */
const minutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** True when `now` falls in the working hours; handles windows across midnight. */
export const inWindow = (now, start, cutoff) => {
  const t = now.getHours() * 60 + now.getMinutes()
  const s = minutes(start)
  const c = minutes(cutoff)
  return s <= c ? t >= s && t < c : t >= s || t < c
}

/** The verifier verdict on a PR's current head, from its status checks. */
export const verdictOf = (pr) => {
  const status = (pr.statusCheckRollup ?? []).find((c) => c.context === 'verifier')
  return status?.state ?? null // SUCCESS | FAILURE | ERROR | PENDING | null
}

/** Issue numbers named on "Blocked by" lines: "Blocked by #2 and #7". */
export const blockersOf = (body) =>
  [...(body ?? '').matchAll(/^[\s>*_-]*blocked by\b(.*)$/gim)]
    .flatMap((m) => [...m[1].matchAll(/#(\d+)/g)].map((n) => Number(n[1])))

/** Adds `openBlockers` to each issue: how many of its blockers are still open issues or PRs. */
export const withOpenBlockers = (issues, openNumbers) =>
  issues.map((i) => ({ ...i, openBlockers: blockersOf(i.body).filter((n) => openNumbers.has(n)).length }))

/**
 * The numbers among the issues' blockers that are still open issues or PRs (of anyone). Each is looked up by number: on a list
 * of open issues, strangers' ones could push a real blocker off the end. One that can't be read counts as open.
 * `ask(query)` returns the data of a GraphQL answer.
 */
export const openBlockersIn = (issues, ask) => {
  const numbers = [...new Set(issues.flatMap((i) => blockersOf(i.body)))]
  if (!numbers.length) return new Set()
  const fields = numbers.map((n) => `n${n}: issueOrPullRequest(number: ${n}) { ... on Issue { state } ... on PullRequest { state } }`)
  const { repository } = ask(`query($owner: String!, $name: String!) { repository(owner: $owner, name: $name) { ${fields.join(' ')} } }`)
  return new Set(numbers.filter((n) => (repository[`n${n}`]?.state ?? 'OPEN') === 'OPEN'))
}

/** The PRs with only `me`'s comments: anyone can comment on a public repo, and comments steer the steps below. */
export const ownComments = (prs, me) =>
  prs.map((pr) => ({ ...pr, comments: (pr.comments ?? []).filter((c) => c.author?.login === me) }))

const countComments = (pr, heading) => (pr.comments ?? []).filter((c) => c.body.startsWith(heading)).length

// The worker's comments after a conflicts step: "## Merged main" when it resolved them, "## Conflicts: parked" when it couldn't.
export const MERGED_MAIN = '## Merged main'
export const CONFLICTS_PARKED = '## Conflicts: parked'

/** True when merge.yml tested this PR's head merged with the latest main and the checks failed. */
export const failsWithMain = (pr) => (pr.statusCheckRollup ?? []).some((c) => c.context === 'with-main' && c.state === 'FAILURE')

/**
 * True when the factory should merge main into this PR: it conflicts with main or fails its checks merged with it,
 * the worker hasn't given up on it, and it has rounds left.
 */
export const needsConflictFix = (pr, maxRounds) => {
  if (pr.mergeable !== 'CONFLICTING' && !failsWithMain(pr)) return false
  const outcomes = (pr.comments ?? []).filter((c) => c.body.startsWith(MERGED_MAIN) || c.body.startsWith(CONFLICTS_PARKED))
  // A park waits for the human: they resolve the conflict, or delete the park comment to let the factory try again.
  if (outcomes.at(-1)?.body.startsWith(CONFLICTS_PARKED)) return false
  return outcomes.length < maxRounds
}

// Research-filed issues wait behind everything the owner specified.
const LATER_LABELS = ['catalog', 'drawing']

/** True when this lane takes the issue: b1 odd numbers, b2 even, any other lane everything. */
export const inLane = (lane, number) => (lane === 'b1' ? number % 2 === 1 : lane === 'b2' ? number % 2 === 0 : true)

/** Queue order: workable issues only, bugs first, then the owner's issues before research ones, then oldest first. */
export const orderQueue = (issues, { me, openPrIssues, lane }) =>
  issues
    .filter((i) => {
      const labels = new Set(i.labels.map((l) => l.name))
      if (!inLane(lane, i.number)) return false
      // Whoever opened an issue can edit it after the owner labels it. For someone else's idea, the owner opens their own.
      if (i.author?.login !== me) return false
      if (!labels.has('ready-for-agent')) return false
      if ([...HOLD_LABELS].some((l) => labels.has(l))) return false
      if (i.assignees.some((a) => a.login !== me)) return false
      if (openPrIssues.has(i.number)) return false
      if ((i.openBlockers ?? 0) > 0) return false
      return true
    })
    .sort((a, b) => {
      const bug = (i) => (i.labels.some((l) => l.name === 'bug') ? 0 : 1)
      const later = (i) => (i.labels.some((l) => LATER_LABELS.includes(l.name)) ? 1 : 0)
      return bug(a) - bug(b) || later(a) - later(b) || a.createdAt.localeCompare(b.createdAt)
    })

// No checks yet means GitHub has not registered them: not green.
const checksGreen = (pr) => {
  const checks = (pr.statusCheckRollup ?? []).filter((c) => c.context !== 'verifier')
  return checks.length > 0 && checks.every((c) => ['SUCCESS', 'NEUTRAL', 'SKIPPED'].includes(c.conclusion ?? c.state))
}

const issueOf = (pr) => pr.closingIssuesReferences?.[0]?.number

/**
 * The PRs this lane handles. A PR belongs to the lane of the issue it closes; a PR that closes none belongs to b1.
 * Only PRs into main: a verdict on a diff against another branch would still count after the PR is pointed at main.
 */
const lanePrs = (prs, config) => prs.filter((p) =>
  p.headRefName.startsWith(config.branchPrefix) && p.baseRefName === 'main' && !p.isDraft && inLane(config.lane, issueOf(p) ?? 1))

/** This lane's PRs that wait for a verdict on their head commit. */
export const awaitingVerdict = (prs, config) => lanePrs(prs, config).filter((pr) => {
  if (pr.mergeable === 'CONFLICTING') return false
  const verdict = verdictOf(pr)
  return (verdict === null && checksGreen(pr)) || (verdict === 'ERROR' && countComments(pr, '## Verifier: INCONCLUSIVE') < config.maxInconclusive)
})

/** Finish before starting: resolve conflicts, then verify, then fix, then new work. */
export const pickStep = ({ now, config, stop, prs, issues, me }) => {
  if (stop) return { step: 'idle', reason: 'stop file' }
  if (!config.anyHour && !inWindow(now, config.start, config.cutoff)) return { step: 'idle', reason: 'outside hours' }

  const factoryPrs = lanePrs(prs, config)

  // A PR that conflicts with main can't be merged, and its checks don't run: merge main into it first, oldest PR first.
  const oldestFirst = [...factoryPrs].sort((a, b) => (a.number ?? 0) - (b.number ?? 0))
  for (const pr of oldestFirst) {
    if (needsConflictFix(pr, config.maxConflictRounds)) return { step: 'conflicts', pr: pr.url, issue: issueOf(pr) }
  }

  const [unverified] = awaitingVerdict(prs, config)
  if (unverified) return { step: 'verify', pr: unverified.url, issue: issueOf(unverified) }
  for (const pr of factoryPrs) {
    if (pr.mergeable === 'CONFLICTING') continue
    if (verdictOf(pr) === 'FAILURE' && countComments(pr, '## Verifier: FAIL') <= config.maxFixRounds)
      return { step: 'fix', pr: pr.url, issue: issueOf(pr) }
  }
  const openPrIssues = new Set(prs.flatMap((p) => (p.closingIssuesReferences ?? []).map((r) => r.number)))
  const [next] = orderQueue(issues, { me, openPrIssues, lane: config.lane })
  return next ? { step: 'work', issue: next.number } : { step: 'idle', reason: 'queue empty' }
}

// ── I/O ─────────────────────────────────────────────────────────────

// Anyone can post long comments, so allow far more than Node's 1 MB: over the limit, no step would be picked at all.
const gh = (...args) => JSON.parse(execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 1024 ** 3 }))

/** The data of a GraphQL answer. gh fails when one number doesn't exist, but still prints the rest. */
const ask = (query) => {
  const args = ['api', 'graphql', '-F', 'owner={owner}', '-F', 'name={repo}', '-f', `query=${query}`]
  try {
    return gh(...args).data
  } catch (error) {
    const data = error.stdout && JSON.parse(error.stdout).data
    if (!data?.repository) throw error
    return data
  }
}

const loadConfig = () => {
  const path = join(HOME, 'config.json')
  return { ...DEFAULTS, ...(existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : {}) }
}

const LOCK_MARKER = join(HOME, 'lock.sha256')
const lockHash = () => createHash('sha256').update(readFileSync('package-lock.json')).digest('hex')

// The marker is written only after npm ci succeeds, so a failed install is retried next tick.
const lockChanged = () => {
  if (!existsSync('package-lock.json')) return false
  return !existsSync(LOCK_MARKER) || readFileSync(LOCK_MARKER, 'utf8') !== lockHash() || !existsSync('node_modules')
}

const lockInstalled = () => {
  mkdirSync(HOME, { recursive: true })
  writeFileSync(LOCK_MARKER, lockHash())
}

// One run per lane at a time: a lane's runs start every hour and may overrun. A lock older than
// LANE_LOCK_MINUTES is from a run that died, and is taken over.
const LANE_LOCK_MINUTES = 120
const laneLock = () => join(HOME, 'lanes', `${basename(process.cwd())}.lock`)

/** True when a lock file written at `written` still holds at `now`. */
export const lockHolds = (written, now, minutes = LANE_LOCK_MINUTES) => now - written < minutes * 60_000

const laneStart = () => {
  const path = laneLock()
  if (existsSync(path) && lockHolds(statSync(path).mtimeMs, Date.now())) return 'busy'
  mkdirSync(join(HOME, 'lanes'), { recursive: true })
  writeFileSync(path, new Date().toISOString())
  return 'ok'
}

const main = () => {
  if (process.argv.includes('--lock-changed')) return console.log(lockChanged() ? 'yes' : 'no')
  if (process.argv.includes('--lock-installed')) return lockInstalled()
  if (process.argv.includes('--lane-start')) return console.log(laneStart())
  if (process.argv.includes('--lane-end')) return rmSync(laneLock(), { force: true })

  const config = loadConfig()
  config.lane = config.lanes?.[basename(process.cwd())]
  if (process.argv.includes('--any-hour')) config.anyHour = true
  const me = execFileSync('gh', ['api', 'user', '--jq', '.login'], { encoding: 'utf8' }).trim()
  const prs = ownComments(gh('pr', 'list', '--state', 'open', '--author', '@me', '--json',
    'url,number,headRefName,headRefOid,baseRefName,isDraft,mergeable,statusCheckRollup,comments,closingIssuesReferences'), me)
  if (process.argv.includes('--verifiable')) {
    const waiting = existsSync(join(HOME, 'STOP')) ? [] : awaitingVerdict(prs, config)
    return console.log(JSON.stringify(waiting.map((pr) => ({ sha: pr.headRefOid, branch: pr.headRefName }))))
  }
  const ready = gh('issue', 'list', '--state', 'open', '--label', 'ready-for-agent', '--limit', '100', '--json',
    'number,title,author,labels,assignees,createdAt,body')
  const openNumbers = openBlockersIn(ready, ask)
  const issues = withOpenBlockers(ready, openNumbers)

  const step = pickStep({ now: new Date(), config, stop: existsSync(join(HOME, 'STOP')), prs, issues, me })

  if (process.argv.includes('--dry-run')) {
    const openPrIssues = new Set(prs.flatMap((p) => (p.closingIssuesReferences ?? []).map((r) => r.number)))
    console.log('Next step:', step)
    console.log('Lane:', config.lane ?? 'all')
    console.log('Queue:', orderQueue(issues, { me, openPrIssues, lane: config.lane }).map((i) => `#${i.number} ${i.title}`))
    console.log('Waiting on blockers:', issues.filter((i) => i.openBlockers > 0).map((i) => `#${i.number} blocked by ${blockersOf(i.body).filter((n) => openNumbers.has(n)).map((n) => '#' + n).join(', ')}`))
    return
  }
  console.log(JSON.stringify(step))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
