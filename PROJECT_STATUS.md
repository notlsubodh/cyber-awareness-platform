# Project status

Last updated: 2026-12-08

## Implemented

- React, TypeScript and Vite app with responsive editorial dark theme and a light theme toggle.
- English, Nepali and Hindi language selector; progress actions and some core navigation labels are translated. Lesson bodies and much of the application remain English.
- Searchable and category-filtered 30-topic curated taxonomy, on both the frontend and public API.
- Shared lesson page with topic-specific warning signs and defensive response steps, related topics and bookmarks; the reviewed Email phishing lesson adds an annotated fictional email, timeline, knowledge check and completion tracking.
- Browser-local guest progress, recovery guidance, 404 page, reduced-motion CSS support. Progress v2 tracks completed published lessons separately from explored topic overviews, with migration from earlier storage formats.
- FastAPI health and read-only catalog endpoints with input bounds, CORS allow-list and API docs.
- Threat explorer loads catalog results from FastAPI, including server-side search/category filtering and loading/error/retry states.
- Typed, versioned guest progress service with validation, migration from the earlier storage format, and recovery from malformed or unavailable browser storage.
- A dashboard calculates overall engagement across the 30 catalog items (published lesson completion plus overview exploration), while separately reporting full lessons completed and overview topics explored. It shows category and eight learning-path progress, continue learning, recent events, and milestones.
- A dedicated saved-topics page supports persistent save/remove actions independently of completion.
- One reviewed, sourced Email phishing lesson with a fictional annotated email, timeline, prevention/recovery guidance, misconceptions, and a knowledge check; the other 29 pages are clearly labeled topic overviews. Overview exploration does not count as full lesson completion.
- Eight curated learning paths are available from the dashboard; selecting a path filters the threat explorer and displays progress for its assigned topics.
- Added a local CyberLens SVG favicon.
- Docker Compose PostgreSQL development service definition and environment example.

## Not implemented

PostgreSQL persistence, SQLAlchemy models, Alembic migrations, account/session security, server-side quiz scoring/history, certificates, administration, complete translations, 29 full researched lessons, the full source library, advanced visual simulations, CI, Playwright journeys, deployment pipeline, and production monitoring. Dashboard and saved content are guest-only in browser storage. Only the published Email phishing lesson supports full completion; topic overviews can be marked explored.

## Environment and checks

Verified 2026-12-08: TypeScript production build passed; frontend tests 37 passed across 9 files; ESLint passed; backend tests 3 passed with one Starlette/httpx deprecation warning. The latest `npm audit` attempt could not reach the npm advisory endpoint, so no current audit result is available. Live HTTP checks previously returned 200 for the frontend root, favicon, filtered API GET and API CORS preflight. Compose configuration validation passed with a temporary password. PostgreSQL startup and migrations remain unverified; browser Playwright journeys are not configured.
