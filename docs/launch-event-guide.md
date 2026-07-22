# Guía del Launch Event — Curso Gentle-AI & SDD

## Evento recomendado

- **Formato**: Live Stream / Workshop híbrido
- **Duración**: 90 minutos
- **Plataforma**: YouTube / Twitch / LinkedIn Live
- **Audiencia**: Devs, estudiantes, profesionales de ingeniería de software
- **Prerequisitos para asistentes**: Nada. El evento tiene parte teórica y parte práctica opcional.

## Guión

### Minuto 0-15 — La crisis del Vibe Coding

1. Hook: mostrar un caso real de "vibe coding" salido mal.
   - Un agente que genera código sin memoria, sin specs y sin reglas.
   - Resultado: deuda técnica, decisiones olvidadas, commits sin evidencia.
2. Presentar los 3 pilares que faltan:
   - **Memoria persistente**: Engram como base local SQLite + MCP stdio.
   - **Workflow estructurado**: SDD como ciclo de vida del cambio.
   - **Reglas arquitectónicas**: Skills y GGA como guardrails.
3. Anunciar el curso y su stack $0.

### Minuto 15-40 — Live Coding: Instalación $0 + SDD + Engram

1. Mostrar 3 OS en forma secuencial o en pantalla dividida:
   - Windows (PowerShell / WSL2)
   - macOS (Zsh)
   - Linux (Bash)
2. Instalar OpenCode, Ollama, gentle-ai y engram.
3. Ejecutar `gentle-ai doctor` y mostrar un ticket verde.
4. Crear un proyecto toy y ejecutar `/sdd-init`.
5. Guardar una observación en Engram desde el agente.
6. Mostrar `engram search` para recuperar contexto.

### Minuto 40-60 — GGA y verificación automática

1. Configurar `gga init && gga install`.
2. Generar un diff intencional con un fallo de estilo.
3. Ejecutar `gga run --pr-mode --diff-only` y mostrar el reporte `STATUS: FAILED`.
4. Ejecutar `verify-certification.sh` sobre un entregable de ejemplo.
5. Mostrar cómo el estudiante puede entregar su propio lab.

### Minuto 60+ — Q&A y arranque de cohorte

1. Responder preguntas en vivo.
2. Anunciar fecha de inicio de la primera cohorte asíncrona.
3. Invitar a:
   - Abrir Issues en el curso para feedback.
   - Forkear el repo y publicar su certificación con badge.
   - Compartir su progreso con hashtags `#GentleAI` `#SDD`.

## Checklist logístico

- [ ] Tener 3 terminales abiertas con OS distintos
- [ ] Tener modelos listos: Ollama local + Gemini API Free
- [ ] Tener el repo del curso clonado
- [ ] Preparar 1 caso de vibing coding fallido para el hook
- [ ] Preparar 1 diff con violaciones intencionales para GGA
- [ ] Tener `verify-certification.sh` listo
