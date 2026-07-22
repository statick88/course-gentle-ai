# Tasks: Course Platform Phase 3

## 1. Optimización Three.js

- [x] 1.1 Refactor `SDDFlow3D.tsx` con dynamic import de `SDDFlowCanvas`
- [x] 1.2 Crear `Loading3DSkeleton.tsx` con spinner y layout estable
- [x] 1.3 Aislar lógica de fases en `PhaseSelector` dentro del wrapper
- [x] 1.4 Rebuild y verificar separación de chunks

## 2. Auditoría de build

- [x] 2.1 Ejecutar `pnpm run build` sin errores
- [x] 2.2 Verificar 10 rutas en `dist/`
- [x] 2.3 Confirmar tamaños de chunk: `SDDFlow3D` ~3.5 kB, `SDDFlowCanvas` ~983 kB
- [ ] 2.4 Ejecutar `pnpm run preview` y validar en navegador

## 3. CI/CD

- [x] 3.1 Crear `.github/workflows/deploy.yml`
- [x] 3.2 Configurar pnpm cache con `pnpm/action-setup@v4`
- [ ] 3.3 Push a `main` y validar deploy automático

## 4. SDD artifacts

- [x] 4.1 `proposal.md`
- [x] 4.2 `spec.md`
- [x] 4.3 `design.md`
- [x] 4.4 `tasks.md`
- [ ] 4.5 `verify-report.md`
- [ ] 4.6 `apply-progress.md`
