const caja = document.querySelector<HTMLElement>('[data-armador]');
const form = caja?.querySelector('form');
const mensaje = caja?.querySelector<HTMLElement>('[data-mensaje]');

if (caja && form && mensaje) {
  const wa = caja.querySelector<HTMLAnchorElement>('[data-enviar-wa]');
  const correo = caja.querySelector<HTMLAnchorElement>('[data-enviar-correo]');
  const estado = caja.querySelector<HTMLElement>('[data-estado]');

  // preselección desde otras páginas: ?interes=vender&tipo=casa&ciudad=Tarapoto
  const consulta = new URLSearchParams(location.search);
  for (const nombre of ['interes', 'tipo', 'ciudad']) {
    const valor = consulta.get(nombre);
    form.querySelectorAll<HTMLInputElement>(`input[name="${nombre}"]`).forEach((i) => {
      if (i.value === valor) i.checked = true;
    });
  }

  const componer = () => {
    const datos = new FormData(form);
    const dato = (n: string) => String(datos.get(n) ?? '').trim();
    const tipo = form.querySelector<HTMLInputElement>('input[name="tipo"]:checked')?.dataset.frase ?? '';
    const interes = dato('interes');
    const accion = interes === 'invertir' ? `invertir en ${tipo}` : `${interes} ${tipo}`;
    let texto = `Hola, Peru Builds. Quiero ${accion} en ${dato('ciudad')}.`;
    if (dato('nombre')) texto += `\nSoy ${dato('nombre')}.`;
    if (dato('detalle')) texto += `\n${dato('detalle')}`;
    mensaje.textContent = texto;
    if (estado) estado.textContent = '';

    if (wa && caja.dataset.whatsapp) {
      wa.hidden = false;
      wa.href = `https://wa.me/${caja.dataset.whatsapp}?text=${encodeURIComponent(texto)}`;
    }
    if (correo && caja.dataset.correo) {
      correo.hidden = false;
      correo.href = `mailto:${caja.dataset.correo}?subject=${encodeURIComponent('Consulta desde la web')}&body=${encodeURIComponent(texto)}`;
    }
  };

  form.addEventListener('input', componer);
  form.addEventListener('submit', (e) => e.preventDefault());
  caja.querySelector('[data-copiar]')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(mensaje.textContent ?? '');
      if (estado) estado.textContent = 'Mensaje copiado.';
    } catch {
      if (estado) estado.textContent = 'No se pudo copiar. Selecciona el texto y cópialo a mano.';
    }
  });
  componer();
}
