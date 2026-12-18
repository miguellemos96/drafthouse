// Tests for guard-bash.mjs: run with `npm run test:factory`.
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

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
