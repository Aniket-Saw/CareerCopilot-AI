# CareerPilot AI

An intelligent career discovery, opportunity matching, company research, and personalized outreach platform.

## Milestone 1: Full-stack foundation

- FastAPI backend
- React + TypeScript + Vite frontend
- PostgreSQL 16 via Docker Compose
- SQLAlchemy 2 and Alembic
- Health checks for API and database
- Environment-based configuration

## Prerequisites (Windows)

Install:

1. Python 3.12
2. Node.js 20 LTS or newer
3. Docker Desktop (WSL2 backend recommended)
4. Git
5. Visual Studio Code

## 1. Start PostgreSQL

From the project root:

```powershell
Copy-Item .env.example .env
docker compose up -d db
docker compose ps
```

## 2. Start the backend

Open a PowerShell terminal:

```powershell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
alembic upgrade head
uvicorn app.main:app --reload
```

If PowerShell blocks activation, run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

Backend:

- API: http://127.0.0.1:8000
- Swagger docs: http://127.0.0.1:8000/docs
- Health: http://127.0.0.1:8000/health

## 3. Start the frontend

Open a second PowerShell terminal:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Frontend: http://localhost:5173

## 4. Verify the milestone

1. Ensure Docker reports the `careerpilot-db` container as healthy.
2. Open http://127.0.0.1:8000/health and check `status` is `ok` and `database` is `connected`.
3. Open http://localhost:5173 and confirm the dashboard reports the API and database as online.
   w

## Project structure

```text
careerpilot-ai/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── alembic/
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   ├── package.json
│   └── .env.example
├── docs/
├── docker-compose.yml
├── .env.example
└── README.md
```

## Security notes

- Never commit `.env` files or API keys.
- `.env.example` contains placeholders only.
- Do not send outreach automatically in the MVP; drafts will require human approval.
- Use only appropriately sourced contact data and respect applicable privacy and anti-spam requirements.

## Next milestones

- Milestone 2: Resume upload, parsing, and candidate profile.
- Milestone 3: HR CSV/Excel ingestion and contact deduplication.
- Milestone 4: Public opportunity ingestion.
- Milestone 5: Baseline and semantic job matching.
- Milestone 6: Evidence-backed research and LangGraph workflow.
- Milestone 7: Outreach drafts, approval, and CRM.
