# Página de servicio + suburbio (fase 2)

Una página por combinación: `route` del tipo `suburbService`
(p. ej. `/service-areas/sandy-bay/end-of-lease-cleaning`).
Responde a búsquedas muy concretas ("end of lease cleaning Sandy Bay").

## Cuándo crearla (y cuándo no)

Créala solo si:
- el suburbio ya tiene su página (`requiresParent`),
- el suburbio no está en `exclude` (evita competir con la home y con las páginas de servicio),
- el servicio tiene sentido en esa zona (cruza `clientes_tipicos` y `problemas_tipicos` del
  suburbio con `para_quien` del servicio). Ejemplos con sentido: Airbnb en zonas con alquiler
  corto, end of lease en zonas de estudiantes o alquiler, builders en zonas con obra nueva.
- hay datos suficientes para que no sea la página de suburbio repetida.

Si la combinación no tiene sentido, díselo al usuario y propón otra mejor.

## Contenido

Rellena **todos** los campos del `model` (léelo: es la fuente de verdad). Guía:

- **Keyword principal:** "<servicio> <Suburbio>" (p. ej. "airbnb cleaning Bellerive").
- **Qué incluye:** solo lo que está en `que_incluye` del CSV de servicios. Los puntos de
  `por_confirmar` van a `ownerToConfirm`.
- **Ángulo local:** mínimo 5 datos del suburbio **conectados con este servicio**.
- **Enlaces internos:** a la página del suburbio (la madre), a la del servicio general (helper de
  `links.service`), a 2–3 combinaciones vecinas solo si existen, y al formulario de presupuesto
  con servicio y suburbio ya elegidos (`links.quote`).
- **No repitas** frases, preguntas ni ejemplos de la página madre del suburbio.

## Estructuras (rotar)

- **A – Problema primero:** intro → problemas típicos de la zona para este servicio → cómo lo
  resolvemos → qué incluye → FAQ → CTA
- **B – Checklist:** intro → qué incluye (lista) → detalles según el tipo de vivienda local → FAQ → CTA
- **C – Para quién:** intro → clientes típicos de la zona y su situación → qué incluye → cómo
  funciona (3 pasos) → FAQ → CTA
- **D – Guía local:** intro → consejos prácticos para la zona (acceso, clima, temporada) → qué
  incluye → zonas cercanas → FAQ → CTA
