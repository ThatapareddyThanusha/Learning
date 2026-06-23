"""Upgrid Backend — Stub routers for future AI modules"""
from fastapi import APIRouter

# ── RAG Router ────────────────────────────────────────────────────────────────
rag_router = APIRouter(prefix="/api/rag", tags=["rag"])

@rag_router.get("/")
async def rag_info():
    return {
        "module": "RAG",
        "status": "placeholder",
        "message": "Wire in your RAG pipeline here as you learn the module",
        "endpoints_coming": ["/ingest", "/query", "/pipeline-status"],
    }

# ── LLM Router ────────────────────────────────────────────────────────────────
llm_router = APIRouter(prefix="/api/llm", tags=["llm"])

@llm_router.get("/")
async def llm_info():
    return {
        "module": "LLMs",
        "status": "placeholder",
        "message": "Wire in OpenAI/Claude/Gemini calls here",
        "endpoints_coming": ["/chat", "/embed", "/complete"],
    }

# ── LangChain Router ──────────────────────────────────────────────────────────
langchain_router = APIRouter(prefix="/api/langchain", tags=["langchain"])

@langchain_router.get("/")
async def langchain_info():
    return {
        "module": "LangChain",
        "status": "placeholder",
        "message": "Wire in LangChain chains and agents here",
        "endpoints_coming": ["/chain/run", "/agent/run", "/memory"],
    }

# ── LangGraph Router ──────────────────────────────────────────────────────────
langgraph_router = APIRouter(prefix="/api/langgraph", tags=["langgraph"])

@langgraph_router.get("/")
async def langgraph_info():
    return {
        "module": "LangGraph",
        "status": "placeholder",
        "message": "Wire in LangGraph state machines here",
        "endpoints_coming": ["/graph/run", "/graph/state"],
    }

# ── Agents Router ─────────────────────────────────────────────────────────────
agents_router = APIRouter(prefix="/api/agents", tags=["agents"])

@agents_router.get("/")
async def agents_info():
    return {
        "module": "AI Agents",
        "status": "placeholder",
        "message": "Wire in CrewAI / AutoGen agents here",
        "endpoints_coming": ["/crew/run", "/autogen/run", "/agent/status"],
    }

# ── Code Runner Router ────────────────────────────────────────────────────────
code_router = APIRouter(prefix="/api/code", tags=["code-runner"])

@code_router.get("/")
async def code_info():
    return {
        "module": "Code Runner",
        "status": "placeholder",
        "message": "Live code execution coming in Phase 2",
        "endpoints_coming": ["/run", "/ws/terminal"],
    }
