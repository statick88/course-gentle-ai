# Auditoría de Producción y Smoke Test

**URL**: https://statick88.github.io/course-gentle-ai/  
**Environment**: Production (GitHub Pages)  
**Fecha de release**: 2026-07-21  
**Responsable**: Maintainer Principal  

---

## 1. Rutas y Assets

### Checklist manual

| Ruta | Método | Esperado | Estado |
|------|--------|----------|--------|
| `/` | Abrir en browser | Landing carga con CTA, badges y sidebar | ☐ |
| `/modulo-0/setup-universal/` | Navegación directa | Checklist de instalación visible | ☐ |
| `/modulo-1/mentalidad-thinking-partner/` | Navegación directa | Contenido MDX renderizado | ☐ |
| `/modulo-2/engram-memoria-persistente/` | Navegación directa | Playground `EngramMemoryVisualizer` hidratado | ☐ |
| `/modulo-3/sdd-3d-flow/` | Navegación directa | `Loading3DSkeleton` → `SDDFlowCanvas` Three.js | ☐ |
| `/modulo-3/sdd-strict-tdd/` | Navegación directa | Escenarios Given/When/Then visibles | ☐ |
| `/modulo-4/skills-arquitectura-limpia/` | Navegación directa | Anatomía de `SKILL.md` visible | ☐ |
| `/modulo-5/gga-code-review-agentico/` | Navegación directa | Contract `STATUS: PASSED/FAILED` visible | ☐ |

### Assets bajo `base: '/course-gentle-ai/'`

| Asset | Verificación | Esperado | Estado |
|-------|--------------|----------|--------|
| CSS principal | DevTools → Network | `/_astro/*.css` status 200 | ☐ |
| JS chunks | DevTools → Network | `/_astro/client.*.js`, `/_astro/SDDFlow3D.*.js`, `/_astro/SDDFlowCanvas.*.js` status 200 | ☐ |
| Fuentes | DevTools → Network | Google Fonts cargan sin CORS | ☐ |
| Favicon | DevTools → Network | `favicon.svg` / `favicon.ico` status 200 | ☐ |
| Navegación interna | Click en sidebar links | No hay 404 ni redirects rotos | ☐ |
| CORS / mixed content | DevTools → Console | Sin errores CORS ni mixed content | ☐ |

---

## 2. Hidratación de Islas React

### 2.1 EngramMemoryVisualizer (`/modulo-2/engram-memoria-persistente/`)

| Check | Acción | Esperado | Estado |
|-------|--------|----------|--------|
| Carga inicial | Abrir ruta | Página carga con UI completa | ☐ |
| Búsqueda keyword | Escribir `auth` | Aparecen observaciones con substring `auth` | ☐ |
| Búsqueda BM25 | Cambiar modo BM25, buscar `token` | Obs con tag/topic_key `token` rankean primero | ☐ |
| Filtro proyecto | Seleccionar proyecto | Solo observaciones de ese proyecto | ☐ |
| Alta observación | Completar form y guardar | Nueva obs aparece al tope | ☐ |
| Consola | DevTools → Console | Sin errores rojos de hidratación | ☐ |

### 2.2 SDDFlow3D (`/modulo-3/sdd-3d-flow/`)

| Check | Acción | Esperado | Estado |
|-------|--------|----------|--------|
| Carga inicial | Abrir ruta | Se muestra `Loading3DSkeleton` con spinner | ☐ |
| Hidratación 3D | Esperar 2-5s | Aparece canvas 3D con 8 nodos SDD | ☐ |
| Interacción | Click en botones de fase | Nodo activo cambia de color/emisión | ☐ |
| OrbitControls | Arrastrar / zoom | Cámara se mueve sin crashes | ☐ |
| Consola | DevTools → Console | Sin errores Three.js / WebGL | ☐ |

---

## 3. Rendimiento

| Métrica | Target | Herramienta | Estado |
|---------|--------|-------------|--------|
| LCP | < 2.5s en 3G | Lighthouse CI / PageSpeed Insights | ☐ |
| FID | < 100ms | Lighthouse CI | ☐ |
| CLS | < 0.1 | Lighthouse CI | ☐ |
| TTI | < 3.5s en 3G | Lighthouse CI | ☐ |
| Chunk inicial JS | < 200 kB gzip | DevTools → Network | 182.63 kB client entry |
| Chunk 3D | Aislado / lazy-loaded | DevTools → Network | 983.28 kB separado |
| Build time | < 10s | GitHub Actions | ~8.4s |

---

## 4. Criterios de Aprobación de Publicación

- [ ] Checklist de rutas y assets 100% verde
- [ ] No hay errores en consola de producción
- [ ] Ambos playgrounds hidratan sin errores
- [ ] GitHub Actions completa build + deploy sin errores
- [ ] Lighthouse CI pasa umbrales de rendimiento
