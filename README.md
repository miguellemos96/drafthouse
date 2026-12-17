# DraftHouse

Plan a home remodel in 3D. Draw your rooms, add doors, windows and furniture, paste links to products you're considering, and move them around your home at their real size. Keep versions ("As it is", "Plan A") and compare them.

Personal, non-commercial project. No accounts, no AI: your home is saved in your browser.

```bash
npm ci
npm run dev      # http://localhost:5173
npm run check    # typecheck, lint, tests, build
```

- What it does and why: [docs/spec.md](docs/spec.md)
- Rules for Claude Code sessions: [CLAUDE.md](CLAUDE.md)

## Hosting

DraftHouse runs on Render Free as one web service, described in [render.yaml](render.yaml) (a Render Blueprint). Node is pinned to 24 in [.node-version](.node-version). The server listens on `PORT` and reads the visitor IP from the header named in `CLIENT_IP_HEADER`; it answers `GET /healthz` with `ok`. Creating the service is a human step: see issue #60.

## The factory

Issues labeled `ready-for-agent` are worked by scheduled Claude Code sessions into PRs. A separate session verifies each PR and posts a `verifier` status. When a factory PR's latest commit has both a green `check` and a green `verifier`, [merge.yml](.github/workflows/merge.yml) squash-merges it, so the next tick can start on whatever that PR unblocked. A PASS is a merge: to hold a factory PR back, mark it as a draft before the verifier runs; the factory skips drafts.

| Piece | Where |
|---|---|
| Work one issue → PR, or park | `.claude/skills/worker/` |
| Judge one PR → PASS / FAIL / INCONCLUSIVE | `.claude/skills/verifier/` |
| One scheduled run: pick a step, do it, log it | `.claude/skills/factory-tick/` |
| Decide the next step from GitHub state | `scripts/factory/next-step.mjs` |
| Allow/deny list and guard hook | `.claude/settings.json`, `.claude/hooks/` |
| Merge a PR once CI and the verifier pass | `.github/workflows/merge.yml` |
| Labels | [docs/labels.md](docs/labels.md) |

Issues that say "Blocked by #N" get `ready-for-agent` only after #N is merged; the factory works the oldest ready issue first and doesn't know about blockers.

**Who can post the `verifier` status:** one settings file serves every role, so guard-bash refuses `gh api …statuses…` unless `next-step.mjs --any-hour` says this tick is a verify step. That stops a worker from approving its own PR by mistake or because an issue comment told it to. It isn't a wall: the worker can still edit files in its own checkout, the hook included, before posting. Full separation would need the verifier to post under a different GitHub account.

**Stop it:** create `%USERPROFILE%\.factory\STOP`, or pause the routine.

## License

MIT
