# API

Base path: `/api/v1`.

- `GET /health` — service health.
- `GET /threats?q={text}&category={category}` — public catalog; either query parameter is optional. Each record includes `status` (`published` or `overview`) and `minutes` (null when no reviewed lesson duration is available).
- `GET /threats/{slug}` — one topic or a structured 404 response.

Interactive schema: `/docs`. These endpoints serve catalog content only; no user progress is stored server-side.

The frontend threat explorer calls `GET /threats` and sends category and search filters to the API. Configure its base URL with `VITE_API_BASE_URL` (default `http://localhost:8000/api/v1`). Lesson text and the homepage's featured topics remain bundled in the frontend for now.
