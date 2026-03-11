---
description: 'Reglas para archivos JavaScript. Se aplica al crear o modificar archivos .js. Cubre ES6+, módulos, convenciones de naming, manejo de errores.'
applyTo: '**/*.js'
---

# JavaScript Guidelines

- Usar `const` por defecto, `let` solo si se reasigna. Nunca `var`
- Arrow functions para callbacks y funciones cortas
- Template literals para interpolación de strings
- Destructuring para extraer propiedades de objetos/arrays
- Módulos ES: `import`/`export` (no CommonJS)
- Funciones pequeñas, con un solo propósito
- Nombres descriptivos: `getUserName()` no `gun()`
- Manejo de errores con `try/catch` en operaciones async/await
- Indentación de 2 espacios
- Punto y coma al final de cada sentencia
- Usar `===` y `!==` (nunca `==` o `!=`)
- No mutar parámetros de funciones; retornar nuevos valores
- Event listeners con `addEventListener`, no atributos `onclick`
