// Genera dist/ a partir de data/sitio.json. Sin dependencias: `node build.mjs`.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';

const d = JSON.parse(readFileSync('data/sitio.json', 'utf8'));
// "visible": false oculta un proyecto o red sin borrarlo del JSON.
const visible = x => x.visible !== false;
d.proyectos = d.proyectos.filter(visible);
d.redes = d.redes.filter(visible);
const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const COLORES = ['violeta', 'naranja', 'amarillo', 'verde', 'blanco', 'oscuro'];

const tarjeta = p => {
  const color = COLORES.includes(p.color) ? p.color : 'blanco';
  const ancho = p.ancho === 'completo' ? ' completo' : p.ancho ? ' ancho' : '';
  const imagen = p.imagen && !p.links?.length ? ` con-imagen${p.imagenAlCostado ? ' al-costado' : ''}` : '';
  const clases = `tile c-${color}${ancho}${imagen}`;
  if (p.links?.length) {
    return `<article class="${clases}">
      <span class="etiqueta">${esc(p.etiqueta)}</span>
      <div><b class="titulo">${esc(p.titulo)}</b>${p.texto ? `<span class="bajada">${esc(p.texto)}</span>` : ''}
        <ul class="chips">
          ${p.links.map(l => `<li><a href="${esc(l.link)}" target="_blank" rel="noopener">${esc(l.texto)} ↗</a></li>`).join('\n          ')}
        </ul>
      </div>
    </article>`;
  }
  const flecha = p.link ? ' ↗' : '';
  const textos = `<span class="etiqueta">${esc(p.etiqueta)}</span>
      <div><b class="titulo">${esc(p.titulo)}</b><span class="bajada">${esc(p.texto)}${flecha}</span></div>`;
  const cuerpo = p.imagen
    ? `
      <img class="tile-imagen" src="${esc(p.imagen)}" alt="${esc(p.imagenAlt)}">
      <div class="tile-cuerpo">${textos}</div>`
    : `
      ${textos}`;
  return p.link
    ? `<a class="${clases}" href="${esc(p.link)}" target="_blank" rel="noopener">${cuerpo}
    </a>`
    : `<article class="${clases}">${cuerpo}
    </article>`;
};

const { perfil } = d;
const foto = perfil.foto
  ? `<img class="foto" src="${esc(perfil.foto)}" alt="${esc(perfil.nombre)}" width="112" height="112">`
  : `<div class="foto foto-vacia" aria-hidden="true"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg></div>`;

const url = `https://${d.dominio}/`;
const html = `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(perfil.nombre)}</title>
<meta name="description" content="${esc(perfil.presentacion)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(perfil.nombre)}">
<meta property="og:description" content="${esc(perfil.presentacion)}">
<meta property="og:url" content="${url}">
<meta name="theme-color" content="#1B1B2F">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/estilos.css">
</head>
<body>
<a class="salto" href="#proyectos">Saltar a proyectos</a>
<main class="contenedor">
  <div class="grilla">
    <header class="inicio" id="inicio">
      <div class="inicio-arriba">
        <span class="pastilla">${esc(perfil.saludo)}</span>
        ${foto}
      </div>
      <div>
        <h1>${esc(perfil.nombre)}</h1>
        <p>${esc(perfil.presentacion)}</p>
      </div>
    </header>
    <h2 class="titulo-seccion" id="proyectos">Proyectos</h2>
    ${d.proyectos.map(tarjeta).join('\n    ')}
    <section class="redes" id="contacto" aria-labelledby="redes-titulo">
      <h2 class="etiqueta" id="redes-titulo" style="margin:0">Redes y contacto</h2>
      <ul>
        ${d.redes.map(r => `<li><a href="${esc(r.link)}" target="_blank" rel="noopener">${esc(r.nombre)} ↗</a></li>`).join('\n        ')}
      </ul>
    </section>
  </div>
  <footer>
    <span>${esc(d.dominio)}</span>
    ${perfil.ubicacion ? `<span>${esc(perfil.ubicacion)}</span>` : ''}
  </footer>
</main>
</body>
</html>
`;

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
if (existsSync('public')) cpSync('public', 'dist', { recursive: true });
cpSync('src/estilos.css', 'dist/estilos.css');
writeFileSync('dist/index.html', html);
console.log(`Listo: dist/index.html (${d.proyectos.length} proyectos, ${d.redes.length} redes)`);
