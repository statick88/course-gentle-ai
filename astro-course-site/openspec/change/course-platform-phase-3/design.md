# Design: Course Platform Phase 3

## Architecture Decision Records

### ADR-01: Dynamic import para Three.js

**Contexto**: `SDDFlowCanvas` pesa ~983 kB minificado. Incluirlo en el chunk inicial bloquea la carga útil de la página.

**Decisión**: Aislar `SDDFlowCanvas` en un chunk separado cargado dinámicamente desde `SDDFlow3D`.

**Racionale**:
- El wrapper `SDDFlow3D` pasa a pesar ~3.5 kB.
- El canvas 3D solo se descarga cuando el usuario llega a la ruta `/modulo-3/sdd-3d-flow/`.
- Mejora el LCP y el Time to Interactive de las otras 9 rutas.

### ADR-02: Skeleton como fallback accesible

**Contexto**: Durante la carga diferida, el usuario necesita feedback visual.

**Decisión**: `Loading3DSkeleton` muestra un spinner y texto while-hydrating.

**Racionale**:
- Mantiene la accesibilidad y la percepción de performance.
- Evita layout shift porque el skeleton ocupa el mismo espacio que el canvas (`h-[500px]`).

### ADR-03: GitHub Actions con pnpm cache

**Contexto**: El CI necesita instalar ~435 paquetes en cada ejecución.

**Decisión**: Usar `pnpm/action-setup@v4` con `cache: 'pnpm'`.

**Racionale**:
- Reduce costo de tiempo de CI.
- Asegura versionado reproducible del lockfile.

## Component Diagram

```
src/pages/modulo-3/sdd-3d-flow.mdx
  └─ SDDFlow3D (wrapper, ~3.5 kB)
       ├─ Loading3DSkeleton (fallback)
       └─ import('./SDDFlowCanvas') (dynamic, ~983 kB)
            └─ Three.js / R3F / Drei
```

## Performance Budget

- Chunk wrapper `SDDFlow3D`: < 5 kB
- Chunk canvas `SDDFlowCanvas`: aislado, no afecta LCP de otras rutas
- Skeleton: < 1 kB
- Build time target: < 10s
