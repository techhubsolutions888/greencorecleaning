# Página de suburbio (fase 1)

Una página por suburbio: `route` del tipo `suburb` (p. ej. `/service-areas/sandy-bay`).
Es la página "madre" de esa zona: responde a búsquedas como "cleaners Sandy Bay" o
"cleaning services Sandy Bay" y enlaza a las páginas de servicio + suburbio que existan.

## Qué tiene que conseguir

- Que alguien de ese suburbio vea que el negocio conoce su zona y sus casas.
- Que entienda qué servicios son más útiles allí y por qué.
- Que pida presupuesto (enlace al formulario con el suburbio ya elegido).

## Contenido

Rellena **todos** los campos del `model` (léelo: es la fuente de verdad, no esta lista). Guía:

- **Keyword principal:** "cleaning services <Suburbio>" o "cleaners <Suburbio>". No uses la keyword
  de otra página (la home o las de servicio) como principal.
- **Intro:** 2–3 frases con la keyword de forma natural y un dato local real.
- **Contexto local:** tipo de viviendas, quién vive allí, ritmo de la zona (estudiantes, familias,
  alquileres cortos…), clima o geografía que afecte a la limpieza. Solo datos con fuente.
- **Servicios destacados (2–4):** los que más encajan con los `clientes_tipicos` y
  `problemas_tipicos` del suburbio, cada uno con su ángulo local en 1–2 frases.
  Ten en cuenta los servicios prioritarios del negocio (ver CLAUDE.md / PRODUCT.md).
- **FAQ:** preguntas que haría alguien de ese suburbio (aparcamiento, tipo de casa, temporada,
  mudanzas de estudiantes…), no preguntas genéricas de limpieza.
- **Vecinos:** 2–4 slugs de la columna `vecinos` (solo los que estén en el CSV).
- **Enlace al mapa:** toda página de suburbio enlaza a su entrada en el mapa de zonas
  (`links.map` de la config). Si el modelo no tiene campo para enlaces, comprueba que la
  plantilla lo pinte y, si no, avísalo en el resumen.

## Estructuras (rotar)

- **A – Zona primero:** intro → cómo son las casas y la gente → servicios que más encajan → FAQ → CTA
- **B – Problemas locales:** intro → retos típicos de limpieza en la zona → cómo se resuelven
  (con los servicios) → FAQ → CTA
- **C – Clientes:** intro → quién suele pedir limpieza aquí y para qué → servicios → FAQ → CTA

Si el modelo tiene un orden fijo de secciones, la estructura cambia el **enfoque y el orden de las
ideas** dentro de cada campo, no los campos.
