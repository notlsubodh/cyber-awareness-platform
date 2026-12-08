# CyberLens

CyberLens is a beginner-friendly, multilingual cybersecurity-awareness learning platform. The current foundation includes a responsive React site, 30-topic curated catalog, educational lesson pages, safe fictional examples, guest progress stored on the current browser, recovery guidance, and a read-only FastAPI catalog.

## Run locally

Requirements: Node.js 20 or later, Python 3.12 or later. From PowerShell:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

In another terminal, start the API:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -e ".[dev]"
python -m uvicorn app.main:app --reload --port 8000
```

Visit http://localhost:5173. The public API docs are at http://localhost:8000/docs. PostgreSQL is not yet connected to app services; the Compose file prepares a local database for the next implementation phase.

The threat explorer loads catalog results from FastAPI. Its default API address is `http://localhost:8000/api/v1`; to change it, copy `frontend/.env.example` to `frontend/.env` and edit `VITE_API_BASE_URL`. The dashboard and saved list are guest-only and persist in versioned local browser storage.

## Learning experience

Browsing does not require an account. Lesson bookmarks and completion markers are kept in local browser storage and do not sync to another device. Demo messages and identities are fictional. Never enter real passwords, one-time codes, or payment details into educational examples.

## Project status

See [PROJECT_STATUS.md](PROJECT_STATUS.md) for implemented features and limitations. This is an early development foundation, not a production-ready platform.
