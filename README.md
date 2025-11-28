# Smart Meeting & Productivity Assistant

Monorepo for a collaboration platform that schedules meetings intelligently, extracts tasks from meeting notes, and shares productivity insights in real-time.

## Structure

- `frontend/` – Next.js 15 + Tailwind UI for scheduling, dashboards, and notifications.
- `backend/` – Node.js (Express + PostgreSQL) API handling meetings, tasks, insights, and integrations.
- `nlp_service/` – FastAPI microservice for NLP-powered task extraction.

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend API
```bash
cd backend
cp .env.example .env # update DATABASE_URL etc.
npm install
npm run dev
```

### NLP Service
```bash
cd nlp_service
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

## Next Steps

1. Connect backend to PostgreSQL schema for meetings/tasks.
2. Integrate backend ↔ NLP service via internal requests or message queue.
3. Wire frontend data fetching (React Query / server actions) to API endpoints.
4. Add real-time updates (WebSockets) for live agendas and task boards.
