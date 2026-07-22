# Roadmap v1.1 — Gentle-AI & SDD Course

**Objetivo**: Definir los módulos y mejoras prioritarias para la versión 1.1 del curso, enfocándonos en orquestación avanzada, MCP personalizado e integración empresarial.

**Horizonte**: 60 días post-lanzamiento de v1.0

---

## 1. Módulos avanzados

### Módulo 6: Servidores MCP Personalizados

**Objetivo**: Enseñar a extender Engram y otros agentes con herramientas MCP propias en Go/Node.js.

**Contenido**:
- Protocolo MCP stdio vs HTTP.
- Servidor mínimo en Go (`github.com/modelcontextprotocol/go-sdk`) y TypeScript (`@modelcontextprotocol/sdk`).
- Integración con `engram`: exponer comandos de dominio como `mem_search`, `git log`, `gh issue list`.
- Seguridad: allow/deny lists, validación de parámetros.

**Playground**: `MCPServerBuilder.tsx` — Constructor visual de tools MCP con schema JSON.

**Lab local**: Crear `mcp-server` que exponga 3 tools custom y probarlas desde OpenCode/Claude Code.

### Módulo 7: Multi-Agent Orchestration

**Objetivo**: Orquestar agentes heterogéneos con ruteo inteligente entre modelos locales y cloud gratuitos.

**Contenido**:
- Comparación real de modelos gratuitos en julio 2026:
  - Local: Ollama `qwen2.5:0.5b`, `deepseek-r1:1.5b`, `qwen2.5-coder:1.5b`
  - Cloud: Gemini API Free, Groq Free, GitHub Models Free
- Ruteo por fase SDD con costos y latencias.
- Fallbacks y circuit breakers entre providers.
- Ética de multi-agent: cuándo delegar, cuándo mantener contexto local.

**Playground**: `ModelRouterTuner.tsx` — Simulador de costos y latencias por ruta.

**Lab local**: Configurar OpenCode con 2 perfiles (`cheap` local / `premium` cloud) y medir tiempos por fase.

### Módulo 8: Continuous Spec Integration (CSI)

**Objetivo**: Integrar validaciones SDD en pipelines empresariales de CI/CD.

**Contenido**:
- `openspec/` como contrato versionado en Git.
- Validación automática de `spec.md` contra implementación.
- Gates de calidad: `review validate --gate pre-commit`, `pre-push`, `pre-pr`.
- Reportes de cobertura de especificaciones.

**Playground**: `SDDCIPipeline.tsx` — Visualizador de pipeline SDD con estados de validación.

**Lab local**: Crear workflow de GitHub Actions que ejecute `verify-certification.sh` en cada PR.

---

## 2. Mejoras técnicas

| Mejora | Prioridad | Impacto |
|--------|-----------|---------|
| Lazy-load de `SDDFlowCanvas` en ruta separada | Alta | ↓ 270 kB initial JS |
| Code-split de `EngramMemoryVisualizer` | Media | ↓ 17 kB initial JS |
| Actualizar a Tailwind v4 | Baja | Mejora DX |
| Agregar tests E2E para playgrounds | Media | Calidad |
| Soporte multiidioma (i18n) | Baja | Alcance global |

## 3. Métricas de éxito v1.1

| Métrica | Target |
|---------|--------|
| Tiempo de carga LCP | < 2.0s |
| Certificaciones aprobadas | ≥ 100 |
| Contribuciones externas | ≥ 20 PRs |
| Módulos 6-8 completados | ≥ 30 estudiantes |

---

## 4. Timeline estimado

| Hito | Fecha objetivo |
|------|----------------|
| Sprint 1: Módulo 6 | 2026-08-15 |
| Sprint 2: Módulo 7 | 2026-09-01 |
| Sprint 3: Módulo 8 | 2026-10-01 |
| Release v1.1 | 2026-10-15 |

## 5. Criterios de priorización

1. Demanda comunitaria medida en Issues/Discussions.
2. Compatibilidad con releases estables de `gentle-ai` y `engram`.
3. Costo cero mantenido para estudiantes.
4. Portabilidad Windows/macOS/Linux.
