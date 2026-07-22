# Taller Inaugural — Launch Workshop

**Evento**: Lanzamiento oficial del curso Gentle-AI & SDD  
**Duración**: 90 minutos  
**Formato**: Live Stream / Workshop híbrido (YouTube / Twitch / LinkedIn Live)  
**Audiencia**: Devs, estudiantes, profesionales de ingeniería de software  
**Prerequisitos para asistentes**: Ninguno. El evento tiene parte teórica y demo en vivo.

---

## Escaleta detallada

### Bloque 1 — La Crisis del Vibe Coding (15 min)

**Objetivo**: Mostrar el problema real de generar código sin memoria ni workflow, y posicionar a Gentle-AI como solución.

- **Minuto 0-5**: Hook práctico.
  - Mostrar una sesión real de "vibe coding": pedir un feature a un agente, perder el contexto al día siguiente, repetir la misma pregunta.
  - Punto clave: el LLM no falla; falla la ausencia de memoria, especificación y reglas.
- **Minuto 5-10**: Los 3 pilares que faltan.
  - **Memoria persistente**: Engram (`SQLite + FTS5 + MCP stdio`).
  - **Workflow estructurado**: SDD como ciclo de vida del cambio.
  - **Reglas arquitectónicas**: Skills + GGA como guardrails.
- **Minuto 10-15**: Presentación del curso.
  - Stack $0: OpenCode + Ollama / Gemini Free / Groq.
  - 5 módulos, labs multi-OS, certificación automática.
  - Llamado a la acción: abrir el repo, clonar, empezar Módulo 0.

**Recurso visual**: Slide comparativa "Vibe Coding vs Ingeniería Agéntica".

---

### Bloque 2 — Live Demo Multiplataforma ($0 Stack) (30 min)

**Objetivo**: Demostrar que el curso funciona en Windows, macOS y Linux con herramientas gratuitas.

- **Minuto 15-20**: Instalación en vivo.
  - Mostrar 3 terminales en pantalla dividida o secuencial:
    - Windows PowerShell: `winget install OpenCode.OpenCode`, `winget install Ollama.Ollama`, `irm ... | iex`
    - macOS Zsh: `brew install opencode`, `brew install ollama`, `brew install gentle-ai`
    - Linux Bash: `curl -fsSL https://opencode.ai/install.sh | bash`, `go install ...`
  - Ejecutar `gentle-ai doctor` en las 3 y mostrar ticket verde.
- **Minuto 20-30**: SDD en vivo.
  - Crear proyecto toy.
  - Ejecutar `/sdd-init` y mostrar `openspec/config.yaml`.
  - Ejecutar `/sdd-explore` y `/sdd-propose` desde OpenCode.
- **Minuto 30-40**: Strict TDD y Engram.
  - Ciclo RED/GREEN/REFACTOR visible.
  - Guardar observación en Engram desde el agente.
  - Buscar con `engram search` y mostrar que la memoria persiste.
- **Minuto 40-45**: Cierre del bloque.
  - Resumen de comandos usados.
  - Invitar a replicar en sus máquinas.

**Recurso visual**: 3 terminales sincronizadas + slide de comandos.

---

### Bloque 3 — Auditoría Agéntica y Certificación Automática (20 min)

**Objetivo**: Mostrar el pipeline completo de review automático y el bot evaluador de certificaciones.

- **Minuto 45-50**: GGA en vivo.
  - Configurar `gga init && gga install`.
  - Generar un diff intencional con violaciones de estilo.
  - Ejecutar `gga run --pr-mode --diff-only` y mostrar `STATUS: FAILED`.
- **Minuto 50-60**: Bot evaluador y badge SVG.
  - Abrir PR de ejemplo.
  - Mostrar el workflow `verify-certification-ci.yml` en acción.
  - Comentario automático del bot con score y badge.
  - Ejecutar `node scripts/generate-badge.js` y mostrar el SVG generado.
- **Minuto 60-65**: Cierre del bloque.
  - Resumen: review automático + certificación automática + badge dinámico.

**Recurso visual**: GitHub repo en vivo, badge SVG mostrado en README.

---

### Bloque 4 — Q&A y Lanzamiento de la Cohorte v1.0 (15 min)

**Objetivo**: Responder preguntas y abrir la inscripción formal.

- **Minuto 65-80**: Q&A moderado.
  - Preguntas pre-cargadas + preguntas de chat en vivo.
  - Temas frecuentes: costo real, tiempo estimado, soporte post-taller.
- **Minuto 80-85**: Anuncio de la Cohorte v1.0.
  - Fechas clave, modalidad autogestionada, apoyo en Issues/Discussions.
  - Reglas del juego: términos de búsqueda, plagio, convivencia.
- **Minuto 85-90**: Cierre y llamado a la acción.
  - "El taller termina, el curso empieza."
  - Links: repo, curso, Discord/Slack,Discussions.
  - Hashtags: `#GentleAI` `#SDD` `#OpenCode`.

**Recurso visual**: Slide final con links y QR codes.

---

## Checklist logístico

- [ ] Tener 3 terminales abiertas con OS distintos
- [ ] Tener modelos listos: Ollama local + Gemini API Free
- [ ] Tener el repo del curso clonado y actualizado
- [ ] Preparar 1 caso de vibe coding fallido para el hook
- [ ] Preparar 1 diff con violaciones intencionales para GGA
- [ ] Tener `verify-certification-ci.yml` funcionando
- [ ] Preparar 1 sesión de Q&A con preguntas pre-cargadas
