# Spec: Course Platform Phase 2

## Requirements

**REQ-01**: El sitio DEBE compilar como SSG estático con Astro (`output: 'static'`, `build.format: 'directory'`).

**REQ-02**: El sitio DEBE soportar rutas relativas bajo `/course-gentle-ai/` para GitHub Pages.

**REQ-03**: El sitio DEBE incluir integraciones React, MDX y TailwindCSS.

**REQ-04**: DEBE existir un layout base responsivo con sidebar/navbar y footer.

**REQ-05**: DEBE existir una página landing con propuesta de valor y badges de compatibilidad.

**REQ-06**: DEBE existir un layout de lección con breadcrumbs, tiempo estimado y selector de perfil.

**REQ-07**: DEBE existir al menos un componente React hidratado como Playground Web.

**REQ-08**: El Playground `EngramMemoryVisualizer` DEBE permitir buscar observaciones en modo keyword y BM25/semántico simulado.

**REQ-09**: DEBE existir un workflow de GitHub Actions que buildee y deploye en GitHub Pages.

**REQ-10**: DEBE existir documentación de setup universal multi-OS.

## Scenarios

**SC-01**: Build estático
- **Given** que el repositorio tiene `astro.config.mjs` con `output: 'static'`
- **When** se ejecuta `npm run build`
- **Then** se genera `dist/` con HTML/CSS/JS estático

**SC-02**: Rutas GitHub Pages
- **Given** que `base` está configurado como `/course-gentle-ai/`
- **When** se accede a `/modulo-2/engram-memoria-persistente`
- **Then** los assets se cargan desde rutas relativas correctas y no hay 404

**SC-03**: Playground hidratado
- **Given** que el usuario abre una lección con `<EngramMemoryVisualizer client:visible />`
- **When** la página se carga en el viewport
- **Then** el componente React se hidrata y permite buscar observaciones

**SC-04**: Búsqueda Keyword
- **Given** que el visualizador está en modo Keyword
- **When** el usuario busca `auth`
- **Then** se muestran observaciones cuyo texto contenga `auth` como substring

**SC-05**: Búsqueda BM25
- **Given** que el visualizador está en modo BM25
- **When** el usuario busca `token`
- **Then** se muestran observaciones ordenadas por score (tags > topic_key > diversidad > substring)

**SC-06**: CI/CD deploy
- **Given** que existe `.github/workflows/deploy.yml`
- **When** se hace push a `main`
- **Then** el workflow buildea y deploya a GitHub Pages

**SC-07**: Setup universal
- **Given** que el usuario sigue la guía multi-OS
- **When** ejecuta los comandos para Windows/macOS/Linux
- **Then** `gentle-ai doctor` pasa sin errores y `engram projects list` responde
