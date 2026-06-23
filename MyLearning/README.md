# Upgrid — AI/ML Learning Platform

> A comprehensive, multi-user learning hub for mastering AI/ML engineering skills.  
> Built from 8 real job descriptions — every skill in this platform is demanded by employers right now.

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ ([Download](https://nodejs.org))
- **Python** 3.11+ ([Download](https://python.org))
- **PostgreSQL** 15+ ([Download](https://postgresql.org) or use Docker)

---

### 1. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv .venv

# Activate (Windows)
.venv\Scripts\activate
# Activate (Mac/Linux)
source .venv/bin/activat

# Install dependencies (pip or uv both work)
pip install -r requirements.txt
# -- OR with uv --
# uv pip install -r requirements.txt

# Copy env file and fill in your values
copy .env.example .env

# Start the backend
uvicorn main:app --reload --port 8000
```

API docs available at: **http://localhost:8000/api/docs**

---

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

App available at: **http://localhost:3000**

---

### 3. Database Setup

Make sure PostgreSQL is running and create the database:

```sql
CREATE DATABASE upgrid;
```

Update `DATABASE_URL` in `backend/.env` with your PostgreSQL credentials.  
Tables are auto-created on first backend startup.

---

### 4. Docker (One Command) — Optional

```bash
# Start everything (DB + backend + frontend)
docker-compose up -d

# Stop
docker-compose down
```

---

## 📁 Project Structure

```
MyLearning/
├── frontend/                 # Next.js 14 + TypeScript
│   └── src/
│       ├── app/              # 17 module pages + auth
│       ├── components/       # Layout, modules, UI
│       └── lib/              # API client, store, types
│
├── backend/                  # FastAPI (Python)
│   ├── main.py               # Entry point
│   ├── config.py             # Settings
│   ├── database/             # SQLAlchemy models + schemas
│   ├── routers/              # API endpoints (one per domain)
│   ├── services/             # Business logic
│   └── data/                 # Static module definitions
│
└── docker-compose.yml        # Full stack in one command
```

---

## 🧠 Learning Modules

| Module | JD Demand | Priority |
|--------|-----------|----------|
| 🐍 Python Foundation | 8/8 | Critical |
| 🔍 RAG | 7/8 | Critical |
| 🤖 LLMs | 8/8 | Critical |
| 🔗 LangChain | 6/8 | Critical |
| 🕸️ LangGraph | 3/8 | Important |
| 🖥️ MCP Servers | 2/8 | Useful |
| 🛡️ Evals & Guardrails | 3/8 | Important |
| 👥 AI Agents | 5/8 | High |
| 🗃️ Vector DBs | 6/8 | Critical |
| ⚡ APIs (w/ tester) | 7/8 | Critical |
| 🧠 AI/ML Concepts | 7/8 | Critical |
| 📊 DSA | 3/8 | Important |
| ⚙️ MLOps | 3/8 | Important |
| ☁️ Cloud & DevOps | 7/8 | Critical |
| 🔒 Security | 3/8 | Important |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 + TypeScript |
| Styling | Tailwind CSS + Radix UI |
| State | Zustand + React Query |
| Backend | FastAPI (Python) |
| Database | PostgreSQL + SQLAlchemy |
| Auth | JWT (OAuth2 later) |
| Themes | Dark + Light mode |

---

## 🔑 Environment Variables

Copy `backend/.env.example` to `backend/.env` and fill in:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `SECRET_KEY` | JWT signing secret (make it long & random) |
| `OPENAI_API_KEY` | Add when learning LLMs module |
| `ANTHROPIC_API_KEY` | Add when learning Claude |
| `GEMINI_API_KEY` | Add when learning Gemini |

---

## 📈 Adding AI Code (As You Learn)

Each module's backend code lives in its own service file:

| Module | File to edit |
|--------|-------------|
| RAG | `backend/services/rag_service.py` |
| LLMs | `backend/services/llm_service.py` |
| LangChain | `backend/services/langchain_service.py` |
| Agents | `backend/services/agent_service.py` |

---

*Built with ❤️ for AI/ML career transition*
