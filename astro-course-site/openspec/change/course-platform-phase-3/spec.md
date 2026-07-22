# Spec: Course Platform Phase 3

## Requirements

**REQ-01**: El componente `SDDFlow3D` DEBE cargarse de forma diferida para no bloquear la carga inicial de la página.

**REQ-02**: DEBE existir un fallback visual (`Loading3DSkeleton`) mientras se hidrata el canvas 3D.

**REQ-03**: El chunk de Three.js (`SDDFlowCanvas`) DEBE estar aislado del resto de la aplicación en un bundle separado.

**REQ-04**: `pnpm run build` DEBE completarse sin errores ni warnings de hidratación.

**REQ-05**: La carpeta `dist/` DEBE contener las 10 rutas estáticas con HTML válido.

**REQ-06**: DEBE existir un workflow de GitHub Actions que use pnpm y cache de dependencias.

**REQ-07**: El deploy artifact DEBE apuntar a `./astro-course-site/dist`.

## Scenarios

**SC-01**: Dynamic import de Three.js
- **Given** que `SDDFlow3D.tsx` usa `import('./SDDFlowCanvas')`
- **When** el usuario navega a `/modulo-3/sdd-3d-flow/`
- **Then** el skeleton se muestra primero, luego el canvas 3D se hidrata sin bloquear el routeo inicial

**SC-02**: Bundle isolation
- **Given** que el build ha completado
- **When** se inspecciona `dist/_astro/`
- **Then** `SDDFlow3D` está en un chunk separado de `SDDFlowCanvas`

**SC-03**: GitHub Actions cache
- **Given** que `.github/workflows/deploy.yml` usa `pnpm/action-setup@v4` con `cache: 'pnpm'`
- **When** se ejecuta el workflow en un push a `main`
- **Then** las dependencias se restauran desde cache y el build completa en menos tiempo

**SC-04**: Deploy artifact
- **Given** que el job `build` ejecuta `pnpm run build`
- **When** se ejecuta `actions/upload-pages-artifact@v4`
- **Then** el artifact contiene el contenido de `./astro-course-site/dist`
