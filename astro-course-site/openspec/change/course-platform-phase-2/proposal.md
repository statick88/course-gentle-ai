# Proposal: Course Platform Phase 2 — Astro Skeleton + Playgrounds

## Intent
Construir el esqueleto base del curso "Gentle-AI & SDD" como sitio estático en GitHub Pages, con lecciones MDX y un primer componente React interactivo para el Playground Web.

## Scope
- Proyecto Astro configurado para `output: 'static'` y despliegue en GitHub Pages.
- Integraciones: React, MDX, TailwindCSS.
- Layouts base, página principal y plantilla de lección.
- Primer Playground: `EngramMemoryVisualizer`.
- CI/CD automático con GitHub Actions.
- Guía de setup universal y primera lección MDX.

## Approach
1. Scaffold Astro + Tailwind + React + MDX.
2. Implementar layout base responsivo con sidebar/navbar.
3. Crear página landing y template de lección.
4. Escribir `EngramMemoryVisualizer` como componente `use client` hidratado con `client:visible`.
5. Generar primera lección MDX demostrativa (Módulo 2).
6. Configurar GitHub Actions para build + deploy.
7. Documentar setup local multi-OS.

## Rollback
- Revertir a commit anterior antes de FASE 2 si surgen conflictos en Astro config.
- Mantener `docs/informe-tecnico-pedagogico-gentle-ai.md` como fuente de verdad forense.
- Los labs locales en `/labs/` pueden regenerarse sin afectar el sitio.
