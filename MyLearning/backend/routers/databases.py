"""Upgrid — Databases router: info endpoint + connection string helper"""
from fastapi import APIRouter

databases_router = APIRouter(prefix="/api/databases", tags=["databases"])

@databases_router.get("/")
async def databases_info():
    return {
        "module": "Databases",
        "status": "active",
        "message": "Database connection guides and POC snippets",
        "supported": [
            {
                "name": "PostgreSQL",
                "icon": "🐘",
                "type": "SQL / Relational",
                "jd_frequency": 5,
                "install": "pip install psycopg2-binary asyncpg sqlalchemy",
                "connection_string": "postgresql+asyncpg://user:password@localhost:5432/dbname",
            },
            {
                "name": "MongoDB",
                "icon": "🍃",
                "type": "NoSQL / Document",
                "jd_frequency": 5,
                "install": "pip install motor pymongo",
                "connection_string": "mongodb://user:password@localhost:27017/dbname",
            },
            {
                "name": "Redis",
                "icon": "⚡",
                "type": "In-Memory / Cache",
                "jd_frequency": 4,
                "install": "pip install redis[asyncio]",
                "connection_string": "redis://localhost:6379/0",
            },
            {
                "name": "DynamoDB",
                "icon": "☁️",
                "type": "AWS NoSQL / Key-Value",
                "jd_frequency": 3,
                "install": "pip install boto3 aioboto3",
                "connection_string": "AWS_REGION + IAM credentials",
            },
            {
                "name": "SQLite",
                "icon": "📦",
                "type": "SQL / Embedded",
                "jd_frequency": 2,
                "install": "pip install aiosqlite",
                "connection_string": "sqlite+aiosqlite:///./local.db",
            },
            {
                "name": "Chroma",
                "icon": "🔮",
                "type": "Vector Database",
                "jd_frequency": 5,
                "install": "pip install chromadb",
                "connection_string": "chromadb.Client() — no string needed",
            },
        ],
    }
