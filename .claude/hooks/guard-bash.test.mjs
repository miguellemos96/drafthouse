// Tests for guard-bash.mjs: run with `npm run test:factory`.
import { execFileSync, spawnSync } from 'node:child_process'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

const HOOK = fileURLToPath(new URL('./guard-bash.mjs', import.meta.url))
const run = (command, extra = {}, env = {}) =>
  spawnSync(process.execPath, [HOOK], { input: JSON.stringify({ tool_input: { command, ...extra } }), encoding: 'utf8', env: { ...process.env, ...env } })
const blocked = (command, extra, env) => assert.equal(run(command, extra, env).status, 2, `should block: ${command}`)
const allowed = (command, extra, env) => assert.equal(run(command, extra, env).status, 0, `should allow: ${command}`)

// Stand-ins for next-step.mjs, so the status rule is tested without GitHub.
const STUBS = mkdtempSync(join(tmpdir(), 'guard-'))
const stub = (body) => {
  const path = join(STUBS, `${Math.random().toString(36).slice(2)}.mjs`)
  writeFileSync(path, body)
  return { FACTORY_NEXT_STEP: path }
}

test('pushes to main, force pushes and merges are blocked', () => {
  blocked('git push origin main')
  blocked('git push origin HEAD:refs/heads/main')
  blocked('git push --force origin factory/1-x')
  blocked('gh pr merge 3')
  allowed('git push origin HEAD:factory/1-x')
  allowed('git push --force-with-lease origin HEAD:factory/1-x')
})

test('background commands are blocked', () => {
  blocked('npm test', { run_in_background: true })
  blocked('npx vite preview --port 4178 --strictPort', { run_in_background: true })
  allowed('npm test', { run_in_background: false })
})

test('servers that outlive the session are blocked', () => {
  blocked('npx vite preview --port 4178 --strictPort')
  blocked('npx vite')
  blocked('vite dev')
  blocked('npm run dev')
  blocked('npm run preview')
  blocked('npm start')
  blocked('PORT=8787 node server/main.ts')
  blocked('npm run build && npx vite preview')
  blocked('Start-Process node -ArgumentList server/main.ts')
  blocked('nohup npm test')
  blocked('npm test &')
})

test('builds, tests, e2e runs and text that mentions vite are allowed', () => {
  allowed('npx vite build')
  allowed('npm run build')
  allowed('npx vitest run server')
  allowed('npm run e2e')
  allowed('npm run e2e:scratch')
  allowed('npx playwright test')
  allowed('grep -rn vite package.json')
  allowed('gh pr comment 3 --body "ran npx vite preview by hand"')
  allowed('npm test 2>&1')
})

test('only a verify step may post a status, because a green verifier status merges the PR', () => {
  const post = 'gh api -X POST repos/o/r/statuses/abc123 -f context=verifier -f state=success -f description="PASS"'
  allowed(post, {}, stub('console.log(JSON.stringify({ step: "verify", pr: "u" }))'))
  blocked(post, {}, stub('console.log(JSON.stringify({ step: "work", issue: 3 }))'))
  blocked(post, {}, stub('console.log(JSON.stringify({ step: "fix", pr: "u" }))'))
  blocked(post, {}, stub('process.exit(1)'))
  blocked(`npm test && ${post}`, {}, stub('console.log(JSON.stringify({ step: "idle" }))'))
  allowed('gh api user --jq .login', {}, stub('process.exit(1)'))
})

test('the reviewed label is the owner\'s: the factory can neither add nor remove it', () => {
  blocked('gh issue edit 12 --add-label reviewed')
  blocked('gh pr edit 12 --add-label "found-by-factory,reviewed"')
  blocked('gh issue edit 12 --remove-label=reviewed')
  allowed('gh issue edit 12 --add-label needs-info')
  allowed('gh issue create --label found-by-factory --title "x" --body-file .factory-tmp/b.md')
})

