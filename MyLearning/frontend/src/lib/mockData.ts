// Upgrid Frontend — Static Mock Data for offline/database-less demo
import { User, Module, SkillProgress, Project, DashboardStats } from './types';

export const MOCK_USER: User = {
  id: 1,
  email: 'demo@upgrid.ai',
  username: 'demo_user',
  full_name: 'Demo User',
  avatar_url: null,
  is_onboarded: true,
  theme_preference: 'dark',
  created_at: new Date().toISOString(),
};

export const MOCK_MODULES: Module[] = [
  {
    id: 'python',
    name: 'Python',
    icon: '🐍',
    route: '/python',
    color: '#3b82f6',
    description: 'Core programming for data science and machine learning.',
    jd_demand: 'Critical',
    jd_frequency: 8,
    priority: 'critical',
    phase: 'foundation',
    estimated_weeks: 2,
    skills: [
      { id: 'py_basics', name: 'Syntax & Core Types', jd_frequency: 8, priority: 'critical' },
      { id: 'py_libs', name: 'NumPy & Pandas', jd_frequency: 8, priority: 'critical' },
      { id: 'py_oop', name: 'OOP & Decorators', jd_frequency: 6, priority: 'high' },
      { id: 'py_async', name: 'Asyncio & Concurrency', jd_frequency: 4, priority: 'important' }
    ],
    concepts: 4,
    projects_count: 2,
    certifications: ['PCAP - Certified Associate in Python Programming'],
    status: 'in_progress'
  },
  {
    id: 'rag',
    name: 'RAG',
    icon: '🔍',
    route: '/rag',
    color: '#8b5cf6',
    description: 'Retrieval-Augmented Generation architectures.',
    jd_demand: 'Very High',
    jd_frequency: 7,
    priority: 'high',
    phase: 'advanced',
    estimated_weeks: 3,
    skills: [
      { id: 'rag_embed', name: 'Embeddings & Semantic Search', jd_frequency: 7, priority: 'high' },
      { id: 'rag_chunking', name: 'Chunking & Metadata Strategies', jd_frequency: 6, priority: 'high' },
      { id: 'rag_hybrid', name: 'Hybrid Search & Re-ranking', jd_frequency: 5, priority: 'important' }
    ],
    concepts: 3,
    projects_count: 2,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'llms',
    name: 'LLMs',
    icon: '🤖',
    route: '/llms',
    color: '#06b6d4',
    description: 'Large Language Models prompting, fine-tuning, and inference.',
    jd_demand: 'Critical',
    jd_frequency: 8,
    priority: 'critical',
    phase: 'core',
    estimated_weeks: 4,
    skills: [
      { id: 'llm_prompt', name: 'Prompt Engineering & Few-shotting', jd_frequency: 8, priority: 'critical' },
      { id: 'llm_tuning', name: 'Fine-tuning (LoRA/QLoRA)', jd_frequency: 6, priority: 'high' },
      { id: 'llm_quant', name: 'Quantization & Self-hosting', jd_frequency: 4, priority: 'important' }
    ],
    concepts: 5,
    projects_count: 3,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'langchain',
    name: 'LangChain',
    icon: '🔗',
    route: '/langchain',
    color: '#10b981',
    description: 'Building LLM applications with chains and agents.',
    jd_demand: 'High',
    jd_frequency: 6,
    priority: 'important',
    phase: 'core',
    estimated_weeks: 2,
    skills: [
      { id: 'lc_chains', name: 'LCEL & Standard Chains', jd_frequency: 6, priority: 'important' },
      { id: 'lc_memory', name: 'Memory & State Management', jd_frequency: 5, priority: 'important' }
    ],
    concepts: 2,
    projects_count: 1,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'langgraph',
    name: 'LangGraph',
    icon: '🕸️',
    route: '/langgraph',
    color: '#f59e0b',
    description: 'Building multi-agent stateful workflows.',
    jd_demand: 'Emerging',
    jd_frequency: 3,
    priority: 'important',
    phase: 'advanced',
    estimated_weeks: 2,
    skills: [
      { id: 'lg_graphs', name: 'Stateful Graphs & Nodes', jd_frequency: 3, priority: 'important' },
      { id: 'lg_persistence', name: 'Time-travel & Persistence', jd_frequency: 2, priority: 'useful' }
    ],
    concepts: 2,
    projects_count: 1,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'mcp-servers',
    name: 'MCP Servers',
    icon: '🖥️',
    route: '/mcp-servers',
    color: '#ec4899',
    description: 'Model Context Protocol servers implementation.',
    jd_demand: 'Niche',
    jd_frequency: 2,
    priority: 'useful',
    phase: 'advanced',
    estimated_weeks: 1,
    skills: [
      { id: 'mcp_proto', name: 'MCP Spec & Architecture', jd_frequency: 2, priority: 'useful' },
      { id: 'mcp_custom', name: 'Building Custom MCP Servers', jd_frequency: 2, priority: 'useful' }
    ],
    concepts: 1,
    projects_count: 1,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'evals-guardrails',
    name: 'Evals & Guardrails',
    icon: '🛡️',
    route: '/evals-guardrails',
    color: '#ef4444',
    description: 'Evaluating LLMs and protecting against unsafe output.',
    jd_demand: 'Medium',
    jd_frequency: 3,
    priority: 'important',
    phase: 'production',
    estimated_weeks: 2,
    skills: [
      { id: 'ev_metrics', name: 'Ragas & Evals Frameworks', jd_frequency: 3, priority: 'important' },
      { id: 'ev_guard', name: 'NeMo Guardrails / LlamaGuard', jd_frequency: 3, priority: 'important' }
    ],
    concepts: 2,
    projects_count: 1,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'agents',
    name: 'AI Agents',
    icon: '👥',
    route: '/agents',
    color: '#6366f1',
    description: 'Autonomously acting agent systems and tool use.',
    jd_demand: 'High',
    jd_frequency: 5,
    priority: 'high',
    phase: 'advanced',
    estimated_weeks: 3,
    skills: [
      { id: 'ag_tooling', name: 'Function Calling & Tool Binding', jd_frequency: 5, priority: 'high' },
      { id: 'ag_planning', name: 'ReAct & Plan-and-Solve', jd_frequency: 4, priority: 'important' }
    ],
    concepts: 3,
    projects_count: 2,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'vector-dbs',
    name: 'Vector DBs',
    icon: '🗃️',
    route: '/vector-dbs',
    color: '#14b8a6',
    description: 'Chroma, Pinecone, pgvector, and vector indexing.',
    jd_demand: 'High',
    jd_frequency: 6,
    priority: 'high',
    phase: 'core',
    estimated_weeks: 2,
    skills: [
      { id: 'vdb_chroma', name: 'ChromaDB Local Setup', jd_frequency: 6, priority: 'high' },
      { id: 'vdb_pg', name: 'pgvector Integration', jd_frequency: 5, priority: 'important' }
    ],
    concepts: 2,
    projects_count: 1,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'apis',
    name: 'APIs',
    icon: '⚡',
    route: '/apis',
    color: '#f97316',
    description: 'Building FastAPI, GraphQL, and REST endpoints for AI models.',
    jd_demand: 'Critical',
    jd_frequency: 7,
    priority: 'critical',
    phase: 'foundation',
    estimated_weeks: 2,
    skills: [
      { id: 'api_fastapi', name: 'FastAPI Router & Pydantic', jd_frequency: 7, priority: 'critical' },
      { id: 'api_async', name: 'Background Tasks', jd_frequency: 4, priority: 'important' }
    ],
    concepts: 3,
    projects_count: 2,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'databases',
    name: 'Databases',
    icon: '🗄️',
    route: '/databases',
    color: '#84cc16',
    description: 'PostgreSQL, SQL optimization, and migration tools.',
    jd_demand: 'High',
    jd_frequency: 5,
    priority: 'high',
    phase: 'foundation',
    estimated_weeks: 2,
    skills: [
      { id: 'db_sql', name: 'SQL Optimization & Indexing', jd_frequency: 5, priority: 'high' },
      { id: 'db_orm', name: 'SQLAlchemy / Prisma ORM', jd_frequency: 4, priority: 'important' }
    ],
    concepts: 3,
    projects_count: 1,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'aiml',
    name: 'AI/ML',
    icon: '🧠',
    route: '/aiml',
    color: '#a855f7',
    description: 'Supervised/Unsupervised ML algorithms and mathematics.',
    jd_demand: 'Very High',
    jd_frequency: 7,
    priority: 'high',
    phase: 'foundation',
    estimated_weeks: 4,
    skills: [
      { id: 'ml_sklearn', name: 'Scikit-Learn Modeling', jd_frequency: 7, priority: 'high' },
      { id: 'ml_math', name: 'Linear Algebra & Calc', jd_frequency: 5, priority: 'important' }
    ],
    concepts: 4,
    projects_count: 2,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'dsa',
    name: 'DSA',
    icon: '📊',
    route: '/dsa',
    color: '#ef4444',
    description: 'Data structures & algorithms interview prep.',
    jd_demand: 'Medium',
    jd_frequency: 3,
    priority: 'useful',
    phase: 'foundation',
    estimated_weeks: 3,
    skills: [
      { id: 'dsa_trees', name: 'Trees & Graphs Traversals', jd_frequency: 3, priority: 'useful' },
      { id: 'dsa_dp', name: 'Dynamic Programming', jd_frequency: 2, priority: 'useful' }
    ],
    concepts: 3,
    projects_count: 1,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'mlops',
    name: 'MLOps',
    icon: '⚙️',
    route: '/mlops',
    color: '#64748b',
    description: 'CI/CD for ML, orchestration, and monitoring.',
    jd_demand: 'Medium',
    jd_frequency: 3,
    priority: 'important',
    phase: 'production',
    estimated_weeks: 3,
    skills: [
      { id: 'mlo_flow', name: 'MLflow Experiment Tracking', jd_frequency: 3, priority: 'important' },
      { id: 'mlo_dep', name: 'Model Serving & Monitoring', jd_frequency: 3, priority: 'important' }
    ],
    concepts: 2,
    projects_count: 1,
    certifications: [],
    status: 'not_started'
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    icon: '☁️',
    route: '/cloud',
    color: '#0284c7',
    description: 'Docker, AWS/GCP, and Infrastructure as Code.',
    jd_demand: 'Very High',
    jd_frequency: 7,
    priority: 'high',
    phase: 'foundation',
    estimated_weeks: 3,
    skills: [
      { id: 'cld_docker', name: 'Docker Containerization', jd_frequency: 7, priority: 'high' },
      { id: 'cld_aws', name: 'AWS SageMaker & EC2', jd_frequency: 6, priority: 'high' }
    ],
    concepts: 3,
    projects_count: 2,
    certifications: ['AWS Certified Cloud Practitioner'],
    status: 'not_started'
  },
  {
    id: 'security',
    name: 'Security',
    icon: '🔒',
    route: '/security',
    color: '#dc2626',
    description: 'OWASP top 10, LLM jailbreaking mitigation, and OAuth2.',
    jd_demand: 'Medium',
    jd_frequency: 3,
    priority: 'useful',
    phase: 'production',
    estimated_weeks: 2,
    skills: [
      { id: 'sec_auth', name: 'OAuth2 & JWT Auth', jd_frequency: 3, priority: 'useful' },
      { id: 'sec_jailbreak', name: 'Prompt Injection Defense', jd_frequency: 2, priority: 'useful' }
    ],
    concepts: 2,
    projects_count: 1,
    certifications: [],
    status: 'not_started'
  }
];

