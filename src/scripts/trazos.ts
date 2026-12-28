// Dibuja los planos cuando entran en pantalla y avanza el relieve con el scroll.
const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!quieto && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('visto');
        observador.unobserve(e.target);
      }
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll('[data-dibujo]').forEach((el) => observador.observe(el));

  const perfiles = document.querySelectorAll<SVGElement>('[data-perfil]');
  if (perfiles.length) {
    let maximo = 0; // lo ya dibujado no se borra al volver a subir
    let pendiente = false;
    const avanzar = () => {
      pendiente = false;
      perfiles.forEach((svg) => {
        const caja = svg.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.92 - caja.top) / (window.innerHeight * 0.55)));
        maximo = Math.max(maximo, p);
        svg.style.setProperty('--avance', maximo.toFixed(3));
      });
    };
    const pedir = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(avanzar);
    };
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir);
    avanzar();
  }
}
