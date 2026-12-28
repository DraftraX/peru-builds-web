<p align="center"><img src="public/logo.svg" alt="Peru Builds" width="260"></p>

<p align="center">Web inmobiliaria con recorridos aéreos en 360° y simulador de cuota.<br><a href="https://perubuilds.archity.pe"><strong>perubuilds.archity.pe</strong></a></p>

![Portada con la vista aérea de Tarapoto](docs/portada.jpg)

## Qué hace

- **Vistas en 360°.** Trece panorámicas aéreas de Lamas, Tarapoto, Cacatachi, La Banda de Shilcayo y universidades. Se filtran por ciudad y cada una tiene su enlace (`#360=plaza-lamas`).
- **Simulador de cuota.** Calcula la cuota mensual con el sistema francés a partir del precio, la inicial, el plazo y la TCEA.
- **Hablemos.** Arma la consulta con lo que la persona eligió, incluida su simulación, y la deja lista para copiar o enviar.
- **Portada con recorrido.** Las fotos cambian solas y se cierran en la B del logo al bajar. Respeta la reducción de movimiento.

| Visor 360° | Consulta armada |
|---|---|
| ![Visor 360° sobre la plaza de Lamas](docs/visor-360.jpg) | ![Panel Hablemos con el mensaje listo](docs/hablemos.jpg) |

## Usarlo

Necesitas Node.js 20 o más.

```bash
git clone https://github.com/DraftraX/peru-builds-web.git
cd peru-builds-web
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/ en http://localhost:4333
```

## Cambiarlo por lo tuyo

| Qué | Dónde |
|---|---|
| WhatsApp, correo, secciones, servicios y lugares | `src/data/sitio.ts` |
| Panorámicas (equirectangulares, 2:1) y sus miniaturas | `public/360/` |
| Logo y símbolos | `public/logo.svg`, `public/marca/` |
| Colores y tipografía | `src/styles/base.css` |

Mientras `whatsapp` y `correo` estén vacíos, el panel solo permite copiar el mensaje. Al completarlos aparecen los botones de envío.

## Cómo está hecho

Sitio estático con [Astro](https://astro.build), visor [Pannellum](https://pannellum.org), Figtree y Poppins. No usa cookies ni base de datos: el simulador y la consulta se calculan en el navegador. `public/_headers` define las cabeceras de seguridad para Cloudflare Pages.

## Licencia

El código es [MIT](LICENSE). El nombre, el logo y las fotografías de Peru Builds no están incluidos en esa licencia: reemplázalos si reutilizas el proyecto.

Hecho por [Manuel Gómez](https://draftrax.archity.pe) en [Archity](https://archity.pe).
