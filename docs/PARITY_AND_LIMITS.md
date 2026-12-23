# ErrorBeacon — parity & limits

An honest account of what this local-first app does compared with hosted
commercial platforms in the same category, and what it deliberately does not do.
No third-party branding, code, or assets are used; the interface and data model
are original.

## What you get (parity where it matters locally)

- **Fingerprint grouping** — events with the same title + culprit merge into one issue, with event/user counters, first/last seen and automatic reopening of resolved issues on regression.
- **Triage workflow** — resolve / ignore / reopen, assignees, levels (fatal → info), environments, releases and tags.
- **Issue detail** — stack trace, breadcrumbs (events before the crash), 12-bucket volume chart, copyable fingerprint.
- **Search & filters** — full-text over title, culprit, fingerprint and tags; filter by status, level, environment; sort by frequency, recency or users affected.
- **Event simulator** — generate realistic production events to see grouping and regression behaviour instantly.
- **Import / export JSON**, live statistics, keyboard shortcuts (`/ n s j k r i ?`), responsive and accessible (skip link, focus rings, ARIA live regions, reduced-motion).

## What hosted platforms add that this does not

- Multi-user accounts, roles, and shared real-time state.
- Server-side ingestion / crawling / transport at scale.
- Alerting, integrations (chat, issue trackers, CI), and long-term retention.
- Guaranteed availability, backups, and support.

## Known limits of this app

Single-browser storage (localstorage), no sdk ingestion endpoint, no source-map symbolication, no alerting integrations, no multi-user collaboration.

Browser storage quotas apply (typically ≥5 MB per origin — export regularly
for large datasets). Clearing site data deletes the workspace; the JSON export
is your backup.

## When to choose what

Choose **ErrorBeacon** for personal use, prototyping, teaching, offline work,
privacy-sensitive data, or evaluating workflows before committing to a hosted
platform. Choose a hosted platform when a team needs shared, always-on,
integrated infrastructure.

## Pro pack additions

- Alert rules (threshold + spike + open-fatal), release-health table, PII scrubber (emails/tokens/keys/cards), bulk triage, per-issue comments, dependency-free SDK snippet, CSV + Markdown report exports.
- Still not hosted: alerts evaluate locally on demand (no background paging), release health is a heuristic without session ingestion, and the SDK snippet routes events where you point it — there is no ingestion endpoint.

## Engine additions (log ingestion & regressions)

- Parses JSON / NDJSON / plain stack traces locally, scrubs PII before storage, and groups by a normalised fingerprint (ids, numbers, UUIDs, URLs, line numbers removed).
- Regression counter + top-culprit report; alert payload JSON export for your own webhook.
- Still local: ingestion is paste/import in this browser — there is no hosted endpoint receiving events from your production apps, and grouping is heuristic (normalised title + culprit), not ML-based.
