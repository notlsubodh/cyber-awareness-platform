# Project status

Last updated: 2026-12-08

## Implemented

- React, TypeScript and Vite app with responsive editorial dark theme and a light theme toggle.
- English, Nepali and Hindi language selector; currently only core navigation labels have translations.
- Searchable and category-filtered 30-topic curated taxonomy, on both the frontend and public API.
- Shared lesson experience with warning signs, defensive response steps, a fictional example, a simple knowledge check, related topics, bookmark and completion state.
- Browser-local guest progress, recovery guidance, 404 page, reduced-motion CSS support.
- FastAPI health and read-only catalog endpoints with input bounds, CORS allow-list and API docs.
- Threat explorer loads catalog results from FastAPI, including server-side search/category filtering and loading/error/retry states.
- Docker Compose PostgreSQL development service definition and environment example.

## Not implemented

PostgreSQL persistence, SQLAlchemy models, Alembic migrations, account/session security, user dashboard, server-side quiz scoring/history, certificates, achievements, administration, complete translations, full researched lessons served by the API, full-source research library, advanced visual simulations, CI, Playwright journeys, deployment pipeline, and production monitoring.

## Environment and checks

Repository baseline on 2026-12-08: branch `main`, clean before this phase, tracking `origin/main` at `ad3b95e`. Node v24.19.0, npm 11.17.0, Python 3.14.3. Docker is not installed or on PATH. After API integration: frontend production build passed; frontend tests 8 passed; ESLint passed; backend tests 3 passed with one Starlette/httpx deprecation warning; npm audit reports zero vulnerabilities. A live local API GET and CORS OPTIONS check for `http://localhost:5173` both returned HTTP 200. PostgreSQL, migrations, and browser Playwright journeys remain unverified/not implemented.
