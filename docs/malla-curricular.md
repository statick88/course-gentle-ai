# Malla Curricular Definitiva

> **Principio rector**: Cada módulo produce 3 artefactos —lección MDX, componente React y laboratorio local—. La teoría se aprende en la web; la competencia se gana en la terminal.

## Resumen ejecutivo

| Módulo | Tema | Nivel | Tiempo | Lab local | Playground web |
|---|---|---|---|---|---|
| 0 | Setup Universal Cero Costo | Todos | 30 min | ✅ Obligatorio | ❌ No requiere |
| 1 | Thinking Partner vs Crutch | Principiante | 45 min | ✅ Introducción | `AgentDelegationSimulator` |
| 2 | Memoria Persistente (Engram) | Principiante | 60 min | ✅ Con Ollama local | `EngramMemoryVisualizer` |
| 3 | SDD + Strict TDD | Intermedio | 90 min | ✅ Proyecto real | `SDDFlowSimulator` |
| 4 | Skills y Arquitectura Limpia | Intermedio | 60 min | ✅ Skill propia | `SkillRuleValidator` |
| 5 | GGA + CI/CD Agéntico | Profesional | 45 min | ✅ Pipeline local | `ReviewAuthorityGraph` |

---

## Módulo 0: Setup Universal Cero Costo

**Objetivo**: Entorno funcional en ≤ 30 minutos sin suscripciones de pago.

| Artefacto | Descripción |
|---|---|
| **A. Lección MDX** | `modulo-0/setup-universal.mdx` — Tabla comparativa Windows/macOS/Linux, checklist de verificación, árbol de decisiones para elegir modelo gratuito. |
| **B. Playground** | No requiere. El estudiante confirma éxito en su propia terminal. |
| **C. Lab local** | `labs/modulo-0/` — Scripts de verificación cross-platform (`verify.sh`, `verify.ps1`). Criterio de éxito: `gentle-ai doctor` pasa con 0 errores. |

**Criterio de aprobación**: Ticket de `gentle-ai doctor` en verde + `opencode --version` responde.

---

## Módulo 1: Fundamentos y Mentalidad "Thinking Partner vs. Crutch"

**Objetivo conceptual**: Un AI coding agent no es un chatbot generador de código; es un *ecosystem configurator* que superpone memoria, skills, workflow, persona y ruteo de modelos.

| Artefacto | Detalle |
|---|---|
| **A. Lección MDX** | `modulo-1/mentalidad-thinking-partner.mdx` — Analogía "motor vs auto tuneado". Tabla de 15 agentes y 3 delegation models. Ejercicio reflexivo: diff con/sin `strict_tdd`. |
| **B. Playground** | `AgentDelegationSimulator.tsx` — El usuario simula ser el orquestador y decide delegar o ejecutar según reglas (4-file rule, PR rule, etc.). Visualización en tiempo plano de costo/token por decisión. |
| **C. Lab local** | `labs/modulo-1/` — Instalar `gentle-ai` con preset `minimal` y `ecosystem-only`. Comparar archivos generados en `~/.claude/` y `~/.codex/`. Medir diff de tokens entre sesión con/sin memoria Engram. |

**Ejercicio central**: Resolver un bug trivial con OpenCode en modo standalone, luego repetir con gentle-ai activo y medir la diferencia en continuidad de contexto.

---

## Módulo 2: Configuración del Entorno y Memoria Persistente con Engram

**Objetivo conceptual**: El estudiante configura un entorno reproducible, entiende el flujo de memoria Engram y diagnostica con `gentle-ai doctor`.

| Artefacto | Detalle |
|---|---|
| **A. Lección MDX** | `modulo-2/engram-memoria-persistente.mdx` — Arquitectura Go + SQLite + FTS5 + MCP. Flujo de detección de proyectos por git remote. Diagrama de sesiones. |
| **B. Playground** | `EngramMemoryVisualizer.tsx` — Simulador en browser: crear observaciones (`mem_save`), buscar con BM25 (`mem_search`), verificar project detection por remote URL. Sin backend real. |
| **C. Lab local** | `labs/modulo-2/` — Crear 3 observaciones de prueba. Ejecutar `engram search`. Probar `engram projects consolidate` con nombre drift. Verificar `gentle-ai doctor` en estado sano y roto. |

