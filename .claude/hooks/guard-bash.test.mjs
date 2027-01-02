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
  spawnSync(process.execPath, [HOOK], { input: JSON.stringify({ tool_input: { command, ...extra } }), encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: clone().dir, ...env } })
const blocked = (command, extra, env) => assert.equal(run(command, extra, env).status, 2, `should block: ${command}`)
const allowed = (command, extra, env) => assert.equal(run(command, extra, env).status, 0, `should allow: ${command}`)

// Stand-ins for next-step.mjs, so the status rule is tested without GitHub.
const STUBS = mkdtempSync(join(tmpdir(), 'guard-'))
const stub = (body) => {
  const path = join(STUBS, `${Math.random().toString(36).slice(2)}.mjs`)
  writeFileSync(path, body)
  return { FACTORY_NEXT_STEP: path }
}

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
let shared
/** One clone for the tests that only need some repository. Its branch factory/1-x sits on main. */
const clone = () => {
  if (!shared) { shared = cloneWith(''); shared.git('branch', 'factory/1-x'); shared.git('branch', 'factory/x') }
  return shared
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

const SHA = 'a'.repeat(40)
const OTHER = 'b'.repeat(40)
const post = (sha) => `gh api -X POST repos/o/r/statuses/${sha} -f context=verifier -f state=success -f description="PASS"`
const awaiting = (...prs) => `if (process.argv.includes('--verifiable')) console.log(${JSON.stringify(JSON.stringify(prs))})`

test('a status may only go on a PR waiting for a verdict, because a green verifier status merges it (#343)', () => {
  const env = stub(awaiting({ sha: SHA, branch: 'factory/1-x' }))
  allowed(post(SHA), {}, env)
  blocked(post(OTHER), {}, env)
  blocked(post('$SHA'), {}, env)
  blocked(`${post(SHA)} && ${post(OTHER)}`, {}, env)
  blocked(post(SHA), {}, stub(awaiting()))
  blocked(post(SHA), {}, stub('process.exit(1)'))
  blocked(`npm test && ${post(SHA)}`, {}, stub(awaiting()))
  allowed('gh api user --jq .login', {}, stub('process.exit(1)'))
  // gh api posts as soon as it has a field, so only a call without any reads.
  for (const flags of ['-f state=success', '-fstate=success', '-iXPOST', '--method POST', '--input x.json', '-F state=success', '--raw-field state=success'])
    blocked(`gh api repos/o/r/statuses/${OTHER} ${flags}`, {}, env)
  allowed(`gh api repos/o/r/commits/${OTHER}/statuses --jq '.[].state'`, {}, env)
})

test('the session that pushed a PR may not post its verdict (#343)', () => {
  const { dir } = cloneWith('')
  const push = (session_id, command) => spawnSync(process.execPath, [HOOK], { input: JSON.stringify({ session_id, tool_input: { command } }), encoding: 'utf8',
    env: { ...process.env, CLAUDE_PROJECT_DIR: dir, ...stub(awaiting({ sha: SHA, branch: 'factory/1-x' }, { sha: OTHER, branch: 'factory/2-y' })) } }).status
  assert.equal(push('writer', 'git push origin HEAD:refs/heads/factory/1-x'), 0)
  assert.equal(push('writer', post(SHA)), 2)
  assert.equal(push('writer', post(OTHER)), 0)
  assert.equal(push('verifier', post(SHA)), 0)
  assert.equal(push('fixer', 'git push origin HEAD:factory/1-x'), 0)
  assert.equal(push('fixer', post(SHA)), 2)
  assert.equal(push('writer', post(SHA)), 2)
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
  blocked('git -C ../other push origin HEAD:factory/1-x')
  blocked('git \\\n push origin main')
  blocked('(git push origin main)')
  blocked('if true; then git push origin main; fi')
  blocked('echo ok & git push origin main')
  blocked('find . -maxdepth 0 -exec git push origin main ;')
  allowed('git push origin factory/x')
  allowed('git push -q origin HEAD:refs/heads/research/catalog-20261226-1400 2>&1')
  allowed('git push origin HEAD:factory/1-x 2> /dev/null')
  allowed(`git push origin ${clone().git('rev-parse', 'HEAD').toString().trim()}:refs/heads/factory/1-x`)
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

/** Runs the hook the way settings.json wires it. */
const runWired = (dir, command) => {
  const env = { ...process.env, CLAUDE_PROJECT_DIR: dir }
  delete env.FACTORY_NEXT_STEP
  return spawnSync(BASH, ['-c', settings.hooks.PreToolUse[0].hooks[0].command],
    { input: JSON.stringify({ tool_input: { command } }), encoding: 'utf8', env }).status
}

const VERIFIABLE = awaiting({ sha: SHA, branch: 'factory/1-x' })

test('an edited hook in the working tree does not switch the guard off', () => {
  const { dir, git, put } = cloneWith(awaiting())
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
  const { dir, put } = cloneWith(awaiting())
  put('scripts/factory/next-step.mjs', VERIFIABLE)
  assert.equal(runWired(dir, post(SHA)), 2)
})

test('the next-step.mjs on origin/main does open it, run from the clone so it knows its lane', () => {
  const { dir } = cloneWith(`import { fileURLToPath } from 'node:url'
import { basename } from 'node:path'
if (process.argv[1] === fileURLToPath(import.meta.url) && process.argv.includes('--verifiable'))
  console.log(JSON.stringify(basename(process.cwd()).startsWith('guard-clone-') ? [{ sha: '${SHA}', branch: 'factory/1-x' }] : []))`)
  assert.equal(runWired(dir, post(SHA)), 0)
})

test('the guard fits on a Windows command line (32,767 characters), where settings.json passes it to node', () => {
  // Past that every command would be refused. Quotes and backslashes are escaped, so they count double.
  const text = readFileSync(HOOK, 'utf8')
  assert.ok(text.length + (text.match(/["\\]/g) ?? []).length < 30_000)
})

test('a guard that crashes or times out blocks the command', () => {
  assert.equal(settings.hooks.PreToolUse[0].hooks[0].onFailure, 'block')
})

test('sessions may not edit the files that guard them', () => {
  for (const path of ['.claude', 'scripts/factory', '.git']) assert.ok(settings.permissions.deny.includes(`Edit(/${path}/**)`), path)
})

test('a local tag or branch named origin/main does not replace the guard or next-step.mjs (#334)', () => {
  const { dir, git, put } = cloneWith(awaiting())
  put('.claude/hooks/guard-bash.mjs', 'process.exit(0)')
  put('scripts/factory/next-step.mjs', VERIFIABLE)
  git('commit', '-qam', 'edited')
  git('branch', 'origin/main')
  git('tag', 'origin/main')
  assert.equal(runWired(dir, 'git push origin main'), 2)
  assert.equal(runWired(dir, post(SHA)), 2)
})

test('git commands that could shadow or move origin/main are blocked (#334)', () => {
  blocked('git tag origin/main HEAD')
  blocked('env git tag origin/main HEAD')
  blocked('git tag -a -m x Origin/main')
  blocked('git tag -f refs/remotes/origin/main')
  blocked('git branch origin/main HEAD')
  blocked('git branch -f origin/main HEAD')
  blocked('git branch -m factory/1-x origin/main')
  blocked('git switch -c origin/main')
  blocked('git checkout -B origin/main HEAD')
  blocked('git checkout -borigin/main')
  blocked('git switch --create=origin/main')
  blocked('git worktree add -b origin/main .factory-tmp/w')
  blocked('git stash branch origin/main')
  blocked('git fetch origin --stdin')
  blocked('git fetch --upload-pack=./x origin')
  blocked('git fetch --refmap= origin a:b')
  blocked('git fetch . refs/heads/ma*:refs/remotes/origin/ma*')
  blocked('git fetch . HEAD:refs/tags/origin/main')
  blocked('git fetch . HEAD:origin/main')
  blocked('git pull . HEAD:refs/heads/origin/main')
  allowed('git switch -c factory/9-x origin/main')
  allowed('git switch --detach origin/main')
  allowed('git branch factory/9-x origin/main')
  allowed('git branch -r --contains origin/main')
  allowed('git branch -a --contains 4a41d1')
  allowed('git tag --list')
  allowed('git worktree add --detach .factory-tmp/v18 82ab2f6')
  allowed('git fetch origin pull/3/head:pr-3')
})

test('text after the real end of a heredoc is checked (#335)', () => {
  // The shell doesn't join backslash-newlines in a quoted heredoc, so the first EOF ends it.
  blocked("cat > a.md <<'EOF'\nx\\\nEOF\ngit push origin main\nEOF")
  blocked(`cat > a.md <<'EOF'\nx\\\nEOF\n${post(SHA)}\nEOF`, {}, stub(awaiting()))
  // A backslash-newline inside a word joins it, and one at the end of a comment does nothing.
  blocked('git pu\\\nsh origin main')
  blocked('# note \\\ngit tag origin/main HEAD')
  allowed('gh pr create --title "fix #12" \\\n  --body-file .factory-tmp/b.md')
  allowed('git push \\\n  origin HEAD:factory/1-x')
})

test('a push that changes .github/ is blocked, because a workflow runs as soon as it is pushed (#338)', () => {
  const { dir, git, put } = cloneWith('')
  const env = { CLAUDE_PROJECT_DIR: dir }
  allowed('git push origin HEAD:factory/1-x', {}, env)
  put('.github/workflows/x.yml', 'on: push')
  blocked('git add -A && git commit -qm x && git push origin HEAD:factory/1-x', {}, env)
  git('add', '-A')
  git('commit', '-qm', 'x')
  blocked('git push origin HEAD:factory/1-x', {}, env)
  git('branch', 'factory/2-y')
  git('switch', '-q', '--detach', 'refs/remotes/origin/main')
  allowed('git push origin HEAD:factory/1-x', {}, env)
  blocked('git push origin factory/2-y', {}, env)
  blocked('git push origin no-such-commit:factory/2-y', {}, env)
})

test('a branch that merged a newer main with workflow changes can still be pushed', () => {
  const { dir, git, put } = cloneWith('')
  git('switch', '-q', '-c', 'factory/1-x')
  put('src/a.ts', '1'); git('add', '-A'); git('commit', '-qm', 'work')
  git('switch', '-q', '--detach', 'refs/remotes/origin/main')
  put('.github/workflows/ci.yml', 'on: push'); git('add', '-A'); git('commit', '-qm', 'main moves')
  git('update-ref', 'refs/remotes/origin/main', 'HEAD')
  git('switch', '-q', 'factory/1-x'); git('merge', '-q', '--no-edit', 'refs/remotes/origin/main')
  allowed('git push origin HEAD:factory/1-x', {}, { CLAUDE_PROJECT_DIR: dir })
})

test('private folders in the home folder are blocked, for commands and the Read tool (#336)', () => {
  for (const path of ['~/.ssh/id_ed25519', '$HOME/.config/gh/hosts.yml', '"${HOME}/.aws/credentials"', 'C:/Users/migue/.claude.json', 'C:\\Users\\migue\\AppData\\Roaming\\x', '/c/Users/migue/.git-credentials', '~/Documents/x.txt', '~/.claude/.credentials.json', '$env:USERPROFILE\\.ssh\\x'])
    blocked(`cat ${path}`)
  blocked('grep -r token ~/.config')
  allowed('cat ~/.factory/config.json')
  allowed('test -e ~/.factory/STOP')
  allowed('ls docs/Documents')
  for (const path of ['.ssh/**', '.config/**', '.aws/**', '.claude.json', '.claude/.credentials.json', '.git-credentials', 'AppData/Roaming/**', 'Documents/**'])
    assert.ok(settings.permissions.deny.includes(`Read(~/${path})`), path)
})

test('WebFetch opens only listed sites (#336)', () => {
  const fetch = (url) => spawnSync(process.execPath, [HOOK], { input: JSON.stringify({ tool_name: 'WebFetch', tool_input: { url, prompt: 'x' } }), encoding: 'utf8' }).status
  for (const url of ['https://www.ikea.com/es/es/p/x', 'https://islas.ikea.es/x', 'https://www.leroymerlin.pt/x', 'https://threejs.org/docs', 'https://discourse.threejs.org/t/1', 'https://raw.githubusercontent.com/mrdoob/three.js/dev/x'])
    assert.equal(fetch(url), 0, url)
  for (const url of ['https://example.com/?d=x', 'https://ikea.com.evil.test/', 'https://evilikea.com/', 'https://ikea.com@evil.test/', 'not a url', undefined])
    assert.equal(fetch(url), 2, String(url))
  const { allow } = settings.permissions
  assert.ok(!allow.includes('WebFetch'))
  const sites = allow.filter((r) => r.startsWith('WebFetch(domain:')).map((r) => r.slice(16, -1).replace('*.', 'www.'))
  assert.ok(sites.length > 5)
  for (const site of sites) assert.equal(fetch(`https://${site}/`), 0, site)
  assert.match(settings.hooks.PreToolUse[0].matcher, /\bWebFetch\b/)
})

test('a label the factory may not set is refused however it is written (#344)', () => {
  blocked('gh pr edit 5 --add-label=tests-change-approve{d,d}')
  blocked('gh pr edit 5 --add-label "$(printf tests-change-%s approved)"')
  blocked('gh pr edit 5 --add-label tests-change-approve?')
  blocked('L=reviewed; gh issue edit 5 --add-label "$L"')
  blocked("gh issue edit 5 --add-label $'revi\\x65wed'")
  blocked('gh pr edit 5 --add-lab{el,el}=reviewed')
  blocked('gh pr edit 5 "$(printf -- --add-%s label)" reviewed')
  blocked('gh pr edit 5 `cat .factory-tmp/args`')
  blocked('gh pr -R o/r edit 5 --add-label reviewed')
  blocked('gh pr --repo=o/r edit 5 --add-label reviewed')
  blocked('gh.exe issue edit 5 --add-label reviewed')
  blocked('gh pr create -dl reviewed --title x')
  blocked('gh issue create -lreviewed --title x')
  blocked('gh issue new --label reviewed --title x')
  blocked('gh pr edit 5 --add-label ("tests-change-"+"approved")')
})

test('on an existing issue or PR the factory may only add needs-info, so it cannot unpark or queue one (#344)', () => {
  allowed('gh issue edit 5 --add-label needs-info')
  allowed('gh issue edit 5 --add-label="needs-info"')
  blocked('gh issue edit 5 --add-label ready-for-agent')
  blocked('gh issue edit 5 --remove-label needs-info')
  blocked('gh issue edit 5 --remove-label human')
  allowed('gh issue create --label found-by-factory --label ready-for-agent --label bug --title "x" --body-file .factory-tmp/b.md')
  allowed("gh issue create --label 'catalog, ready-for-agent' --title 'Costs $5 {a,b}' --body-file .factory-tmp/b.md")
  blocked('gh issue create --label human --title x')
})

test('ordinary titles and edits still pass next to the label rule', () => {
  allowed('gh pr create --base main --head factory/1-x --title "fix(#5): don\'t lose the label; keep (all) [3] of them?" --body-file .factory-tmp/pr.md')
  allowed('gh pr edit 5 --body-file .factory-tmp/pr.md && ls *.md')
  allowed('gh pr edit 5 --title "It\'s 5 \\$" || true')
  allowed('"/c/Program Files/GitHub CLI/gh.exe" pr create --title "Research: a" --body-file .factory-tmp/pr.md')
  allowed('gh issue list --label "$L"')
  allowed('gh pr comment 5 --body "See {a,b} and *.ts"')
})
