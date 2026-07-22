# Criterios de Certificación — Curso Gentle-AI & SDD

## Mecanismo de Evaluación

El curso se aprueba mediante **evidencia práctica**, no examen teórico. El estudiante debe entregar un repositorio Git que demuestre el ciclo completo de desarrollo agéntico aplicado a un proyecto real.

## Entregable Mínimo

- Repositorio Git con al menos 1 cambio SDD completo.
- Historial de commits en el main branch.
- Directorio `openspec/` con especificaciones válidas.
- Registro de aprendizaje en `engram` (mínimo 5 observaciones).

## Criterios de Aprobación

### 1. Especificación y Diseño (30%)

| Criterio | Evidencia requerida | Puntos |
|----------|---------------------|--------|
| `openspec/config.yaml` presente | Archivo válido con `strict_tdd` y `rules` | 5 |
| `openspec/changes/<id>/proposal.md` | Alcance, approach y rollback documentados | 5 |
| `openspec/changes/<id>/spec.md` | ≥3 escenarios Given/When/Then verificables | 10 |
| `openspec/changes/<id>/design.md` | ≥1 ADR con rationale | 10 |

### 2. Implementación y Pruebas (40%)

| Criterio | Evidencia requerida | Puntos |
|----------|---------------------|--------|
| Ciclo RED/GREEN/REFACTOR visible en commits | Mensajes de commit muestran test fallido → código mínimo → refactor | 15 |
| `go test ./...` (o equivalente) pasa | Output de test verde en CI o local | 10 |
| `gentle-ai doctor` pasa | Sin errores en ecosistema | 5 |
| Strict TDD respetado | No hay commits que introduzcan código sin test | 10 |

### 3. Memoria y Workflow (20%)

| Criterio | Evidencia requerida | Puntos |
|----------|---------------------|--------|
| Observaciones en `engram` | ≥5 observaciones de tipos variados (`decision`, `bugfix`, `discovery`, `pattern`) | 10 |
| Sesiones cerradas con `mem_session_summary` | ≥1 summary por sesión de trabajo significativa | 5 |
| Topic keys usados correctamente | Observations con `topic_key` consistente | 5 |

### 4. Code Review y Deliverables (10%)

| Criterio | Evidencia requerida | Puntos |
|----------|---------------------|--------|
| GGA ejecutado | Reporte `STATUS: PASSED` o `STATUS: FAILED` con hallazgos | 5 |
| Receipt bounded generado | `gentle-ai review start` + `review validate --gate pre-commit` | 5 |

## Mecanismo de Entrega

El estudiante debe:

1. Hacer push del repositorio a GitHub / GitLab.
2. Abrir un Issue en el curso con la plantilla `lab-bug.yml` completada como entrega.
3. El maintainer ejecuta el script de validación automática.

## Script de Validación Automática

Ubicación: `labs/scripts/verify-certification.sh`

```bash
#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="${1:-.}"
SCORE=0
TOTAL=100

# 1. openspec/config.yaml
if [ -f "$REPO_DIR/openspec/config.yaml" ]; then
  SCORE=$((SCORE + 5))
fi

# 2. proposal.md
if [ -f "$REPO_DIR/openspec/changes"/*/proposal.md ]; then
  SCORE=$((SCORE + 5))
fi

# 3. spec.md con Given/When/Then
if grep -rq "Given" "$REPO_DIR/openspec/changes"/*/spec.md 2>/dev/null; then
  SCORE=$((SCORE + 10))
fi

# 4. design.md con ADR
if grep -rqi "ADR\|decision record" "$REPO_DIR/openspec/changes"/*/design.md 2>/dev/null; then
  SCORE=$((SCORE + 10))
fi

# 5. Commits muestran RED/GREEN/REFACTOR
if git -C "$REPO_DIR" log --oneline | grep -qi "test\|refactor"; then
  SCORE=$((SCORE + 15))
fi

# 6. Tests pasan
if [ -f "$REPO_DIR/go.mod" ] && go test ./... >/dev/null 2>&1; then
  SCORE=$((SCORE + 10))
fi

# 7. gentle-ai doctor
if command -v gentle-ai >/dev/null 2>&1 && gentle-ai doctor >/dev/null 2>&1; then
  SCORE=$((SCORE + 5))
fi

# 8. Engram observations (requiere engram instalado y proyecto configurado)
if command -v engram >/dev/null 2>&1; then
  OBS=$(engram search "decision" 2>/dev/null | wc -l || echo 0)
  if [ "$OBS" -ge 5 ]; then
    SCORE=$((SCORE + 10))
  fi
fi

# 9. GGA ejecutado
if [ -f "$REPO_DIR/.gga" ] || [ -d "$REPO_DIR/.git/hooks" ]; then
  SCORE=$((SCORE + 5))
fi

# 10. Review bounded
if grep -rq "review start" "$REPO_DIR/openspec/changes"/*/reviews/ 2>/dev/null; then
  SCORE=$((SCORE + 5))
fi

echo "SCORE: $SCORE / $TOTAL"
if [ "$SCORE" -ge 80 ]; then
  echo "RESULT: PASS"
else
  echo "RESULT: FAIL"
fi
```

## Umbrales

- **Aprobado**: ≥ 80 puntos
- **Distinción**: ≥ 95 puntos
- **Recuperatorio**: 60-79 puntos (revisar criterios faltantes)
- **Desaprobado**: < 60 puntos

## Revisión Manual

El script automatizado cubre el 80% de la evaluación. El maintainer reserva el derecho de:
- Revisar calidad de ADRs más allá de la presencia del archivo.
- Verificar que el ciclo TDD no se haya falsificado (commits con tests agregados después del código).
- Evaluar la profundidad de las observaciones en `engram`.
