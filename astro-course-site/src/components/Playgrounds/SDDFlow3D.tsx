'use client';

import { useState, useEffect, type ComponentType } from 'react';
import Loading3DSkeleton from './Loading3DSkeleton';

export default function SDDFlow3D({ activePhase = 'explore', onSelect }: { activePhase?: string; onSelect?: (p: string) => void }) {
  const [Canvas, setCanvas] = useState<ComponentType<any> | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    import('./SDDFlowCanvas').then((mod) => setCanvas(() => mod.default));
  }, []);

  return (
    <div className="not-prose h-[500px] w-full">
      {!mounted || !Canvas ? (
        <Loading3DSkeleton />
      ) : (
        <Canvas activePhase={activePhase} onSelect={onSelect} />
      )}
      <PhaseSelector activePhase={activePhase} onSelect={onSelect} />
    </div>
  );
}

function PhaseSelector({ activePhase, onSelect }: { activePhase: string; onSelect?: (p: string) => void }) {
  const phases = [
    { id: 'explore', label: 'Explore', description: 'Investiga la codebase', color: '#22d3ee' },
    { id: 'propose', label: 'Propose', description: 'Propone enfoque y rollback', color: '#6366f1' },
    { id: 'spec', label: 'Spec', description: 'Requerimientos Given/When/Then', color: '#a855f7' },
    { id: 'design', label: 'Design', description: 'ADRs y diagramas', color: '#ec4899' },
    { id: 'tasks', label: 'Tasks', description: 'Tareas numeradas', color: '#f59e0b' },
    { id: 'apply', label: 'Apply', description: 'Implementación TDD', color: '#10b981' },
    { id: 'verify', label: 'Verify', description: 'Verificación independiente', color: '#3b82f6' },
    { id: 'archive', label: 'Archive', description: 'Sync delta specs', color: '#94a3b8' },
  ];

  return (
    <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
      {phases.map((phase) => (
        <button
          key={phase.id}
          onClick={() => onSelect?.(phase.id)}
          className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
            activePhase === phase.id ? 'border-primary bg-surface-raised' : 'border-border bg-surface hover:border-primary/50'
          }`}
        >
          <p className="font-semibold" style={{ color: phase.color }}>{phase.label}</p>
          <p className="mt-1 text-text-weak">{phase.description}</p>
        </button>
      ))}
    </div>
  );
}
