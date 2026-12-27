---
description: Crea una página SEO de servicio + suburbio (ej. /seo-servicio-suburbio airbnb bellerive)
argument-hint: <servicio> <suburbio> [; <servicio> <suburbio> …]
---

Usa la skill `paginas-locales` para crear la página de tipo `suburbService` de: $ARGUMENTS

- El primer valor es el servicio y el segundo el suburbio (acepta nombres aproximados).
  Varias parejas se separan con `;`.
- Sigue el flujo completo de la skill y su referencia `reference/servicio-suburbio.md`.
- Hazlas de una en una (brief → OK → escribir → controles), como máximo `maxPagesPerRun`.
- Si el modelo de este tipo de página aún no existe, para y propón montarlo (no lo crees sin OK).
- Sin argumentos: ejecuta `/seo-pendientes` y pregunta cuál crear.
