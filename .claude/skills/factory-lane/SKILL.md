---
name: factory-lane
description: One hourly run of a factory lane. A builder lane does factory ticks back to back; a research lane does one research round. Started by the scheduler as `/factory-lane builder`, `/factory-lane catalog` or `/factory-lane drawing`.
disable-model-invocation: true
---

# Factory lane

You run unattended, as lane `$ARGUMENTS`, in this lane's own clone. Four lanes run from 14:00 to 21:00, each started every hour:

| Lane | Clone | Does |
|---|---|---|
| builder (b1) | `drafthouse-runner` | factory ticks on odd-numbered issues and their PRs |
| builder (b2) | `drafthouse-runner-2` | factory ticks on even-numbered issues and their PRs |
| catalog | `drafthouse-catalog` | catalog research (`factory-research` skill) |
| drawing | `drafthouse-drawing` | drawing research (`factory-research` skill) |

`next-step` works out b1 or b2 from the clone's folder name, so both builders run the same instructions.

## Start

1. Run `date` and note the start time.
2. Run `node scripts/factory/next-step.mjs --lane-start`. If it prints `busy`, the previous run of this lane is still going: end with `LANE-RESULT: busy`. Do nothing else.
3. If `~/.factory/STOP` exists, run `node scripts/factory/next-step.mjs --lane-end` and end with `LANE-RESULT: stop file`.

## Builder

Do factory ticks back to back. For each one, follow `.claude/skills/factory-tick/SKILL.md` exactly: one step, logged, ending with its TICK-RESULT line. Read that file once, and again only if it changed.

After each TICK-RESULT, run `date`. Start another tick only if all of these hold:
- less than 50 minutes have passed since the start (the next hourly run takes over);
- the step wasn't `idle`;
- the same step on the same PR or issue didn't fail twice in a row;
- `~/.factory/STOP` doesn't exist.

Never sleep or wait.

## Catalog or drawing

Do one research round: follow `.claude/skills/factory-research/SKILL.md` with the lane name. Do a second round only if the first finished in under 25 minutes.

## End

1. Always run `node scripts/factory/next-step.mjs --lane-end`, even after a failure.
2. If you hit a usage limit, stop at once (after the lane-end). Don't retry; the next hourly run continues.
3. Your last line, alone on the line:
   `LANE-RESULT: <lane> <n> steps, stopped because <time | idle | repeated failure | stop file | usage limit | done>`
