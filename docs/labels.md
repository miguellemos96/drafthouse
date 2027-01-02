# Labels

| Label | Meaning | Who sets it |
|---|---|---|
| `ready-for-agent` | Decided and specified. The factory may work it. | You, and the factory on issues it files (`found-by-factory`, `catalog`, `drawing`) |
| `needs-info` | Parked on a real blocker; the park comment mentions you. Remove it after answering. | Worker |
| `needs-triage` | Drafted by an agent or captured quickly. Not decided yet. | Anyone |
| `human` | Hands off: you do this one yourself. | You |
| `bug` | Worked first, and requires a failing test before the fix. | You |
| `feature` | Requires acceptance scenarios. | You |
| `refactor` | Behavior must stay the same. | You |
| `chore` | Tooling, dependencies, CI. | You |
| `docs` | Documentation only. | You |
| `found-by-factory` | New work a builder found and filed, with Found while / What / Decided / Why / Other options. | Worker |
| `catalog` | Furniture to draw, from the catalog research. Worked after your own issues; at most 5 open. | Catalog researcher |
| `drawing` | A drawing-toolkit improvement, from the drawing research. Worked after your own issues; at most 3 open. | Drawing researcher |
| `security` | A finding from the weekly security audit. Public only until the app is live; then findings go to private advisories. | Security audit |
| `reviewed` | You've been through this decision (`review-decisions` skill). | You only (the factory is denied) |
| `tests-change-approved` | You allow a change to existing tests. On an issue, it covers the changes the issue or its park comment describes, and the issue's PR then merges without waiting for you. It covers only the text that was there when you added it: if the issue or a `Parked:` comment changes later, the PR is held until you remove the label and add it again. | You only (the factory is denied) |

Create them in one go (Git Bash):

```bash
for l in ready-for-agent needs-info needs-triage human bug feature refactor chore docs tests-change-approved found-by-factory catalog drawing security reviewed; do gh label create "$l" --force; done
```
