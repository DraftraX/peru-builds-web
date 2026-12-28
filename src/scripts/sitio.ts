import 'pannellum/build/pannellum.css';
import { simular } from './simulacion';

const uno = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const todos = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* Menú */
const cabecera = uno('[data-cabecera]')!;
const boton = uno<HTMLButtonElement>('[data-menu]')!;
const menu = uno('#menu')!;
const abrirMenu = (si: boolean) => {
  menu.hidden = !si;
  boton.setAttribute('aria-expanded', String(si));
  boton.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú');
  document.body.style.overflow = si ? 'hidden' : '';
};
boton.addEventListener('click', () => abrirMenu(menu.hidden));
menu.addEventListener('click', (e) => (e.target as Element).closest('a, button') && abrirMenu(false));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.hidden) { abrirMenu(false); boton.focus(); }
});

/* Portada: las fotos cambian solas y la imagen se cierra dentro de la B */
const portada = uno('[data-portada]')!;
const fotos = todos<HTMLImageElement>('[data-fotos] img');
const hueco = uno<SVGPathElement>('[data-hueco]')!;
const cierreB = uno('.cierre .b')!;
const pausa = uno<HTMLButtonElement>('[data-pausa]')!;
let actual = 0;
let parado = quieto;
if (quieto) pausa.hidden = true;
setInterval(() => {
  if (parado || document.hidden || scrollY > innerHeight) return;
  fotos[actual]?.classList.remove('activa');
  actual = (actual + 1) % fotos.length;
  fotos[actual]?.classList.add('activa');
}, 7000);
pausa.addEventListener('click', () => {
  parado = !parado;
  pausa.setAttribute('aria-pressed', String(parado));
  pausa.textContent = parado ? 'Reanudar fotos' : 'Pausar fotos';
});

const titulares = todos('[data-titular]');
const tope = (n: number) => Math.min(1, Math.max(0, n));
let pedido = false;
const pintar = () => {
  pedido = false;
  const alto = innerHeight;
  cabecera.classList.toggle('fija', scrollY > alto * 0.5);
  if (!quieto) {
    const p = tope(scrollY / (portada.offsetHeight - alto));
    const z = tope((p - 0.08) / 0.62);
    // Empieza dentro del trazo de la letra y termina justo sobre la B del cierre.
    const b = cierreB.offsetWidth;
    const e0 = Math.max(innerWidth, alto) / 4;
    const e1 = (b * 0.61) / 30.5;
    const e = e0 * (e1 / e0) ** z;
    const k = (e0 / e - 1) / (e0 / e1 - 1);
    const mezcla = (x: number, y: number) => x + (y - x) * k;
    const cx = innerWidth / 2 + mezcla(0, cierreB.offsetLeft + b * 0.548 - innerWidth / 2);
    hueco.setAttribute('transform', `translate(${cx} ${alto / 2}) scale(${e}) translate(${-mezcla(484.1, 496.6)} ${-mezcla(479, 491.4)})`);
    portada.style.setProperty('--p', p.toFixed(4));
    portada.style.setProperty('--c', tope((p - 0.7) / 0.18).toFixed(3));
    portada.classList.toggle('cerrando', p > 0.08);
    portada.classList.toggle('cerrada', p > 0.16);
    for (const t of titulares) {
      const c = t.getBoundingClientRect();
      if (c.bottom > -200 && c.top < alto + 200) t.style.setProperty('--d', (((c.top + c.height / 2) / alto) - 0.5).toFixed(3));
    }
  }
};
const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(pintar); } };
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', pedir);
pintar();

const visto = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('visto'); visto.unobserve(e.target); }
}), { threshold: 0.2 });
todos('[data-aparece]').forEach((n) => visto.observe(n));

/* Carril de datos */
const carril = uno('[data-carril]')!;
const izq = uno<HTMLButtonElement>('[data-izq]')!;
const der = uno<HTMLButtonElement>('[data-der]')!;
const medir = () => {
  const max = carril.scrollWidth - carril.clientWidth;
  uno('[data-avance]')!.style.setProperty('--a', String(Math.min(1, (carril.scrollLeft + carril.clientWidth) / carril.scrollWidth)));
  izq.disabled = carril.scrollLeft < 4;
  der.disabled = carril.scrollLeft > max - 4;
};
const mover = (s: number) => carril.scrollBy({ left: s * ((carril.firstElementChild as HTMLElement).offsetWidth + 19), behavior: quieto ? 'auto' : 'smooth' });
izq.addEventListener('click', () => mover(-1));
der.addEventListener('click', () => mover(1));
carril.addEventListener('scroll', medir, { passive: true });
addEventListener('resize', medir);
medir();

