# Web personal de Adriano Cittadini Romano

- Dominio: adrianocittadiniromano.com.ar (registrado en NIC Argentina). Hosting previsto: Cloudflare Pages (build `node build.mjs`, salida `dist`). **No publicar ni tocar DNS/dominio sin el OK de Adriano.**
- Propósito: carta de presentación (no búsqueda laboral) con proyectos y redes; se van sumando proyectos.
- Estilo: "Estilo 4 · Tarjetas de colores" del canvas https://claude.ai/artifact/6FwqfnaVhdzFyjXx2gW7BQ (Space Grotesk + Inter; fondo #EDEBFF, tinta #1B1B2F, violeta #4B3BFF, naranja #FF7A45, amarillo #FFD84D, verde #2FBF71). Descartó la mezcla con el editorial.
- Contenido en `data/sitio.json`; textos en español rioplatense. No inventar números, logros ni nombres de canales.
- Foto: public/img/adriano.webp. Sin sección de libros ni WhatsApp por ahora.
- Proyectos: Trucardo (trucardo.com.ar), Gaiman 3D (pyme de impresión 3D en armado), 4 canales de YouTube, Ing. Electromecánica en UTN FR Chubut.
- Canales: @adrianoYT2003 = Adriano Cittadini Romano (personal), @AdrianoGrandTeftAuto = Adriano GTA, @Adriano2003YT = CHITTA CON DOBLE T, @AdrianoCR2003 = Adriano Economía.
- Deploy: Cloudflare Workers (proyecto "personal-web", `npx wrangler deploy`), config en wrangler.jsonc: build `node build.mjs` + assets ./dist. dist/ se versiona por si el build no corre: correr `node build.mjs` antes de commitear.
- YouTube oculto por pedido de Adriano (visible:false en sitio.json), no borrar.
