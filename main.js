// Monta la pila de capas (de abajo arriba) la primera vez que aparece en pantalla.
const capas = document.querySelector('.capas');

if (capas) {
  const montar = () => capas.classList.add('montada');

  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    montar();
  } else {
    const observador = new IntersectionObserver((entradas) => {
      if (entradas.some((e) => e.isIntersecting)) {
        montar();
        observador.disconnect();
      }
    }, { threshold: 0.35 });
    observador.observe(capas);
  }
}