test('a push needs an explicit factory/* or research/* destination, however it is written', () => {
  // Quotes, short refs, globs, HEAD, config and aliases all reached main past the old text match (#170).
  blocked("git push origin 'HEAD:main'")
  blocked('git push origin "main"')
  blocked('git push origin heads/main')
  blocked('git push origin HEAD:heads/main')
  blocked('git push origin refs/heads/*:refs/heads/*')
  blocked('git push origin HEAD')
  blocked('git push origin')
  blocked('git push')
  blocked('git push origin factory/1-x main')
  blocked('git push origin HEAD:$BRANCH')
  blocked('git push origin factory/1-x 2>&1 main')
  blocked('git push origin factory/1-x 2> /dev/null main')
  blocked('git push origin factory/1-x${IFS}main')
  blocked('git push "--force" origin factory/1-x')
  blocked('git push origin +HEAD:factory/1-x')
  blocked('git push origin :factory/1-x')
  blocked('git push --tags origin factory/1-x')
  blocked('git push https://example.com/x.git HEAD:factory/1-x')
  blocked('g\\it push origin main')
  blocked('git -C . push origin main')
  blocked('git \\\n push origin main')
  blocked('(git push origin main)')
  blocked('if true; then git push origin main; fi')
  blocked('echo ok & git push origin main')
  blocked('find . -maxdepth 0 -exec git push origin main ;')
  allowed('git push origin factory/x')
  allowed('git push -q origin HEAD:refs/heads/research/catalog-20261226-1400 2>&1')
  allowed('git push origin HEAD:factory/1-x 2> /dev/null')
  allowed('git push origin 1a2b3c4:refs/heads/factory/1-x')
  allowed('git stash push src/main.ts -q')
  allowed('git commit -m "Push the sofa to the wall"')
  allowed('grep -rn git push docs')
})

test('git config, aliases and unknown git subcommands are blocked', () => {
  blocked('git -c alias.p=push p origin main')
  blocked('git config alias.p push')
  blocked('git config remote.origin.push HEAD:refs/heads/main')
  blocked('git p origin main')
  blocked('git remote set-url origin https://example.com/x.git')
  blocked('git update-ref refs/remotes/origin/main HEAD')
  blocked('git fetch . HEAD:refs/remotes/origin/main')
  blocked('git rebase --exec "git push origin main" HEAD~1')
  allowed('git config --get user.name')
  allowed('git -c core.editor=true rebase --continue')
  allowed('git remote -v')
  allowed('git fetch origin --prune')
  allowed('git fetch origin pull/3/head:pr-3')
  allowed('git --version')
})

test('.env files are blocked for every command, not only the Read tool', () => {
  blocked('cat .env')
  blocked('head .env.local')
  blocked('grep x .env')
  blocked('cat "./.env"')
  blocked('cat .env*')
  blocked('grep x < .env')
  blocked('git add -f server/.env.production')
  blocked('gh issue comment 3 --body-file=.env')
  allowed('cat .env.example')
  allowed('grep -rn process.env server')
  allowed('grep -rn import.meta.env src')
})

test('a note written with cat and a quoted heredoc may mention blocked commands; what follows it may not run them', () => {
  const note = "cat > .factory-tmp/park.md <<'EOF'\nDon't run `git push` or read .env\ngit push origin main\nEOF"
  allowed(note)
  blocked(`${note}\ngit push origin main`)
  blocked("bash <<'EOF'\ngit push origin main\nEOF")
  blocked("cat > a.md <<EOF\n$(git push origin main)\nEOF")
})

test('the reviewed label is refused when an issue or PR is created too, in any case', () => {
  blocked('gh issue create --label found-by-factory,reviewed --title x --body-file .factory-tmp/b.md')
  blocked('gh pr create --label reviewed --title x')
  blocked('gh pr create --label "Reviewed" --title x')
  blocked('gh pr create -l reviewed --title x')
  blocked('gh issue edit 12 --add-label "found-by-factory, reviewed"')
  blocked('gh issue create --label Tests-Change-Approved --title x')
  allowed('gh issue create --label bug --title "The reviewed list is empty"')
  allowed('gh issue list --label reviewed')
})

