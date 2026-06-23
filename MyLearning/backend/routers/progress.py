"""
Upgrid Backend — Progress Router
GET  /api/progress
GET  /api/progress/{module_id}
PUT  /api/progress/{skill_id}
POST /api/progress/bulk
GET  /api/dashboard
POST /api/progress/sessions
"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from datetime import datetime, timezone

from database.db import get_db
from database.models import User, SkillProgress, StudySession, SkillStatus, ProficiencyLevel
from database.schemas import (
    SkillProgressOut, SkillProgressUpdate, BulkSkillProgressUpdate,
    StudySessionCreate, StudySessionOut, DashboardStats
)
from services.auth_service import get_current_user
from services.progress_service import get_or_create_skill_progress, calculate_dashboard_stats
from data.modules_data import MODULES_DATA

router = APIRouter(prefix="/api/progress", tags=["progress"])


@router.get("/dashboard", response_model=DashboardStats)
async def get_dashboard(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    stats = await calculate_dashboard_stats(db, current_user.id)
    return stats


@router.get("", response_model=List[SkillProgressOut])
async def get_all_progress(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(SkillProgress).where(SkillProgress.user_id == current_user.id)
    )
    return result.scalars().all()


@router.get("/{module_id}", response_model=List[SkillProgressOut])
async def get_module_progress(
    module_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(SkillProgress).where(
            SkillProgress.user_id == current_user.id,
            SkillProgress.module_id == module_id,
        )
    )
    return result.scalars().all()


@router.put("/{skill_id}", response_model=SkillProgressOut)
async def update_skill_progress(
    skill_id: str,
    payload: SkillProgressUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # Find module_id from static data
    module_id = None
    for m in MODULES_DATA:
        for s in m.get("skills", []):
            if s["id"] == skill_id:
                module_id = m["id"]
                break
        if module_id:
            break

    if not module_id:
        raise HTTPException(status_code=404, detail=f"Skill '{skill_id}' not found")

    progress = await get_or_create_skill_progress(db, current_user.id, skill_id, module_id)

    if payload.status is not None:
        progress.status = payload.status
        if payload.status == SkillStatus.IN_PROGRESS and not progress.last_studied_at:
            progress.last_studied_at = datetime.now(timezone.utc)
        elif payload.status == SkillStatus.COMPLETED:
            progress.completed_at = datetime.now(timezone.utc)
    if payload.proficiency is not None:
        progress.proficiency = payload.proficiency
    if payload.time_spent_mins is not None:
        progress.time_spent_mins += payload.time_spent_mins
    if payload.notes is not None:
        progress.notes = payload.notes

    await db.flush()
    await db.refresh(progress)
    return progress


@router.post("/bulk", status_code=200)
async def bulk_update_progress(
    payload: BulkSkillProgressUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Used during onboarding skill gap assessment"""
    updated = []
    for skill_data in payload.skills:
        skill_id = skill_data.get("skill_id")
        module_id = skill_data.get("module_id")
        if not skill_id or not module_id:
            continue
        progress = await get_or_create_skill_progress(db, current_user.id, skill_id, module_id)
        if "status" in skill_data:
            progress.status = SkillStatus(skill_data["status"])
        if "proficiency" in skill_data:
            progress.proficiency = ProficiencyLevel(skill_data["proficiency"])
        updated.append(skill_id)

    await db.flush()
    return {"updated": len(updated), "skill_ids": updated}


@router.post("/sessions", response_model=StudySessionOut, status_code=201)
async def log_study_session(
    payload: StudySessionCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    session = StudySession(
        user_id=current_user.id,
        module_id=payload.module_id,
        skill_id=payload.skill_id,
        duration_mins=payload.duration_mins,
        notes=payload.notes,
        session_date=payload.session_date or datetime.now(timezone.utc),
    )
    db.add(session)
    await db.flush()
    await db.refresh(session)
    return session
