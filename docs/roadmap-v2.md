# Roadmap Curricular v2.0 — Gentle-AI & SDD

## Principio rector

La versión 1.0 del curso cubre los fundamentos: memoria, especificación, TDD, skills y review automático.  
La versión 2.0 profundiza en orquestación multi-agente, protocolos extendidos y arquitecturas distribuidas guiadas por IA.

## Módulos nuevos propuestos

### Módulo 6: MCPs Avanzados y Servidores Custom

**Objetivo**: Construir servidores MCP custom para exponer herramientas internas del proyecto al agente.

**Contenido**:
- Anatomía de un MCP server (stdio vs HTTP).
- Implementación de un MCP server mínimo en Go / TypeScript.
- Integración con gentle-ai y OpenCode.
- Seguridad: permisos, allow/deny lists, sandboxing.

**Playground**: `MCPServerBuilder.tsx` — Constructor visual de tools MCP con schema JSON.

**Lab local**: Crear `mcp-server` que exponga `git log --oneline` y `gh issue list` como tools.

### Módulo 7: Pi-Skills para Arquitecturas Distribuidas

**Objetivo**: Diseñar skills que gobiernen decisiones en microservicios, event sourcing y APIs.

**Contenido**:
- Portabilidad de skills: de `CLAUDE.md` a `SKILL.md` multi-agente.
- Reglas de bounded context en skills.
- Anti-patrones distribuidos (sagas, eventual consistency, API versioning).
- Testing de skills: unit tests de prompts, golden tests de salida.

**Playground**: `DistributedSkillDesigner.tsx` — Editor de skill con preview de prompt multi-agente.

**Lab local**: Crear skill `microservices-api-design` y ejecutar `gentle-ai skill-registry refresh`.

### Módulo 8: Multi-Agent Orchestration y Model Routing Avanzado

**Objetivo**: Orquestar agentes heterogéneos con ruteo inteligente entre modelos locales y cloud.

**Contenido**:
- Comparación de modelos gratuitos: Ollama local vs Gemini 2.5 Flash vs Groq.
- Ruteo por fase con costos y latencias reales.
- Fallbacks y circuit breakers entre providers.
- Ética de multi-agent: cuándo delegar, cuándo no.

**Playground**: `ModelRouterTuner.tsx` — Simulador de costos y latencias por ruta de modelos.

**Lab local**: Configurar perfil OpenCode con 3 modelos y medir tiempo de respuesta por fase SDD.

## Expansión de Labs

| Módulo actual | Expansión v2 |
|---------------|--------------|
| Módulo 2: Engram | `engram sync --import`, cloud replication, obsidian-brain export |
| Módulo 3: SDD | Cambios multi-repo, monorepo SDD, nested changes |
| Módulo 5: GGA | Integración con GitHub Actions, PR review automático en CI |

## Expansión de Playgrounds

| Playground actual | Expansión v2 |
|-------------------|--------------|
| `EngramMemoryVisualizer` | Simulación de `mem_judge` y `mem_compare` |
| `SDDFlow3D` | Vista multi-agente con timeline de ejecución |
| N/A | `MCPServerBuilder` |
| N/A | `ModelRouterTuner` |

## Timeline estimado

| Hito | Fecha objetivo |
|------|----------------|
| Revisión comunitaria de roadmap | 2026-08-15 |
| Módulo 6: MCPs | 2026-09-01 |
| Módulo 7: Pi-Skills | 2026-10-01 |
| Módulo 8: Multi-Agent | 2026-11-01 |

## Criterios de priorización

1. **Demanda comunitaria**: Issues y discussions en GitHub.
2. **Mantenibilidad**: Dependencias estables de gentle-ai / engram.
3. **Costo cero**: Todos los labs deben funcionar sin APIs de pago.
4. **Portabilidad**: Windows / macOS / Linux desde el día 1.
