# API

Base path: `/api/v1`.

- `GET /health` — service health.
- `GET /threats?q={text}&category={category}` — public catalog; either query parameter is optional.
- `GET /threats/{slug}` — one topic or a structured 404 response.

Interactive schema: `/docs`. These endpoints serve catalog content only; no user progress is stored server-side.
