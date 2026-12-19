#!/usr/bin/env node
// PreToolUse hook for Bash and PowerShell. Refuses commands that only the human may run,
// even if a permission rule is too broad, and commands that leave a server or other
// process running after the session ends. Tests: guard-bash.test.mjs. Claude Code passes the tool call as
// JSON on stdin; exit code 2 blocks the call and shows stderr to the agent.
//
// Wire it in .claude/settings.json:
//   "hooks": { "PreToolUse": [ { "matcher": "Bash", "hooks": [
//     { "type": "command", "command": "node \"${CLAUDE_PROJECT_DIR}/.claude/hooks/guard-bash.mjs\"" } ] } ] }
//
// This is a coarse text check, not a shell parser. Pair it with branch
// protection on GitHub, and add tests (node --test) for each rule you rely on.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const PROTECTED = ['main', 'master']

// A green `verifier` status lets GitHub merge the PR (.github/workflows/merge.yml), so only the verifier
// may post one: statuses are refused unless next-step says this tick is a verify step, at any hour (day runs
// use their own config). Fails closed.
// FACTORY_NEXT_STEP points the tests at a stub; the agent can't set this hook's environment.
const currentStep = () => {
  try {
    const script = process.env.FACTORY_NEXT_STEP ?? join(process.env.CLAUDE_PROJECT_DIR ?? '.', 'scripts', 'factory', 'next-step.mjs')
    return JSON.parse(execFileSync(process.execPath, [script, '--any-hour'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })).step
  } catch {
    return null
  }
}

const input = JSON.parse(readFileSync(0, 'utf8'))
const command = String(input?.tool_input?.command ?? '')

// Long-running processes outlive the session and keep files in node_modules open,
// so the next tick's `git clean` and `npm ci` fail. `npm run e2e` starts and stops its own server.
const SERVERS = [
  [/\bvite\b(?!\s+build\b)/, 'vite dev or preview server'],
  [/\bnpm\s+(start|run\s+(dev|preview|start))\b/, 'npm dev/preview/start server'],
  [/\bnode\s+\S*server[/\\]main\.ts\b/, 'the app server'],
  [/\b(Start-Process|Start-Job|nohup|setsid|disown)\b/i, 'a detached process'],
  [/(^|[^&>])&\s*$/, 'a background job (&)'],
]
const SERVER_HINT = 'To see the app, run `npm run e2e` (or `npm run e2e:scratch` for your own checks): Playwright starts the server and stops it.'

// Split on shell operators so `a && git push origin main` is still caught.
const parts = command.split(/&&|\|\||;|\||\n|\$\(|`/).map((p) => p.trim()).filter(Boolean)

const reasons = []
if (input?.tool_input?.run_in_background === true) reasons.push(`background commands (${SERVER_HINT})`)
// Only check commands that run programs, so `grep vite` or `gh pr comment --body "…vite…"` pass.
const RUNNERS = /^(npx|npm|pnpm|yarn|node|vite|bash|sh|cmd|pwsh|powershell|start|nohup|setsid|Start-Process|Start-Job)(\.exe)?$/i
for (const part of command.split(/&&|\|\||;|\||\n/).map((p) => p.trim()).filter(Boolean)) {
  const program = part.split(/\s+/).find((w) => !/^\w+=/.test(w)) ?? ''
  for (const [pattern, what] of SERVERS) {
    if ((RUNNERS.test(program) || what.startsWith('a background')) && pattern.test(part)) reasons.push(`starting ${what} (${SERVER_HINT})`)
  }
}
for (const part of parts) {
  const words = part.split(/\s+/)
  const at = words.indexOf('git')
  if (at !== -1 && words.slice(at).includes('push')) {
    const args = words.slice(words.indexOf('push') + 1)
    if (args.some((a) => ['--all', '--mirror', '--branches', '--delete', '-d'].includes(a)))
      reasons.push('git push of all branches or deletes')
    for (const a of args) {
      const target = a.includes(':') ? a.split(':').pop() : a
      if (PROTECTED.includes(target.replace(/^refs\/heads\//, '').replace(/^\+/, '')))
        reasons.push(`git push to ${target}`)
    }
    const force = args.some((a) => a === '--force' || a === '-f' || a.startsWith('+'))
    if (force) reasons.push('force push (use --force-with-lease on a factory/* branch only)')
  }
  if (/\bgh\s+pr\s+merge\b/.test(part)) reasons.push('merging is done by GitHub once CI and the verifier pass')
  if (/\bgh\s+(secret|auth)\b/.test(part)) reasons.push('gh secret/auth')
  if (/\b(tests-change-approved|security-change-approved)\b/.test(part)) reasons.push('approval labels are for the human')
  // `reviewed` marks a factory decision the owner has been through (scripts/factory/decisions.mjs).
  if (/--(add|remove)-label[\s=]+["']?[\w,-]*\breviewed\b/.test(part)) reasons.push('the reviewed label is for the human')
}

if (parts.some((p) => /\bgh\s+api\b/.test(p) && /\bstatuses\b/.test(p)) && currentStep() !== 'verify')
  reasons.push('statuses are posted only by the verifier, in a verify step')

if (reasons.length) {
  console.error(`Blocked by guard-bash: ${[...new Set(reasons)].join('; ')}. Park the issue instead of working around this.`)
  process.exit(2)
}
