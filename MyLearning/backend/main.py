"""
Upgrid Backend — FastAPI Application Entry Point
Run with: uvicorn main:app --reload --port 8000
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from config import get_settings
from database.db import init_db
from routers.auth import router as auth_router
from routers.modules import router as modules_router
from routers.progress import router as progress_router
from routers.projects import router as projects_router
from routers.stubs import (
    rag_router, llm_router, langchain_router,
    langgraph_router, agents_router, code_router,
)
from routers.databases import databases_router

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup & shutdown events"""
    try:
        await init_db()
        print("Database tables verified/created.")
    except Exception as e:
        print(f"Warning: Could not connect to database on startup: {e}")
        print("   The app will still run, but database operations will fail until PostgreSQL is running.")
    print(f"Upgrid API started — {settings.app_name} v{settings.app_version}")
    yield
    print("Upgrid API shutting down")


app = FastAPI(
    title="Upgrid API",
    description="AI/ML Learning Platform Backend",
    version=settings.app_version,
    lifespan=lifespan,
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

# ─── CORS ─────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Routers ──────────────────────────────────────────────────────────────────
app.include_router(auth_router)
app.include_router(modules_router)
app.include_router(progress_router)
app.include_router(projects_router)
app.include_router(rag_router)
app.include_router(llm_router)
app.include_router(langchain_router)
app.include_router(langgraph_router)
app.include_router(agents_router)
app.include_router(code_router)
app.include_router(databases_router)


@app.get("/")
async def root():
    return {
        "app": settings.app_name,
        "version": settings.app_version,
        "docs": "/api/docs",
        "status": "running",
    }


@app.get("/health")
async def health():
    return {"status": "healthy", "app": settings.app_name}