/* Aledaños: filtro y visor de 360° */
const zona = uno('#aledanos')!;
const lugares = todos('[data-lugares] li');
const mas = uno<HTMLButtonElement>('[data-mas]')!;
uno('[data-filtros]')!.addEventListener('click', (e) => {
  const b = (e.target as Element).closest('button');
  if (!b) return;
  todos('[data-filtros] button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  const ciudad = b.dataset.ciudad ?? '';
  lugares.forEach((l) => { l.hidden = ciudad !== '' && l.dataset.ciudad !== ciudad; });
  zona.classList.toggle('todos', ciudad !== '');
  mas.hidden = ciudad !== '';
});
mas.addEventListener('click', () => { zona.classList.add('todos'); mas.hidden = true; });

const visor = uno<HTMLDialogElement>('[data-visor]')!;
const escena = uno('[data-escena]')!;
const estadoVisor = uno('[data-visor-estado]')!;
const enlaces = todos<HTMLAnchorElement>('[data-pano]');
let vista: { destroy(): void } | undefined;
let indice = 0;
async function mirar(i: number) {
  indice = (i + enlaces.length) % enlaces.length;
  const a = enlaces[indice]!;
  uno('#visor-titulo')!.textContent = a.dataset.titulo ?? '';
  estadoVisor.textContent = 'Arrastra para mirar alrededor.';
  if (!visor.open) visor.showModal();
  history.replaceState(null, '', `#360=${a.dataset.pano}`);
  vista?.destroy();
  vista = undefined;
  await import('pannellum/build/pannellum.js');
  if (!visor.open || enlaces[indice] !== a) return;
  const p = (window as unknown as { pannellum: { viewer(n: Element, o: object): { destroy(): void; on(e: string, f: () => void): void } } }).pannellum;
  const v = p.viewer(escena, {
    type: 'equirectangular', panorama: a.getAttribute('href'), autoLoad: true, hfov: 100, compass: false,
    autoRotate: quieto ? 0 : -2, strings: { loadingLabel: 'Cargando vista…' },
  });
  v.on('error', () => { estadoVisor.textContent = 'No se pudo abrir la vista en este equipo.'; });
  vista = v;
}
enlaces.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); void mirar(i); }));
uno('[data-anterior]')!.addEventListener('click', () => void mirar(indice - 1));
uno('[data-siguiente]')!.addEventListener('click', () => void mirar(indice + 1));
uno('[data-copiar-enlace]')!.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(location.href); estadoVisor.textContent = 'Enlace copiado.'; }
  catch { estadoVisor.textContent = `Copia este enlace: ${location.href}`; }
});
visor.addEventListener('close', () => {
  vista?.destroy();
  vista = undefined;
  history.replaceState(null, '', location.pathname);
});

/* Panel de contacto */
const panel = uno<HTMLDialogElement>('[data-panel]')!;
const forma = uno<HTMLFormElement>('form', panel)!;
const mensaje = uno('[data-mensaje]', panel)!;
const estado = uno('[data-estado]', panel)!;
const campo = (n: string) => forma.elements.namedItem(n) as HTMLInputElement;
function componer() {
  const [nombre, interes, tipo, ciudad, detalle] = ['nombre', 'interes', 'tipo', 'ciudad', 'detalle'].map((n) => campo(n).value.trim());
  let texto = `Hola, Peru Builds. Quiero ${interes === 'invertir' ? 'invertir en' : interes} ${tipo} en ${ciudad}.`;
  if (nombre) texto += `\nSoy ${nombre}.`;
  if (detalle) texto += `\n${detalle}`;
  mensaje.textContent = texto;
  estado.textContent = '';
  const { whatsapp, correo } = panel.dataset;
  const wa = uno<HTMLAnchorElement>('[data-wa]', panel)!;
  const mail = uno<HTMLAnchorElement>('[data-mail]', panel)!;
  wa.hidden = !whatsapp;
  mail.hidden = !correo;
  if (whatsapp) wa.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(texto)}`;
  if (correo) mail.href = `mailto:${correo}?subject=${encodeURIComponent('Consulta desde la web')}&body=${encodeURIComponent(texto)}`;
}
function hablar(d: DOMStringMap = {}) {
  if (d.interes) campo('interes').value = d.interes;
  if (d.ciudad) campo('ciudad').value = d.ciudad;
  if (d.tipo) uno<HTMLOptionElement>(`option[data-tipo="${d.tipo}"]`, panel)!.selected = true;
  if (d.simulacion !== undefined && ultima) campo('detalle').value = ultima;
  componer();
  panel.showModal();
}
todos('[data-hablemos]').forEach((b) => b.addEventListener('click', () => hablar(b.dataset)));
forma.addEventListener('input', componer);
forma.addEventListener('submit', (e) => e.preventDefault());
uno('[data-copiar]', panel)!.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(mensaje.textContent ?? ''); estado.textContent = 'Mensaje copiado.'; }
  catch { estado.textContent = 'No se pudo copiar. Selecciona el texto y cópialo a mano.'; }
});
for (const d of [panel, visor]) {
  uno('[data-cerrar]', d)!.addEventListener('click', () => d.close());
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
}

/* Simulador */
const sim = uno<HTMLFormElement>('[data-simulador]')!;
let ultima = '';
function calcular() {
  const n = (k: string) => (sim.elements.namedItem(k) as HTMLInputElement).valueAsNumber;
  const poner = (k: string, t: string) => { uno(`[data-${k}]`)!.textContent = t; };
  if (!sim.checkValidity()) {
    ultima = '';
    poner('cuota', 'Revisa los datos');
    ['financiado', 'intereses', 'total'].forEach((k) => poner(k, '–'));
    return;
  }
  const moneda = String(new FormData(sim).get('moneda'));
  const r = simular(n('precio'), n('inicial'), n('plazo'), n('tasa'));
  const f = new Intl.NumberFormat('es-PE', { style: 'currency', currency: moneda, maximumFractionDigits: 0 });
  poner('cuota', f.format(r.cuota));
  poner('financiado', f.format(r.financiado));
  poner('intereses', f.format(r.intereses));
  poner('total', f.format(r.total));
  ultima = `Hice una simulación: precio ${f.format(n('precio'))}, inicial ${n('inicial')} %, ${n('plazo')} años, TCEA ${n('tasa')} %. Cuota aproximada: ${f.format(r.cuota)}.`;
}
sim.addEventListener('input', calcular);
sim.addEventListener('submit', (e) => e.preventDefault());
calcular();

/* Enlaces directos: #360=plaza-lamas y #hablemos */
const directo = /^#360=([\w-]+)$/.exec(location.hash);
if (directo) {
  const i = enlaces.findIndex((a) => a.dataset.pano === directo[1]);
  if (i >= 0) void mirar(i);
} else if (location.hash === '#hablemos') hablar();