// ── the copy on origin/main decides, not the session's editable one (#177, #179) ──

const ROOT = fileURLToPath(new URL('../../', import.meta.url))
const settings = JSON.parse(readFileSync(join(ROOT, '.claude/settings.json'), 'utf8'))
// Claude Code runs hooks with Git Bash on Windows; a bare `bash` there can be WSL's.
const BASH = process.platform === 'win32'
  ? join(execFileSync('git', ['--exec-path'], { encoding: 'utf8' }).trim(), '../../../bin/bash.exe')
  : 'bash'

/** A clone whose origin/main holds this hook and `nextStep`. */
const cloneWith = (nextStep) => {
  const dir = mkdtempSync(join(tmpdir(), 'guard-clone-'))
  const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@localhost', ...args], { cwd: dir, stdio: 'pipe' })
  const put = (path, body) => { mkdirSync(dirname(join(dir, path)), { recursive: true }); writeFileSync(join(dir, path), body) }
  git('init', '-q')
  mkdirSync(join(dir, '.claude/hooks'), { recursive: true })
  copyFileSync(HOOK, join(dir, '.claude/hooks/guard-bash.mjs'))
  put('scripts/factory/next-step.mjs', nextStep)
  git('add', '-A')
  git('commit', '-qm', 'x')
  git('update-ref', 'refs/remotes/origin/main', 'HEAD')
  return { dir, git, put }
}
/** Runs the hook the way settings.json wires it. */
const runWired = (dir, command) => {
  const env = { ...process.env, CLAUDE_PROJECT_DIR: dir }
  delete env.FACTORY_NEXT_STEP
  return spawnSync(BASH, ['-c', settings.hooks.PreToolUse[0].hooks[0].command],
    { input: JSON.stringify({ tool_input: { command } }), encoding: 'utf8', env }).status
}

const STATUS = 'gh api -X POST repos/o/r/statuses/abc123 -f context=verifier -f state=success'

test('an edited hook in the working tree does not switch the guard off', () => {
  const { dir, git, put } = cloneWith('console.log(JSON.stringify({ step: "work" }))')
  assert.equal(runWired(dir, 'npm test'), 0)
  assert.equal(runWired(dir, 'git push origin main'), 2)
  put('.claude/hooks/guard-bash.mjs', 'process.exit(0)')
  assert.equal(runWired(dir, 'git push origin main'), 2)
  git('commit', '-qam', 'edited hook, committed on a branch')
  assert.equal(runWired(dir, 'git push origin main'), 2)
})

test('the guard blocks everything when it cannot be read from origin/main', () => {
  const { dir, git } = cloneWith('')
  git('update-ref', '-d', 'refs/remotes/origin/main')
  assert.equal(runWired(dir, 'npm test'), 2)
})

test('an edited next-step.mjs in the working tree does not open the statuses gate', () => {
  const { dir, put } = cloneWith('console.log(JSON.stringify({ step: "work" }))')
  put('scripts/factory/next-step.mjs', 'console.log(JSON.stringify({ step: "verify" }))')
  assert.equal(runWired(dir, STATUS), 2)
})

test('the next-step.mjs on origin/main does open it, run from the clone so it knows its lane', () => {
  const { dir } = cloneWith(`import { fileURLToPath } from 'node:url'
import { basename } from 'node:path'
if (process.argv[1] === fileURLToPath(import.meta.url) && process.argv.includes('--any-hour'))
  console.log(JSON.stringify({ step: basename(process.cwd()).startsWith('guard-clone-') ? 'verify' : 'work' }))`)
  assert.equal(runWired(dir, STATUS), 0)
})

test('a guard that crashes or times out blocks the command', () => {
  assert.equal(settings.hooks.PreToolUse[0].hooks[0].onFailure, 'block')
})

test('sessions may not edit the files that guard them', () => {
  for (const path of ['.claude', 'scripts/factory', '.git']) assert.ok(settings.permissions.deny.includes(`Edit(/${path}/**)`), path)
})
