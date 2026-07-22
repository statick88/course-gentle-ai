# Release Notes — Course Platform v1.0.0

**Release**: `course-platform-v1.0.0`  
**Date**: 2026-07-21  
**Stack**: Astro 5.18 + React 19 + Three.js 0.176 + TailwindCSS 3.4 + MDX  

## What's New

- **Static SSG site** deployed on GitHub Pages under `/course-gentle-ai/`.
- **10 lesson routes** across 5 modules: Setup, Thinking Partner, Engram, SDD, Skills, GGA.
- **2 interactive Playgrounds**:
  - `EngramMemoryVisualizer`: keyword vs BM25 memory search simulator.
  - `SDDFlow3D`: Three.js interactive SDD lifecycle with lazy-loaded canvas.
- **CI/CD pipeline** with pnpm cache and GitHub Actions deploy.
- **Local labs** for Módulos 0-5 with multi-OS instructions (Windows/macOS/Linux).

## Routes

| URL | Description |
|-----|-------------|
| `/` | Landing page |
| `/modulo-0/introduccion-gentle-ai/` | Introducción al ecosistema |
| `/modulo-0/setup-universal/` | Setup universal cero costo |
| `/modulo-1/mentalidad-thinking-partner/` | Thinking Partner vs Crutch |
| `/modulo-1/sdd-artefactos/` | Artefactos SDD |
| `/modulo-2/engram-memoria-persistente/` | Engram + Playground |
| `/modulo-3/sdd-3d-flow/` | SDD 3D Flow + Three.js |
| `/modulo-3/sdd-strict-tdd/` | SDD + Strict TDD |
| `/modulo-4/skills-arquitectura-limpia/` | Skills y Arquitectura Limpia |
| `/modulo-5/gga-code-review-agentico/` | GGA y CI/CD Agéntico |

## Performance

| Metric | Value |
|--------|-------|
| Build time | ~8.4s |
| Client entry | 182.63 kB / 57.07 kB gzip |
| EngramMemoryVisualizer | 16.76 kB / 4.81 kB gzip |
| SDDFlow3D wrapper | 3.46 kB / 1.68 kB gzip |
| SDDFlowCanvas (Three.js) | 983.28 kB / 270.37 kB gzip |
| Total pages | 10 |

## Deployment

- **Platform**: GitHub Pages
- **Branch**: `main`
- **Workflow**: `.github/workflows/deploy.yml`
- **Package manager**: pnpm v9+
- **Node**: 20.x

## Known Limitations

- Three.js chunk is ~270 kB gzip; consider further lazy-loading or reducing scene complexity for mobile.
- No automated tests yet; manual verification checklist provided.
- Labs assume OpenCode; other agents may require adapter-specific tweaks.
