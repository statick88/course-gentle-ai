'use client';

import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

const phases = [
  { id: 'explore', label: 'Explore', color: '#22d3ee', y: 3 },
  { id: 'propose', label: 'Propose', color: '#6366f1', y: 2 },
  { id: 'spec', label: 'Spec', color: '#a855f7', y: 1 },
  { id: 'design', label: 'Design', color: '#ec4899', y: 0 },
  { id: 'tasks', label: 'Tasks', color: '#f59e0b', y: -1 },
  { id: 'apply', label: 'Apply', color: '#10b981', y: -2 },
  { id: 'verify', label: 'Verify', color: '#3b82f6', y: -3 },
  { id: 'archive', label: 'Archive', color: '#94a3b8', y: -4 },
];

function SDDNode({ phase, y, active }: { phase: string; y: number; active: boolean }) {
  const color = phases.find((p) => p.id === phase)?.color || '#6366f1';
  return (
    <mesh position={[0, y, 0]}>
      <boxGeometry args={[1.2, 0.6, 0.2]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 0.4 : 0.1} />
    </mesh>
  );
}

export default function SDDFlowCanvas({ activePhase = 'explore', onSelect }: { activePhase?: string; onSelect?: (p: string) => void }) {
  return (
    <Canvas camera={{ position: [3, 0, 4], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />
      <Suspense fallback={null}>
        <PresentationControls global zoom={0.8} rotation={[0, -Math.PI / 4, 0]}>
          <Stage adjustCamera environment={null}>
            {phases.map((phase) => (
              <SDDNode key={phase.id} phase={phase.id} y={phase.y} active={activePhase === phase.id} />
            ))}
          </Stage>
        </PresentationControls>
        <OrbitControls enablePan={false} />
      </Suspense>
    </Canvas>
  );
}
