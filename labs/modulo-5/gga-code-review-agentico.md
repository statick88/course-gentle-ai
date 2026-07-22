# GGA y CI/CD Agéntico

## Objetivo

Configurar GGA como pre-commit hook y ejecutar review en modo PR.

## Criterio de éxito

- `gga init` crea `.gga`
- `gga install` instala pre-commit hook
- `gga run --pr-mode --diff-only` ejecuta review
- Reporte `STATUS: PASSED` o `STATUS: FAILED`

## Paso 1: Inicializar GGA

```bash
gga init
cat .gga
```

## Paso 2: Instalar hook

```bash
gga install
cat .git/hooks/pre-commit
```

## Paso 3: Configurar provider

```bash
# Ejemplo: Ollama local
gga config --provider ollama:qwen2.5:0.5b
```

## Paso 4: Ejecutar review

```bash
gga run --pr-mode --diff-only
```

## Paso 5: Verificar cache

```bash
gga cache status
gga run --no-cache
```

## Reporte

- ¿El hook se ejecutó antes del commit?
- ¿Qué provider se usó?
- ¿El reporte incluyó `STATUS:` y violaciones?
