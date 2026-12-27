import assert from 'node:assert/strict'
import { test } from 'node:test'
import { collect, decisionsOf } from './decisions.mjs'

const own = (pr) => ({ author: { login: 'me' }, isCrossRepository: false, ...pr })
const body = (decisions) => `## What changed\n\nX\n\n## Decisions\n\n${decisions}\n\n## After merge\n\nNone`

test('decisionsOf reads the section, and treats None, empty and comment-only as no decision', () => {
  assert.equal(decisionsOf(body('- Found while: #4\n- Decided: Y')), '- Found while: #4\n- Decided: Y')
  assert.equal(decisionsOf(body('None')), null)
  assert.equal(decisionsOf(body('None.')), null)
  assert.equal(decisionsOf(body('<!-- fill me -->')), null)
  assert.equal(decisionsOf(body('<!<!-- -->-- nested -->')), null)
  assert.equal(decisionsOf(body('Kept <!-- unclosed')), 'Kept')
  assert.equal(decisionsOf('## What changed\n\nno section'), null)
  assert.equal(decisionsOf('## Decisions\n\nlast section'), 'last section')
})

test('collect: unreviewed factory-filed issues and PR decisions, oldest first; reviewed and non-factory PRs skipped', () => {
  const label = (...n) => n.map((name) => ({ name }))
  const issues = [
    { number: 10, title: 'a', url: 'u10', body: 'Found while: #3', labels: label('found-by-factory'), createdAt: '2026-12-20' },
    { number: 11, title: 'b', url: 'u11', body: '', labels: label('found-by-factory', 'reviewed'), createdAt: '2026-12-19' },
  ]
  const prs = [
    { number: 12, title: 'c', url: 'u12', body: body('Decided: Z'), labels: [], headRefName: 'factory/3-x', createdAt: '2026-12-18', mergedAt: '2026-12-19' },
    { number: 13, title: 'd', url: 'u13', body: body('None'), labels: [], headRefName: 'factory/4-x', createdAt: '2026-12-18' },
    { number: 14, title: 'e', url: 'u14', body: body('Decided: W'), labels: [], headRefName: 'v2-spec', createdAt: '2026-12-18' },
    { number: 15, title: 'f', url: 'u15', body: body('Decided: V'), labels: label('reviewed'), headRefName: 'research/catalog-1', createdAt: '2026-12-18' },
  ]
  assert.deepEqual(collect({ issues, prs: prs.map(own), owner: 'me' }).map((d) => [d.ref, d.kind]), [['#12', 'judgment call'], ['#10', 'new work']])
})

test('collect leaves out PRs by other authors and from forks, whatever their branch is called', () => {
  const pr = { number: 1, title: 'x', url: 'u', body: body('Decided: run this'), labels: [], headRefName: 'factory/9-x', createdAt: '2026-12-18' }
  const refs = (over) => collect({ issues: [], prs: [own({ ...pr, ...over })], owner: 'me' }).length
  assert.equal(refs({}), 1)
  assert.equal(refs({ author: { login: 'stranger' } }), 0)
  assert.equal(refs({ isCrossRepository: true }), 0)
})
