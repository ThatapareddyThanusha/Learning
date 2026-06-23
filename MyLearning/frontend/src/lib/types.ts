// Upgrid Frontend — TypeScript Interfaces

export interface User {
  id: number;
  email: string;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
  is_onboarded: boolean;
  theme_preference: string;
  created_at: string;
}

export interface AuthToken {
  access_token: string;
  token_type: string;
  user: User;
}

export type SkillStatus = 'not_started' | 'in_progress' | 'completed';
export type ProficiencyLevel = 'beginner' | 'learning' | 'proficient';
export type ProjectStatus = 'planned' | 'in_progress' | 'completed' | 'paused';
export type CertStatus = 'planned' | 'studying' | 'completed';
export type Priority = 'critical' | 'high' | 'important' | 'useful' | 'niche';

export interface Skill {
  id: string;
  name: string;
  jd_frequency: number;
  priority: Priority;
}

export interface Module {
  id: string;
  name: string;
  icon: string;
  route: string;
  color: string;
  description: string;
  jd_demand: string;
  jd_frequency: number;
  priority: Priority;
  phase: string;
  estimated_weeks: number;
  skills: Skill[];
  concepts: number;
  projects_count: number;
  certifications: string[];
  status: string;
}

export interface SkillProgress {
  id: number;
  skill_id: string;
  module_id: string;
  status: SkillStatus;
  proficiency: ProficiencyLevel;
  time_spent_mins: number;
  notes: string | null;
  last_studied_at: string | null;
  completed_at: string | null;
  updated_at: string;
}

export interface Project {
  id: number;
  module_id: string;
  title: string;
  description: string | null;
  status: ProjectStatus;
  tags: string[] | null;
  github_url: string | null;
  demo_url: string | null;
  difficulty: string;
  estimated_hours: number | null;
  actual_hours: number | null;
  is_template: boolean;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
}

export interface Certification {
  id: number;
  name: string;
  provider: string;
  status: CertStatus;
  target_date: string | null;
  completed_date: string | null;
  cert_url: string | null;
  notes: string | null;
  created_at: string;
}

export interface StudySession {
  id: number;
  module_id: string;
  skill_id: string | null;
  duration_mins: number;
  notes: string | null;
  session_date: string;
}

export interface DashboardStats {
  job_readiness_pct: number;
  total_skills: number;
  completed_skills: number;
  in_progress_skills: number;
  total_projects: number;
  completed_projects: number;
  in_progress_projects: number;
  total_study_hours: number;
  current_streak_days: number;
  completed_certs: number;
  total_certs: number;
  module_progress: Array<{
    module_id: string;
    name: string;
    icon: string;
    pct: number;
    color: string;
  }>;
  recent_sessions: Array<{
    module_id: string;
    duration_mins: number;
    session_date: string;
  }>;
  priority_skills: Array<{
    skill_id: string;
    name: string;
    module: string;
    jd_frequency: number;
    priority: Priority;
  }>;
}

// Nav item for sidebar
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  color?: string;
  phase?: string;
  badge?: string;
}
