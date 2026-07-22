# Apply Progress — Course Platform Phase 2

**Change ID**: `course-platform-phase-2`
**Fase actual**: verify
**Estado**: Build exitoso, verificación pendiente de preview y CI/CD

## Completed

- [x] Scaffold Astro + React + MDX + Tailwind v4
- [x] Configurar `astro.config.mjs` para GitHub Pages
- [x] Implementar `BaseLayout.astro` con sidebar + header + footer
- [x] Implementar `LessonLayout.astro` con breadcrumbs + ProfileSelector
- [x] Implementar `index.astro` landing page
- [x] Implementar `EngramMemoryVisualizer.tsx` (componente React completo)
- [x] Implementar `PlaygroundWrapper.astro`
- [x] Crear primera lección MDX (Módulo 2: Engram)
- [x] Configurar GitHub Actions `deploy.yml`
- [x] Generar SDD artifacts: proposal.md, spec.md, design.md, tasks.md
- [x] Implementar `SDDFlow3D.tsx` con Three.js + React Three Fiber
- [x] Crear 10 lecciones MDX en `src/pages/` con rutas estáticas
- [x] `pnpm run build` completa sin errores

## In Progress

- [ ] Probar preview local (`pnpm run preview`) en browser
- [ ] Verificar hidratación de Three.js en browser real
- [ ] Push a `main` y validar GitHub Actions deploy

## Blockers

- Ninguno actualmente

## Notas

- Three.js añade ~270 kB gzip al bundle inicial. Considerar dynamic import para producción.
- Tailwind CSS actualizado a v4.3.3.
- Usando `pnpm` como package manager.
