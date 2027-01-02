#!/usr/bin/env node
// Decides what merge.yml does with a commit: nothing, hold its PR for the owner, test it with main, or merge it.
// No AI, no writes to GitHub. merge.yml runs the copy on main, never the PR's, once when the checks finish and
// again right before it merges, because a PR's base, head and labels can change in between.
//
//   - Only an open PR that the owner's account opened from a factory/* or research/* branch of this repo, that is
//     based on main and whose head is this very commit.
//   - `check` must be green. A factory PR also needs a green `verifier` status posted by the owner's account:
//     a workflow on any pushed branch can post one as github-actions.
//   - The hold rules (holds.mjs) read the comparison of main with this commit, both by hash. The PR's own file list
//     follows its current head and base, so moving either one could hide a file.
//   - `tests-change-approved` on an issue covers the text the owner saw. If the issue or a `Parked:` comment changed
//     after the label was added, it no longer counts, until the owner removes the label and adds it again.
//
// Usage: SHA=<commit> REPO=<owner/name> OWNER=<login> MAIN=<branch> node scripts/factory/merge-check.mjs
// Prints one JSON line: {"action":"none|hold|test|merge","reason":...,"pr":...,"sha":...,"main":<commit>}.
// Any failed GitHub call ends it with an error, so nothing merges on missing data.
//
// Tests: node --test scripts/factory/merge-check.test.mjs
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { holdsFor } from './holds.mjs'

const APPROVED = 'tests-change-approved'
const none = (reason) => ({ action: 'none', reason })

const APPROVAL_QUERY = `query($owner: String!, $name: String!, $number: Int!) {
  repository(owner: $owner, name: $name) { issue(number: $number) {
    lastEditedAt
    comments(last: 100) { nodes { author { login } body createdAt lastEditedAt } }
    timelineItems(itemTypes: LABELED_EVENT, last: 100) { nodes { ... on LabeledEvent { createdAt label { name } } } }
  } } }`

/** True when nothing that the approval covers changed after the owner last added the label. Times are ISO strings. */
const approvalHolds = (issue, { gh, repo, owner }) => {
  const [repoOwner, name] = repo.split('/')
  const { lastEditedAt, comments, timelineItems } = gh('api', 'graphql', '-f', `owner=${repoOwner}`, '-f', `name=${name}`, '-F', `number=${issue}`,
    '-f', `query=${APPROVAL_QUERY}`).data.repository.issue
  const approvedAt = timelineItems.nodes.filter((e) => e.label?.name === APPROVED).map((e) => e.createdAt).sort().at(-1)
  const parked = comments.nodes.filter((c) => c.author?.login === owner && c.body.includes('Parked:')).map((c) => c.lastEditedAt ?? c.createdAt)
  return approvedAt !== undefined && [lastEditedAt, ...parked].every((t) => !t || t <= approvedAt)
}

/** `gh(...args)` returns the parsed JSON answer of a gh command. */
export const checkCommit = (sha, { gh, repo, owner, main }) => {
  const api = (path) => gh('api', `repos/${repo}/${path}`)

  const check = api(`commits/${sha}/check-runs`).check_runs.find((c) => c.name === 'check')?.conclusion
  if (check !== 'success') return none(`check is ${check ?? 'missing or still running'}`)

  const pull = api(`commits/${sha}/pulls`).find((p) => p.state === 'open' && p.head.sha === sha && p.base.ref === main &&
    p.head.repo?.full_name === repo && p.user.login === owner && /^(factory|research)\//.test(p.head.ref))
  if (!pull) return none(`no open factory or research PR into ${main} with its head at ${sha}`)
  const { number: pr, head: { ref } } = pull
  const research = ref.startsWith('research/')

  // The combined `/status` answer leaves out who posted each status; this list has it, newest first.
  const verifier = research || api(`commits/${sha}/statuses?per_page=100`).find((s) => s.context === 'verifier' && s.creator?.login === owner)?.state
  if (!research && verifier !== 'success') return none(`verifier is ${verifier ?? 'missing'}`)

  // The owner's approval on an issue counts for its PR: the issue named in the branch, if the PR also closes it.
  const labels = pull.labels.map((l) => l.name)
  let stale = ''
  const issue = Number(ref.match(/^factory\/(\d+)-/)?.[1])
  if (issue && gh('pr', 'view', String(pr), '--repo', repo, '--json', 'closingIssuesReferences').closingIssuesReferences.some((i) => i.number === issue)) {
    const approved = gh('issue', 'view', String(issue), '--repo', repo, '--json', 'labels').labels.some((l) => l.name === APPROVED)
    if (approved && approvalHolds(issue, { gh, repo, owner })) labels.push(APPROVED)
    else if (approved) stale = ` (the issue or a Parked: comment changed after ${APPROVED} was added to #${issue}: to approve it as it is now, remove the label and add it again)`
  }

  const tip = api(`commits/${main}`).sha
  const holds = holdsFor({ files: api(`compare/${tip}...${sha}`).files, ref, labels })
  if (holds.length) return { action: 'hold', reason: holds.join('; ') + stale, pr, sha, main: tip }
  return { action: research ? 'merge' : 'test', pr, sha, main: tip }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { SHA, REPO, OWNER, MAIN } = process.env
  if (!/^[0-9a-f]{40}$/.test(SHA ?? '')) throw new Error(`not a commit sha: ${SHA}`)
  const gh = (...args) => JSON.parse(execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 }))
  console.log(JSON.stringify(checkCommit(SHA, { gh, repo: REPO, owner: OWNER, main: MAIN })))
}
