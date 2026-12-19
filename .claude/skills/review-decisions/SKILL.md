---
name: review-decisions
description: Go through the factory's unreviewed decisions with the owner, one at a time, and accept, revert or change each one. Use when the owner asks to review the factory's decisions, judgment calls or found-by-factory issues.
---

# Review the factory's decisions

The owner lets the factory decide things on its own: it files new work (`found-by-factory` issues) and makes judgment calls inside PRs (each PR's `## Decisions` section). This session is where the owner goes back over them.

## 1. Pull the list

Run `node scripts/factory/decisions.mjs`. It lists every decision without the `reviewed` label, oldest first. Tell the owner how many there are, grouped by kind, before starting.

## 2. One at a time

For each decision, in one message:

- **What happened:** what the factory found or decided, and why, in plain words. Link the issue or PR.
- **What it did:** for a PR, the change in user terms, and where it's visible in the app if it is. Read the diff if the Decisions text isn't enough.
- **Your take:** accept, revert or change, with a one-line reason.

Then ask the owner. Ask one decision per message, never a batch.

## 3. Act on the answer

- **Accept:** `gh issue edit N --add-label reviewed` (or `gh pr edit N --add-label reviewed`).
- **Revert:** file an issue for the builders:
  - title: "Revert: <what>";
  - labels: `ready-for-agent` plus `bug` or `refactor`;
  - body: what to undo, the original issue or PR, the owner's reason, and a "Done when".

  Then add `reviewed` to the original.
- **Change:** the same, titled "Change: <what>", with the owner's version as the "Done when".
- **Skip:** leave it unlabelled. It comes back next time.

The `reviewed` label is the owner's mark. Inside the repo's own folders, `.claude/settings.json` and the guard-bash hook refuse it, so the factory can never set it. Run this review from a session started outside the repo, in `C:\Users\migue\CodingProjects`, where those rules don't load, and pass `--repo miguellemos96/drafthouse` to every `gh` command. Run the script as `node drafthouse/scripts/factory/decisions.mjs --repo miguellemos96/drafthouse` there, with `GITHUB_TOKEN= GH_TOKEN=` in front so gh uses the owner's account.

## 4. End

Summarise: how many were accepted, reverted, changed and skipped, and the issues filed, with links.
