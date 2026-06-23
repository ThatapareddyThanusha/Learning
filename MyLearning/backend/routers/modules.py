"""
Upgrid Backend — Modules Router
GET /api/modules
GET /api/modules/{module_id}
"""
from fastapi import APIRouter, HTTPException
from data.modules_data import MODULES_DATA

router = APIRouter(prefix="/api/modules", tags=["modules"])


@router.get("")
async def get_all_modules():
    return {"modules": MODULES_DATA, "total": len(MODULES_DATA)}


@router.get("/{module_id}")
async def get_module(module_id: str):
    module = next((m for m in MODULES_DATA if m["id"] == module_id), None)
    if not module:
        raise HTTPException(status_code=404, detail=f"Module '{module_id}' not found")
    return module
