# Architecture

- `frontend/`: React + TypeScript SPA. `src/services/threats.ts` loads threat-list summaries from the API. `src/content/threats.ts` still holds the local lesson copy and category choices. Guest progress lives in the browser only.
- `frontend/src/services/progress.ts`: typed v2 local progress store. It validates and migrates v1 and legacy storage; full lesson completion and overview exploration are distinct records.
- `frontend/src/features/dashboard/` and `frontend/src/features/bookmarks/`: learner dashboard and saved-topic page.
- `frontend/src/features/learning/LessonPage.tsx`: published lesson and honest overview experience.
- `backend/app/api/`: versioned FastAPI routes.
- `backend/app/services/threat_catalog.py`: public catalog data and filtering.
- `backend/app/schemas/`: response validation.
- `docker-compose.yml`: local PostgreSQL service definition, not yet connected to app code.

Public reads are anonymous. There are currently no private user records, authentication, or admin routes.

The explorer request base is configured with `VITE_API_BASE_URL` and defaults to `http://localhost:8000/api/v1`. The API currently returns catalog summaries and publication status; lesson content is not yet served from the backend. Dashboard engagement uses the 30-item catalog: published lesson completion plus overview exploration, shown as separate counts. Eight curated paths link into a filtered explorer view.
