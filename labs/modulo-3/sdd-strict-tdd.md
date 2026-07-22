# SDD + Strict TDD

## Objetivo

Ejecutar el flujo SDD completo en un proyecto toy con Strict TDD activado.

## Criterio de éxito

- `openspec/config.yaml` generado con `strict_tdd: true`
- Al menos 1 spec scenario en `spec.md`
- `go test ./...` pasa en `apply`
- `gentle-ai review start` genera receipt

## Paso 1: Inicializar SDD

```bash
/sdd-init
cat openspec/config.yaml
```

## Paso 2: Crear un cambio SDD

```bash
# Explorar
/sdd-explore

# Proponer
/sdd-propose

# Especificar
/sdd-spec

# Diseñar
/sdd-design

# Tareas
/sdd-tasks
```

## Paso 3: Implementar con TDD

```bash
# Ciclo RED/GREEN
go test ./...
go vet ./...
```

## Paso 4: Review bounded

```bash
gentle-ai review start
gentle-ai review finalize
```

## Paso 5: Verificar

```bash
/sdd-verify
```

## Reporte

- ¿Cuántas fases SDD se completaron?
- ¿El receipt se generó correctamente?
- ¿Los tests pasaron?
