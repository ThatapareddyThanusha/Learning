"""
Upgrid Backend — Projects Router
GET    /api/projects
POST   /api/projects
GET    /api/projects/{id}
PUT    /api/projects/{id}
DELETE /api/projects/{id}
GET    /api/projects/module/{module_id}
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from datetime import datetime, timezone

from database.db import get_db
from database.models import User, UserProject, ProjectStatus
from database.schemas import ProjectCreate, ProjectUpdate, ProjectOut
from services.auth_service import get_current_user

router = APIRouter(prefix="/api/projects", tags=["projects"])


@router.get("", response_model=List[ProjectOut])
async def get_all_projects(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(UserProject)
        .where(UserProject.user_id == current_user.id)
        .order_by(UserProject.created_at.desc())
    )
    return result.scalars().all()


@router.get("/module/{module_id}", response_model=List[ProjectOut])
async def get_projects_by_module(
    module_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(UserProject).where(
            UserProject.user_id == current_user.id,
            UserProject.module_id == module_id,
        )
    )
    return result.scalars().all()


@router.post("", response_model=ProjectOut, status_code=status.HTTP_201_CREATED)
async def create_project(
    payload: ProjectCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    project = UserProject(
        user_id=current_user.id,
        module_id=payload.module_id,
        title=payload.title,
        description=payload.description,
        tags=payload.tags,
        github_url=payload.github_url,
        demo_url=payload.demo_url,
        difficulty=payload.difficulty,
        estimated_hours=payload.estimated_hours,
    )
    db.add(project)
    await db.flush()
    await db.refresh(project)
    return project


@router.get("/{project_id}", response_model=ProjectOut)
async def get_project(
    project_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(UserProject).where(
            UserProject.id == project_id,
            UserProject.user_id == current_user.id,
        )
    )
    project = result.scalar_one_or_none()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project


@router.put("/{project_id}", response_model=ProjectOut)
async def update_project(
    project_id: int,
    payload: ProjectUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(UserProject).where(
            UserProject.id == project_id,
            UserProject.user_id == current_user.id,
        )
    )
    project = result.scalar_one_or_none()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    if payload.title is not None:
        project.title = payload.title
    if payload.description is not None:
        project.description = payload.description
    if payload.status is not None:
        project.status = payload.status
        if payload.status == ProjectStatus.IN_PROGRESS and not project.started_at:
            project.started_at = datetime.now(timezone.utc)
        elif payload.status == ProjectStatus.COMPLETED and not project.completed_at:
            project.completed_at = datetime.now(timezone.utc)
    if payload.tags is not None:
        project.tags = payload.tags
    if payload.github_url is not None:
        project.github_url = payload.github_url
    if payload.demo_url is not None:
        project.demo_url = payload.demo_url
    if payload.actual_hours is not None:
        project.actual_hours = payload.actual_hours

    await db.flush()
    await db.refresh(project)
    return project


@router.delete("/{project_id}", status_code=204)
async def delete_project(
    project_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(UserProject).where(
            UserProject.id == project_id,
            UserProject.user_id == current_user.id,
        )
    )
    project = result.scalar_one_or_none()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    await db.delete(project)
