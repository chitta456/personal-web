# adrianocittadiniromano.com.ar

Web personal de Adriano Cittadini Romano: carta de presentación con proyectos y redes. Sitio estático, estilo "Tarjetas de colores".

## Cómo está armado

- `data/sitio.json` — **todo el contenido** (presentación, proyectos, redes). Es lo único que hay que tocar para sumar cosas.
- `src/estilos.css` — estilos.
- `build.mjs` — genera `dist/` a partir del JSON. Sin dependencias.
- `public/` — archivos que se copian tal cual (favicon, robots, `_headers`, `img/`).

```bash
node build.mjs        # genera dist/
npx serve dist        # (opcional) para verlo en local
```

## Sumar un proyecto

Agregá un bloque a `proyectos` en `data/sitio.json`:

```json
{
  "etiqueta": "App",
  "titulo": "Nombre del proyecto",
  "texto": "Una línea que lo describa",
  "link": "https://...",
  "color": "violeta"
}
```

- `color`: `violeta`, `naranja`, `amarillo`, `verde`, `blanco` u `oscuro`.
- `link`: dejalo en `""` si todavía no tiene web (la tarjeta no es clickeable).
- `"ancho": true` ocupa dos columnas; `"ancho": "completo"` ocupa todo el ancho.
- `"imagen": "/img/algo.webp"` pone una imagen arriba de la tarjeta (archivo en `public/img/`, WebP liviana); sumá siempre `"imagenAlt"` con una descripción corta. Con `"imagenAlCostado": true` va a la izquierda del texto (pensada para tarjetas anchas). No se usa en tarjetas con `links`.
- `"visible": false` oculta el proyecto (o una red) sin borrarlo.
- `"links": [{ "texto": "...", "link": "..." }]` muestra una lista de botones (como la tarjeta de canales de YouTube).

Las redes van en `redes` con `nombre` y `link`.

## Foto

Guardá la foto en `public/img/` (por ejemplo `public/img/adriano.jpg`, cuadrada, ~400×400) y poné `"foto": "/img/adriano.jpg"` en `perfil`. Mientras esté vacío se ve un círculo con un ícono.

## Publicar en Cloudflare (Workers)

El repo está conectado como proyecto de Workers `personal-web`: deploy command `npx wrangler deploy`, rama `main`. `wrangler.jsonc` sirve `dist/`, que está en el repo: después de editar, corré `node build.mjs` y commiteá.

### Alternativa: Cloudflare Pages

Conectar este repo en Cloudflare Pages con:

- Framework preset: *None*
- Build command: `node build.mjs`
- Build output directory: `dist`

Después, en *Custom domains*, sumar `adrianocittadiniromano.com.ar` (y `www.`). Para eso hay que delegar los DNS del dominio en NIC Argentina a los nameservers que indique Cloudflare.
