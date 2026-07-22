# Guía de Expedición de Certificaciones — Cohorte v1.0

**Objetivo**: Estandarizar la revisión, aprobación y entrega de insignias oficiales a los estudiantes que completan el curso.

---

## Flujo de revisión

1. **Recepcionar entrega**:
   - El estudiante abre un Issue con el repositorio de su proyecto.
   - El issue debe incluir:
     - Link al repo
     - Salida de `verify-certification.sh`
     - Breve descripción del proyecto

2. **Ejecutar verificación automática**:
   ```bash
   bash labs/scripts/verify-certification.sh https://github.com/<usuario>/<repo>
   # O clonar y ejecutar localmente:
   git clone <repo> /tmp/cert-check && bash labs/scripts/verify-certification.sh /tmp/cert-check
   ```

3. **Auditar artefactos manualmente**:
   - Revisar calidad de ADRs en `design.md`.
   - Verificar que el ciclo TDD no esté falsificado (tests agregados después del código).
   - Leer al menos 3 observaciones de `engram` para validar profundidad.

4. **Expedir certificación**:
   - Aprobar issue con comentario estándar.
   - Entregar badges para README.

---

## Checklist de aprobación

| Artefacto | Verificación automática | Verificación manual | Puntos |
|-----------|------------------------|---------------------|--------|
| `openspec/config.yaml` | ✅ `test -f` | ✅ Contenido coherente | 5 |
| `proposal.md` | ✅ `test -f` | ✅ Rollback documentado | 5 |
| `spec.md` | ✅ grep `Given` | ✅ Escenarios verificables | 10 |
| `design.md` | ✅ grep `ADR` | ✅ Decisiones razonadas | 10 |
| Commits Git | ✅ grep `test\|refactor` | ✅ Orden RED/GREEN/REFACTOR | 15 |
| Tests | ✅ `go test ./...` | ✅ Coverage razonable | 10 |
| `gentle-ai doctor` | ✅ exit 0 | ✅ Sin warnings críticos | 5 |
| Engram | ✅ `engram search` ≥ 5 | ✅ Calidad de observaciones | 10 |
| GGA | ✅ `.gga` o reporte | ✅ Hallazgos accionables | 5 |
| Receipt bounded | ✅ `review start` | ✅ Cierre de lifecycle | 5 |

**Umbrales**:
- ≥ 80: Aprobado
- ≥ 95: Distinción
- 60-79: Recuperatorio
- < 60: Desaprobado

---

## Comentario estándar de aprobación

```markdown
## 🎉 Certificación aprobada — Score: XX/100

**Resultado**: APROBADO / DISTINCIÓN / RECUPERATORIO / DESAPROBADO

### Artefactos verificados
- [x] `openspec/config.yaml`
- [x] `proposal.md`
- [x] `spec.md`
- [x] `design.md`
- [x] Commits Git
- [x] Tests
- [x] `gentle-ai doctor`
- [x] Engram
- [x] GGA
- [x] Receipt bounded

### Badges para tu README

```markdown
[![Gentle-AI Certified](https://img.shields.io/badge/Gentle--AI-Certified-brightgreen)](https://statick88.github.io/course-gentle-ai/)
[![SDD Practitioner](https://img.shields.io/badge/SDD-Practitioner-blue)](https://statick88.github.io/course-gentle-ai/)
[![OpenCode Ready](https://img.shields.io/badge/OpenCode-Ready-purple)](https://statick88.github.io/course-gentle-ai/)
```

### Próximos pasos
- Compartir tu certificación con `#GentleAI` `#SDD`
- Explorar el Roadmap v2.0 en `docs/roadmap-v2.md`
- Participar en Discussions para la próxima cohorte
```

---

## Registro de certificaciones

Ubicación: `docs/certificados-cohorte-v1.csv`

Formato:
```csv
fecha,usuario,repo,score,resultado,badges
2026-08-01,@usuario,https://github.com/usuario/repo,95,APROBADO,"Gentle-AI,SDD,OpenCode"
```
