const pies = {
  trujillo: {
    pie: 'Trujillo, costa: ventanas altas con reja y muros de color. Ilustración referencial.',
    titulo: 'Ilustración de una casa en Trujillo, junto al mar',
  },
  tarapoto: {
    pie: 'Tarapoto, selva: alero amplio para la lluvia y piso elevado. Ilustración referencial.',
    titulo: 'Ilustración de una casa en Tarapoto, entre cerros y palmeras',
  },
};
type Ciudad = keyof typeof pies;

const suave = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

document.querySelectorAll<HTMLElement>('[data-escena]').forEach((escena) => {
  const botones = escena.querySelectorAll<HTMLButtonElement>('[data-ciudad-boton]');
  const rango = escena.querySelector<HTMLInputElement>('[data-hora]');
  const texto = escena.querySelector<HTMLOutputElement>('[data-hora-texto]');
  const astro = escena.querySelector<SVGCircleElement>('[data-astro]');
  const pie = escena.querySelector<HTMLElement>('[data-pie]');
  const titulo = escena.querySelector('title');

  botones.forEach((boton) =>
    boton.addEventListener('click', () => {
      const ciudad = boton.dataset.ciudadBoton as Ciudad;
      escena.dataset.ciudad = ciudad;
      botones.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
      if (pie) pie.textContent = pies[ciudad].pie;
      if (titulo) titulo.textContent = pies[ciudad].titulo;
    }),
  );

  const pintar = () => {
    if (!rango) return;
    const h = Number(rango.value);
    const noche = Math.max(suave((h - 16) / 3.5), suave((8 - h) / 3));
    escena.style.setProperty('--noche', noche.toFixed(3));
    // de 6 a 18.5 el sol cruza el cielo; después sale la luna
    const t = h <= 18.5 ? (h - 6) / 12.5 : (h - 18.5) / 7;
    astro?.setAttribute('cx', String(Math.round(70 + t * 580)));
    astro?.setAttribute('cy', String(Math.round(230 - Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.05)) * 160)));
    const reloj = `${Math.floor(h)}:${h % 1 ? '30' : '00'}`;
    if (texto) texto.textContent = reloj;
    rango.setAttribute('aria-valuetext', reloj);
  };
  rango?.addEventListener('input', pintar);
  pintar();
});
