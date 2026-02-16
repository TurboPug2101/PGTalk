PGTalk / The Lobby
===================

PGTalk (codename **The Lobby**) is a hyper-local “Community-as-a-Service” platform
for PG and co-living residents in Bangalore. It turns common rooms and terraces
into micro-campuses by hosting curated tech, social, and life-ops events
directly inside the building.

## Stack

- Frontend: React (Vite) + TypeScript + Tailwind CSS
- Backend: FastAPI (Python)
- Database: SQLite via SQLAlchemy ORM (designed to be easily switchable to PostgreSQL)

## Apps

- **Landing / Resident Experience**
  - `GET /` – Marketing + PG code entry
  - `GET /dashboard` – Location-gated resident event feed
  - `GET /speakers` – “Host a Session” page for individual speakers
  - `GET /startups` – B2B “For Startups” page

- **Backend APIs** (examples)
  - `GET /pg/{code}/events` – Events for a PG location (by code)
  - `POST /speakers` – Register speaker interest
  - `POST /startups/leads` – Capture startup leads

## Local Development

### Prerequisites

- Node.js (for the Vite frontend)
- Python 3.10+ (for FastAPI backend)

### Environment

Create a `.env` file at the project root:

```bash
DATABASE_URL=sqlite:///./pgtalk.db
BACKEND_CORS_ORIGINS=http://localhost:5173
```

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API will be available at `http://127.0.0.1:8000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The web app will be available at `http://localhost:5173`.

### Notes

- SQLite is used for local development; the SQLAlchemy models are written so
  that switching to PostgreSQL is straightforward by updating `DATABASE_URL`.
- CORS is configured in the FastAPI app to allow the Vite dev server origin.

