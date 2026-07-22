# Contributing to Gentle-AI & SDD Course

Gracias por tu interés en contribuir. Este proyecto combina documentación pedagógica, labs locales, artefactos SDD y componentes web interactivos (Astro/React/Three.js). Todas las contribuciones ayudan a la comunidad de ingeniería agéntica.

## Cómo contribuir

### 1. Abrir una issue primero

- Para bugs de labs, usá `.github/ISSUE_TEMPLATE/lab-bug.md`.
- Para mejoras o nuevas lecciones, usá `.github/ISSUE_TEMPLATE/feature_request.md`.
- Para errores de documentación, usá `.github/ISSUE_TEMPLATE/bug_report.md` o una issue genérica.

### 2. Flujo de Pull Request

1. Forkeá el repo y creá una rama desde `main`:
   ```bash
   git checkout -b feat/nombre-descriptivo
   ```
2. Si tu cambio toca código del sitio:
   - Ejecutá `pnpm install` dentro de `astro-course-site/`.
   - Ejecutá `pnpm run build` y confirmá que pasa.
   - Actualizá pruebas o playgrounds si correspondiera.
3. Si tu cambio toca labs:
   - Verificá las instrucciones en Windows, macOS y Linux.
   - Actualizá `docs/checklist-mantenimiento-semana-1.md` si corresponde.
4. Commit con mensaje convencional:
   ```bash
   git commit -m "feat(labs): add Windows steps for Módulo 3"
   ```
5. Abrí la PR con descripción clara, impacto educativo y checklist de verificación.

### 3. Requisitos de PR

- [ ] Título y descripción claros.
- [ ] Si aplica, build verde: `pnpm run build`.
- [ ] Si aplica, labs verificados en al menos 2 OS.
- [ ] Si aplica, issue asociada mencionada (`Closes #123`).
- [ ] Si aplica, changelog/doc actualizada en `docs/`.

### 4. Estilo de código y docs

- Docs: Markdown plano, títulos en español, bloques de código copiables.
- Frontend: TypeScript estricto, TailwindCSS para estilos, componentes pequeños y puros.
- Labs: pasos numerados, comandos exactos, criterio de éxito explícito.

### 5. Comunicación

- Etiqueta issues con `good-first-issue` si son tareas sencillas para newcomers.
- Usá Discussions para propuestas abiertas antes de una PR grande.
- Respetá el `CODE_OF_CONDUCT.md`.

## Estructura del repo

```text
/ (repo raíz)
  astro-course-site/
    src/
    .github/workflows/deploy.yml
    package.json
    pnpm-lock.yaml
  docs/
  labs/
  openspec/
```

## Licencia

MIT. Al contribuir, aceptás que tu código se publique bajo la misma licencia.
