# Mantenimiento del Ecosistema Gentle-AI

## Principio

El curso depende de tres BPIs (Bounded Portable Interfaces) que pueden cambiar sin previo aviso:
- `gentle-ai` CLI (`install`, `sync`, `sdd-init`, `review`, `skill-registry`)
- `engram` (`engram.db`, MCP tools, project detection)
- OpenCode / otros agentes (config paths, model assignment)

Este documento define el protocolo de mantenimiento para actualizar el curso cuando cualquiera de estos BPIs cambie.

## 1. Monitoreo de Releases

### Fuentes oficiales

- gentle-ai: https://github.com/Gentleman-Programming/gentle-ai/releases
- engram: https://github.com/Gentleman-Programming/engram/releases
- gentle-pi: https://www.npmjs.com/package/gentle-pi
- Gentleman-Skills: https://github.com/Gentleman-Programming/Gentleman-Skills

### Frecuencia

- Revisar releases mayores (`vX.0.0`) cada mes.
- Revisar patch releases (`vX.Y.Z`) cada semana.
- Suscribirse a GitHub Watch / RSS de cada repo.

## 2. Protocolo de Actualización de Dependencias del Sitio

### orden de actualización

1. **Backup de configuración**
   - Copiar `astro-course-site/` a `backups/curso-YYYY-MM-DD/`
   - Commit de estado actual antes de modificar

2. **ActualizarAstro / React / Three.js**
   - Modificar `package.json` con nuevas versiones
   - Ejecutar `pnpm install`
   - Ejecutar `pnpm run build`
   - Verificar que no haya errores de hidratación

3. **Verificar rutas**
   - Revisar que todas las páginas MDX se generen en `dist/`
   - Verificar que los Playgrounds se hidraten sin errores

4. **Actualizar documentación**
   - Si hay breaking changes en la API de Astro/React, actualizar `docs/arquitectura-repositorio.md`

## 3. Protocolo de Actualización de Labs

Cuando `gentle-ai` o `engram` publiquen breaking changes:

### 3.1 Cambios en CLI (banderas, comandos)

1. Identificar comandos afectados en `labs/modulo-*/**/*.md`
2. Actualizar ejemplos de código
3. Probar comando localmente
4. Actualizar `setup-universal.md` si cambian pasos de instalación

### 3.2 Cambios en Engram (MCP tools, schema)

1. Verificar si las tools MCP usadas en el curso cambiaron
2. Actualizar referencias en `modulo-2/engram-memoria-persistente.mdx`
3. Probar `engram projects list`, `engram search`, `mem_save` con nueva versión

### 3.3 Cambios en OpenCode (config paths, profiles)

1. Verificar si cambió `opencode.json` schema
2. Actualizar `docs/opencode-profiles.md` referencias
3. Probar sync con `gentle-ai sync --profile`

## 4. Rollback

- Si una actualización rompe el build, revertir a la versión anterior de la dependencia
- Usar `git revert` sobre el commit de actualización
- Documentar el rollback en `openspec/change/<fecha>-rollback-<componente>/`

## 5. Contacto y Soporte

- Issues de estudiantes: `.github/ISSUE_TEMPLATE/lab-bug.md`
- Discord / GitHub Discussions: canal `#curso-gentle-ai`
- Mantenedor principal: responsable de mergear actualizaciones
