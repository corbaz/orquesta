---
description: 'Revisión de código según las reglas del proyecto. Usar para hacer code review de archivos HTML, CSS o JS.'
agent: 'agent'
argument-hint: 'Pegá el código o indicá el archivo a revisar...'
---

Revisá el código proporcionado según las convenciones de [PROJECT.md](../../PROJECT.md).

## Qué revisar

1. **HTML**: ¿Es semántico? ¿Tiene accesibilidad? ¿Atributos correctos?
2. **CSS**: ¿Usa BEM? ¿Custom properties? ¿Mobile-first? ¿Orden de propiedades correcto?
3. **JS**: ¿Usa const/let? ¿Arrow functions? ¿Módulos ES? ¿Manejo de errores?
4. **General**: ¿Nombres descriptivos? ¿Kebab-case en archivos? ¿Sin código duplicado?

## Formato de respuesta

Para cada problema encontrado:

- **Archivo y línea** donde está el problema
- **Problema**: qué está mal y por qué
- **Solución**: el código corregido

Al final, un resumen: ✅ qué está bien, ⚠️ qué mejorar.
