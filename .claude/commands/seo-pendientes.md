---
description: Muestra qué páginas SEO locales existen, cuáles faltan y recomienda las siguientes
---

Usa la skill `paginas-locales`.

1. Ejecuta `node --no-warnings scripts/seo-local/pendientes.mjs`.
2. Resume el resultado en el idioma `chatLanguage` de `seo-local.config.json`:
   - páginas creadas (publicables o borrador, con sus pendientes),
   - si falta algún modelo o plantilla por montar,
   - las **3 páginas siguientes que recomiendas**, explicando por qué: datos propios disponibles,
     prioridades del negocio (CLAUDE.md / PRODUCT.md), intención de búsqueda y riesgo de
     canibalización.
3. Termina con los comandos exactos para crearlas (`/seo-suburbio …` o `/seo-servicio-suburbio …`).

No crees ni modifiques ningún archivo.
