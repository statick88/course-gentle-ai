# Triage de Labs y Respuestas Comunes

**Objetivo**: Clasificar issues de estudiantes y responder con soluciones accionables en menos de 24/48/72 horas según severidad.

---

## Problemas comunes por OS

### Windows PowerShell

| Síntoma | Causa probable | Solución |
|---------|----------------|----------|
| `gentle-ai : no se reconoce el término` | PATH no actualizado | Reiniciar terminal o ejecutar `refreshenv` |
| `engram : no se reconoce el término` | Env var `GEMINI_API_KEY` mal seteada | `echo $env:GEMINI_API_KEY` |
| Error de permisos al ejecutar `winget` | Ejecutar PowerShell como Admin | Ejecutar `winget install` sin `sudo` en PowerShell normal |
| WSL2 no accede a `/mnt/c/` | Montaje no disponible | Usar `\\wsl.localhost\Ubuntu\` o mover proyecto al filesystem de Linux |

### macOS Zsh

| Síntoma | Causa probable | Solución |
|---------|----------------|----------|
| `brew: command not found` | Homebrew no instalado | Instalar desde `https://brew.sh` |
| `zsh: bad assignment` | Variable sin `export` en `.zshrc` | Usar `export GEMINI_API_KEY="..."` |
| `engram` no abre puerto 7437 | Firewall / Another instance | `lsof -i :7437 && kill -9 <PID>` |

### Linux Bash

| Síntoma | Causa probable | Solución |
|---------|----------------|----------|
| `go: command not found` | GOPATH no en PATH | `export PATH=$PATH:$(go env GOPATH)/bin` |
| `permission denied` en `/usr/local/bin` | Instalación sin `sudo` | Reinstalar con `sudo` o usar `~/.local/bin` |
| `ollama` ocupa toda la RAM | Modelo muy grande | Bajar a `qwen2.5:0.5b` o `gemma3:1b` |

---

## Respuestas Template por Categoría

### Categoría: Variables de entorno

**Windows PowerShell**:
```powershell
[Environment]::SetEnvironmentVariable("GEMINI_API_KEY", "TU_KEY", "User")
[Environment]::SetEnvironmentVariable("GROQ_API_KEY", "TU_KEY", "User")
# Reiniciar terminal
```

**macOS / Linux**:
```bash
echo 'export GEMINI_API_KEY="TU_KEY"' >> ~/.zshrc  # o ~/.bashrc
echo 'export GROQ_API_KEY="TU_KEY"' >> ~/.zshrc
source ~/.zshrc
```

### Categoría: Puerto MCP ocupado

```bash
# Linux/macOS
lsof -i :7437
kill -9 <PID>

# Windows PowerShell
netstat -ano | findstr :7437
taskkill /PID <PID> /F
```

### Categoría: Rate limit en APIs gratuitas

- **Gemini API Free**: 15 RPM, 1M TPM. Esperar 60 segundos o cambiar a `ollama` local.
- **Groq Free Tier**: 30 RPM. Idem.
- **Solución**: Guardar en `engram` la elección del modelo para no re-preguntar cada sesión.

```bash
# Cambiar a modelo local
ollama pull qwen2.5:0.5b
```

---

## Matriz de Respuesta Rápida

| Issue ID template | Categoría | Response template | Tiempo objetivo |
|-------------------|-----------|-------------------|-----------------|
| Windows - PATH | `lab-bug` | "Reiniciá terminal o ejecutá `refreshenv`." | 4h |
| macOS - brew | `lab-bug` | "Instalar Homebrew desde brew.sh." | 4h |
| Linux - GOPATH | `lab-bug` | "Agregar `$(go env GOPATH)/bin` al PATH." | 4h |
| Engram puerto | `lab-bug` | "Matar proceso en puerto 7437." | 4h |
| Rate limit | `lab-bug` | "Cambiar a modelo local u otro provider." | 8h |
| Pregunta general | `question` | "Revisar Módulo X del curso." | 24h |
| Docs error | `docs` | "Fix commit en camino." | 24h |
| Enhancement | `enhancement` | "Agregado al backlog para próxima iteración." | 48h |

---

## Protocolo de Actualización Rápida (Hotfix)

1. **Detectar** breaking change en release notes de `gentle-ai`, `engram` u `opencode`.
2. **Reproducir** el fallo en al menos 1 OS.
3. **Actualizar** el artifacto C afectado (`labs/modulo-*/*.md`).
4. **Commit**:
   ```bash
   git add labs/modulo-*/<archivo>.md
   git commit -m "fix(labs): update commands for <componente> v<version>"
   git push origin main
   ```
5. **Comentar** en el issue original con el fix y el commit.
6. **Cerrar** el issue cuando el estudiante confirme solución.
