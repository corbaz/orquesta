---
description: 'Genera un componente web con HTML semántico, CSS con BEM y JS modular. Usar cuando se necesite crear un nuevo componente desde cero.'
agent: 'agent'
argument-hint: 'Describí el componente que querés crear...'
---

Generá un componente web basado en la descripción del usuario.

## Reglas

- Seguí estrictamente las convenciones de [PROJECT.md](../../PROJECT.md)
- HTML semántico con accesibilidad
- CSS con metodología BEM y custom properties
- JS con ES6+ y módulos ES
- Nombres de archivo en kebab-case

## Output esperado

1. El fragmento HTML para insertar en `index.html`
2. Los estilos CSS para agregar en `styles.css`
3. Las funciones JS para agregar en `app.js` (o un módulo nuevo si es complejo)

## Ejemplo

Si el usuario pide "un card de producto", generá:

- HTML: `<article class="product-card">...</article>`
- CSS: `.product-card { } .product-card__title { } .product-card__price { }`
- JS: solo si el componente tiene interactividad
