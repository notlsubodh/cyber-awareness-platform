# Changelog

## Unreleased

- Added progress v2 with separate, idempotent lesson completion and overview exploration, including migration of existing guest progress.
- Added eight curated learning paths with per-path exploration/completion counts and filtered explorer links.
- Updated dashboard totals to derive from all 30 catalog records and distinguish finished lessons from explored overview topics.
- Made lesson and topic progress actions available at both the start and end of their content, and added progress-state translations.
- Expanded progress, path, dashboard, explorer, saved-content, and lesson interaction tests.

## 0.3.0 — 2026-12-08

- Added a validated, versioned guest-progress store with migration and persistence tests.
- Added the learner dashboard and saved-topics page, with consistent completion rules.
- Published a researched Email phishing lesson and marked the remaining topics as overviews.
- Added an accessible fictional email annotation exercise and a local SVG favicon.
- Added backend publication status and nullable reading-time metadata.

## 0.2.0 — 2026-12-08

- Connected threat explorer search and category filtering to the FastAPI catalog.
- Added API loading, validation, error and retry handling with service tests.
- Documented the frontend API base URL.

## 0.1.0 — 2026-12-04

- Added the initial responsive public learning experience and 30-topic catalog.
- Added guest-only local lesson progress, safe fictional lesson examples, recovery guidance, and a read-only API.
- Added local development configuration and project documentation.
- Updated the frontend toolchain to patched versions; `npm audit` now reports zero vulnerabilities.
