'use client';

import { useState, useMemo } from 'react';
import { Search, Plus, FileText, GitBranch, AlertTriangle, CheckCircle2, XCircle, Database } from 'lucide-react';

interface Observation {
  id: string;
  title: string;
  type: 'decision' | 'bugfix' | 'discovery' | 'pattern' | 'config' | 'preference';
  content: string;
  project: string;
  topicKey?: string;
  timestamp: string;
  tags: string[];
}

const initialObservations: Observation[] = [
  {
    id: 'obs-1',
    title: 'Fixed N+1 query in UserList',
    type: 'bugfix',
    content: 'Agregué eager loading de relaciones user.roles y user.profile en el listado principal.',
    project: 'my-app',
    topicKey: 'database/query-optimization',
    timestamp: '2026-07-19T10:00:00Z',
    tags: ['database', 'performance', 'n-plus-one'],
  },
  {
    id: 'obs-2',
    title: 'Chose Zustand over Redux',
    type: 'decision',
    content: 'Para estado global de sesiones y preferencias, Zustand es suficiente y reduce boilerplate. Redux se descarta por complejidad.',
    project: 'my-app',
    topicKey: 'architecture/state-management',
    timestamp: '2026-07-18T14:30:00Z',
    tags: ['architecture', 'state-management', 'frontend'],
  },
  {
    id: 'obs-3',
    title: 'Auth bug: token refresh race',
    type: 'bugfix',
    content: 'El refresh token se llamaba en paralelo después de 401. Solución: cola de promesas con abort controller.',
    project: 'my-app-frontend',
    topicKey: 'auth/token-refresh',
    timestamp: '2026-07-20T09:15:00Z',
    tags: ['auth', 'security', 'async', 'token'],
  },
  {
    id: 'obs-4',
    title: 'Clean Architecture layers in Go',
    type: 'pattern',
    content: 'Dominio sin dependencias externas. Casos de uso orquestan entidades. Adaptadores para HTTP, DB y MCP.',
    project: 'my-app',
    topicKey: 'architecture/clean-architecture',
    timestamp: '2026-07-17T11:20:00Z',
    tags: ['clean-architecture', 'go', 'ddd', 'layers'],
  },
  {
    id: 'obs-5',
    title: 'Git remote auto-detection Engram v1.10.0',
    type: 'discovery',
    content: 'Engram ahora deriva el project name desde git remote get-url origin, evitando name drift en monorepos.',
    project: 'my-app',
    topicKey: 'engram/project-detection',
    timestamp: '2026-07-16T16:45:00Z',
    tags: ['engram', 'memory', 'git', 'worktree'],
  },
  {
    id: 'obs-6',
    title: 'COMANDO: gentle-ai review validate --gate pre-commit',
    type: 'config',
    content: 'Validar receipt bounded antes de commit. Gate pre-commit valida staged index contra content-bound receipt.',
    project: 'my-app',
    topicKey: 'cli/commands',
    timestamp: '2026-07-21T08:00:00Z',
    tags: ['cli', 'review', 'gate', 'pre-commit', 'gentle-ai'],
  },
];

const typeConfig: Record<Observation['type'], { label: string; color: string; icon: any }> = {
  decision: { label: 'Decisión', color: 'text-accent', icon: GitBranch },
  bugfix: { label: 'Bugfix', color: 'text-danger', icon: AlertTriangle },
  discovery: { label: 'Discovery', color: 'text-success', icon: Search },
  pattern: { label: 'Pattern', color: 'text-primary', icon: CheckCircle2 },
  config: { label: 'Config', color: 'text-text-weak', icon: FileText },
  preference: { label: 'Preference', color: 'text-text-weak', icon: FileText },
};

function keywordSearch(observations: Observation[], query: string): Observation[] {
  const q = query.toLowerCase().trim();
  if (!q) return observations;
  return observations.filter((o) => {
    const text = `${o.title} ${o.content} ${o.tags.join(' ')}`.toLowerCase();
    return text.includes(q);
  });
}

