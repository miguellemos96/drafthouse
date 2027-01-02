#!/usr/bin/env node
// PreToolUse hook for Bash, PowerShell and WebFetch. Refuses commands that only the human may run,
// even if a permission rule is too broad, and commands that leave a server or other
// process running after the session ends. Tests: guard-bash.test.mjs. Claude Code passes the tool call as
// JSON on stdin; exit code 2 blocks the call and shows stderr to the agent.
//
// .claude/settings.json runs the copy on origin/main, not the one in the working tree: a session can edit
// its own clone, so an edited file must not change the rules. If that copy can't be read, every command is
// refused. A change to this file therefore takes effect once it is merged and fetched. Always name it
// refs/remotes/origin/main in full: git reads a local tag or branch called `origin/main` before the real one.
//
// This is a coarse text check, not a shell parser, and it can't see what a script does: `node x.mjs` or a
// test file can still run anything (#178, #180). The ruleset on GitHub is what keeps pushes off main.
// Add a test for each rule you rely on.
import { execFileSync } from 'node:child_process'
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

const MAIN = 'refs/remotes/origin/main'
const CLONE = process.env.CLAUDE_PROJECT_DIR ?? '.'
const RUN = { cwd: CLONE, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
const git = (...args) => execFileSync('git', args, RUN)

// A green `verifier` status lets GitHub merge the PR (.github/workflows/merge.yml), so a status may only go on
// the head of a PR in this lane that waits for a verdict, at any hour (day runs use their own config).
// Fails closed. next-step.mjs comes from origin/main too, copied outside the clone.
// FACTORY_NEXT_STEP points the tests at a stub; the agent can't set this hook's environment.
const awaitingVerdict = () => {
  let dir
  try {
    let script = process.env.FACTORY_NEXT_STEP
    if (!script) {
      dir = realpathSync(mkdtempSync(join(tmpdir(), 'guard-bash-')))
      script = join(dir, 'next-step.mjs')
      writeFileSync(script, git('show', `${MAIN}:scripts/factory/next-step.mjs`))
    }
    return JSON.parse(execFileSync(process.execPath, [script, '--verifiable'], RUN))
  } catch {
    return []
  } finally {
    if (dir) rmSync(dir, { recursive: true, force: true })
  }
}

// Which sessions pushed to a branch, one id per line, so the session that wrote a PR can't post its verdict.
// Kept in .git, which sessions may not edit and `git clean` leaves alone.
const pushersFile = (branch) => join(git('rev-parse', '--absolute-git-dir').trim(), 'factory-pushers', branch.replace(/\//g, '__'))
const pushedBy = (branch) => {
  const file = pushersFile(branch)
  return existsSync(file) ? readFileSync(file, 'utf8').split('\n').filter(Boolean) : []
}
const recordPush = (branch, session) => {
  const file = pushersFile(branch)
  mkdirSync(dirname(file), { recursive: true })
  appendFileSync(file, `${session}\n`)
}

const input = JSON.parse(readFileSync(0, 'utf8'))

// ── WebFetch ────────────────────────────────────────────────────────

// A page can ask for a secret in the URL of the next one, so only sites the factory needs. Subdomains count.
// Refused here and not only left out of the allow list, where an unattended session would wait for an answer.
// Keep in step with the WebFetch rules in .claude/settings.json.
const SITES = ['ikea.com', 'ikea.es', 'ikea.pt', 'leroymerlin.es', 'leroymerlin.pt', 'amazon.es', 'threejs.org', 'github.com',
  'raw.githubusercontent.com', 'render.com', 'developer.mozilla.org', 'nodejs.org', 'playwright.dev', 'vite.dev', 'vitest.dev']
if (input?.tool_name === 'WebFetch') {
  let host = ''
  try { host = new URL(input.tool_input?.url).hostname } catch { /* refused below */ }
  if (SITES.some((site) => host === site || host.endsWith(`.${site}`))) process.exit(0)
  console.error(`Blocked by guard-bash: WebFetch opens only ${SITES.join(', ')}. Use what WebSearch shows, or another source.`)
  process.exit(2)
}

// ── the command text ────────────────────────────────────────────────

const command = String(input?.tool_input?.command ?? '')
  // `cat > file <<'EOF'` only writes text, so its body may mention any command. Only at the very start of the
  // command, where it can't be a fake one inside quotes. What follows the closing line is still checked.
  // On the raw text, before lines are joined: the shell doesn't join them inside a quoted heredoc.
  .replace(/^cat[ \t]+>>?[ \t]*[\w./-]+[ \t]+<<[ \t]*'(\w+)'[ \t]*\n(?:[\s\S]*?\n)?\1(?=\n|$)/, '')
  // A backslash-newline disappears, even inside a word, except at the end of a comment.
  .replace(/^(.*)\\\r?$\n?/gm, (line, text) => (/(^|\s)#/.test(text) ? `${text}\n` : text))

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

// Names that git would read before, or instead of, the real origin/main. Any case: Windows doesn't tell them apart.
const SHADOW = /^(refs\/)?((heads|tags)\/)?(origin|refs|remotes|heads|tags)(\/|$)/i
/** True when the command creates a tag or branch with such a name. */
const createsShadow = (name, args) => {
  const plain = args.filter((a) => !a.startsWith('-'))
  if (name === 'tag') return !args.some((a) => /^(-l|--list|--contains|--points-at|--merged|--no-merged)/.test(a)) && plain.some((a) => SHADOW.test(a))
  if (name === 'branch') {
    if (args.some((a) => /^(-l|--list|-r|--remotes|-a|--all|--contains|--no-contains|--points-at|--merged|--no-merged|-u|--set-upstream-to)/.test(a))) return false
    return plain.slice(0, args.some((a) => /^(-[mMcC]|--move|--copy)$/.test(a)) ? 2 : 1).some((a) => SHADOW.test(a))
  }
  if (name === 'stash') return plain[0] === 'branch' && SHADOW.test(plain[1] ?? '')
  if (!/^(checkout|switch|worktree)$/.test(name)) return false
  return args.some((a, i) => {
    const attached = a.match(/^(?:-[bBcC]|--(?:create|force-create|orphan)=)(.+)$/)
    return SHADOW.test(attached ? attached[1] : /^(-[bBcC]|--create|--force-create|--orphan)$/.test(a) ? (args[i + 1] ?? '') : '')
  })
}
/** True when a fetch refspec writes anywhere but a plain local branch. */
const badFetchTarget = (arg) => {
  if (!arg.includes(':') || /^\w+:\/\//.test(arg)) return false
  const to = arg.slice(arg.indexOf(':') + 1).replace(/^refs\/heads\//, '')
  return !/^[\w./-]*$/.test(to) || /^(main|master)$/i.test(to) || SHADOW.test(to)
}

/** Why a git command is refused, or null. `words` starts after `git`. */
const gitReason = (words) => {
  let i = 0
  let elsewhere = false
  for (; words[i]?.startsWith('-'); i++) {
    if (/^(-c|--config-env)$/.test(words[i]) && !GIT_SETTINGS.test(words[++i] ?? '')) return `git -c ${words[i] ?? ''}`
    if (/^--config-env=/.test(words[i])) return 'git --config-env'
    if (/^(-C|--git-dir|--work-tree|--namespace)/.test(words[i])) elsewhere = true
    if (/^(-C|--git-dir|--work-tree|--namespace)$/.test(words[i])) i++
  }
  const name = words[i]
  if (elsewhere && name === 'push') return 'git push from another folder'
  if (!name) return null
  if (!GIT_COMMANDS.has(name)) return `git ${name}`
  const args = withoutRedirects(words.slice(i + 1))
  if (name === 'config' && !/^(--get|--get-all|--get-regexp|--list|-l|get|list)$/.test(args.find((a) => !/^--(local|global|system)$/.test(a)) ?? ''))
    return 'changing git config'
  if (name === 'remote' && !/^(-v|--verbose|show|get-url)$/.test(args[0] ?? '-v')) return 'changing git remotes'
  if (name === 'symbolic-ref' && args.filter((a) => !a.startsWith('-')).length > 1) return 'git symbolic-ref'
  if (name === 'rebase' && args.some((a) => /^(-x|--exec)/.test(a))) return 'git rebase --exec'
  // The guard itself is read from origin/main, so only a plain fetch may move that ref, and nothing may hide it.
  if (/^(fetch|pull)$/.test(name)) {
    const option = args.find((a) => /^--(stdin|refmap|upload-pack)/.test(a))
    if (option) return `git ${name} ${option}`
    if (args.some(badFetchTarget)) return `git ${name} onto anything but a plain branch`
  }
  if (createsShadow(name, args)) return `git ${name} with a name that hides origin/main`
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
  if (bad) return `git push to ${bad} (only factory/* and research/* branches)`
  if (refs.some((r) => changesWorkflows(r.split(':')[0]))) return 'git push of a change in .github/, or of a commit that is not here (a workflow runs as soon as it is pushed)'
  pushes.push(...refs.map((r) => r.split(':').at(-1).replace(/^refs\/heads\//, '')))
  return null
}

const pushes = []
/** True when `ref` changes .github/ compared with main, or that can't be told. Counts uncommitted changes too: the command may commit first. */
const changesWorkflows = (ref) => {
  try {
    const here = (...args) => execFileSync('git', args, { ...RUN, cwd: input.cwd ?? CLONE })
    const uncommitted = here('status', '--porcelain', '--no-renames', '--untracked-files=all', '--', ':(top,icase).github').replace(/^.{3}/gm, '')
    const changed = here('diff', '--name-only', '--no-renames', `${MAIN}...${ref}`) + uncommitted
    return /^"?\.github\//im.test(changed)
  } catch {
    return true
  }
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

// ── labels ──────────────────────────────────────────────────────────

// An allow-list, because labels carry the owner's decisions: approvals, `reviewed`, what is parked and what may be built.
const GH_EDIT = /\bgh(?:\.exe)?["']?\s+(?:-\S+\s+(?:[^-\s]\S*\s+)?)*(?:issue|pr)\s+(?:-\S+\s+(?:[^-\s]\S*\s+)?)*(edit|create|new)\b/
// One flag with its value, which may be a list: "bug,feature" or "bug, feature".
const LABEL_FLAG = /(?:^|\s)(--(?:(?:add|remove)-)?label|-[defw]*l)(?:[\s=]+|(?<=l)(?=\w))((?:[^\s,]+,\s*)*[^\s,]*)/g
const NEW_LABELS = new Set(['ready-for-agent', 'found-by-factory', 'needs-info', 'needs-triage', 'bug', 'feature', 'refactor', 'chore', 'docs', 'catalog', 'drawing', 'security'])
/** Why a `gh issue|pr edit|create` is refused for its labels, or null. `text` has no quotes. */
const labelReason = (text) => {
  const edits = text.match(GH_EDIT)[1] === 'edit'
  for (const [, flag, value] of text.matchAll(LABEL_FLAG)) {
    const bad = value.split(',').map((l) => l.trim()).find((l) => (edits ? flag !== '--add-label' || l !== 'needs-info' : !NEW_LABELS.has(l)))
    if (bad !== undefined) return `the label "${bad}" here (${edits ? 'the factory only adds needs-info' : `a new one may have ${[...NEW_LABELS].join(', ')}`}; the others are for the human)`
  }
  return null
}
/**
 * True when the shell would still change such a command: a variable, a substitution, braces or a wildcard could
 * spell a label or a flag that the text doesn't show. Single quotes and a backslash switch that off; double quotes don't
 * for `$` and backticks. Also true when the command isn't written plainly enough to find.
 */
const expands = (raw) => {
  const commands = [...raw.matchAll(new RegExp(`${GH_EDIT.source}(?:\\\\[\\s\\S]|'[^']*'|"(?:\\\\[\\s\\S]|[^"\\\\])*"|[^;&|\\n\\\\'"])*`, 'g'))]
  if (!commands.length) return true
  return commands.some(([text]) => {
    const left = text.replace(/\\[\s\S]|(?<!\$)'[^']*'|"((?:\\[\s\S]|[^"\\])*)"/g, (_, quoted) =>
      quoted === undefined ? '' : (quoted.replace(/\\[\s\S]/g, '').match(/[$`]/g) ?? []).join(''))
    return /[$`*?[]|\{[^}]*(,|\.\.)[^}]*\}/.test(left)
  })
}
const ENV_FILE = /(^|[/\\:=@<>])\.env(?!\.example$)(\.?[\w.*?-]*)$/i

// Folders and files in the home folder that hold sign-ins or personal files. Keep in step with the Read rules in
// .claude/settings.json, which also cover the Read tool, Grep and Glob.
const HOME_PRIVATE = new RegExp('(^|[=@<:])(~|\\$(env:)?\\{?(HOME|USERPROFILE)\\}?|(/?[a-z]:|/[a-z])/users/[^/]+)/' +
  '(\\.(ssh|aws|azure|config|copilot|docker|gnupg|kube|ms-ad)|appdata/roaming|appdata/local/(google|microsoft|packages)|' +
  'desktop|documents|downloads|onedrive|pictures|videos|\\.git-credentials|\\.netrc|\\.npmrc|\\.claude\\.json[\\w.]*|\\.claude/\\.credentials\\.json)(/|$)', 'i')

const statuses = []
for (const part of parts) {
  // The shell drops quotes and backslashes, so drop them too: `'HEAD:main'`, `g\it`.
  const words = part.replace(/^[\s(]+/, '').replace(/["'\\]/g, '').split(/\s+/)
  const start = words.findIndex((w) => !/^\w+=/.test(w) && !KEYWORDS.test(w))
  const program = words[start] ?? ''
  // git as the command itself, or run by another one (`find -exec git push`, `env git push`).
  const at = isGit(program) ? start : TEXT.test(program) ? -1 : words.findIndex((w, i) => isGit(w) && /^(push|config|tag|branch|fetch|pull|switch|checkout|worktree|-c)$/.test(words[i + 1] ?? ''))
  const refused = at === -1 ? null : gitReason(words.slice(at + 1))
  if (refused) reasons.push(refused)

  const text = words.join(' ')
  if (/\bgh\s+pr\s+merge\b/.test(text)) reasons.push('merging is done by GitHub once CI and the verifier pass')
  if (/\bgh\s+(secret|auth)\b/.test(text)) reasons.push('gh secret/auth')
  if (/\b(tests-change-approved|security-change-approved)\b/i.test(text)) reasons.push('approval labels are for the human')
  if (GH_EDIT.test(text)) {
    const label = labelReason(text)
    if (label) reasons.push(label)
    if (expands(command)) reasons.push('$, backticks, braces or wildcards in gh issue/pr edit or create (put the text in single quotes, or in a file for --body-file)')
  }
  if ([...words, ...part.replace(/["']/g, '').split(/\s+/)].some((w) => ENV_FILE.test(w)))
    reasons.push('.env files hold secrets (to mention one in a comment, write the text to a file and pass --body-file)')
  if (part.replace(/["']/g, '').replace(/\\+/g, '/').split(/\s+/).some((w) => HOME_PRIVATE.test(w)))
    reasons.push('private files in the home folder')
  // Without a method, field or input, gh api only reads.
  if (/\bgh\s+api\b/.test(text) && /\bstatuses\b/.test(text) && /\s(-\w*[XfF]|--(method|field|raw-field|input)\b)/.test(text)) statuses.push(text.match(/\/statuses\/([0-9a-f]{40})(?![^\s?])/)?.[1])
}

if (statuses.length) {
  const waiting = awaitingVerdict()
  const prs = statuses.map((sha) => waiting.find((pr) => pr.sha === sha))
  if (prs.includes(undefined)) reasons.push('statuses are posted only by the verifier, on the head commit of a PR that waits for a verdict')
  else if (prs.some((pr) => pushedBy(pr.branch).includes(input.session_id))) reasons.push('this session pushed to that PR, so another session must verify it')
}

if (reasons.length) {
  console.error(`Blocked by guard-bash: ${[...new Set(reasons)].join('; ')}. Park the issue instead of working around this.`)
  process.exit(2)
}
if (input.session_id) for (const branch of pushes) recordPush(branch, input.session_id)
