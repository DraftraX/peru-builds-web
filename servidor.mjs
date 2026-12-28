// Sirve dist/ aplicando las mismas cabeceras de public/_headers (vista previa local).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('./dist', import.meta.url));
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const cabeceras = Object.fromEntries(
  (await readFile(join(raiz, '_headers'), 'utf8')).split('\n').filter((l) => l.startsWith('  '))
    .map((l) => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; })
    // en http local no se puede forzar https
    .map(([k, v]) => [k, v.replace('; upgrade-insecure-requests', '')]),
);

createServer(async (req, res) => {
  let ruta = normalize(join(raiz, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!ruta.startsWith(raiz)) ruta = raiz;
  let codigo = 200;
  try {
    if ((await stat(ruta)).isDirectory()) ruta = join(ruta, 'index.html');
    await stat(ruta);
  } catch {
    ruta = join(raiz, '404.html');
    codigo = 404;
  }
  res.writeHead(codigo, { ...cabeceras, 'Content-Type': tipos[extname(ruta)] ?? 'application/octet-stream' });
  res.end(await readFile(ruta));
}).listen(4333, () => console.log('http://localhost:4333'));
