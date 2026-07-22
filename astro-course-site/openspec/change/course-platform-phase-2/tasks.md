# Tasks: Course Platform Phase 2

## 1. Configuración Astro y tooling

- [x] 1.1 Inicializar proyecto Astro con integraciones React, MDX y Tailwind
- [x] 1.2 Configurar `astro.config.mjs` con `output: 'static'`, `site` y `base` para GitHub Pages
- [x] 1.3 Configurar `tailwind.config.mjs` con tema oscuro engineering y tipografía mono
- [x] 1.4 Configurar `tsconfig.json` con alias `@components`, `@layouts`, `@content`
- [x] 1.5 Agregar `.gitignore` y `README.md` del proyecto

## 2. Layouts, páginas base y CI/CD

- [x] 2.1 Implementar `BaseLayout.astro` con HTML base, nav sidebar, header y footer
- [x] 2.2 Implementar `LessonLayout.astro` con breadcrumbs, tiempo estimado y `ProfileSelector`
- [x] 2.3 Implementar `index.astro` landing con badges y CTA
- [x] 2.4 Crear `PlaygroundWrapper.astro` como wrapper visual para componentes React
- [x] 2.5 Configurar `.github/workflows/deploy.yml` con checkout, setup-node, build, deploy

## 3. Componente React: EngramMemoryVisualizer

- [x] 3.1 Definir interface `Observation` y datos semilla
- [x] 3.2 Implementar búsqueda keyword (substring case-insensitive)
- [x] 3.3 Implementar búsqueda BM25/semántica simulada (tags, topic_key, diversidad)
- [x] 3.4 Implementar filtro por proyecto
- [x] 3.5 Implementar formulario de alta de observación
- [x] 3.6 Estilizar con TailwindCSS y agregar iconos Lucide

## 4. Lecciones MDX

- [ ] 4.1 Crear `modulo-0/setup-universal.mdx`
- [ ] 4.2 Crear `modulo-0/introduccion-gentle-ai.mdx`
- [ ] 4.3 Crear `modulo-1/mentalidad-thinking-partner.mdx`
- [ ] 4.4 Crear `modulo-1/sdd-artefactos.mdx`
- [ ] 4.5 Crear `modulo-2/engram-memoria-persistente.mdx` con Playground integrado
- [ ] 4.6 Crear `modulo-3/sdd-strict-tdd.mdx`
- [ ] 4.7 Crear `modulo-4/skills-arquitectura-limpia.mdx`
- [ ] 4.8 Crear `modulo-5/gga-code-review-agentico.mdx`

## 5. Labs locales

- [ ] 5.1 Crear `labs/modulo-0/setup-universal.md`
- [ ] 5.2 Crear `labs/modulo-1/mentalidad-thinking-partner.md`
- [ ] 5.3 Crear `labs/modulo-2/engram-memoria-persistente.md`

## 6. Verificación

- [ ] 6.1 `pnpm run build` genera `dist/` sin errores
- [ ] 6.2 `pnpm run preview` sirve todas las rutas
- [ ] 6.3 Playground se hidrata correctamente en browser
- [ ] 6.4 No hay imports rotos ni errores de tipos
- [ ] 6.5 GitHub Actions completa build + deploy sin errores
