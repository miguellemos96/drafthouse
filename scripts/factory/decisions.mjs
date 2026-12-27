#!/usr/bin/env node
// Lists every factory decision the owner hasn't reviewed yet, for the review-decisions skill. Reads GitHub only.
//
// Two kinds of decision:
//   - new work: issues labelled `found-by-factory`
//   - judgment calls: the "## Decisions" section of factory and research PRs, unless it says "None"
// Anything labelled `reviewed` is done.
//
// Usage:
//   node scripts/factory/decisions.mjs         Markdown list, oldest first
//   node scripts/factory/decisions.mjs --json  the same as JSON
//   --repo owner/name                           read that repo, for runs from outside the clone
//
// Tests: node --test scripts/factory/decisions.test.mjs
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

/** The text of a PR body's "## Decisions" section, or null when it's missing, empty or "None". */
export const decisionsOf = (body) => {
  const m = /^##\s+Decisions\s*$([\s\S]*?)(?=^##\s|(?![\s\S]))/m.exec(body ?? '')
  if (!m) return null
  // Strip HTML comments until none are left; an unclosed one runs to the end. One pass could leave
  // a comment behind, e.g. "<!<!-- -->-- x -->".
  let text = m[1]
  for (let prev; prev !== text; ) {
    prev = text
    text = text.replace(/<!--[\s\S]*?(?:-->|$)/g, '')
  }
  text = text.trim()
  return !text || /^none\.?$/i.test(text) ? null : text
}

const isReviewed = (x) => x.labels.some((l) => l.name === 'reviewed')

/**
 * Unreviewed decisions from issues and PRs, oldest first. Only the owner's own PRs from this repo count, as in
 * merge.yml: anyone can open a fork PR from a branch called factory/x, and the owner's session reads this text.
 */
export const collect = ({ issues, prs, owner }) =>
  [
    ...issues.filter((i) => !isReviewed(i)).map((i) => ({ kind: 'new work', ref: `#${i.number}`, title: i.title, url: i.url, at: i.createdAt, text: i.body?.trim() ?? '' })),
    ...prs
      .filter((p) => !isReviewed(p) && p.author?.login === owner && !p.isCrossRepository && /^(factory|research)\//.test(p.headRefName))
      .flatMap((p) => {
        const text = decisionsOf(p.body)
        return text ? [{ kind: 'judgment call', ref: `#${p.number}`, title: p.title, url: p.url, at: p.mergedAt ?? p.createdAt, text }] : []
      }),
  ].sort((a, b) => a.at.localeCompare(b.at))

const at = process.argv.indexOf('--repo')
const repo = at === -1 ? [] : ['--repo', process.argv[at + 1]]
const gh = (...args) => JSON.parse(execFileSync('gh', [...args, ...repo], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }))

const main = () => {
  const issues = gh('issue', 'list', '--state', 'all', '--label', 'found-by-factory', '--limit', '500', '--json', 'number,title,url,body,labels,createdAt')
  const owner = execFileSync('gh', ['api', 'user', '--jq', '.login'], { encoding: 'utf8' }).trim()
  const prs = gh('pr', 'list', '--state', 'all', '--author', '@me', '--search', '-label:reviewed "## Decisions" in:body', '--limit', '500',
    '--json', 'number,title,url,body,labels,headRefName,createdAt,mergedAt,author,isCrossRepository')
  const list = collect({ issues, prs, owner })
  if (process.argv.includes('--json')) return console.log(JSON.stringify(list, null, 2))
  if (!list.length) return console.log('No unreviewed decisions.')
  console.log(`${list.length} unreviewed decisions, oldest first.\n`)
  for (const d of list) console.log(`## ${d.ref} (${d.kind}): ${d.title}\n${d.url} · ${d.at.slice(0, 10)}\n\n${d.text}\n`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
