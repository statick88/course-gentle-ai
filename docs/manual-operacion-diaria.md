# Manual de Operación Diaria — Cohorte v1.0

**Rol**: Maintainer Principal  
**Horario de cobertura**: 09:00 - 00:00 UTC-3 (lunes a viernes)  
**Tiempo de respuesta objetivo**:
- Bloqueante total: 4 horas
- Bloqueante parcial: 24 horas
- Menor / sugerencia: 48 horas
- Pregunta general: 48 horas

**Canales**:
- GitHub Issues (bugs de labs)
- GitHub Discussions (preguntas generales)
- Discord/Slack (chat en tiempo real, si aplica)

**Herramientas**:
- `gentle-ai doctor` (diagnóstico local)
- `engram projects list` / `engram search` (memoria del curso)
- `verify-certification.sh` (evaluación de entregas)
- GitHub CLI (`gh`) para triage rápido

---

## Rutina Diaria

### 09:00 - Triage matutino

1. Revisar GitHub Issues nuevos desde la última visita.
2. Clasificar cada issue con labels:
   - `lab-bug` / `question` / `docs` / `enhancement` / `good-first-issue`
3. Aplicar respuesta template si aplica.
4. Escalar a issue bloqueante si requiere hotfix.

### 14:00 - Soporte y seguimiento

1. Responder comentarios en issues abiertos.
2. RevisarDiscussions nuevas.
3. Ejecutar `verify-certification.sh` en entregas pendientes.
4. Actualizar `docs/checklist-mantenimiento-semana-1.md` con avances.

### 21:00 - Cierre del día

1. Cerrar issues resueltos.
2. Documentar aprendizajes en `docs/auditoria-produccion.md`.
3. Preparar resumen para el Weekly Health Check del día siguiente.

---

## Respuestas Template

### Template 1: Bloqueante total - entorno no arranca

> Hola, gracias por reportar. Este escenario es bloqueante y lo estamos tratando con prioridad.
>
> Mientras tanto, probá este checklist rápido:
>
> 1. `gentle-ai doctor` — ¿cuál es la salida exacta?
> 2. `echo $GEMINI_API_KEY` / `echo $GEMINI_API_KEY` (según OS) — ¿la variable está seteada?
> 3. `engram projects list` — ¿responde o tira error?
>
> Si el error persiste, pegá la salida completa de `gentle-ai doctor` y el OS exacto (ej: Windows 11 PowerShell 5.1, macOS 15, Ubuntu 24.04).
>
> Te respondo en menos de 4 horas.

### Template 2: Bloqueante parcial - lab con workaround

> Hola, confirmamos el fallo. Por ahora usá este workaround:
>
> ```bash
> # Pasos alternativos
> ```
>
> Estamos trabajando en el fix definitivo. Te avisamos por este thread cuando esté disponible.

### Template 3: Menor / sugerencia

> Gracias por la sugerencia. La agregamos al backlog para evaluar en la próxima iteración.

### Template 4: Pregunta general

> Hola, buen pregunta. La respuesta corta es: ...
>
> Te recomiendo revisar el Módulo X del curso para el contexto completo.

---

## Protocolo de Hotfix

Cuando una actualización de `gentle-ai`, `engram` u `opencode` rompa un lab:

1. **Confirmar** la breaking change leyendo release notes.
2. **Reproducir** el fallo localmente en la OS afectada.
3. **Actualizar** el lab correspondiente en `labs/modulo-*/`.
4. **Commit** con mensaje: `fix(labs): update commands for gentle-ai vX.Y.Z`
5. **Push** a `main` para que GitHub Actions redeploy.
6. **Comentar** en el issue original con la solución y el commit.

---

## Chequeos de salud diarios

```bash
# Verificar que el sitio responde
curl -I https://statick88.github.io/course-gentle-ai/

# Verificar estado de CI
gh run list --repo statick88/course-gentle-ai --limit 5

# Verificar issues nuevos
gh issue list --repo statick88/course-gentle-ai --state open --limit 20
```
