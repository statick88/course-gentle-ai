# Protocolo de Certificación — Cohorte v1.0

## 1. Verificación Automática de Estudiantes

### 1.1 Script de validación

Ubicación: `labs/scripts/verify-certification.sh`

Uso:
```bash
bash labs/scripts/verify-certification.sh /ruta/al/repo-del-estudiante
```

### 1.2 Artefactos requeridos

| # | Artefacto | Ruta esperada | Criterio |
|---|-----------|---------------|----------|
| 1 | OpenSpec config | `openspec/config.yaml` | Debe existir y tener `strict_tdd` |
| 2 | Propuesta de cambio | `openspec/changes/*/proposal.md` | Al menos 1 archivo |
| 3 | Especificación | `openspec/changes/*/spec.md` | Debe contener `Given` / `When` / `Then` |
| 4 | Diseño | `openspec/changes/*/design.md` | Debe contener al menos 1 ADR |
| 5 | Tareas | `openspec/changes/*/tasks.md` | Tareas numeradas 1.1, 1.2, etc. |
| 6 | Historial Git | `git log` | Commits muestran ciclo RED/GREEN/REFACTOR |
| 7 | Tests | `go test ./...` o equivalente | Verde |
| 8 | Engram | `engram search "decision"` | ≥ 5 observaciones |
| 9 | GGA | `.gga` o reporte de review | `STATUS: PASSED` o `STATUS: FAILED` |
| 10 | Receipt bounded | `openspec/changes/*/reviews/receipt.json` | Debe existir |

### 1.3 Criterios de aprobación

| Puntaje | Resultado |
|---------|-----------|
| ≥ 80 / 100 | Aprobado |
| ≥ 95 / 100 | Distinción |
| 60 - 79 | Recuperatorio (revisar criterios faltantes) |
| < 60 | Desaprobado |

---

## 2. Badge de Certificación

### 2.1 Badge oficial

```markdown
[![Gentle-AI Certified](https://img.shields.io/badge/Gentle--AI-Certified-brightgreen)](https://statick88.github.io/course-gentle-ai/)
[![SDD Practitioner](https://img.shields.io/badge/SDD-Practitioner-blue)](https://statick88.github.io/course-gentle-ai/)
[![OpenCode Ready](https://img.shields.io/badge/OpenCode-Ready-purple)](https://statick88.github.io/course-gentle-ai/)
```

### 2.2 Cómo publicar la insignia

1. Aprobar el entregable con `verify-certification.sh`.
2. Enviar al estudiante el texto de badges para copiar en su README.
3. Pedirle que abra un Issue en el curso con la categoría `certificación`.
4. El maintainer responde con el link oficial y las instrucciones.

### 2.3 Formato de entrega

El estudiante debe incluir en su repositorio:

```markdown
# Certificación Gentle-AI & SDD

- Curso: https://statick88.github.io/course-gentle-ai/
- Validado por: @statick88
- Fecha: YYYY-MM-DD
- Score: XX / 100
- Badges:
  [![Gentle-AI Certified](https://img.shields.io/badge/Gentle--AI-Certified-brightgreen)](https://statick88.github.io/course-gentle-ai/)
  [![SDD Practitioner](https://img.shields.io/badge/SDD-Practitioner-blue)](https://statick88.github.io/course-gentle-ai/)
```

---

## 3. Pipeline de Certificación

```
Entrega del estudiante
    ↓
verify-certification.sh → SCORE
    ↓
≥ 80 → Aprobado → Se entregan badges
< 80 → Recuperatorio / Desaprobado
    ↓
Registro en `docs/certificaciones/YYYY-MM-DD-estudiante.md`
```

## 4. Registro de Certificaciones

Mantener un archivo por cohorte en `docs/certificados/cohorte-v1.md`:

```markdown
| Estudiante | Repositorio | Score | Fecha | Badges |
|------------|-------------|-------|-------|--------|
| @usuario | https://github.com/usuario/repo | 95 | 2026-08-01 | SDD, OpenCode |
```
