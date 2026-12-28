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
  const issue = Number(ref.match(/^factory\/(\d+)-/)?.[1])
  if (issue && gh('pr', 'view', String(pr), '--repo', repo, '--json', 'closingIssuesReferences').closingIssuesReferences.some((i) => i.number === issue)) {
    const approved = gh('issue', 'view', String(issue), '--repo', repo, '--json', 'labels').labels.some((l) => l.name === APPROVED)
    if (approved) labels.push(APPROVED)
  }

  const tip = api(`commits/${main}`).sha
  const holds = holdsFor({ files: api(`compare/${tip}...${sha}`).files, ref, labels })
  if (holds.length) return { action: 'hold', reason: holds.join('; '), pr, sha, main: tip }
  return { action: research ? 'merge' : 'test', pr, sha, main: tip }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { SHA, REPO, OWNER, MAIN } = process.env
  if (!/^[0-9a-f]{40}$/.test(SHA ?? '')) throw new Error(`not a commit sha: ${SHA}`)
  const gh = (...args) => JSON.parse(execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 }))
  console.log(JSON.stringify(checkCommit(SHA, { gh, repo: REPO, owner: OWNER, main: MAIN })))
}
