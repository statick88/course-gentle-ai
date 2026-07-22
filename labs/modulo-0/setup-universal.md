# Setup Universal Cero Costo

## Objetivo

Entorno funcional en ≤ 30 minutos sin APIs de pago obligatorias.

## Criterio de éxito

- `gentle-ai doctor` pasa con 0 errores
- `engram projects list` responde
- `opencode --version` muestra versión

## Windows (PowerShell)

```powershell
winget install OpenCode.OpenCode
winget install Ollama.Ollama
ollama pull qwen2.5:0.5b
irm https://raw.githubusercontent.com/Gentleman-Programming/gentle-ai/main/scripts/install.ps1 | iex
winget install Gentleman-Programming.Engram
```

## macOS (Zsh)

```zsh
brew install opencode
brew install ollama
ollama pull qwen2.5:0.5b
brew tap Gentleman-Programming/homebrew-tap
brew trust --formula gentleman-programming/tap/gentle-ai
brew install gentle-ai
brew install --cask gentleman-programming/tap/engram
```

## Linux (Bash)

```bash
curl -fsSL https://opencode.ai/install.sh | bash
curl -fsSL https://ollama.ai/install.sh | sh
ollama pull qwen2.5:0.5b
go install github.com/gentleman-programming/gentle-ai/cmd/gentle-ai@latest
go install github.com/gentleman-programming/engram/cmd/engram@latest
```

## Verificación

```bash
gentle-ai version
engram --version
opencode --version
gentle-ai doctor
engram projects list
ollama list
```
