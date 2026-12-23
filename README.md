# ErrorBeacon

![ErrorBeacon hero](assets/hero.png)

> **Local-first error observability** — group, triage and resolve application errors, with alert rules, release health and a PII scrubber. No server, no account, and your data never leaves the browser.

**100% free (MIT), local-first, zero dependencies.** One standalone `index.html`.

## Why ErrorBeacon

Hosted trackers are excellent — and heavy: accounts, ingestion endpoints, per-event pricing, and your stack traces on someone else's servers. ErrorBeacon keeps the workflow that matters (fingerprint grouping, triage, breadcrumbs, regression reopening) and adds the pieces small teams usually miss, entirely locally.

## Features

### Core triage
- **Fingerprint grouping** — events with the same title + culprit merge into one issue, with event/user counters, first/last seen, and automatic reopening of resolved issues on regression.
- **Triage workflow** — resolve / ignore / reopen, assignees, levels (fatal → info), environments, releases, tags.
- **Issue detail** — stack trace, breadcrumbs (events before the crash), 12-bucket volume chart, copyable fingerprint.
- **Search & filters** — full-text over title, culprit, fingerprint and tags; filter by status/level/environment; sort by frequency, recency or users affected.
- **Event simulator** — generate realistic production events and watch grouping/regression happen instantly.

### Pro pack (new)
- **🚨 Alert rules** — evaluate a threshold rule (unresolved issue over N events), spike detection (last bucket ≥ ×2 the average) and open-fatals, in one click.
- **Release health** — per-release events, users affected, open issues/fatals and a health score.
- **🧹 PII scrubber** — redact emails, bearer tokens, API keys/secrets and card numbers from every stored title, stack and breadcrumb before you share an export.
- **Bulk triage** — resolve or ignore every issue matching the current filters at once.
- **Comments & activity** — annotate the selected issue; comments are scrubbed before storage.
- **SDK snippet** — copy a dependency-free `captureException()` with fingerprint-ready events, PII scrubbing and global error/rejection handlers.
- **Report exports** — CSV issue list and a Markdown incident report, on top of full JSON import/export.

### Log ingestion & regression lab (new)
- **Paste real logs** — JSON array, NDJSON, or plain stack traces/log lines are parsed, PII-scrubbed *before* storage, and grouped into issues.
- **Normalised fingerprints** — user ids, order numbers, UUIDs, URLs and line numbers are stripped before hashing, so `Payment failed for user 4821` and `…user 97` are one issue, and a stack that moves from line 42 to 99 does not split.
- **Regression tracking** — a resolved issue that fires again reopens and increments a visible regression counter; the report lists regressions plus top culprits by event volume.
- **Alert payload export** — download the firing alerts as JSON to post to your own webhook (nothing is sent for you).
- **Hardened import** — imported issues are normalised/whitelisted (levels, statuses, numbers, trends), ids are HTML-escaped, blocked/full storage degrades to in-memory with a warning instead of crashing, and copy has a fallback when the Clipboard API is unavailable.

## How to use

Capture errors with **+ Capture error** (`n`), or **Simulate event** (`s`) to watch grouping. Select an issue to inspect its stack and breadcrumbs, assign it, comment, then resolve — if the same error fires again it reopens as a regression. Run **Evaluate alerts** before standup, **Release health** after a deploy, and **Scrub PII** before sharing any export.

## Keyboard shortcuts

`/` search · `n` capture · `s` simulate · `j`/`k` next/previous · `r` resolve · `i` ignore · `?` help · `Esc` close.

## Quick start (60 seconds)

1. Clone or download this repository.
2. Open `index.html` in any modern browser — that is the whole install. No build step, no account, no server.
3. Optional: serve it (`npx serve .`) or enable GitHub Pages (`Settings → Pages → main / root`) to get a shareable URL.
4. Explore the seeded demo data, then **Import** your own JSON or start adding entries. **Export** any time for a full backup.

## Architecture

```
index.html                  the entire app: HTML + CSS + JS, zero dependencies
assets/hero.png             original hero artwork (1600×900)
assets/logo.png / logo.svg  original logo (1024×1024 + vector)
assets/social-preview.png   original social preview (1280×640)
docs/PARITY_AND_LIMITS.md   honest parity table and limits
tests/test.mjs              zero-dependency Node test suite
LICENSE                     MIT
```

- **State** lives in one namespaced `localStorage` key; every render persists it, so a refresh never loses work.
- **Security by design:** all user content is HTML-escaped before rendering (no stored XSS), no `eval`, no network requests, no analytics, no cookies. Works fully offline once loaded.
- **Accessibility:** skip link, visible focus rings, ARIA live regions, `prefers-reduced-motion`, full keyboard operation (press `?` in the app).
- **Responsive:** single-column layout under 860 px, touch-friendly targets.

## Tests

```bash
node tests/test.mjs
```

The suite validates repository structure, PNG assets (signature + dimensions), required features, inline-JS syntax, README completeness, scans for personal data/secrets/third-party branding (must be zero), and unit-tests the engine code extracted from the shipped `index.html` itself.

## Data & privacy

Everything stays in your browser. Export downloads a complete JSON backup; Import restores it (or a compatible array). Clearing site data deletes the workspace — the export is your backup. Browser storage quotas apply (typically ≥5 MB per origin).

## License

[MIT](LICENSE) — free for personal and commercial use. All artwork, code and copy in this repository are original.

## Honest limits

This is a local-first tool, not a hosted platform: single-browser storage, no SDK ingestion endpoint (the snippet produces events you route yourself), no source-map symbolication, no chat/issue-tracker alerting integrations, no multi-user collaboration, and release health is a heuristic — not a session-based crash-free rate. Full breakdown: [docs/PARITY_AND_LIMITS.md](docs/PARITY_AND_LIMITS.md).
