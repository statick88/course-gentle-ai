'use client';

import { useState } from 'react';

export default function ProfileSelector() {
  const [profile, setProfile] = useState<'beginner' | 'professional'>('beginner');

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-surface p-1">
      <span className="px-3 text-xs font-medium text-text-weak">Perfil:</span>
      <button
        type="button"
        onClick={() => setProfile('beginner')}
        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
          profile === 'beginner'
            ? 'bg-surface-raised text-text shadow-sm'
            : 'text-text-weak hover:text-text'
        }`}
      >
        Principiante
      </button>
      <button
        type="button"
        onClick={() => setProfile('professional')}
        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
          profile === 'professional'
            ? 'bg-surface-raised text-text shadow-sm'
            : 'text-text-weak hover:text-text'
        }`}
      >
        Profesional
      </button>
    </div>
  );
}
