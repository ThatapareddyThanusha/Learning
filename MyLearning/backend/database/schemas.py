"""
Upgrid Backend — Pydantic Schemas
Request/response models for all API endpoints
"""
from __future__ import annotations
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, EmailStr, Field
from database.models import SkillStatus, ProjectStatus, CertStatus, ProficiencyLevel


# ─── Auth Schemas ─────────────────────────────────────────────────────────────

class UserRegister(BaseModel):
    email: EmailStr
    username: str = Field(min_length=3, max_length=50)
    password: str = Field(min_length=8)
    full_name: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: "UserOut"


class UserOut(BaseModel):
    id: int
    email: str
    username: str
    full_name: Optional[str]
    avatar_url: Optional[str]
    is_onboarded: bool
    theme_preference: str
    created_at: datetime

    class Config:
        from_attributes = True


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    theme_preference: Optional[str] = None
    is_onboarded: Optional[bool] = None


# ─── Skill Progress Schemas ────────────────────────────────────────────────────

class SkillProgressOut(BaseModel):
    id: int
    skill_id: str
    module_id: str
    status: SkillStatus
    proficiency: ProficiencyLevel
    time_spent_mins: int
    notes: Optional[str]
    last_studied_at: Optional[datetime]
    completed_at: Optional[datetime]
    updated_at: datetime

    class Config:
        from_attributes = True


class SkillProgressUpdate(BaseModel):
    status: Optional[SkillStatus] = None
    proficiency: Optional[ProficiencyLevel] = None
    time_spent_mins: Optional[int] = None
    notes: Optional[str] = None


class BulkSkillProgressUpdate(BaseModel):
    skills: List[dict]  # [{skill_id, module_id, status, proficiency}]


# ─── Project Schemas ──────────────────────────────────────────────────────────

class ProjectCreate(BaseModel):
    module_id: str
    title: str = Field(min_length=3, max_length=300)
    description: Optional[str] = None
    tags: Optional[List[str]] = []
    github_url: Optional[str] = None
    demo_url: Optional[str] = None
    difficulty: str = "intermediate"
    estimated_hours: Optional[int] = None


class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[ProjectStatus] = None
    tags: Optional[List[str]] = None
    github_url: Optional[str] = None
    demo_url: Optional[str] = None
    actual_hours: Optional[int] = None


class ProjectOut(BaseModel):
    id: int
    module_id: str
    title: str
    description: Optional[str]
    status: ProjectStatus
    tags: Optional[List[str]]
    github_url: Optional[str]
    demo_url: Optional[str]
    difficulty: str
    estimated_hours: Optional[int]
    actual_hours: Optional[int]
    is_template: bool
    started_at: Optional[datetime]
    completed_at: Optional[datetime]
    created_at: datetime

    class Config:
        from_attributes = True


# ─── Study Session Schemas ────────────────────────────────────────────────────

class StudySessionCreate(BaseModel):
    module_id: str
    skill_id: Optional[str] = None
    duration_mins: int = Field(gt=0)
    notes: Optional[str] = None
    session_date: Optional[datetime] = None


class StudySessionOut(BaseModel):
    id: int
    module_id: str
    skill_id: Optional[str]
    duration_mins: int
    notes: Optional[str]
    session_date: datetime

    class Config:
        from_attributes = True


# ─── Certification Schemas ────────────────────────────────────────────────────

class CertCreate(BaseModel):
    name: str
    provider: str
    target_date: Optional[datetime] = None
    notes: Optional[str] = None


class CertUpdate(BaseModel):
    status: Optional[CertStatus] = None
    target_date: Optional[datetime] = None
    completed_date: Optional[datetime] = None
    cert_url: Optional[str] = None
    notes: Optional[str] = None


class CertOut(BaseModel):
    id: int
    name: str
    provider: str
    status: CertStatus
    target_date: Optional[datetime]
    completed_date: Optional[datetime]
    cert_url: Optional[str]
    notes: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


# ─── Note Schemas ─────────────────────────────────────────────────────────────

class NoteCreate(BaseModel):
    module_id: str
    skill_id: Optional[str] = None
    title: str
    content: str
    tags: Optional[List[str]] = []


class NoteOut(BaseModel):
    id: int
    module_id: str
    skill_id: Optional[str]
    title: str
    content: str
    tags: Optional[List[str]]
    is_pinned: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# ─── Dashboard Schema ─────────────────────────────────────────────────────────

class DashboardStats(BaseModel):
    job_readiness_pct: float
    total_skills: int
    completed_skills: int
    in_progress_skills: int
    total_projects: int
    completed_projects: int
    in_progress_projects: int
    total_study_hours: float
    current_streak_days: int
    completed_certs: int
    total_certs: int
    module_progress: List[dict]  # [{module_id, name, pct}]
    recent_sessions: List[dict]
    priority_skills: List[dict]
