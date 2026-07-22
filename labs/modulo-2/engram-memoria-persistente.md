# Engram y Memoria Persistente

## Objetivo

Crear observaciones, buscar en memoria y resolver name drift.

## Criterio de éxito

- `engram projects list` muestra al menos 3 observaciones
- `engram search` encuentra al menos 1 resultado
- `engram projects consolidate` mergea duplicados si existen

## Paso 1: Crear observaciones

```bash
# Opción A: via agente (MCP mem_save)
# Opción B: via TUI
engram tui
```

Registrar:
1. Una decisión de arquitectura
2. Un bugfix reciente
3. Un discovery sobre el proyecto

## Paso 2: Buscar en memoria

```bash
engram search "auth"
engram search "performance"
engram search "arquitectura"
```

## Paso 3: Consolidar proyectos

```bash
engram projects list
engram projects consolidate
```

## Paso 4: Verificar project detection

```bash
cd /tmp/proyecto-a
engram projects list
cd /tmp/proyecto-b
engram projects list
```

## Reporte

- ¿Cuántas observaciones se crearon?
- ¿Qué términos devolvieron resultados en `mem_search`?
- ¿Se detectó name drift?
