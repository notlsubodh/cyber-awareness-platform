# Architecture

- `frontend/`: React + TypeScript SPA. `src/content/threats.ts` is the structured learning catalog; shared routes render it. Guest progress lives in the browser only.
- `backend/app/api/`: versioned FastAPI routes.
- `backend/app/services/threat_catalog.py`: public catalog data and filtering.
- `backend/app/schemas/`: response validation.
- `docker-compose.yml`: local PostgreSQL service definition, not yet connected to app code.

Public reads are anonymous. There are currently no private user records, authentication, or admin routes.