**Ejercicio central**: Simular name drift ("my-app" vs "My-App") y repararlo con `engram projects consolidate`. Medir observaciones antes/después.

---

## Módulo 3: Desarrollo Guiado por Especificación (SDD) y Strict TDD

**Objetivo conceptual**: Flujo SDD completo con rigor TDD y review nativo bounded.

| Artefacto | Detalle |
|---|---|
| **A. Lección MDX** | `modulo-3/sdd-strict-tdd.mdx` — OpenSpec `config.yaml`. Ciclo RED/GREEN. Per-phase model routing. Trigger-rules triage. Bounded review lifecycle (`start → finalize → validate`). |
| **B. Playground** | `SDDFlowSimulator.tsx` — Simulador de fases SDD. El usuario elige modelo por fase (Haiku/Sonnet/Opus) y observa cómo cambia el costo estimado y la calidad teórica. Visualización de receipt y correction budget. |
| **C. Lab local** | `labs/modulo-3/` — Ejecutar `/sdd-init` en un proyecto toy. Crear spec con Given/When/Then. Implementar con Strict TDD. Ejecutar `gentle-ai review start` yContentView inspeccionar receipt. |

**Ejercicio central**: Crear un change SDD end-to-end (explore → propose → spec → design → tasks → apply → verify → archive) y medir el delta de líneas para calcular el correction budget.

---

## Módulo 4: Creación de Skills Personalizadas y Arquitectura Limpia

**Objetivo conceptual**: Escribir skills reutilizables siguiendo la filosofía Gentleman y comprender cómo las reglas arquitectónicas se materializan en prompts de agente.

| Artefacto | Detalle |
|---|---|
| **A. Lección MDX** | `modulo-4/skills-arquitectura-limpia.mdx` — Anatomía de `SKILL.md`. Scope Rule. Signals-first. Anti-patterns. Registry fingerprint y cache invalidation. |
| **B. Playground** | `SkillRuleValidator.tsx` — Editor de `SKILL.md` con validación en tiempo real de frontmatter (name, description, metadata, triggers, anti-patterns). Resaltado de errores y checklist de aprobación. |
| **C. Lab local** | `labs/modulo-4/` — Crear skill personalizada `python-logging`. Ejecutar `gentle-ai skill-registry refresh`. Verificar cache hit. Publicar en `Gentleman-Skills/community/`. |

**Ejercicio central**: Diseñar un skill para un framework nuevo (ej. `svelte-5`) aplicando Scope Rule y signals-first. Presentar checklist de validación.

---

## Módulo 5: Code Review Automático (GGA) y CI/CD Agéntico

**Objetivo conceptual**: Integrar GGA como pipeline de calidad previo a commit/PR y entender el contrato bounded native review.

| Artefacto | Detalle |
|---|---|
| **A. Lección MDX** | `modulo-5/gga-code-review-agentico.mdx` — Arquitectura Bash portable. Hash-based caching. PR mode. Trigger-rules triage. Receipts y gates de delivery. |
| **B. Playground** | `ReviewAuthorityGraph.tsx` — Visualizador interactivo del lifecycle bounded (`start`, `capture`, `finalize`, `recover`, `validate`). El usuario simula un diff y ve qué gate se ejecuta y qué receipt se genera. |
| **C. Lab local** | `labs/modulo-5/` — `gga init && gga install`. Configurar `.gga` con `PROVIDER=claude`. Ejecutar `gga run --pr-mode`. Documentar findings. Integrar en pre-commit hook. |

**Ejercicio central**: Configurar GGA en un repo real, generar un diff con hallazgo intencional, ejecutar `gga run --pr-mode --diff-only` y documentar el reporte `STATUS: FAILED`.
