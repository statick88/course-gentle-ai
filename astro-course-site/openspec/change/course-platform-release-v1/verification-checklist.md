# Verification Checklist — Course Platform v1.0.0

## Módulo 0: Setup Universal Cero Costo

| OS | Comando de verificación | Criterio de éxito | Estado |
|-----|--------------------------|-------------------|--------|
| Windows | `gentle-ai doctor` | 0 errores | ☐ |
| Windows | `engram --version` | Responde versión | ☐ |
| macOS | `gentle-ai doctor` | 0 errores | ☐ |
| macOS | `engram --version` | Responde versión | ☐ |
| Linux | `gentle-ai doctor` | 0 errores | ☐ |
| Linux | `engram --version` | Responde versión | ☐ |

## Módulo 1: Thinking Partner vs Crutch

| OS | Comando de verificación | Criterio de éxito | Estado |
|-----|--------------------------|-------------------|--------|
| Windows | `opencode --version` | Responde versión | ☐ |
| macOS | `opencode --version` | Responde versión | ☐ |
| Linux | `opencode --version` | Responde versión | ☐ |

## Módulo 2: Engram y Memoria Persistente

| OS | Comando de verificación | Criterio de éxito | Estado |
|-----|--------------------------|-------------------|--------|
| Windows | `engram projects list` | Muestra ≥1 proyecto | ☐ |
| Windows | `engram search "auth"` | ≥1 resultado | ☐ |
| macOS | `engram projects list` | Muestra ≥1 proyecto | ☐ |
| macOS | `engram search "auth"` | ≥1 resultado | ☐ |
| Linux | `engram projects list` | Muestra ≥1 proyecto | ☐ |
| Linux | `engram search "auth"` | ≥1 resultado | ☐ |

## Módulo 3: SDD + Strict TDD

| OS | Comando de verificación | Criterio de éxito | Estado |
|-----|--------------------------|-------------------|--------|
| Windows | `/sdd-init` | Genera `openspec/config.yaml` | ☐ |
| Windows | `gentle-ai review start` | Genera receipt | ☐ |
| macOS | `/sdd-init` | Genera `openspec/config.yaml` | ☐ |
| macOS | `gentle-ai review start` | Genera receipt | ☐ |
| Linux | `/sdd-init` | Genera `openspec/config.yaml` | ☐ |
| Linux | `gentle-ai review start` | Genera receipt | ☐ |

## Módulo 4: Skills y Arquitectura Limpia

| OS | Comando de verificación | Criterio de éxito | Estado |
|-----|--------------------------|-------------------|--------|
| Windows | `gentle-ai skill-registry refresh` | Detecta skill nueva | ☐ |
| macOS | `gentle-ai skill-registry refresh` | Detecta skill nueva | ☐ |
| Linux | `gentle-ai skill-registry refresh` | Detecta skill nueva | ☐ |

## Módulo 5: GGA y CI/CD Agéntico

| OS | Comando de verificación | Criterio de éxito | Estado |
|-----|--------------------------|-------------------|--------|
| Windows | `gga init && gga install` | Hook instalado | ☐ |
| Windows | `gga run --pr-mode --diff-only` | `STATUS: PASSED/FAILED` | ☐ |
| macOS | `gga init && gga install` | Hook instalado | ☐ |
| macOS | `gga run --pr-mode --diff-only` | `STATUS: PASSED/FAILED` | ☐ |
| Linux | `gga init && gga install` | Hook instalado | ☐ |
| Linux | `gga run --pr-mode --diff-only` | `STATUS: PASSED/FAILED` | ☐ |

## QA Post-Deploy

| Item | Herramienta / Ruta | Resultado esperado | Estado |
|------|--------------------|--------------------|--------|
| Base URL assets | Browser DevTools → Network | Todos los assets bajo `/course-gentle-ai/` | ☐ |
| Hidratación Engram | `/modulo-2/engram-memoria-persistente/` | Búsquedas interactivas sin errores en consola | ☐ |
| Lazy-load Three.js | `/modulo-3/sdd-3d-flow/` | Skeleton → Canvas 3D sin recargar página | ☐ |
| Navegación entre módulos | Clicks en sidebar | Rutas internas funcionan, no hay 404 | ☐ |
| GitHub Actions | `.github/workflows/deploy.yml` | Push a `main` dispara deploy exitoso | ☐ |
