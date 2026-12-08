# Testing

Frontend: `cd frontend; npm.cmd run build` and `npm.cmd test`.

Backend: `cd backend; python -m pip install -e ".[dev]"; python -m pytest`.

Verified on 2026-12-08: frontend production build passed, frontend tests passed (37 across 9 files), ESLint passed, and backend tests passed (3; one Starlette/httpx deprecation warning). The latest `npm audit` attempt failed to reach the npm advisory endpoint; it did not return a vulnerability result. Live local checks previously returned HTTP 200 for the frontend root, favicon, filtered API GET, and API CORS OPTIONS request from the configured frontend origin. Compose configuration validation passed with a temporary password. Automated browser journeys and accessibility audits are not implemented yet. The Docker CLI is installed, but access to the Docker engine pipe was denied, so PostgreSQL startup and migrations were not tested.
