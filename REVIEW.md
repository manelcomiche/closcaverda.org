# Guía de revisión

Para quien revisa los PR de este repo (Claude con `/code-review` o una persona).

## Fallos importantes aquí
- El repo es público: cualquier secreto, token, correo personal o dato de alumnado o de compradores que entre en el
  código, los datos o el historial.
- Datos de la causa que dejan de ser ciertos: precio, destino del dinero (100 % a la Fundació CRAM), forma de reserva
  y recogida o contacto, en `lib/site.ts`, `data/*.ts`, JSON-LD o `public/llms.txt`, o cambiados en un sitio y no en
  los demás.
- Algo que convierte la web en tienda o recoge datos (pago, formulario, backend, analítica): no hay venta online ni
  variables de entorno.
- Una posición simulada presentada como real, o puntos `"simulacio"` y `"argos"` mezclados sin distinguirse en el mapa
  o la ficha.
- Una ruta renombrada o borrada sin su redirect permanente en `next.config.mjs` (rompe enlaces y resultados de búsqueda).
- Metadata de una página que pasa `openGraph`/`twitter` a mano en vez de `social()`: Next reemplaza el objeto del
  layout y se pierden campos.
Márcalos siempre como Important.

## Cómo informar
- Cada hallazgo con archivo y línea, y el caso concreto que falla. Sin esa evidencia, no se informa.
- Si el fallo es un patrón, di dónde más aparece para corregirlo todo de una vez.

## Revisar con más cuidado
- `data/*.ts` y `lib/site.ts` (todo el contenido y los datos de contacto).
- `scripts/generate-tracks.mjs`, `lib/tracks.ts`, `components/turtle-map.tsx` y `components/sea-chart.tsx`.
- `next.config.mjs`, `app/sitemap.ts`, `components/json-ld.tsx` y `public/llms.txt`.

## No revisar
- Lockfiles, código generado (`public/geojson/*.geojson`, `components/ui/` de shadcn) y lo que ya comprueba la CI
  (el build de Vercel, que falla con errores de TypeScript).

## Estilo
- Como Nit, cinco como máximo por revisión. Los nits no bloquean ni abren otra ronda.
