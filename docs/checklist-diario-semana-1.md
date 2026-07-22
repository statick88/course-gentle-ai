# Checklist de Control Diario — Semana de Lanzamiento

**Objetivo**: Monitorear la salud del repositorio, responder a la comunidad y asegurar el correcto funcionamiento de la plataforma durante la primera semana de la Cohorte v1.0.

---

## Día 1: Lanzamiento oficial

- [ ] Verificar que `https://statick88.github.io/course-gentle-ai/` responda correctamente.
- [ ] Publicar post de bienvenida en GitHub Discussions (`docs/cohorte-v1-apertura-discussions.md`).
- [ ] Ejecutar taller inaugural en vivo.
- [ ] Compartir links del curso en redes y comunidades.
- [ ] Revisar primeros Issues abiertos y etiquetar con `lab-bug` / `question`.
- [ ] Actualizar `docs/registro-certificaciones.csv` con las primeras presentaciones.

---

## Día 2: Soporte y primeros fixes

- [ ] Revisar Issues creados en las últimas 24 horas.
- [ ] Responder preguntas en Discussions.
- [ ] Ejecutar `gentle-ai doctor` en los 3 OS para detectar incompatibilidades.
- [ ] Corregir errores de documentación si los hubiera.
- [ ] Revisar CI/CD: confirmar que `deploy.yml` y `verify-certification-ci.yml` estén verdes.

---

## Día 3: Difusión y métricas

- [ ] Publicar contenido de seguimiento (caso de uso, testimonio, demo corta).
- [ ] Medir estrellas, forks y clones en GitHub Insights.
- [ ] Medir visitas al sitio en GitHub Pages / analytics.
- [ ] Responder Issues y Discussions pendientes.
- [ ] Actualizar `docs/registro-certificaciones.csv` con nuevas entregas.

---

## Día 4: Estabilidad

- [ ] Revisar consola de errores de GitHub Pages.
- [ ] Validar que no haya 404 en rutas internas.
- [ ] Corregir issues bloqueantes detectados.
- [ ] Actualizar labs si algún comando cambió por release de gentle-ai/engram.

---

## Día 5: Engagement

- [ ] Publicar encuesta o pregunta en comunidades.
- [ ] Responder issues y discussions pendientes.
- [ ] Compartir progreso de la cohorte (ej. forks, certificaciones).
- [ ] Revisar PRs de certificación y ejecutar `verify-certification.sh`.

---

## Día 6: Métricas y retrospectiva inicial

- [ ] Exportar métricas de GitHub Insights.
- [ ] Exportar métricas de difusión (menciones, upvotes).
- [ ] Documentar aprendizajes en `docs/auditoria-produccion.md`.
- [ ] Preparar borrador de `docs/retrospectiva-cohorte-v1.md`.

---

## Día 7: Cierre de sprint

- [ ] Cerrar issues resueltos.
- [ ] Publicar resumen de la semana en GitHub Discussions.
- [ ] Planificar ajustes para la semana 2.
- [ ] Backup del estado del repo.
- [ ] Revisar `docs/registro-certificaciones.csv` y exportar reporte.

---

## Comandos útiles diarios

```bash
# Verificar que el sitio responde
curl -I https://statick88.github.io/course-gentle-ai/

# Verificar estado de CI
gh run list --repo statick88/course-gentle-ai --limit 5

# Verificar issues nuevos
gh issue list --repo statick88/course-gentle-ai --state open --limit 20

# Verificar PRs abiertos
gh pr list --repo statick88/course-gentle-ai --state open
```

## Contactos y responsables

| Rol | Responsable | Contacto |
|-----|-------------|----------|
| Maintainer Principal | @statick88 | GitHub |
| Community Lead | @statick88 | GitHub / Discord |
| Soporte Labs | @statick88 | Issues / Discussions |
