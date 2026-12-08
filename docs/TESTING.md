# Testing

Frontend: `cd frontend; npm.cmd run build` and `npm.cmd test`.

Backend: `cd backend; python -m pip install -e ".[dev]"; python -m pytest`.

Verified on 2026-12-08: frontend production build passed, frontend tests passed (8 across 3 files), ESLint passed, backend tests passed (3; one Starlette/httpx deprecation warning), and `npm audit` reported zero vulnerabilities. A local live API GET and CORS OPTIONS request from the configured frontend origin returned HTTP 200. Automated browser journeys and accessibility audits are not implemented yet. Docker is unavailable in the development environment, so PostgreSQL startup and migrations were not tested.
