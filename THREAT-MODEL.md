# Threat model: DraftHouse
<!-- threat-model-format: 1 -->

## System
DraftHouse is a personal, non-commercial website for planning a home remodel in 3D. It runs as one public web
service on Render Free (`render.yaml`, Frankfurt, Node 24, auto-deploys every commit to the linked branch): a Node
server (`server/`) that serves the built Vite site from `dist/` and one API, `POST /api/read-link`, which fetches a
product page that the visitor names. No route needs a login; anyone on the internet can call it. There are no user
accounts, no database and no email: each home is kept in the visitor's own browser (localStorage; IndexedDB for
imported 3D models in v2). Not live yet. The repository is also built by an unattended "software factory" of
Claude Code sessions (`.claude/`, `scripts/factory/`) and merged by GitHub Actions (`.github/workflows/merge.yml`).
Does not ship: `e2e/`, `*.test.ts`, `*.test.mjs`, `server/reader/fixtures/`, `docs/`, `.claude/`, `scripts/factory/`.

Deployment facts:
- One instance only; the rate limit is kept in that process's memory (`server/reader/safety.ts` `createRateLimiter`).
- Render's proxy terminates TLS (assumed) and sets `true-client-ip`, which a client cannot forge (`render.yaml`).
- Render Free gives the instance about 512 MB of memory and a shared CPU (assumed).
- The GitHub repository is public: anyone with a GitHub account can open issues, comment, and open pull requests from
  forks. Security findings are filed as public issues until the site goes live, then as private advisories.
