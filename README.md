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

Four lanes of scheduled Claude Code sessions run every day from 14:00 to 21:00. Each lane has its own clone of this repo and starts every hour:

| Lane | Clone | Does |
|---|---|---|
| Builder b1 | `drafthouse-runner` | works odd-numbered `ready-for-agent` issues into PRs, verifies, fixes and resolves conflicts on them |
| Builder b2 | `drafthouse-runner-2` | the same, for even-numbered issues |
| Catalog researcher | `drafthouse-catalog` | finds which furniture types, styles and sizes are common, writes `research/catalog/`, files `catalog` issues (at most 5 open) |
| Drawing researcher | `drafthouse-drawing` | finds better ways to draw furniture, writes `research/drawing/`, files `drawing` issues (at most 3 open) |

Builders work bugs first, then your issues, then `catalog` and `drawing` ones, oldest first. A separate verify step judges each PR and posts a `verifier` status. [merge.yml](.github/workflows/merge.yml) merges:
- a factory PR once its latest commit has a green `check` and a green `verifier`, and every check passes again on the PR merged into the latest main (the `with-main` status). If that fails, a builder merges main into the PR and fixes it, as for a conflict. CI then runs on main after the merge;
- a research PR once `check` is green and it only changes notes in `research/`.

It decides again right before merging, in case the PR changed. Only PRs into `main` count, and only a `verifier` status your account posted.

It **holds for you**, with a comment, and **assigns the PR to you**, when a PR:
- changes `.claude/` or `CLAUDE.md` in any folder, `.github/`, `scripts/factory/`, the package files, `render.yaml`, `.node-version`, or the Vite, Vitest or Playwright settings;
- deletes or renames an existing test, removes a line from one other than an import line, or adds a line that can switch tests off (a skip, an only, a mock), without `tests-change-approved` on the PR or on the issue it was made for (adding tests to an existing file is fine). The label on an issue doesn't count if the issue or a `Parked:` comment changed after you added it: to approve the new text, remove the label and add it again;
- is a research PR that changes anything but `research/<lane>/<name>.md`;
- changes so many files (300 or more) that GitHub doesn't list them all.

The rules live in [holds.mjs](scripts/factory/holds.mjs), and [merge-check.mjs](scripts/factory/merge-check.mjs) applies them. Everything waiting for you: [PRs assigned to you](https://github.com/miguellemos96/drafthouse/pulls/assigned/miguellemos96). After changing the rules, re-check a held PR with Actions → merge → Run workflow and its head commit.

To hold any other factory PR back, mark it as a draft before the verifier runs.

**Decisions are logged, not asked.** Builders decide what the issue and spec leave open and log each call in the PR's `## Decisions` section. New work they find gets filed as a `found-by-factory` issue with Found while / What / Decided / Why / Other options. To go through them all, ask Claude, from a session in the parent folder, to review the factory's decisions (`review-decisions` skill, using `scripts/factory/decisions.mjs`).

**Parks are for real blockers only:** something only you can give, a clash with the spec, an existing test, or the factory's machinery. A park comment @-mentions you, and the session sends a Claude notification when it can.

| Piece | Where |
|---|---|
| One hourly lane run | `.claude/skills/factory-lane/` |
| One builder step: pick it, do it, log it | `.claude/skills/factory-tick/` |
| Work one issue → PR, or park | `.claude/skills/worker/` |
| Judge one PR → PASS / FAIL / INCONCLUSIVE | `.claude/skills/verifier/` |
| One research round | `.claude/skills/factory-research/` |
| Review the factory's decisions with you | `.claude/skills/review-decisions/`, `scripts/factory/decisions.mjs` |
| Next step, lanes and lane locks | `scripts/factory/next-step.mjs` |
| Allow/deny list and guard hook | `.claude/settings.json`, `.claude/hooks/` |
| Merge, or hold for you | `.github/workflows/merge.yml`, `scripts/factory/merge-check.mjs`, `scripts/factory/holds.mjs` |
| Labels | [docs/labels.md](docs/labels.md) |

**Who can post the `verifier` status:** one settings file serves every role, so guard-bash refuses `gh api …statuses…` except on the head commit of a PR that `next-step.mjs --verifiable` lists as waiting for a verdict, and never from a session that pushed to that PR. That stops a worker from approving its own PR by mistake or because an issue comment told it to. The hook and `next-step.mjs` are read from `origin/main`, not from the session's checkout, and sessions may not edit `.claude/`, `scripts/factory/` or `.git/`. It still isn't a wall: a script or test the worker writes runs with your GitHub login, and the guard can't see inside it (#171, #178, #180, #181). Full separation needs the verifier to post under a different GitHub account.

**Issues by other people:** the factory never works them, because their author could change the text after you label it. Open your own issue with what you want from it.

**Sites the factory may open:** WebFetch opens only the shops and docs in `SITES` in [guard-bash.mjs](.claude/hooks/guard-bash.mjs). To add one, add it there and to the WebFetch rules in `.claude/settings.json`.

**Changing the factory itself:** work from a session in the parent folder, where these permissions and the guard don't load. A changed guard takes effect once it's merged and fetched. Before tightening a rule, check it against commands the factory really runs: a wrongly refused command parks an issue.

**Stop it:** create `%USERPROFILE%\.factory\STOP`, or pause the lane tasks.

## License

MIT
