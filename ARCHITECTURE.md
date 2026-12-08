# Architecture

- `frontend/`: React + TypeScript SPA. `src/services/threats.ts` loads threat-list summaries from the API. `src/content/threats.ts` still holds the local lesson copy and category choices. Guest progress lives in the browser only.
- `backend/app/api/`: versioned FastAPI routes.
- `backend/app/services/threat_catalog.py`: public catalog data and filtering.
- `backend/app/schemas/`: response validation.
- `docker-compose.yml`: local PostgreSQL service definition, not yet connected to app code.

Public reads are anonymous. There are currently no private user records, authentication, or admin routes.

The explorer request base is configured with `VITE_API_BASE_URL` and defaults to `http://localhost:8000/api/v1`. The API currently returns only catalog summaries; lesson content is not yet served from the backend.
