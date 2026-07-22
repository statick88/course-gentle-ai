# Skills y Arquitectura Limpia

## Objetivo

Crear una skill personalizada y registrarla en el skill registry.

## Criterio de éxito

- `SKILL.md` con frontmatter válido y secciones obligatorias
- `gentle-ai skill-registry refresh` detecta la skill
- Cache hit en refresh posterior sin cambios

## Paso 1: Crear skill

```bash
mkdir -p skills/mi-skill
cat > skills/mi-skill/SKILL.md << 'EOF'
---
name: mi-skill
description: >
  Descripción de la skill.
  Trigger: When working with X.
metadata:
  author: tu-usuario
  version: "1.0"
---

## When to Use

Load this skill when:
- Working with X
- Building Y

## Critical Patterns

### Pattern 1

Explanation.

```python
# Good example
def example():
    pass
```

## Anti-Patterns

### Don't

Why this is bad.

## Quick Reference

| Task | Pattern |
|------|---------|
| A | `code` |
EOF
```

## Paso 2: Registrar skill

```bash
gentle-ai skill-registry refresh
cat .atl/skill-registry.md
```

## Paso 3: Verificar cache

```bash
# Segundo refresh sin cambios -> cache hit
gentle-ai skill-registry refresh
```

## Reporte

- ¿La skill aparece en el registry?
- ¿El fingerprint incluye path, mtime y size?
- ¿El segundo refresh fue instantáneo?
