# Mentalidad Thinking Partner vs Crutch

## Objetivo

Comparar comportamiento de OpenCode standalone vs con Gentle-AI activo.

## Criterio de éxito

- Documentar al menos 3 diferencias de comportamiento
- Registrar en Engram una observación tipo `decision` o `discovery`

## Paso 1: OpenCode standalone

```bash
opencode
# Pregunta: "¿Qué hace este archivo?"
# Toma notas del contexto inicial
```

## Paso 2: Con Gentle-AI

```bash
opencode
# Mismo mensaje
# Verificar si el agente carga memoria anterior
```

## Paso 3: Registrar aprendizaje

```bash
# Via MCP tool mem_save desde el agente
# O manualmente con engram tui
```

## Preguntas reflexivas

1. ¿El agente recordó decisiones de sesiones anteriores?
2. ¿Cómo cambió el comportamiento con skills cargados?
3. ¿En qué momento el agente actuó como "partner" vs "crutch"?