export const MOCK_PROGRESS: SkillProgress[] = [
  {
    id: 1,
    skill_id: 'py_basics',
    module_id: 'python',
    status: 'completed',
    proficiency: 'proficient',
    time_spent_mins: 240,
    notes: 'Completed all core exercises and understood list comprehensions.',
    last_studied_at: new Date().toISOString(),
    completed_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    skill_id: 'py_libs',
    module_id: 'python',
    status: 'in_progress',
    proficiency: 'learning',
    time_spent_mins: 120,
    notes: 'Practicing Pandas DataFrame grouping and aggregations.',
    last_studied_at: new Date().toISOString(),
    completed_at: null,
    updated_at: new Date().toISOString(),
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 1,
    module_id: 'python',
    title: 'Custom Numpy Engine',
    description: 'Built a lightweight matrix multiplication and operations engine from scratch in pure Python.',
    status: 'completed',
    tags: ['Python', 'Numpy', 'Data Structures'],
    github_url: 'https://github.com/demo/custom-numpy',
    demo_url: null,
    difficulty: 'intermediate',
    estimated_hours: 8,
    actual_hours: 7,
    is_template: false,
    started_at: new Date().toISOString(),
    completed_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  }
];

export const MOCK_DASHBOARD: DashboardStats = {
  job_readiness_pct: 35,
  total_skills: MOCK_MODULES.reduce((acc, m) => acc + m.skills.length, 0),
  completed_skills: MOCK_PROGRESS.filter(p => p.status === 'completed').length,
  in_progress_skills: MOCK_PROGRESS.filter(p => p.status === 'in_progress').length,
  total_projects: MOCK_PROJECTS.length + 12,
  completed_projects: MOCK_PROJECTS.filter(p => p.status === 'completed').length,
  in_progress_projects: MOCK_PROJECTS.filter(p => p.status === 'in_progress').length,
  total_study_hours: 6,
  current_streak_days: 3,
  completed_certs: 1,
  total_certs: 2,
  module_progress: MOCK_MODULES.map(m => {
    const modSkills = m.skills.map(s => s.id);
    const modCompleted = MOCK_PROGRESS.filter(p => p.module_id === m.id && p.status === 'completed').length;
    const pct = modSkills.length > 0 ? (modCompleted / modSkills.length) * 100 : 0;
    return {
      module_id: m.id,
      name: m.name,
      icon: m.icon,
      pct: pct > 0 ? pct : m.id === 'python' ? 25 : 0,
      color: m.color
    };
  }),
  recent_sessions: [
    {
      module_id: 'python',
      duration_mins: 45,
      session_date: new Date().toISOString()
    }
  ],
  priority_skills: MOCK_MODULES.flatMap(m => m.skills).filter(s => s.priority === 'critical' && !MOCK_PROGRESS.some(p => p.skill_id === s.id && p.status === 'completed')).map(s => {
    const mod = MOCK_MODULES.find(m => m.skills.some(sk => sk.id === s.id));
    return {
      skill_id: s.id,
      name: s.name,
      module: mod?.name || '',
      jd_frequency: s.jd_frequency,
      priority: s.priority
    };
  })
};
