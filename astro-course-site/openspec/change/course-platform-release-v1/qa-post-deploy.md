# QA Post-Deploy Checklist — Course Platform v1.0.0

Este documento es la **fuente de verdad operativa** para la validación post-despliegue en producción.

## 1. Verificación de Base URL

**Objetivo**: Confirmar que todos los assets y vínculos resuelvan bajo `/course-gentle-ai/`.

| Check | Comando / Acción | Esperado | Estado |
|-------|------------------|----------|--------|
| HTML base URLs | `grep -r "href=\"" dist/` | Todas empiezan con `/course-gentle-ai/` o son relativas | ☐ |
| CSS / JS chunks | DevTools → Network | Requests a `/_astro/*.css` y `/_astro/*.js` status 200 | ☐ |
| Navegación interna | Click en sidebar links | No hay 404, no hay redirecciones absolutas rotas | ☐ |
| CORS / mixed content | DevTools → Console | Sin errores CORS ni `mixed content` | ☐ |

## 2. Validación de Hidratación Diferida

### 2.1 EngramMemoryVisualizer

| Check | Acción | Esperado | Estado |
|-------|--------|----------|--------|
| Carga inicial | Abrir `/modulo-2/engram-memoria-persistente/` | Página carga con skeleton/spinner inicial | ☐ |
| Búsqueda keyword | Escribir `auth` en buscador | Aparecen observaciones con substring `auth` | ☐ |
| Búsqueda BM25 | Cambiar modo a BM25, buscar `token` | Obs con tag/topic_key `token` rankean primero | ☐ |
| Filtro proyecto | Seleccionar proyecto en dropdown | Solo observaciones de ese proyecto | ☐ |
| Alta observación | Completar form y guardar | Nueva obs aparece al tope de la lista | ☐ |
| Consola | DevTools → Console | Sin errores rojos de hidratación | ☐ |

### 2.2 SDDFlow3D (Three.js lazy-loaded)

| Check | Acción | Esperado | Estado |
|-------|--------|----------|--------|
| Carga inicial | Abrir `/modulo-3/sdd-3d-flow/` | Se muestra `Loading3DSkeleton` con spinner | ☐ |
| Hidratación 3D | Esperar ~2-5s | Aparece canvas 3D con 8 nodos SDD | ☐ |
| Interacción | Click en botones de fase | Nodo activo cambia de color/emisión | ☐ |
| OrbitControls | Arrastrar / zoom en canvas | Cámara se mueve sin crashes | ☐ |
| Consola | DevTools → Console | Sin errores de Three.js / WebGL | ☐ |

## 3. Verificación de Labs Locales por OS

| Módulo | Windows (PowerShell/WSL2) | macOS (Zsh) | Linux (Bash) | Estado |
|--------|---------------------------|-------------|--------------|--------|
| 0 Setup | `gentle-ai doctor` verde | `gentle-ai doctor` verde | `gentle-ai doctor` verde | ☐ |
| 1 Thinking Partner | `opencode --version` OK | `opencode --version` OK | `opencode --version` OK | ☐ |
| 2 Engram | `engram search "auth"` OK | `engram search "auth"` OK | `engram search "auth"` OK | ☐ |
| 3 SDD + TDD | `pnpm test` verde | `pnpm test` verde | `pnpm test` verde | ☐ |
| 4 Skills | `gentle-ai skill-registry refresh` detecta skill | Ídem | Ídem | ☐ |
| 5 GGA | `gga run --pr-mode` STATUS aparece | Ídem | Ídem | ☐ |

## 4. CI/CD

| Check | Acción | Esperado | Estado |
|-------|--------|----------|--------|
| Workflow file | `cat .github/workflows/deploy.yml` | Usa `pnpm/action-setup@v4` con cache | ☐ |
| Push a `main` | `git push origin main` | GitHub Actions completa build + deploy | ☐ |
| GitHub Pages | Abrir URL del sitio | Sitio responde con contenido esperado | ☐ |

## 5. Performance

| Métrica | Target | Medido | Estado |
|---------|--------|--------|--------|
| LCP | < 2.5s en 3G | TBD via Lighthouse | ☐ |
| TTI | < 3.5s en 3G | TBD via Lighthouse | ☐ |
| Chunk initial JS | < 200 kB gzip | 182.63 kB client entry | ☐ |
| Chunk 3D | Aislado / lazy-loaded | 983.28 kB separado | ☐ |

## 6. Criterios de Aprobación de Release

- [ ] Checklist QA Post-Deploy 100% verde
- [ ] Labs Módulo 0-5 ejecutados en al menos 1 OS
- [ ] GitHub Actions deploy automático funcional
- [ ] No hay errores en consola de producción
- [ ] Navegación completa sin 404
