---
description: 'Reglas para archivos CSS. Se aplica al crear o modificar archivos .css. Cubre custom properties, BEM, mobile-first, orden de propiedades.'
applyTo: '**/*.css'
---

# CSS Guidelines

- Definir custom properties en `:root` para colores, tipografía y espaciado
- Nombrar clases con BEM: `.bloque__elemento--modificador`
- Mobile-first: estilos base para móvil, media queries para pantallas mayores
- No usar `!important` salvo casos excepcionales justificados
- Indentación de 2 espacios
- Una propiedad por línea
- Orden de propiedades:
    1. Posicionamiento (`position`, `top`, `z-index`)
    2. Display y layout (`display`, `flex`, `grid`)
    3. Box model (`width`, `margin`, `padding`, `border`)
    4. Tipografía (`font`, `color`, `text-align`)
    5. Visual (`background`, `opacity`, `box-shadow`)
    6. Otros (`cursor`, `transition`, `animation`)
- Usar `rem` para tamaños de fuente, `em` para spacing relativo al componente
- Preferir `gap` sobre margin para espaciado en flex/grid
