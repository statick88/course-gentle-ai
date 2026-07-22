# Difusión, Métricas y Protocolo de Triage — Cohorte v1.0

## 1. Métricas de Conversión de Impacto Inicial

### 1.1 Métricas técnicas (GitHub)

| Métrica | Fuente | Cómo medir | Target Día 7 |
|---------|--------|-------------|--------------|
| Estrellas | GitHub → Insights → Traffic | `https://github.com/statick88/course-gentle-ai` | ≥ 50 |
| Forks | GitHub → Insights → Traffic | Ídem | ≥ 10 |
| Clones | GitHub → Insights → Traffic | Ídem | ≥ 30 |
| Visitas al repo | GitHub → Insights → Traffic | Ídem | ≥ 200 |
| Visitas al sitio | GitHub Pages / Google Analytics | Si se agrega GA, medir `pageviews` | ≥ 500 |

### 1.2 Métricas de comunidad

| Métrica | Fuente | Cómo medir | Target Día 7 |
|---------|--------|-------------|--------------|
| Issues de labs | GitHub Issues | Filtrar por label `lab-bug` | ≥ 5 |
| Discussions | GitHub Discussions | Participación en primer thread | ≥ 3 respuestas |
| Menciones en X/Twitter | Search `#GentleAI` `#SDD` | Mentions y retweets | ≥ 10 menciones |
| Posts en Reddit | r/programming, r/opensource | Upvotes y comentarios | ≥ 20 upvotes |
| Visitas curso | GitHub Pages Analytics | Vistas únicas por país | ≥ 500 |

### 1.3 Embudo de conversión

```
Descubrimiento (post / tweet / issue)
    ↓
Visita a GitHub repo (stars / forks)
    ↓
Visita a GitHub Pages (curso)
    ↓
Clonación / download del repo
    ↓
Completar Módulo 0 (setup)
    ↓
Abrir Issue con feedback
    ↓
Completar Módulo 5 + certificación
```

---

## 2. Protocolo de Triage de Primeros Issues (Días 1-7)

### 2.1 Clasificación inicial

| Label | Descripción | Acción |
|-------|-------------|--------|
| `lab-bug` | Fallo en laboratorio local | Triage técnico en 24h |
| `question` | Consulta sobre el curso | Responder en 48h |
| `enhancement` | Sugerencia de mejora | Evaluar prioridad |
| `docs` | Error en documentación | Corregir en 48h |
| `good first issue` | Tarea sencilla para nuevos contribuidores | Asignar en 48h |

### 2.2 Proceso de triage

1. **Recepción**: Issue nuevo cae en `lab-bug` automáticamente por template.
2. **Verificación**: Maintainer reproduce el escenario en su OS de referencia.
3. **Clasificación**: Agregar labels adicionales (`question`, `docs`, etc.).
4. **Respuesta**: Comentar con solución, workaround o solicitud de datos faltantes.
5. **Cierre**: Cuando el estudiante confirma solución o se entrega fix.

### 2.3 Tiempos de respuesta objetivo

| Tipo | Tiempo objetivo |
|------|-----------------|
| Bloqueante total | 4 horas |
| Bloqueante parcial | 24 horas |
| Menor / sugerencia | 48 horas |
| Pregunta general | 48 horas |

---

## 3. Canales de Feedback

| Canal | Propósito | URL |
|-------|-----------|-----|
| GitHub Issues | Bugs de labs, documentación | Repo → Issues |
| GitHub Discussions | Preguntas generales, showcase | Repo → Discussions |
| Discord / Slack | Chat en tiempo real | Por definir |
| Email | Soporte oficial | Por definir |

---

## 4. Primeros 7 Días — Checklist Diario

| Día | Acción | Responsable |
|-----|--------|-------------|
| Día 1 | Push a `main`, activar GitHub Pages, publicar post principal | Maintainer |
| Día 2 | Responder todos los issues entrantes, actualizar README con docs de labs | Maintainer |
| Día 3 | Compartir en comunidades Dev / AI, medir estrellas y forks | Community Lead |
| Día 4 | Revisar analytics de GitHub Pages, identificar rutas más visitadas | Maintainer |
| Día 5 | Responder issues pendientes, publicar actualización menor si corresponde | Maintainer |
| Día 6 | Medir métricas de difusión (menciones, upvotes, visitas) | Community Lead |
| Día 7 | Sprint de cierre de issues, actualizar `verification-checklist.md` con aprendizajes | Maintainer |

## 5. Criterios de Éxito Semana 1

- [ ] ≥ 50 estrellas en GitHub
- [ ] ≥ 10 forks
- [ ] ≥ 5 issues de labs clasificados y con respuesta
- [ ] ≥ 1 mención en comunidad relevante (Reddit / Discord / LinkedIn)
- [ ] GitHub Pages disponible sin errores 404
- [ ] Todos los issues bloqueantes resueltos o con workaround documentado
