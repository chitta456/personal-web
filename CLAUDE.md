# Web personal de Adriano Cittadini Romano

- Dominio: adrianocittadiniromano.com.ar (+ www), online desde 2026-12-14 en Cloudflare Workers "personal-web" (zona activa en Cloudflare, rama de producción main). **No tocar DNS/dominio sin el OK de Adriano.**
- Propósito: carta de presentación (no búsqueda laboral) con proyectos y redes; se van sumando proyectos.
- Estilo: "Estilo 4 · Tarjetas de colores" del canvas https://claude.ai/artifact/6FwqfnaVhdzFyjXx2gW7BQ (Space Grotesk + Inter; fondo #EDEBFF, tinta #1B1B2F, violeta #4B3BFF, naranja #FF7A45, amarillo #FFD84D, verde #2FBF71). Descartó la mezcla con el editorial.
- Contenido en `data/sitio.json`; textos en español rioplatense. No inventar números, logros ni nombres de canales.
- Foto: public/img/adriano.webp. Sin sección de libros ni WhatsApp por ahora.
- Proyectos (desde 2027-01-01 con imagen y link, a pedido de Adriano): Trucardo (trucardo.com.ar), Arev (arev.com.ar, su app de entrenos y salud; se entra solo con invitación, no prometer registro abierto), Gaiman 3D (gaiman3d.com.ar, en prelanzamiento: entregas desde fines de febrero de 2027, después cambiar la bajada), Era Ficción (youtube.com/@EraFiccion, su canal de ciencia; en inglés el canal se muestra como "It Was Fiction"), Ing. Electromecánica en UTN FR Chubut (sin imagen). Sus otros 4 canales de YouTube siguen ocultos.
- Imágenes de proyectos en public/img/ (WebP), hechas a partir de los logos oficiales de cada uno.
- Canales: @adrianoYT2003 = Adriano Cittadini Romano (personal), @AdrianoGrandTeftAuto = Adriano GTA, @Adriano2003YT = CHITTA CON DOBLE T, @AdrianoCR2003 = Adriano Economía.
- Deploy: Cloudflare Workers (proyecto "personal-web", `npx wrangler deploy`), config en wrangler.jsonc: solo assets ./dist (sin build). dist/ se versiona: correr `node build.mjs` antes de commitear.
- Sus otros 4 canales de YouTube, ocultos por pedido de Adriano (visible:false en sitio.json), no borrar.