function semanticSearch(observations: Observation[], query: string): Observation[] {
  const q = query.toLowerCase().trim();
  if (!q) return observations;

  const tokens = q.split(/[\s-]+/).filter(Boolean);
  const stopWords = new Set(['de', 'la', 'el', 'en', 'y', 'a', 'los', 'las', 'un', 'una', 'por', 'con', 'para', 'vs', 'como']);

  const semanticTerms = tokens.filter((t) => !stopWords.has(t));

  return observations
    .map((o) => {
      const text = `${o.title} ${o.content} ${o.tags.join(' ')}`.toLowerCase();
      let score = 0;

      semanticTerms.forEach((term) => {
        if (text.includes(term)) {
          score += 3;
        }
        if (o.tags.some((tag) => tag.toLowerCase().includes(term))) {
          score += 5;
        }
        if (o.topicKey && o.topicKey.toLowerCase().includes(term.toLowerCase())) {
          score += 4;
        }
        const words = text.split(/[\s-]+/);
        words.forEach((word) => {
          if (word.startsWith(term) || word.endsWith(term)) {
            score += 1;
          }
        });
      });

      const diversity = new Set(semanticTerms.filter((t) => text.includes(t))).size;
      score += diversity * 2;

      return { observation: o, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.observation);
}

function highlightText(text: string, query: string): string {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return text.replace(regex, '<mark class="rounded bg-accent/20 px-0.5 text-accent">$1</mark>');
}

export default function EngramMemoryVisualizer() {
  const [observations, setObservations] = useState<Observation[]>(initialObservations);
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'keyword' | 'bm25'>('bm25');
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newType, setNewType] = useState<Observation['type']>('discovery');
  const [showAddForm, setShowAddForm] = useState(false);

  const projects = useMemo(() => {
    const set = new Set(observations.map((o) => o.project));
    return Array.from(set).sort();
  }, [observations]);

  const filteredObservations = useMemo(() => {
    const byProject = projectFilter === 'all' ? observations : observations.filter((o) => o.project === projectFilter);
    if (!query.trim()) return byProject;
    const results = mode === 'keyword' ? keywordSearch(byProject, query) : semanticSearch(byProject, query);
    return results;
  }, [observations, query, mode, projectFilter]);

  const handleAdd = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const obs: Observation = {
      id: `obs-${Date.now()}`,
      title: newTitle.trim(),
      type: newType,
      content: newContent.trim(),
      project: 'my-app',
      timestamp: new Date().toISOString(),
      tags: ['manual', 'simulado'],
    };
    setObservations((prev) => [obs, ...prev]);
    setNewTitle('');
    setNewContent('');
    setShowAddForm(false);
  };

  const showStats = useMemo(() => {
    const total = observations.length;
    const byType: Record<string, number> = {};
    observations.forEach((o) => {
      byType[o.type] = (byType[o.type] || 0) + 1;
    });
    return { total, byType };
  }, [observations]);

  return (
    <div className="not-prose rounded-xl border border-border bg-surface">
      <div className="flex flex-col gap-4 p-4 md:p-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-accent" />
            <h3 className="text-lg font-semibold">Engram Memory Visualizer</h3>
          </div>
          <p className="text-sm text-text-weak">
            Simulador de memoria persistente. Experimenta la diferencia entre búsqueda por palabras clave y ranking BM25 / juicio semántico.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-4 flex flex-col gap-3">
            <div className="flex items-center justify-between rounded-lg border border-border bg-surface-raised p-3">
              <div>
                <p className="text-xs text-text-weak">Observaciones</p>
                <p className="text-xl font-semibold">{showStats.total}</p>
              </div>
              <Database className="h-8 w-8 text-primary/60" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(showStats.byType).map(([type, count]) => (
                <div key={type} className="rounded-md border border-border bg-surface-raised p-2.5">
                  <p className="text-[11px] uppercase tracking-wide text-text-weak">{type}</p>
                  <p className="text-lg font-semibold">{count}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-text-weak">Proyecto</label>
              <select
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="rounded-md border border-border bg-surface-raised px-3 py-1.5 text-sm text-text focus:border-primary focus:outline-none"
              >
                <option value="all">Todos</option>
                {projects.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-text-weak">Modo de búsqueda</label>
              <div className="flex rounded-md border border-border bg-surface-raised p-0.5">
                <button
                  type="button"
                  onClick={() => setMode('keyword')}
                  className={`flex-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                    mode === 'keyword' ? 'bg-surface text-text shadow-sm' : 'text-text-weak hover:text-text'
                  }`}
                >
                  Keyword
                </button>
                <button
                  type="button"
                  onClick={() => setMode('bm25')}
                  className={`flex-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                    mode === 'bm25' ? 'bg-surface text-text shadow-sm' : 'text-text-weak hover:text-text'
                  }`}
                >
                  BM25 / Semántico
                </button>
              </div>
              <p className="text-[11px] text-text-weak">
                {mode === 'keyword'
                  ? 'Coincidencia exacta de tokens.'
                  : 'Ranking BM25 simulado con boost por tags, topic_key y diversidad de términos.'}
              </p>
            </div>
          </div>

          <div className="md:col-span-8 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-weak" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar en memoria... (ej: auth bug, clean architecture, n-plus-one)"
                  className="w-full rounded-lg border border-border bg-surface-raised pl-10 pr-4 py-2.5 text-sm text-text placeholder-text-weak/60 focus:border-primary focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2.5 text-xs font-medium text-text-weak hover:text-text transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Agregar</span>
              </button>
            </div>

            {showAddForm && (
              <div className="rounded-lg border border-border bg-surface-raised p-4">
                <div className="flex flex-col gap-3">
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Título de la observación"
                    className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-text placeholder-text-weak/60 focus:border-primary focus:outline-none"
                  />
                  <textarea
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Contenido de la observación..."
                    rows={3}
                    className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-text placeholder-text-weak/60 focus:border-primary focus:outline-none"
                  />
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as Observation['type'])}
                    className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-text focus:border-primary focus:outline-none"
                  >
                    <option value="decision">Decisión</option>
                    <option value="bugfix">Bugfix</option>
                    <option value="discovery">Discovery</option>
                    <option value="pattern">Pattern</option>
                    <option value="config">Config</option>
                    <option value="preference">Preference</option>
                  </select>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="rounded-md px-3 py-1.5 text-xs font-medium text-text-weak hover:text-text transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={handleAdd}
                      className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-weak transition-colors"
                    >
                      Guardar observación
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <p className="text-xs text-text-weak">
                {query.trim() ? `${filteredObservations.length} resultado(s)` : 'Escribe una consulta para buscar en memoria.'}
              </p>
              {filteredObservations.map((obs) => {
                const Icon = typeConfig[obs.type].icon;
                return (
                  <div key={obs.id} className="rounded-lg border border-border bg-surface-raised p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 rounded-md border border-border bg-surface p-1.5 ${typeConfig[obs.type].color}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold">{obs.title}</p>
                          <p className="mt-1 text-xs text-text-weak">{obs.content}</p>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <span className={`inline-flex items-center rounded-full border border-border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${typeConfig[obs.type].color}`}>
                              {typeConfig[obs.type].label}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] font-medium text-text-weak">
                              <GitBranch className="h-3 w-3" />
                              {obs.project}
                            </span>
                            {obs.topicKey && (
                              <span className="inline-flex items-center rounded-full border border-border px-2 py-0.5 text-[10px] font-mono text-text-weak">
                                {obs.topicKey}
                              </span>
                            )}
                          </div>
                          {obs.tags.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {obs.tags.map((tag) => (
                                <span key={tag} className="rounded-md border border-border bg-surface px-2 py-0.5 text-[10px] font-mono text-text-weak">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <time className="whitespace-nowrap text-[11px] text-text-weak">
                        {new Date(obs.timestamp).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </time>
                    </div>
                  </div>
                );
              })}
              {query.trim() && filteredObservations.length === 0 && (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-8 text-center">
                  <XCircle className="h-8 w-8 text-text-weak/50" />
                  <p className="mt-2 text-sm text-text-weak">Sin resultados.</p>
                  <p className="text-xs text-text-weak">Prueba con términos más generales o cambia de modo de búsqueda.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface-raised p-4">
          <p className="text-xs font-medium text-text-weak">Comparativa rápida</p>
          <div className="mt-2 grid gap-3 md:grid-cols-2">
            <div className="rounded-md border border-border bg-surface p-3">
              <p className="text-xs font-semibold text-text">Keyword tradicional</p>
              <p className="mt-1 text-xs text-text-weak">
                Coincidencia exacta de substrings Case-insensitive. Sin ranking. Sin comprensión de contexto.
              </p>
            </div>
            <div className="rounded-md border border-border bg-surface p-3">
              <p className="text-xs font-semibold text-text">BM25 / Semántico</p>
              <p className="mt-1 text-xs text-text-weak">
                Pondera frecuencia del término, diversidad, topic_key y tags. Mejor relevance en corpora largas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
