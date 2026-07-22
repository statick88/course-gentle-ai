# Design: Course Platform Phase 2

## Architecture Decision Records

### ADR-01: Astro SSG estático para GitHub Pages

**Contexto**: Necesitamos deploy gratuito sin backend. El curso es contenido mayormente estático con algunos widgets interactivos.

**Decisión**: Usar Astro en modo `static` con `build.format: 'directory'`.

**Racionale**:
- SSG genera HTML puro: cero runtime, carga instantánea.
- Integración nativa con React para Playgrounds.
- MDX permite lecciones enriquecidas sin build paso.
- GitHub Pages sirve estático sin costo.

### ADR-02: React para Playgrounds con hidratación explícita

**Contexto**: Necesitamos widgets interactivos (visualizadores, simuladores) dentro de lecciones estáticas.

**Decisión**: Componentes React con directivas Astro (`client:visible`).

**Racionale**:
- `client:visible` hidrata solo cuando entra en viewport: menor JS inicial.
- React 19 + TypeScript da tipado fuerte en props/estado.
- TailwindCSS unifica estilos entre layouts y componentes.

### ADR-03: TailwindCSS con tema oscuro engineering

**Contexto**: La audiencia es developers; el curso contiene mucho código y terminales.

**Decisión**: Tema oscuro con paleta `background/surface/primary/accent` y tipografía mono para código.

**Racionale**:
- Reduce fatiga visual en lectura prolongada.
- `JetBrains Mono` / `Fira Code` mejora legibilidad de code blocks.
- Variables CSS permiten theme switching futuro sin re-deploy.

### ADR-04: SDD change artifacts en `openspec/change/course-platform-phase-2/`

**Contexto**: El curso mismo se desarrolla con SDD como demostración viva.

**Decisión**: Todos los artefactos de diseño del curso se versionan en `openspec/change/`.

**Racionale**:
- El estudiante puede ver un ejemplo real de SDD aplicado a un proyecto web.
- Los artefactos (`proposal.md`, `spec.md`, `design.md`, `tasks.md`) sirven como material de lectura en Módulo 3.
- Commit history muestra evolución del proyecto de forma trazable.

## Component Diagram

```
Landing (index.astro)
  └─ BaseLayout.astro
       ├─ Sidebar (nav modulos)
       ├─ Header (badges + GitHub link)
       └─ slot

Lesson (modulo-*/xxx.mdx)
  └─ LessonLayout.astro
       ├─ BaseLayout.astro
       ├─ ProfileSelector (React)
       ├─ MDX content
       └─ PlaygroundWrapper.astro
            └─ EngramMemoryVisualizer (React, client:visible)
```

## Build Pipeline

1. Push a `main` → GitHub Actions
2. Checkout + Setup Node 20
3. `npm ci`
4. `npm run build` → `dist/`
5. Upload artifact → Deploy to GitHub Pages

## Security / Privacy

- No hay backend ni API keys en el cliente.
- Los datos del Playground son simulados en memoria del navegador.
- No hay telemetría ni analytics de terceros.
- GitHub Actions usa solo `actions/checkout`, `actions/setup-node`, `actions/upload-pages-artifact`, `actions/deploy-pages`.

## Performance Budget

- HTML inicial: < 50 KB
- JS hidratado por Playground: < 100 KB
- CSS total: < 50 KB
- LCP target: < 2.5s en conexión 3G
