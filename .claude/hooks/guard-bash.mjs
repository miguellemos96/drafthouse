#!/usr/bin/env node
// PreToolUse hook for Bash and PowerShell. Refuses commands that only the human may run,
// even if a permission rule is too broad, and commands that leave a server or other
// process running after the session ends. Tests: guard-bash.test.mjs. Claude Code passes the tool call as
// JSON on stdin; exit code 2 blocks the call and shows stderr to the agent.
//
// .claude/settings.json runs the copy on origin/main, not the one in the working tree: a session can edit
// its own clone, so an edited file must not change the rules. If that copy can't be read, every command is
// refused. A change to this file therefore takes effect once it is merged and fetched.
//
// This is a coarse text check, not a shell parser, and it can't see what a script does: `node x.mjs` or a
// test file can still run anything (#178, #180). The ruleset on GitHub is what keeps pushes off main.
// Add a test for each rule you rely on.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

// A green `verifier` status lets GitHub merge the PR (.github/workflows/merge.yml), so only the verifier
// may post one: statuses are refused unless next-step says this tick is a verify step, at any hour (day runs
// use their own config). Fails closed. next-step.mjs comes from origin/main too, copied outside the clone.
// FACTORY_NEXT_STEP points the tests at a stub; the agent can't set this hook's environment.
const currentStep = () => {
  const run = { cwd: process.env.CLAUDE_PROJECT_DIR ?? '.', encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
  let dir
  try {
    let script = process.env.FACTORY_NEXT_STEP
    if (!script) {
      dir = realpathSync(mkdtempSync(join(tmpdir(), 'guard-bash-')))
      script = join(dir, 'next-step.mjs')
      writeFileSync(script, execFileSync('git', ['show', 'origin/main:scripts/factory/next-step.mjs'], run))
    }
    return JSON.parse(execFileSync(process.execPath, [script, '--any-hour'], run)).step
  } catch {
    return null
  } finally {
    if (dir) rmSync(dir, { recursive: true, force: true })
  }
}

const input = JSON.parse(readFileSync(0, 'utf8'))
const command = String(input?.tool_input?.command ?? '')
  .replace(/\\\r?\n/g, ' ')
  // `cat > file <<'EOF'` only writes text, so its body may mention any command. Only at the very start of the
  // command, where it can't be a fake one inside quotes. What follows the closing line is still checked.
  .replace(/^cat\s+>>?\s*[\w./-]+\s+<<\s*'(\w+)'[ \t]*\n(?:[\s\S]*?\n)?\1(?=\n|$)/, '')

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
const parts = command.split(/&&|\|\||;|\||\n|\$\(|`|(?<![<>&])&(?!>)/).map((p) => p.trim()).filter(Boolean)

// ── git ─────────────────────────────────────────────────────────────

// Allow-lists, because git has too many ways to say the same thing: aliases, short refs, globs, configured refspecs.
const GIT_COMMANDS = new Set(('add am apply archive blame branch cat-file check-ignore checkout cherry-pick clean commit config describe ' +
  'diff diff-tree fetch for-each-ref grep hash-object help log ls-files ls-remote ls-tree merge merge-base merge-file merge-tree mv ' +
  'name-rev pull push range-diff rebase reflog remote reset restore rev-list rev-parse revert rm shortlog show show-ref stash status ' +
  'switch symbolic-ref tag version worktree').split(' '))
const GIT_SETTINGS = /^(core\.(editor=true|autocrlf=|quotepath=)|user\.|color\.|advice\.)/i
const PUSH_OPTIONS = /^(-q|--quiet|-v|--verbose|-u|--set-upstream|--porcelain|--progress|--force-with-lease(=.*)?)$/
const PUSH_TARGET = /^(factory|research)\/[\w./-]+$/

const isGit = (word) => /(^|\W)git$|git\.exe$/i.test(word)
const isRedirect = (word) => /^[\d&]?[<>]/.test(word)
/** The words without redirects: `2>&1`, `>out.txt`, and `> out.txt` with its file. */
const withoutRedirects = (words) => words.filter((w, i) => w && !isRedirect(w) && !/^[\d&]?[<>]+$/.test(words[i - 1] ?? ''))

/** Why a git command is refused, or null. `words` starts after `git`. */
const gitReason = (words) => {
  let i = 0
  for (; words[i]?.startsWith('-'); i++) {
    if (/^(-c|--config-env)$/.test(words[i]) && !GIT_SETTINGS.test(words[++i] ?? '')) return `git -c ${words[i] ?? ''}`
    if (/^--config-env=/.test(words[i])) return 'git --config-env'
    if (/^(-C|--git-dir|--work-tree|--namespace)$/.test(words[i])) i++
  }
  const name = words[i]
  if (!name) return null
  if (!GIT_COMMANDS.has(name)) return `git ${name}`
  const args = withoutRedirects(words.slice(i + 1))
  if (name === 'config' && !/^(--get|--get-all|--get-regexp|--list|-l|get|list)$/.test(args.find((a) => !/^--(local|global|system)$/.test(a)) ?? ''))
    return 'changing git config'
  if (name === 'remote' && !/^(-v|--verbose|show|get-url)$/.test(args[0] ?? '-v')) return 'changing git remotes'
  if (name === 'symbolic-ref' && args.filter((a) => !a.startsWith('-')).length > 1) return 'git symbolic-ref'
  if (name === 'rebase' && args.some((a) => /^(-x|--exec)/.test(a))) return 'git rebase --exec'
  // The guard itself is read from origin/main, so only a plain fetch may move that ref.
  if (/^(fetch|pull)$/.test(name) && args.some((a) => /:(.*\/)?(main|master|\*)$/.test(a))) return `git ${name} onto main`
  if (name === 'push') return pushReason(args)
  return null
}

/** Why a push is refused, or null: every destination must be spelled out, on a factory/* or research/* branch. */
const pushReason = (args) => {
  const force = args.some((a) => a.startsWith('+') || a === '--force' || /^-\w*f/.test(a))
  if (force) return 'force push (use --force-with-lease on a factory/* branch only)'
  const option = args.find((a) => a.startsWith('-') && !PUSH_OPTIONS.test(a))
  if (option) return `git push ${option}`
  const [remote, ...refs] = args.filter((a) => !a.startsWith('-'))
  if (remote !== 'origin') return `git push to ${remote ?? 'an unnamed remote'}`
  if (!refs.length) return 'git push without a named branch (use `git push origin HEAD:refs/heads/factory/<branch>`)'
  const bad = refs.find((r) => {
    const [from, to = from, ...more] = r.split(':')
    return !from || more.length > 0 || !PUSH_TARGET.test(to.replace(/^refs\/heads\//, ''))
  })
  return bad ? `git push to ${bad} (only factory/* and research/* branches)` : null
}

// Programs that only read or carry text: a later word `git` in them is an argument, not a command.
const TEXT = /^(gh|grep|rg|echo|printf|cat|head|tail|ls|sed|awk|git)(\.exe)?$/i
const KEYWORDS = /^(if|then|else|elif|do|while|until|time|!|\{)$/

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
// A label flag's value, also as a list: "bug,reviewed" or "bug, reviewed". GitHub ignores case in label names.
const REVIEWED = /(^|\s)(--((add|remove)-)?label|-l)[\s=]*([\w-]+,\s*)*reviewed\b/i
const ENV_FILE = /(^|[/\\:=@<>])\.env(?!\.example$)(\.?[\w.*?-]*)$/i

let postsStatus = false
for (const part of parts) {
  // The shell drops quotes and backslashes, so drop them too: `'HEAD:main'`, `g\it`.
  const words = part.replace(/^[\s(]+/, '').replace(/["'\\]/g, '').split(/\s+/)
  const start = words.findIndex((w) => !/^\w+=/.test(w) && !KEYWORDS.test(w))
  const program = words[start] ?? ''
  // git as the command itself, or run by another one (`find -exec git push`, `env git push`).
  const at = isGit(program) ? start : TEXT.test(program) ? -1 : words.findIndex((w, i) => isGit(w) && /^(push|config|-c)$/.test(words[i + 1] ?? ''))
  const refused = at === -1 ? null : gitReason(words.slice(at + 1))
  if (refused) reasons.push(refused)

  const text = words.join(' ')
  if (/\bgh\s+pr\s+merge\b/.test(text)) reasons.push('merging is done by GitHub once CI and the verifier pass')
  if (/\bgh\s+(secret|auth)\b/.test(text)) reasons.push('gh secret/auth')
  if (/\b(tests-change-approved|security-change-approved)\b/i.test(text)) reasons.push('approval labels are for the human')
  // `reviewed` marks a factory decision the owner has been through (scripts/factory/decisions.mjs).
  if (REVIEWED.test(text) && !/\bgh\s+(issue|pr)\s+list\b/.test(text)) reasons.push('the reviewed label is for the human')
  if ([...words, ...part.replace(/["']/g, '').split(/\s+/)].some((w) => ENV_FILE.test(w)))
    reasons.push('.env files hold secrets (to mention one in a comment, write the text to a file and pass --body-file)')
  if (/\bgh\s+api\b/.test(text) && /\bstatuses\b/.test(text)) postsStatus = true
}

if (postsStatus && currentStep() !== 'verify') reasons.push('statuses are posted only by the verifier, in a verify step')

if (reasons.length) {
  console.error(`Blocked by guard-bash: ${[...new Set(reasons)].join('; ')}. Park the issue instead of working around this.`)
  process.exit(2)
}
