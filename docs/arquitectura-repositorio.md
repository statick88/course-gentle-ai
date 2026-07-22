# Arquitectura del Repositorio y CI/CD

## Estructura de carpetas

```
course-gentle-ai/
├── astro-course-site/                 # SSG desplegado en GitHub Pages
│   ├── .github/
│   │   └── workflows/
│   │       └── deploy.yml             # CI/CD automático en main
│   ├── public/                        # Assets estáticos
│   │   ├── favicon.svg
│   │   └── images/
│   ├── src/
│   │   ├── components/
│   │   │   └── Playgrounds/           # Widgets React hidratados
│   │   │       ├── EngramMemoryVisualizer.tsx
│   │   │       ├── SkillRuleValidator.tsx
│   │   │       ├── SDDFlowSimulator.tsx
│   │   │       ├── ReviewAuthorityGraph.tsx
│   │   │       └── ModelRouterTuner.tsx
│   │   ├── content/
│   │   │   ├── modulo-0/              # Setup universal
│   │   │   ├── modulo-1/              # Fundamentos
│   │   │   ├── modulo-2/              # Engram
│   │   │   ├── modulo-3/              # SDD + TDD
│   │   │   ├── modulo-4/              # Skills
│   │   │   └── modulo-5/              # GGA + CI/CD
│   │   ├── layouts/
│   │   │   └── CourseLayout.astro
│   │   └── pages/
│   │       ├── index.astro
│   │       └── [...slug].astro        # Enrutamiento dinámico de lecciones
│   ├── astro.config.mjs
│   ├── package.json
│   └── tailwind.config.mjs
├── labs/                              # Guías de laboratorio local
│   ├── modulo-0/
│   │   ├── setup-opencode.md
│   │   ├── setup-gentle-ai.md
│   │   ├── setup-ollama.md
│   │   └── verify.sh / .ps1 / .bat    # Scripts de auto-verificación
│   ├── modulo-1/
│   └── modulo-2/
├── docs/                              # Informes forenses y diseño
│   └── informe-tecnico-pedagogico-gentle-ai.md
└── README.md
```

## Configuración Astro (`astro.config.mjs`)

```javascript
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  site: 'https://<usuario>.github.io',
  base: '/course-gentle-ai/',
  adapter: undefined,
  integrations: [react(), tailwind()],
  build: {
    format: 'directory'
  }
});
```

## GitHub Actions (`deploy.yml`)

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./astro-course-site/dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

## Checklist de verificación

- [ ] `output: 'static'` configurado en `astro.config.mjs`
- [ ] `site` y `base` coinciden con la URL del repo en GitHub Pages
- [ ] `.github/workflows/deploy.yml` existe y apunta a `./astro-course-site/dist`
- [ ] Node 20 definido en CI
- [ ] Componentes React usan hidratación explícita (`client:visible`)
