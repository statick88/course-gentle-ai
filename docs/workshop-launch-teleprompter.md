# Guión Técnico — Taller Inaugural Gentle-AI & SDD

**Duración**: 90 minutos  
**Formato**: Live Stream / Workshop híbrido  
**Audiencia**: Devs, estudiantes, profesionales  
**Prerequisitos**: Ninguno para asistentes; maintainer debe tener 3 terminales listas.

---

## Bloque 1 — La Crisis del Vibe Coding (15 min)

### Talking Points

- Hoy en día instalamos agentes de IA y creemos que eso alcanza.
- El problema no es el modelo. El problema es la ausencia de memoria, especificación y reglas.
- Sin contexto persistente, cada sesión empieza de cero.
- Sin specs, el código se convierte en deuda técnica invisible.
- Sin reglas arquitectónicas, el crecimiento del proyecto se vuelve inmanejable.

### Live-coding script

No requiere código. Usar ejemplos concretos:

1. Mostrar una sesión real de vibe coding en OpenCode / Claude Code.
   - Pedir un feature simple.
   - Cerrar sesión.
   - Al día siguiente, el agente no recuerda decisiones ni convenciones.

2. Mostrar la contrapartida Gentle-AI:
   - Instalar gentle-ai.
   - Ejecutar `/sdd-init`.
   - Guardar decisiones en Engram.
   - Recuperarlas en la próxima sesión.

3. Conclusión del bloque: pasar de "instalar un agente" a "construir un ecosistema".

---

## Bloque 2 — Live Demo Multiplataforma $0 Stack (30 min)

### Talking Points

- El curso es 100% gratuito.
- OpenCode es el agente base.
- gentle-ai inyecta memoria, skills y workflow.
- Engram guarda contexto en SQLite local.
- Ollama permite modelos locales sin API key.

### Live-coding script

#### 2.1 Instalación en vivo (10 min)

Mostrar 3 terminales en pantalla dividida o secuencial.

**Windows PowerShell**:
```powershell
winget install OpenCode.OpenCode
winget install Ollama.Ollama
ollama pull qwen2.5:0.5b
irm https://raw.githubusercontent.com/Gentleman-Programming/gentle-ai/main/scripts/install.ps1 | iex
gentle-ai doctor
```

**macOS Zsh**:
```zsh
brew install opencode
brew install ollama
ollama pull qwen2.5:0.5b
brew tap Gentleman-Programming/homebrew-tap
brew trust --formula gentleman-programming/tap/gentle-ai
brew install gentle-ai
gentle-ai doctor
```

**Linux Bash**:
```bash
curl -fsSL https://opencode.ai/install.sh | bash
curl -fsSL https://ollama.ai/install.sh | sh
ollama pull qwen2.5:0.5b
go install github.com/gentleman-programming/gentle-ai/cmd/gentle-ai@latest
go install github.com/gentleman-programming/engram/cmd/engram@latest
gentle-ai doctor
```

Comando común post-install:
```bash
engram projects list
opencode --version
```

#### 2.2 SDD en vivo (10 min)

```bash
# Crear proyecto toy
mkdir demo-sdd && cd demo-sdd
git init

# Inicializar SDD
/sdd-init

# Mostrar openspec/config.yaml generado
cat openspec/config.yaml

# Ejecutar explore/propose
/sdd-explore
/sdd-propose
```

Mostrar cómo el agente sigue el flujo estructurado y guarda progreso.

#### 2.3 Strict TDD y Engram (10 min)

```bash
# Ciclo RED/GREEN/REFACTOR
go test ./...
# Mostrar test fallido → código mínimo → refactor

# Guardar observación en Engram
# (vía MCP mem_save desde el agente)
engram search "decision"
```

Punto clave: la memoria persiste entre sesiones.

---

## Bloque 3 — Auditoría Agéntica y Certificación Automática (20 min)

### Talking Points

- GGA es code review automático provider-agnostic.
- El bot evaluador verifica certificaciones en CI.
- El badge SVG se genera dinámicamente.

### Live-coding script

#### 3.1 GGA en vivo (10 min)

```bash
gga init
gga install

# Generar diff intencional con violaciones
echo "console.log('debug')" >> app.js

# Ejecutar review
gga run --pr-mode --diff-only
```

Mostrar salida:
```
STATUS: FAILED
  - File name: app.js
  - Rule violated: console.log
  - Description: Remove debug statements
```

#### 3.2 Bot evaluador y badge SVG (10 min)

1. Abrir PR de ejemplo en el repo del curso.
2. Mostrar el workflow `verify-certification-ci.yml` en la pestaña Actions.
3. Esperar comentario automático del bot con score y badge.
4. Ejecutar localmente:
   ```bash
   node scripts/generate-badge.js usuario/repo 95 PASS
   ```
5. Mostrar SVG generado en `dist/badges/`.

---

## Bloque 4 — Q&A y Lanzamiento de la Cohorte v1.0 (15 min)

### Talking Points

- La cohorte es autogestionada.
- Soporte en Issues y Discussions.
- Certificación automática con `verify-certification.sh`.

### Preguntas frecuentes pre-cargadas

1. ¿Necesito tarjeta de crédito? No. Todo el stack es gratuito.
2. ¿Cuánto tiempo dedication? 2-3 horas por módulo, autogestionado.
3. ¿Cómo obtengo la certificación? Entregar repo con `openspec/`, commits, `engram` y GGA.

### Cierre

- Links: repo, curso,Discussions.
- Hashtags: `#GentleAI` `#SDD` `#OpenCode`.
- Call to action: clonar, empezar Módulo 0, abrir Issue de presentación.

---

## Checklist logístico

- [ ] 3 terminales abiertas con OS distintos
- [ ] Modelos listos: Ollama local + Gemini API Free
- [ ] Repo del curso clonado y actualizado
- [ ] 1 caso de vibe coding fallido preparado
- [ ] 1 diff con violaciones intencionales preparado
- [ ] Workflow `verify-certification-ci.yml` funcionando
- [ ] Preguntas pre-cargadas para Q&A
