'use client';
// Upgrid — Databases Module Page
// Shows all supported DBs with connection strings, install commands, use cases
// Each card is ready to be wired into a real POC when you build one
import { useState } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { ModulePage } from '@/components/modules/ModulePage';
import { ModuleHeader } from '@/components/modules/ModuleHeader';
import {
  Database, Copy, Check, Terminal, Zap, BookOpen,
  ChevronDown, ChevronUp, ExternalLink
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ─── Module definition (mirrors modules_data.py) ──────────────────────────────
const DB_MODULE = {
  id: 'databases',
  name: 'Databases',
  icon: '🗄️',
  route: '/databases',
  color: '#84cc16',
  description: 'SQL, NoSQL, and in-memory databases — connect via connection strings, learn query patterns, and use as backends for your POC projects.',
  jd_demand: '5/8 JDs — High Demand',
  jd_frequency: 5,
  priority: 'high' as const,
  phase: 'backend',
  estimated_weeks: 3,
  concepts: 8,
  projects_count: 3,
  certifications: [] as string[],
  skills: [
    { id: 'db-sql', name: 'SQL & PostgreSQL', jd_frequency: 5, priority: 'high' as const },
    { id: 'db-nosql-mongo', name: 'MongoDB (NoSQL)', jd_frequency: 5, priority: 'high' as const },
    { id: 'db-redis', name: 'Redis (In-memory / Cache)', jd_frequency: 4, priority: 'important' as const },
    { id: 'db-dynamo', name: 'DynamoDB (AWS NoSQL)', jd_frequency: 3, priority: 'important' as const },
    { id: 'db-orm', name: 'SQLAlchemy ORM', jd_frequency: 5, priority: 'high' as const },
    { id: 'db-schema', name: 'Schema Design & Normalization', jd_frequency: 4, priority: 'important' as const },
    { id: 'db-connection', name: 'Connection Strings & Pooling', jd_frequency: 4, priority: 'important' as const },
    { id: 'db-migrations', name: 'Migrations (Alembic / Flyway)', jd_frequency: 3, priority: 'important' as const },
  ],
  status: 'planned',
};

// ─── Database catalog ─────────────────────────────────────────────────────────
const DATABASES = [
  {
    name: 'PostgreSQL',
    icon: '🐘',
    type: 'SQL / Relational',
    color: '#336791',
    jd_frequency: 5,
    install: 'pip install psycopg2-binary asyncpg sqlalchemy',
    connection_string: 'postgresql+asyncpg://user:password@localhost:5432/dbname',
    env_var: 'DATABASE_URL=postgresql+asyncpg://user:password@localhost:5432/upgrid',
    docker_run: 'docker run -d --name postgres -e POSTGRES_PASSWORD=password -p 5432:5432 postgres:16-alpine',
    use_cases: ['Main app DB', 'RAG metadata store', 'User & session data', 'Analytics & reporting'],
    poc_snippet: `from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "postgresql+asyncpg://user:password@localhost:5432/dbname"
engine = create_async_engine(DATABASE_URL, echo=True)
async_session = sessionmaker(engine, class_=AsyncSession)

async def get_db():
    async with async_session() as session:
        yield session`,
    docs_url: 'https://www.postgresql.org/docs/',
    when_to_use: 'Your primary choice for structured data, user management, and relational data. Used in this very app (Upgrid).',
    badge: 'Used in this app',
    badge_color: '#10b981',
  },
  {
    name: 'MongoDB',
    icon: '🍃',
    type: 'NoSQL / Document',
    color: '#47A248',
    jd_frequency: 5,
    install: 'pip install motor pymongo',
    connection_string: 'mongodb://user:password@localhost:27017/dbname',
    env_var: 'MONGO_URL=mongodb://localhost:27017/upgrid',
    docker_run: 'docker run -d --name mongo -p 27017:27017 mongo:7',
    use_cases: ['Unstructured/flexible data', 'Document storage', 'Agent memory logs', 'JSON-heavy APIs'],
    poc_snippet: `import motor.motor_asyncio

MONGO_URL = "mongodb://localhost:27017"
client = motor.motor_asyncio.AsyncIOMotorClient(MONGO_URL)
db = client["mydb"]
collection = db["mycollection"]

# Insert
await collection.insert_one({"name": "test", "value": 42})

# Query
doc = await collection.find_one({"name": "test"})`,
    docs_url: 'https://www.mongodb.com/docs/',
    when_to_use: 'Use for flexible schema data, agent conversation logs, or when you don\'t know the structure upfront.',
    badge: '5/8 JDs',
    badge_color: '#47A248',
  },
  {
    name: 'Redis',
    icon: '⚡',
    type: 'In-Memory / Cache',
    color: '#DC382D',
    jd_frequency: 4,
    install: 'pip install redis[asyncio]',
    connection_string: 'redis://localhost:6379/0',
    env_var: 'REDIS_URL=redis://localhost:6379/0',
    docker_run: 'docker run -d --name redis -p 6379:6379 redis:7-alpine',
    use_cases: ['LLM response caching', 'Rate limiting', 'Session tokens', 'Pub/Sub messaging', 'Leaderboards'],
    poc_snippet: `import redis.asyncio as redis

client = redis.from_url("redis://localhost:6379/0")

# Cache LLM response
await client.setex("llm:response:hash123", 3600, "cached response text")

# Get cached
cached = await client.get("llm:response:hash123")

# Pub/Sub
pubsub = client.pubsub()
await pubsub.subscribe("channel")`,
    docs_url: 'https://redis.io/docs/',
    when_to_use: 'Cache expensive LLM calls, store temporary sessions, or implement rate limiting in your API projects.',
    badge: '4/8 JDs',
    badge_color: '#DC382D',
  },
  {
    name: 'DynamoDB',
    icon: '☁️',
    type: 'AWS NoSQL / Key-Value',
    color: '#FF9900',
    jd_frequency: 3,
    install: 'pip install boto3 aioboto3',
    connection_string: 'No connection string — uses AWS credentials + region',
    env_var: 'AWS_REGION=us-east-1\nAWS_ACCESS_KEY_ID=...\nAWS_SECRET_ACCESS_KEY=...',
    docker_run: '# Use AWS DynamoDB Local for dev:\ndocker run -d --name dynamodb-local -p 8000:8000 amazon/dynamodb-local',
    use_cases: ['Serverless backends', 'Lambda + DynamoDB combos', 'High-throughput key-value', 'AWS-native projects'],
    poc_snippet: `import boto3

# Production (real AWS)
dynamodb = boto3.resource('dynamodb', region_name='us-east-1')

# Local dev with DynamoDB Local
dynamodb = boto3.resource(
    'dynamodb',
    endpoint_url='http://localhost:8000',
    region_name='us-east-1',
    aws_access_key_id='dummy',
    aws_secret_access_key='dummy'
)

table = dynamodb.Table('MyTable')
table.put_item(Item={'pk': 'user#1', 'data': 'hello'})`,
    docs_url: 'https://docs.aws.amazon.com/dynamodb/',
    when_to_use: 'Use when learning AWS services or building serverless AI backends (Lambda + API Gateway + DynamoDB).',
    badge: '3/8 JDs',
    badge_color: '#FF9900',
  },
  {
    name: 'SQLite',
    icon: '📦',
    type: 'SQL / Embedded',
    color: '#003B57',
    jd_frequency: 2,
    install: 'pip install aiosqlite',
    connection_string: 'sqlite+aiosqlite:///./local.db',
    env_var: 'DATABASE_URL=sqlite+aiosqlite:///./local.db',
    docker_run: '# No Docker needed — SQLite is a local file',
    use_cases: ['Local dev & POC', 'Testing without a server', 'Offline apps', 'Quick prototypes'],
    poc_snippet: `from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession

# Zero setup — just a local file!
engine = create_async_engine("sqlite+aiosqlite:///./poc.db", echo=True)

# To swap to PostgreSQL later, just change the URL:
# engine = create_async_engine("postgresql+asyncpg://user:pass@localhost/db")`,
    docs_url: 'https://www.sqlite.org/docs.html',
    when_to_use: 'Start every POC with SQLite — zero setup, works on any machine. Swap to PostgreSQL when you\'re ready to deploy.',
    badge: 'Best for POC',
    badge_color: '#10b981',
  },
  {
    name: 'Chroma',
    icon: '🔮',
    type: 'Vector Database',
    color: '#8b5cf6',
    jd_frequency: 5,
    install: 'pip install chromadb',
    connection_string: 'chromadb.Client()  # local\nchromadb.HttpClient(host="localhost", port=8000)  # remote',
    env_var: 'CHROMA_HOST=localhost\nCHROMA_PORT=8000',
    docker_run: 'docker run -d --name chroma -p 8000:8000 chromadb/chroma',
    use_cases: ['RAG pipelines', 'Semantic search', 'LLM memory', 'Document Q&A', 'Embeddings store'],
    poc_snippet: `import chromadb
from chromadb.utils import embedding_functions

# Local (no server needed)
client = chromadb.Client()
collection = client.create_collection("my_docs")

# Add documents
collection.add(
    documents=["FastAPI is great for AI backends"],
    metadatas=[{"source": "docs"}],
    ids=["doc1"]
)

# Query by similarity
results = collection.query(
    query_texts=["What framework should I use for AI?"],
    n_results=3
)`,
    docs_url: 'https://docs.trychroma.com/',
    when_to_use: 'Your first vector DB to learn RAG. Zero infrastructure needed locally — perfect for all your AI/ML projects.',
    badge: '5/8 JDs (as vector DB)',
    badge_color: '#8b5cf6',
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function CopyButton({ text, id }: { text: string; id: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      id={id}
      onClick={copy}
      className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-gray-400 hover:text-white shrink-0"
      title="Copy"
    >
      {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
    </button>
  );
}

function CodeLine({ code, label, copyId }: { code: string; label: string; copyId: string }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">{label}</p>
      <div className="flex items-center gap-2 bg-[#0d1117] rounded-lg px-3 py-2 font-mono text-xs text-green-400 border border-white/5">
        <span className="flex-1 overflow-x-auto whitespace-nowrap">{code}</span>
        <CopyButton text={code} id={copyId} />
      </div>
    </div>
  );
}

function DbCard({ db, index }: { db: typeof DATABASES[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="rounded-2xl border border-border bg-card overflow-hidden"
      style={{ borderColor: `${db.color}20` }}
    >
      {/* Top color bar */}
      <div className="h-1" style={{ background: `linear-gradient(90deg, ${db.color}, transparent)` }} />

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
              style={{ background: `${db.color}20` }}
            >
              {db.icon}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-lg">{db.name}</h3>
                <span
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: `${db.badge_color}20`, color: db.badge_color }}
                >
                  {db.badge}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{db.type}</p>
            </div>
          </div>
          <a
            href={db.docs_url}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground shrink-0"
            title="Official Docs"
          >
            <ExternalLink size={14} />
          </a>
        </div>

        {/* When to use */}
        <div
          className="text-xs rounded-xl p-3 mb-4 border"
          style={{ background: `${db.color}10`, borderColor: `${db.color}20`, color: 'hsl(var(--foreground))' }}
        >
          <span className="font-semibold" style={{ color: db.color }}>💡 When to use: </span>
          {db.when_to_use}
        </div>

        {/* Use cases */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {db.use_cases.map((uc) => (
            <span key={uc} className="text-[11px] px-2.5 py-1 rounded-full bg-muted text-muted-foreground border border-border">
              {uc}
            </span>
          ))}
        </div>

        {/* Connection string (always visible) */}
        <CodeLine
          label="Connection String"
          code={db.connection_string}
          copyId={`copy-conn-${db.name}`}
        />

        {/* Expand button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full mt-4 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all border border-border"
        >
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          {expanded ? 'Less' : 'Install + Docker + Python Snippet'}
        </button>

        {/* Expandable details */}
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.25 }}
            className="mt-4 space-y-3"
          >
            <CodeLine
              label="Install"
              code={db.install}
              copyId={`copy-install-${db.name}`}
            />
            <CodeLine
              label=".env Variable"
              code={db.env_var}
              copyId={`copy-env-${db.name}`}
            />
            <CodeLine
              label="Docker Run (local dev)"
              code={db.docker_run}
              copyId={`copy-docker-${db.name}`}
            />
            <div className="space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                Python Snippet
              </p>
              <div className="relative bg-[#0d1117] rounded-xl p-4 font-mono text-xs text-gray-300 border border-white/5 overflow-x-auto">
                <CopyButton text={db.poc_snippet} id={`copy-snippet-${db.name}`} />
                <pre className="whitespace-pre text-[11px] leading-relaxed mt-1">
                  {db.poc_snippet}
                </pre>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Comparison table ─────────────────────────────────────────────────────────
function ComparisonTab() {
  const rows = [
    { label: 'Type', pg: 'Relational SQL', mongo: 'Document NoSQL', redis: 'In-Memory', dynamo: 'Key-Value NoSQL', sqlite: 'Embedded SQL', chroma: 'Vector' },
    { label: 'Schema', pg: 'Strict', mongo: 'Flexible', redis: 'None', dynamo: 'Partial', sqlite: 'Strict', chroma: 'Flexible' },
    { label: 'JD Demand', pg: '5/8', mongo: '5/8', redis: '4/8', dynamo: '3/8', sqlite: 'POC', chroma: '5/8' },
    { label: 'Async Python', pg: 'asyncpg', mongo: 'motor', redis: 'redis[asyncio]', dynamo: 'aioboto3', sqlite: 'aiosqlite', chroma: 'Native' },
    { label: 'Docker', pg: '✅ Easy', mongo: '✅ Easy', redis: '✅ Easy', dynamo: '✅ Local image', sqlite: '❌ Not needed', chroma: '✅ Easy' },
    { label: 'Best for', pg: 'Production apps', mongo: 'Flexible data', redis: 'Caching/speed', dynamo: 'AWS/serverless', sqlite: 'POC/local dev', chroma: 'RAG / AI' },
    { label: 'Learning order', pg: '1st', mongo: '2nd', redis: '3rd', dynamo: '4th (AWS module)', sqlite: 'Start here', chroma: 'With RAG' },
  ];

  return (
    <div className="overflow-x-auto rounded-2xl border border-border">
      <table className="w-full text-xs min-w-[700px]">
        <thead>
          <tr className="border-b border-border bg-muted/50">
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground w-32">Feature</th>
            {DATABASES.map((db) => (
              <th key={db.name} className="text-left px-3 py-3 font-semibold" style={{ color: db.color }}>
                {db.icon} {db.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.label} className={cn('border-b border-border last:border-0', i % 2 === 0 && 'bg-muted/20')}>
              <td className="px-4 py-3 font-semibold text-muted-foreground">{row.label}</td>
              <td className="px-3 py-3">{row.pg}</td>
              <td className="px-3 py-3">{row.mongo}</td>
              <td className="px-3 py-3">{row.redis}</td>
              <td className="px-3 py-3">{row.dynamo}</td>
              <td className="px-3 py-3">{row.sqlite}</td>
              <td className="px-3 py-3">{row.chroma}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Concepts tab: all 8 skills ───────────────────────────────────────────────
function ConceptsTab() {
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-3">
        {DB_MODULE.skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
            <Database size={16} className="text-[#84cc16] shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium">{skill.name}</p>
              <p className="text-xs text-muted-foreground">{skill.jd_frequency}/8 JDs</p>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-lime-500/10 text-lime-400 border border-lime-500/20">
              {skill.priority}
            </span>
          </div>
        ))}
      </div>
      <div className="p-4 rounded-2xl border border-lime-500/20 bg-lime-500/5">
        <p className="text-sm font-semibold text-lime-400 mb-1">📋 Learning Order</p>
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Start:</strong> SQLite for any POC →
          <strong className="text-foreground"> Learn:</strong> PostgreSQL + SQLAlchemy (used in this app) →
          <strong className="text-foreground"> Add:</strong> MongoDB for flexible data →
          <strong className="text-foreground"> Cache:</strong> Redis for LLM calls →
          <strong className="text-foreground"> AI Layer:</strong> Chroma for RAG →
          <strong className="text-foreground"> AWS:</strong> DynamoDB when doing Cloud module
        </p>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function DatabasesPage() {
  return (
    <AppShell>
      <ModulePage
        header={<ModuleHeader module={DB_MODULE} />}
        tabs={{
          concepts: <ConceptsTab />,
          playground: (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">All Supported Databases</h3>
                <p className="text-sm text-muted-foreground">
                  Click any card to expand install + Docker + code snippets
                </p>
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                {DATABASES.map((db, i) => (
                  <DbCard key={db.name} db={db} index={i} />
                ))}
              </div>
            </div>
          ),
          resources: <ComparisonTab />,
        }}
      />
    </AppShell>
  );
}
