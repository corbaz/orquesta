# Orquesta

Proyecto de aprendizaje para orquestación de agentes IA con una página web demo.

## Stack

- **HTML5** semántico
- **CSS3** moderno (custom properties, flexbox, grid)
- **JavaScript** vanilla ES6+ (sin frameworks)
- Sin bundler, sin dependencias externas
- Archivos servidos estáticamente

## Arquitectura

```
orquesta/
├── index.html      ← Página principal
├── styles.css      ← Estilos globales
└── app.js          ← Lógica de la aplicación
```

- Un solo archivo HTML como entry point
- CSS separado en archivo propio, linkeado con `<link>`
- JS separado en archivo propio, cargado con `<script type="module">`
- Sin CSS-in-JS, sin inline styles, sin inline scripts

## Code Style

### HTML

- HTML5 semántico: usar `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Idioma: `lang="es"`
- Indentación: 2 espacios
- Atributos: comillas dobles
- Siempre incluir `alt` en imágenes
- Accesibilidad: roles ARIA cuando sea necesario

### CSS

- Custom properties (variables) en `:root` para colores, tipografía, espaciado
- Metodología: BEM (Block\_\_Element--Modifier) para nombrar clases
- Mobile-first: media queries de menor a mayor
- No usar `!important` salvo casos excepcionales
- Indentación: 2 espacios
- Ordenar propiedades: posicionamiento → display → box model → tipografía → visual → otros

### JavaScript

- ES6+: `const`/`let` (nunca `var`), arrow functions, template literals, destructuring
- Módulos ES: `import`/`export`
- Funciones pequeñas y puras cuando sea posible
- Manejo de errores con `try/catch` en operaciones async
- Nombres descriptivos en español o inglés (consistente dentro del archivo)
- Indentación: 2 espacios
- Punto y coma: sí

## Convenciones

- Idioma del código: inglés para variables/funciones, español para contenido visible
- Commits: mensajes en español, formato `tipo: descripción` (feat, fix, docs, style, refactor)
- Archivos: nombres en kebab-case (`mi-componente.js`)
- Sin archivos minificados en el repo
- Responder siempre en español al usuario
