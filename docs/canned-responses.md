# Canned Responses — GitHub Discussions / Issues

**Objetivo**: Responder rápido y consistente a las preguntas más frecuentes durante la semana de lanzamiento.

---

## Pregunta 1: ¿Cómo configuro OpenCode si solo tengo Windows sin WSL2?

**Respuesta**:

> Hola, buen pregunta. Sin WSL2 podés usar OpenCode igualmente desde PowerShell o CMD, aunque el entorno es más amigable si usás PowerShell 5.1 o PowerShell 7.
>
> Pasos recomendados:
>
> 1. Instalá OpenCode desde Winget:
>    ```powershell
>    winget install OpenCode.OpenCode
>    ```
> 2. Verificá la instalación:
>    ```powershell
>    opencode --version
>    ```
> 3. Para los labs, usá la terminal de PowerShell integrada en VS Code o Terminal.
> 4. Si tenés problemas con variables de entorno, recordá reiniciar la terminal o ejecutar `refreshenv` después de instalar.
>
> Si surgís un error específico, abrí un issue con la plantilla `lab-bug.md` y pegá la salida de `gentle-ai doctor`.

---

## Pregunta 2: ¿Qué modelo gratuito de Ollama me recomiendan si mi RAM es de 8 GB?

**Respuesta**:

> Hola, para 8 GB de RAM te recomiendo empezar con modelos chicos/medianos que entren en CPU sin problemas:
>
> - `qwen2.5:0.5b` — rápido, ideal para exploración y tareas simples.
> - `qwen2.5:1.5b` — balance entre velocidad y calidad.
> - `deepseek-r1:1.5b` — razonamiento razonable para specs y diseño.
>
> Comandos:
> ```bash
> ollama pull qwen2.5:0.5b
> ollama list
> ```
>
> Si querés probar modelos más grandes, podés cerrar otras apps antes de ejecutar Ollama.
> Como alternativa cloud gratuita, usá Gemini API Free o Groq Free sin instalaciones locales.

---

## Pregunta 3: ¿Cómo sé si mi PR de certificación pasó todas las validaciones?

**Respuesta**:

> Hola, la verificación automática funciona así:
>
> 1. Abrí un PR/Issue con la plantilla de certificación y el link a tu repo.
> 2. El workflow `verify-certification-ci.yml` se activa solo y ejecuta `verify-certification.sh`.
> 3. Cuando termina, el bot deja un comentario automático en el PR/Issue con:
>    - El score sobre 100
>    - El resultado: `Aprobado` / `Distinción` / `Recuperatorio` / `Desaprobado`
>    - El markdown de los badges oficiales si aprobaste
>
> Podés ver el progreso en la pestaña **Actions** del repo del curso.
>
> Si el resultado es negativo, el comentario incluye las observaciones para corregir. Una vez corregido, volvé a comentar `/verify` en el PR para re-ejecutar.

---

## Plantilla genérica de respuesta rápida

**Para Issues de labs sin error claro**:

> Hola, gracias por reportar. Para ayudarte rápido, necesito estos datos:
>
> - OS exacto (ej: Windows 11 PowerShell 5.1, macOS 15, Ubuntu 24.04)
> - Salida completa de `gentle-ai doctor`
> - Pasos exactos que ejecutaste
>
> Con eso puedo reproducirlo y darte una respuesta en menos de 24 horas.
