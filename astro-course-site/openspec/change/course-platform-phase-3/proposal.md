# Proposal: Course Platform Phase 3 — Optimization, Validation and Deploy

## Intent
Optimizar el bundle de Three.js, validar la build final en navegador y preparar el pipeline de CI/CD para GitHub Pages.

## Scope
- Code splitting de `SDDFlow3D.tsx` con dynamic import
- Componente `Loading3DSkeleton` como fallback
- Auditoría de `dist/` y rutas
- Verificación de hidratación de islas React
- Pipeline GitHub Actions con pnpm cache

## Approach
1. Refactor de `SDDFlow3D.tsx` para import dinámico de `SDDFlowCanvas`
2. Crear `Loading3DSkeleton.tsx`
3. Rebuild y medir tamaños de chunk
4. Verificar rutas en `dist/`
5. Configurar `.github/workflows/deploy.yml`
6. Actualizar artefactos SDD

## Rollback
- Revertir a commit anterior de FASE 2 si el dynamic import rompe hidratación
- Mantener `SDDFlowCanvas.tsx` como backup del componente original
