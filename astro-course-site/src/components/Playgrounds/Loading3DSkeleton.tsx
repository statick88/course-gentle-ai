export default function Loading3DSkeleton() {
  return (
    <div className="flex h-[500px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-border bg-surface">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-border border-t-primary" />
      <p className="text-sm text-text-weak">Cargando visualizador 3D...</p>
      <p className="text-xs text-text-weak">Three.js se importa bajo demanda para no afectar la carga inicial.</p>
    </div>
  );
}
