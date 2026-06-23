"""
Upgrid Backend — Progress Service
Business logic for skill progress and dashboard stats
"""
from datetime import datetime, timedelta, timezone
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from database.models import (
    SkillProgress, UserProject, StudySession, UserCertification,
    SkillStatus, ProjectStatus, CertStatus, ProficiencyLevel
)
from data.modules_data import MODULES_DATA


async def get_or_create_skill_progress(
    db: AsyncSession, user_id: int, skill_id: str, module_id: str
) -> SkillProgress:
    result = await db.execute(
        select(SkillProgress).where(
            SkillProgress.user_id == user_id,
            SkillProgress.skill_id == skill_id,
        )
    )
    progress = result.scalar_one_or_none()
    if not progress:
        progress = SkillProgress(user_id=user_id, skill_id=skill_id, module_id=module_id)
        db.add(progress)
        await db.flush()
    return progress


async def calculate_dashboard_stats(db: AsyncSession, user_id: int) -> dict:
    # Skill stats
    skill_result = await db.execute(
        select(SkillProgress).where(SkillProgress.user_id == user_id)
    )
    skills = skill_result.scalars().all()

    # Count all skills from static data
    total_skills = sum(len(m.get("skills", [])) for m in MODULES_DATA)
    completed_skills = sum(1 for s in skills if s.status == SkillStatus.COMPLETED)
    in_progress_skills = sum(1 for s in skills if s.status == SkillStatus.IN_PROGRESS)

    # Project stats
    proj_result = await db.execute(
        select(UserProject).where(UserProject.user_id == user_id)
    )
    projects = proj_result.scalars().all()
    total_projects = len(projects)
    completed_projects = sum(1 for p in projects if p.status == ProjectStatus.COMPLETED)
    in_progress_projects = sum(1 for p in projects if p.status == ProjectStatus.IN_PROGRESS)

    # Study time
    session_result = await db.execute(
        select(func.sum(StudySession.duration_mins)).where(StudySession.user_id == user_id)
    )
    total_mins = session_result.scalar() or 0
    total_study_hours = round(total_mins / 60, 1)

    # Streak (consecutive days with sessions)
    streak_result = await db.execute(
        select(StudySession.session_date)
        .where(StudySession.user_id == user_id)
        .order_by(StudySession.session_date.desc())
    )
    session_dates = streak_result.scalars().all()
    current_streak_days = _calculate_streak(session_dates)

    # Certifications
    cert_result = await db.execute(
        select(UserCertification).where(UserCertification.user_id == user_id)
    )
    certs = cert_result.scalars().all()
    completed_certs = sum(1 for c in certs if c.status == CertStatus.COMPLETED)
    total_certs = len(certs)

    # Module progress
    skills_by_module: dict = {}
    for s in skills:
        if s.module_id not in skills_by_module:
            skills_by_module[s.module_id] = {"completed": 0, "total": 0}
        skills_by_module[s.module_id]["total"] += 1
        if s.status == SkillStatus.COMPLETED:
            skills_by_module[s.module_id]["completed"] += 1

    module_progress = []
    for m in MODULES_DATA:
        mid = m["id"]
        module_skills_total = len(m.get("skills", []))
        module_skills_done = skills_by_module.get(mid, {}).get("completed", 0)
        pct = round((module_skills_done / module_skills_total * 100) if module_skills_total > 0 else 0, 1)
        module_progress.append({
            "module_id": mid,
            "name": m["name"],
            "icon": m["icon"],
            "pct": pct,
            "color": m.get("color", "#7c3aed"),
        })

    # Job readiness (weighted formula)
    skill_weight = 0.5
    project_weight = 0.3
    cert_weight = 0.2

    skill_score = (completed_skills / max(total_skills, 1)) * 100
    project_score = (completed_projects / max(total_projects, 5)) * 100  # target: 5 projects
    cert_score = (completed_certs / max(total_certs, 3)) * 100  # target: 3 certs

    job_readiness_pct = round(
        skill_score * skill_weight +
        min(project_score, 100) * project_weight +
        min(cert_score, 100) * cert_weight,
        1
    )

    # Priority skills (from static data, not yet completed)
    completed_ids = {s.skill_id for s in skills if s.status == SkillStatus.COMPLETED}
    priority_skills = []
    for m in MODULES_DATA:
        for skill in m.get("skills", []):
            if skill["id"] not in completed_ids and skill.get("jd_frequency", 0) >= 5:
                priority_skills.append({
                    "skill_id": skill["id"],
                    "name": skill["name"],
                    "module": m["name"],
                    "jd_frequency": skill.get("jd_frequency", 0),
                    "priority": skill.get("priority", "high"),
                })
    priority_skills.sort(key=lambda x: x["jd_frequency"], reverse=True)

    # Recent sessions
    recent_result = await db.execute(
        select(StudySession)
        .where(StudySession.user_id == user_id)
        .order_by(StudySession.session_date.desc())
        .limit(5)
    )
    recent_raw = recent_result.scalars().all()
    recent_sessions = [
        {
            "module_id": s.module_id,
            "duration_mins": s.duration_mins,
            "session_date": s.session_date.isoformat(),
        }
        for s in recent_raw
    ]

    return {
        "job_readiness_pct": job_readiness_pct,
        "total_skills": total_skills,
        "completed_skills": completed_skills,
        "in_progress_skills": in_progress_skills,
        "total_projects": total_projects,
        "completed_projects": completed_projects,
        "in_progress_projects": in_progress_projects,
        "total_study_hours": total_study_hours,
        "current_streak_days": current_streak_days,
        "completed_certs": completed_certs,
        "total_certs": total_certs,
        "module_progress": module_progress,
        "recent_sessions": recent_sessions,
        "priority_skills": priority_skills[:8],
    }


def _calculate_streak(dates: list) -> int:
    if not dates:
        return 0
    today = datetime.now(timezone.utc).date()
    unique_days = sorted(set(
        (d.date() if hasattr(d, 'date') else d) for d in dates
    ), reverse=True)

    streak = 0
    expected = today
    for day in unique_days:
        if day == expected or day == expected - timedelta(days=1):
            streak += 1
            expected = day - timedelta(days=1)
        elif day < expected:
            break
    return streak