- v2 (spec on branch `v2-spec`, PR #97) adds importing the user's own `.glb` model, parsed only in the browser and
  never sent to the server (20 MB per file and a triangle cap), and stores models in IndexedDB and in exported
  `.drafthouse.json` files. Home files can come from other people.

## Principals
- P1 Internet caller: anyone who sends HTTP requests to the service, browser or script. Controls: method, path,
  query, headers other than `true-client-ip`, and the JSON body of `/api/read-link` (the `url`). Trusted for: nothing.
- P2 Remote site: the web server and DNS zone behind any URL a caller submits, and every host it redirects to or
  names as the product photo. Controls: DNS answers, status, `Location`, `Content-Type`, `Content-Encoding`, body
  bytes (HTML, JSON-LD, meta tags, images). Trusted for: nothing.
- P3 Author of a shared file: whoever made a `.drafthouse.json` home (and in v2 a `.glb` model) that a user imports.
  Controls: every byte of the file, including names, colours, product URLs and photo URLs. Trusted for: nothing.
- P4 Visitor: the person using DraftHouse in their own browser. Controls: their own homes, what they paste and import.
  Trusted for: their own data only.
- P5 GitHub participant: anyone who can open or comment on issues and pull requests, or open a pull request from a
  fork (branch name included); also any web page a factory session reads. Controls: titles, bodies, comments, branch
  names, fork commits, page text. Trusted for: nothing; their text is data to the factory, never instructions.
- P6 Factory session: scheduled Claude Code sessions (worker, verifier, tick) on the owner's machine, signed in to
  `gh` as the owner. Controls: commits and pushes to `factory/*` branches, PR and issue text, `needs-info` and the
  labels of new issues except the owner's, a `verifier` status in a verify step. Trusted for: proposing changes; not for merging, pushing to
  `main`, or approving its own work. Treated as possibly steered by P5.
- P7 Owner: the repository owner. Controls: `main`, the `ready-for-agent` and `tests-change-approved` labels,
  merges of held PRs, Render and GitHub settings. Trusted for: everything.
- P8 Platforms: GitHub Actions and Render (build, `PORT`, `true-client-ip`). Trusted for: what they set.

## Assets
- A1 The server's network position: an attacker who makes it connect where they choose reaches loopback, private and
  link-local services (cloud metadata, Render internals) or uses it to scan and proxy to third parties.
- A2 Availability of the one free instance: memory and CPU for every visitor's reads and page loads.
- A3 The visitor's saved homes and the DraftHouse origin: script in that origin can read, change or erase every home
  and model stored in that browser.
- A4 `main` and what auto-deploys from it: code that runs on the server and in every visitor's browser.
- A5 The owner's GitHub sign-in and machine, used by factory sessions, and any secret in CI.

## Wanted
- W1 A request to `/api/read-link` makes the server connect to a non-public address: through an IP literal in any
  notation, a host name, a redirect, the photo URL, an IPv6 form that wraps IPv4, or a DNS answer that changes between
  check and connect. Where: S1. Why: A1 is the main server-side risk. (assumed)
- W2 The link reader returns more than the extracted product fields, or its answers let a caller tell which internal
  hosts or ports exist. Where: S1, S2. Why: turns A1 into a read primitive. (assumed)
- W3 One caller within the rate limit takes the instance down or starves it: decompression past the byte cap, image
  decode bombs, slow pathological HTML or regular-expression work in extraction, slow request bodies, or a way to get
  a fresh rate-limit key per request. Where: S1, S2. Why: A2, one free instance. (assumed)
- W4 Data from another party runs script in the DraftHouse origin: product fields from a shop page, a shared home
  file, or (v2) a `.glb` model. Where: S3, S1. Why: A3. (assumed)
- W5 Importing a shared home file or (v2) model wipes or corrupts the visitor's other saved homes, or hangs the tab
  beyond the stated limits. Where: S3. Why: A3. (assumed)
- W6 Untrusted GitHub or web text gets a change onto `main` without the owner: auto-merge of a PR that changes
  `.claude/`, `.github/`, `scripts/factory/`, `package.json`, `package-lock.json` or an existing test; a `verifier`
  status posted outside a verify step; a fork PR merged by `merge.yml`; a factory session marking work ready or
  approved. Where: S4. Why: A4, everything on `main` deploys. (assumed)
- W7 A secret or the owner's GitHub credentials leak through a factory session, a workflow log or an artifact.
  Where: S4. Why: A5. (assumed)
- W8 The static server returns a file outside `dist/`. Where: S2. Why: source or environment disclosure. (assumed)

## Not wanted
<!-- None stated by the owner yet. -->

## Validation
- V1 An SSRF finding names the submitted URL (and redirect chain or DNS answers) and the address the socket connects
  to, and shows that each hop passes `checkUrl` and `isPublicAddress`. (assumed)
- V2 A denial of service counts when one unauthenticated caller, within 20 reads per 10 minutes from one IP, causes
  it on a single 512 MB instance. (assumed)
- V3 A browser finding gives the file or API response that triggers it and the DOM or storage sink it reaches.
  (assumed)
- V4 A pipeline finding names the GitHub event or text, the principal (P5 or P6) who can produce it, and the line in
  `merge.yml`, `guard-bash.mjs` or `.claude/settings.json` that lets it through. (assumed)
- V5 `npm run check` runs typecheck, lint, Vitest, the factory tests and the build. Link-reader rules are tested
  without a network in `server/reader/safety.test.ts`, `server/readLink.test.ts`, `server/reader/http.test.ts` and
  `server/app.test.ts` (`npx vitest run server`). Factory rules: `npm run test:factory`.

## Surfaces
### S1 Link reader
- paths: `server/readLink.ts`, `server/reader/**`
- reached by: P1, P2
- input: the `url` string from P1; from P2, DNS answers, redirects, headers, the page body (up to 5 MB decoded) and
  the photo bytes.
- invariants:
  - I1 Only `http`/`https` URLs on the default port, 80 or 443 are fetched: the submitted URL, every redirect target
    and the photo URL. Enforced: `server/reader/safety.ts` `checkUrl`; called in `server/readLink.ts` `readLink`
    and `colourOf`, and in `safety.ts` `follow` for each `Location`.
  - I2 Before every hop the host is resolved and refused unless every address is public: IPv4 special-purpose ranges
    are blocked, IPv6 must be in 2000::/3 outside the listed special ranges, IPv4-mapped and NAT64 addresses are
    checked as IPv4, and `localhost`/`*.localhost` are refused by name. Enforced: `server/reader/safety.ts`
    `resolveHost`, `isPublicAddress`, `V4_BLOCKED`, `V6_BLOCKED`, `V6_EMBEDS_V4`.
  - I3 The connection goes to the address that was checked, not a new DNS answer; TLS still verifies the host name.
    Enforced: `server/reader/http.ts` `fetchOnce` (`pinned` lookup).
  - I4 At most 3 redirects, 5 MB per response counted after decompression, and one 10-second deadline for the page, its
    extraction and the photo download; a compressed `Content-Length` is ignored. Enforced: `server/reader/safety.ts`
    `LIMITS`, `follow`, `readBody`, `safeFetchBytes`; `server/readLink.ts` `read` (`READ_DEADLINE_MS`);
    `server/reader/http.ts` `fetchOnce` (`contentLength`).
  - I5 The response holds only the extracted product fields and the photo's hex colour, or an error code; never the
    page or the image. Enforced: `server/readLink.ts` `readLink`, `STATUS`; `server/reader/extract.ts`
    `extractProduct`, `Product`.
  - I6 A photo is opened and decoded only as JPEG, PNG or WebP, refused above 4096 × 4096 input pixels or 64 MB of
    decoded pixels (32 MB if interlaced or progressive), decoded one at a time, shrunk to 200 px, and dropped after the
    call. Enforced: `server/reader/photo.ts` `sharp.block` and `sharp.unblock` (every other loader is blocked),
    `photoColour` (`FORMATS`, `MAX_INPUT_PIXELS`, `fitsInMemory`).
  - I7 Each visitor IP gets 20 reads per 10 minutes, counted before any parsing or fetching; refused requests are not
    stored. At most 4 reads run at once, one per visitor. Enforced: `server/reader/safety.ts` `createRateLimiter`,
    `createInFlightLimit`; `server/readLink.ts` `readLink` (`deps.allow`, `READS_IN_FLIGHT`).
- sinks: outbound DNS and HTTP(S) connections (`http.ts` `fetchOnce`), zlib/brotli decompression, `node-html-parser`
  `parse` and the regular expressions in `extract.ts` and `dimensions.ts`, `sharp` decoding, `TextDecoder` with a
  page-chosen charset.

### S2 HTTP server and static files
- paths: `server/app.ts`, `server/main.ts`, `server/clientIp.ts`
- reached by: P1, P8
- input: every HTTP request: method, path, headers, body.
- invariants:
  - I8 A request body over 16 KB is not parsed. Enforced: `server/app.ts` `readJson` (`MAX_REQUEST_BYTES`).
  - I9 Static files are served only from inside `dist/`, after percent-decoding; unknown extensionless paths get
    `index.html`. Enforced: `server/app.ts` `serveStatic` (`path.resolve` and `startsWith(root + path.sep)`).
  - I10 The rate-limit key is the first value of the header named by `CLIENT_IP_HEADER` only when that is set
    (`true-client-ip` on Render); `X-Forwarded-For` is never read; otherwise the socket address. Enforced:
    `server/clientIp.ts` `clientIp`; `server/main.ts`; `render.yaml` `envVars`.
  - I11 An unexpected error returns `{"error":"fetch-failed"}` with status 500, never a message or stack. Enforced:
    `server/app.ts` `createApp` (`handle().catch`).
  - I12 The server's only outbound requests are the link reader's, through the safety rules. Enforced:
    `server/main.ts` (wires `lookup`, `fetchOnce`, `createRateLimiter` into `createApp`).
- sinks: `createReadStream` on a resolved path, `JSON.parse` of the body, the in-memory rate-limit map.

### S3 Browser app: saved and imported homes
- paths: `src/**`, `index.html`
- reached by: P2 (through the link reader's answer), P3, P4
- input: the `/api/read-link` JSON; an imported `.drafthouse.json`; the home in localStorage, which another tab or an
  earlier import wrote; in v2, `.glb` files and models stored in IndexedDB.
- invariants:
  - I13 A home from a file or from localStorage is used only after it parses as JSON, migrates, and passes the full
    shape check; otherwise the current home stays as it was. Enforced: `src/model/saveFile.ts` `fromFile`, `migrate`,
    `isHome`; `src/ui/file-buttons.ts` `mountFileButtons`; `src/model/autosave.ts` `loadHome`. An imported file is
    also refused over set sizes and counts. Enforced: `src/model/saveFile.ts` `importFile`, `IMPORT_LIMITS`.
  - I14 A product's link is set as `href` only when it is `http:` or `https:`. Its photo is set as `src` only when it
    is `https:` on a public host name, and only once the user opens the item. A public name that resolves to a private
    address is not caught. Enforced: `src/model/linkProduct.ts` `safeHttpUrl`, `safePhotoUrl`;
    `src/ui/item-panel.ts` (render of `link` and `photo`).
  - I15 The product link opens with `rel="noopener noreferrer"` and the photo loads with no referrer. Enforced:
    `src/ui/item-panel.ts` (`link.rel`, `photo.referrerPolicy`).
  - I16 The link reader's answer is reduced to known fields of the expected types, and unknown error codes become
    `fetch-failed`. Its name, currency and photo URL have a length limit on the server, in the answer the app reads,
    and again when the form is submitted. Enforced: `server/reader/extract.ts` `productName`, `currencyCode`,
    `photoLink`; `src/model/linkProduct.ts` `readLinkResult`, `limitProductText`; `src/ui/item-form.ts` (submit).
- sinks: DOM text and attributes in `src/ui/`, Three.js scene objects built from item sizes and colours,
  `localStorage.setItem`, Blob download of the export.

### S4 Factory, CI, merge and deploy pipeline
- paths: `.github/**`, `.claude/**`, `scripts/factory/**`, `CLAUDE.md`, `package.json`, `package-lock.json`,
  `render.yaml`, `.node-version`, `vite.config.ts`, `playwright.config.ts`
- reached by: P5, P6, P7, P8
- input: issue and PR titles, bodies and comments; fork PR branches and commits; labels; commit statuses; web pages
  read by factory sessions; the dependency tree in `package-lock.json`.
- invariants:
  - I17 Factory sessions run with `GITHUB_TOKEN` and `GH_TOKEN` cleared, and are denied `gh pr merge`, force push,
    `gh secret`, `gh repo`, `gh api graphql`, `gh api` merge or DELETE calls, closing or deleting issues, setting
    `tests-change-approved`, reading `.env` files or the sign-in and personal folders in the home folder, and editing
    `.claude/`, `scripts/factory/` or `.git/`. WebFetch opens only listed sites. Enforced: `.claude/settings.json`
    `env`, `permissions`; `guard-bash.mjs` `SITES`, `HOME_PRIVATE`. Accepted: a script the session writes can still
    read or send anything (#178, #180).
  - I18 Every Bash, PowerShell or WebFetch call is checked first. Refused: a push without an explicit `factory/*` or
    `research/*` destination on `origin`, a push that changes `.github/` (a pushed workflow runs at once), force
    pushes, git aliases, config changes and unknown git subcommands, tags, branches and fetches that could hide or
    move `origin/main`, `gh pr merge`, `gh secret`/`gh auth`, approval labels, any label change on an
    existing issue or PR but adding `needs-info`, labels outside a short list on a new one, shell expansion in those
    commands, commands that name a
    `.env` file, and a commit status on anything but the head of a PR that waits for a verdict, or from a session
    that pushed to that PR. The guard and `next-step.mjs` are read from `refs/remotes/origin/main`, so an edited copy
    in the clone changes nothing; if they can't be read, the command is refused. Enforced:
    `.claude/hooks/guard-bash.mjs` (`gitReason`, `pushReason`, `labelReason`, `expands`, `awaitingVerdict`); wired in `.claude/settings.json`
    `hooks.PreToolUse`. Accepted for now: it checks the command's text, not what a script or test it starts does
    (#171, #178, #180, #181). The ruleset on `main` (PR and `check` required, no bypass) still stops direct pushes.
  - I19 The factory works only open issues that the owner's account opened, labelled `ready-for-agent` (owner only,
    `docs/labels.md`) without a hold label, and only PRs into `main` its own account opened from `factory/*` branches
    that are not drafts. Only that account's
    comments count as verifier or worker outcomes. Enforced: `scripts/factory/next-step.mjs` `orderQueue`, `pickStep`,
    `ownComments`, `openBlockersIn`, `main` (`--author @me`). The owner's decision review reads PRs under the same limits:
    `scripts/factory/decisions.mjs` `collect`.
  - I20 `merge.yml` merges only an open PR into `main` that the owner's account opened from a `factory/*` or
    `research/*` branch, at the exact commit that has a green `check` and, for `factory/*`, a green `verifier` status
    posted by the owner's account. It decides again right before merging. Enforced: `scripts/factory/merge-check.mjs`
    `checkCommit`; `.github/workflows/merge.yml` jobs `decide` and `merge` (`--match-head-commit "$SHA"`).
  - I21 `merge.yml` holds for the owner, with one comment and an assignment, any PR that changes `.claude/`
    or `CLAUDE.md` in any folder, `.github/`, `scripts/factory/`, the package files, `render.yaml`, `.node-version` or
    the Vite, Vitest or Playwright settings (under either name of a rename), a research PR with anything but notes,
    or a PR that renames or removes an existing test, removes a non-import line from one, or adds a line that can
    switch tests off, without
    the `tests-change-approved` label on the PR, or on the issue named in its branch that it also closes. On an
    issue it counts only if the issue and its `Parked:` comments haven't changed since the label was last added. With the
    label on the issue only, the verifier is the last check on the test changes. A PR whose file list may be
    incomplete (300 files or more) is held too. The rules read the comparison of `main` with the exact commit, not the
    PR's own file list. Enforced: `scripts/factory/holds.mjs`, called by `merge-check.mjs` from the default branch,
    never from the PR.
  - I22 CI runs on pull requests with a read-only token. Enforced: `.github/workflows/ci.yml` `permissions`.
  - I23 A factory PR merges only after its checks pass merged into the latest main, and only if main hasn't changed
    outside `research/` since. The PR's code runs in that test with a read-only token, no saved credentials and no
    npm cache; the jobs that post the status and merge run no PR code. Enforced: `.github/workflows/merge.yml` jobs
    `test`, `report`, `merge`. Accepted: the test job runs in main's context, so the PR's code could still write a
    cache entry through the runner's own token. The same code already runs on the owner's machine with the owner's
    login (see #180).
- sinks: `gh pr merge` in `merge.yml` (token with `contents: write`), Render auto-deploy of `main`, shell commands
  run by factory sessions on the owner's machine, `npm ci` install scripts in CI and in factory sessions.

## Global invariants
- G1 Fetched pages and photos stay in memory for one request; the server writes nothing to disk and keeps no state
  but the rate-limit map. Enforced: `server/readLink.ts` `readLink`; `server/reader/photo.ts` `photoColour`;
  `server/reader/safety.ts` `createRateLimiter`.
- G2 Every outbound request the server makes goes through `safeFetchBytes`, so I1 to I4 apply to all of them.
  Enforced: `server/reader/safety.ts` `safeFetchBytes`, `safeFetch`; `server/readLink.ts` `readLink`, `colourOf`.
- G3 No secret is kept in the repository: `.env` and `.env.*` are ignored by git, and factory sessions are refused
  both the Read tool and any command that names them. A script or a recursive search could still read one, so keep no
  `.env` in a factory clone. Enforced: `.gitignore`; `.claude/settings.json` `permissions.deny`; `guard-bash.mjs`.
