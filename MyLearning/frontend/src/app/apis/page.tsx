'use client';
// Upgrid — APIs Module Page (special: includes built-in API Tester)
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { ModulePage } from '@/components/modules/ModulePage';
import { ModuleHeader } from '@/components/modules/ModuleHeader';
import { Loader2, Send, Plus, Trash2, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const APIS_MODULE = {
  id: 'apis', name: 'APIs', icon: '⚡', route: '/apis', color: '#f97316',
  description: 'Build and test REST, GraphQL APIs with FastAPI, Flask, Django. Compare frameworks side-by-side with a built-in API tester.',
  jd_demand: '7/8 JDs — CRITICAL', jd_frequency: 7, priority: 'critical' as const,
  phase: 'backend', estimated_weeks: 4, concepts: 7, projects_count: 5,
  certifications: [],
  skills: [
    { id: 'api-fastapi', name: 'FastAPI', jd_frequency: 6, priority: 'critical' as const },
    { id: 'api-rest', name: 'REST API Design', jd_frequency: 7, priority: 'critical' as const },
    { id: 'api-graphql', name: 'GraphQL', jd_frequency: 3, priority: 'important' as const },
    { id: 'api-flask', name: 'Flask', jd_frequency: 4, priority: 'important' as const },
    { id: 'api-django', name: 'Django & DRF', jd_frequency: 3, priority: 'important' as const },
    { id: 'api-auth', name: 'OAuth 2.0 & JWT', jd_frequency: 4, priority: 'important' as const },
    { id: 'api-microservices', name: 'Microservices', jd_frequency: 5, priority: 'high' as const },
  ],
  status: 'planned',
};

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
const METHOD_COLORS: Record<HttpMethod, string> = {
  GET: 'text-emerald-500 bg-emerald-500/10',
  POST: 'text-amber-500 bg-amber-500/10',
  PUT: 'text-blue-500 bg-blue-500/10',
  PATCH: 'text-purple-500 bg-purple-500/10',
  DELETE: 'text-red-500 bg-red-500/10',
};

interface Header { key: string; value: string; }

function ApiTester() {
  const [method, setMethod] = useState<HttpMethod>('GET');
  const [url, setUrl] = useState('https://jsonplaceholder.typicode.com/posts/1');
  const [body, setBody] = useState('');
  const [headers, setHeaders] = useState<Header[]>([{ key: 'Content-Type', value: 'application/json' }]);
  const [activeSection, setActiveSection] = useState<'headers' | 'body'>('headers');
  const [response, setResponse] = useState<any>(null);
  const [status, setStatus] = useState<number | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sendRequest = async () => {
    setLoading(true);
    setError('');
    setResponse(null);
    const start = Date.now();
    try {
      const hdrs: Record<string, string> = {};
      headers.filter((h) => h.key && h.value).forEach((h) => (hdrs[h.key] = h.value));
      const opts: RequestInit = { method, headers: hdrs };
      if (body && ['POST', 'PUT', 'PATCH'].includes(method)) opts.body = body;
      const res = await fetch(url, opts);
      const elapsed = Date.now() - start;
      setTime(elapsed);
      setStatus(res.status);
      const ct = res.headers.get('content-type') ?? '';
      const data = ct.includes('json') ? await res.json() : await res.text();
      setResponse(data);
    } catch (err: any) {
      setError(err.message ?? 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border overflow-hidden">
      {/* Request Bar */}
      <div className="flex items-center gap-2 p-3 border-b border-border bg-muted/20">
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value as HttpMethod)}
          className={cn('px-3 py-2 rounded-lg text-sm font-bold border-0 bg-transparent cursor-pointer', METHOD_COLORS[method])}
        >
          {(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] as HttpMethod[]).map((m) => (
            <option key={m} value={m} className="bg-background text-foreground">{m}</option>
          ))}
        </select>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com/endpoint"
          className="flex-1 px-3 py-2 rounded-lg text-sm bg-background border border-border focus:outline-none focus:border-primary transition-colors font-mono"
          onKeyDown={(e) => e.key === 'Enter' && sendRequest()}
        />
        <button
          onClick={sendRequest}
          disabled={loading}
          id="api-tester-send-btn"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-all disabled:opacity-60"
        >
          {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          Send
        </button>
      </div>

      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
        {/* Left: Headers + Body */}
        <div className="p-4">
          <div className="flex gap-2 mb-3">
            {(['headers', 'body'] as const).map((s) => (
              <button key={s} onClick={() => setActiveSection(s)}
                className={cn('px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors',
                  activeSection === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground')}>
                {s}
              </button>
            ))}
          </div>

          {activeSection === 'headers' ? (
            <div className="space-y-2">
              {headers.map((h, i) => (
                <div key={i} className="flex gap-2">
                  <input value={h.key} onChange={(e) => {
                    const n = [...headers]; n[i].key = e.target.value; setHeaders(n);
                  }} placeholder="Key" className="flex-1 px-2.5 py-1.5 rounded-lg text-xs bg-muted border border-border focus:outline-none focus:border-primary font-mono" />
                  <input value={h.value} onChange={(e) => {
                    const n = [...headers]; n[i].value = e.target.value; setHeaders(n);
                  }} placeholder="Value" className="flex-1 px-2.5 py-1.5 rounded-lg text-xs bg-muted border border-border focus:outline-none focus:border-primary font-mono" />
                  <button onClick={() => setHeaders(headers.filter((_, j) => j !== i))}
                    className="p-1.5 rounded-lg hover:bg-destructive/10 hover:text-destructive text-muted-foreground transition-colors">
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
              <button onClick={() => setHeaders([...headers, { key: '', value: '' }])}
                className="flex items-center gap-1.5 text-xs text-primary hover:underline">
                <Plus size={12} /> Add Header
              </button>
            </div>
          ) : (
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder='{"key": "value"}'
              rows={8}
              className="w-full px-3 py-2 rounded-xl text-xs bg-muted border border-border focus:outline-none focus:border-primary font-mono resize-none"
            />
          )}
        </div>

        {/* Right: Response */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Response</span>
            {status !== null && (
              <div className="flex items-center gap-3 text-xs">
                <span className={cn('font-bold', status < 300 ? 'text-emerald-500' : status < 400 ? 'text-amber-500' : 'text-red-500')}>
                  {status}
                </span>
                {time !== null && <span className="text-muted-foreground">{time}ms</span>}
              </div>
            )}
          </div>
          {error && <div className="text-xs text-red-500 bg-red-500/10 rounded-lg p-3">{error}</div>}
          {loading && (
            <div className="flex items-center justify-center h-32 text-muted-foreground">
              <Loader2 size={20} className="animate-spin" />
            </div>
          )}
          {response !== null && !loading && (
            <pre className="text-xs bg-muted rounded-xl p-3 overflow-auto max-h-64 font-mono text-foreground">
              {JSON.stringify(response, null, 2)}
            </pre>
          )}
          {response === null && !loading && !error && (
            <div className="flex flex-col items-center justify-center h-32 text-muted-foreground text-xs text-center">
              <Send size={24} className="mb-2 opacity-30" />
              <p>Send a request to see the response here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Framework comparison table
const FRAMEWORK_COMPARISON = [
  { feature: 'Language', fastapi: 'Python', flask: 'Python', django: 'Python', express: 'JavaScript' },
  { feature: 'Type', fastapi: 'Async-first', flask: 'Sync/Async', django: 'Sync/Async', express: 'Async' },
  { feature: 'Auto Docs', fastapi: '✅ OpenAPI', flask: '❌ Manual', django: '⚠️ DRF only', express: '❌ Manual' },
  { feature: 'Validation', fastapi: '✅ Pydantic', flask: '⚠️ manual', django: '✅ Forms/DRF', express: '⚠️ manual' },
  { feature: 'ORM', fastapi: '⚠️ external', flask: '⚠️ SQLAlchemy', django: '✅ built-in', express: '⚠️ Prisma/Sequelize' },
  { feature: 'AI/ML usage', fastapi: '⭐ Industry std', flask: '✅ Common', django: '✅ Supported', express: '⚠️ Less common' },
  { feature: 'JD demand', fastapi: '6/8', flask: '4/8', django: '3/8', express: '2/8' },
];

function ComparisonTab() {
  return (
    <div className="space-y-6">
      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Feature</th>
              <th className="text-left px-4 py-3 font-semibold text-orange-500">FastAPI</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-400">Flask</th>
              <th className="text-left px-4 py-3 font-semibold text-emerald-500">Django</th>
              <th className="text-left px-4 py-3 font-semibold text-yellow-500">Express</th>
            </tr>
          </thead>
          <tbody>
            {FRAMEWORK_COMPARISON.map((row) => (
              <tr key={row.feature} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-medium text-muted-foreground">{row.feature}</td>
                <td className="px-4 py-3 font-medium">{row.fastapi}</td>
                <td className="px-4 py-3 text-muted-foreground">{row.flask}</td>
                <td className="px-4 py-3 text-muted-foreground">{row.django}</td>
                <td className="px-4 py-3 text-muted-foreground">{row.express}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 rounded-2xl border border-orange-500/30 bg-orange-500/10">
        <p className="text-sm font-semibold text-orange-400 mb-1">💡 Recommendation</p>
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">FastAPI</strong> is the industry standard for AI/ML backends (6/8 JDs).
          Start with FastAPI, then learn Flask for lightweight services, and Django for enterprise apps.
        </p>
      </div>
    </div>
  );
}

export default function ApisPage() {
  return (
    <AppShell>
      <ModulePage
        header={<ModuleHeader module={APIS_MODULE} />}
        tabs={{
          concepts: <ComparisonTab />,
          playground: <ApiTester />,
        }}
      />
    </AppShell>
  );
}
