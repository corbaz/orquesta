---
description: 'Reglas para archivos HTML. Se aplica al crear o modificar archivos .html. Cubre semántica, accesibilidad, estructura y buenas prácticas.'
applyTo: '**/*.html'
---

# HTML Guidelines

- Usar HTML5 semántico: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- Declarar `lang="es"` en `<html>`
- Incluir meta viewport para responsive: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- Siempre incluir `alt` descriptivo en `<img>`
- Usar `<button>` para acciones, `<a>` para navegación (nunca al revés)
- No usar `<div>` cuando existe un elemento semántico apropiado
- Indentación de 2 espacios
- Atributos entre comillas dobles
- CSS externo con `<link>`, nunca inline styles
- JS externo con `<script type="module">`, nunca inline scripts
- Roles ARIA solo cuando la semántica HTML no es suficiente
