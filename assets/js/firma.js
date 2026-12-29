(function () {
  'use strict';
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Yo soy… */
  const el = document.getElementById('yo-soy');
  const base = 'emprendedor';
  const frases = ['automatizador de procesos', 'analista de datos', 'creador de soluciones digitales'];
  let i = -1, reloj;
  function borrar() {
    if (el.textContent.length) {
      el.textContent = el.textContent.slice(0, -1);
      reloj = setTimeout(borrar, 35);
    } else {
      i = (i + 1) % frases.length;
      reloj = setTimeout(function () { escribir(1); }, 200);
    }
  }
  function escribir(n) {
    el.textContent = frases[i].slice(0, n);
    reloj = n < frases[i].length
      ? setTimeout(function () { escribir(n + 1); }, 70)
      : setTimeout(borrar, 2200);
  }
  function animar() {
    clearTimeout(reloj);
    if (quieto.matches) { el.textContent = base; return; }
    reloj = setTimeout(borrar, 2500);
  }
  if (el) { quieto.addEventListener('change', animar); animar(); }

  /* Filtros y carrusel de proyectos */
  const pista = document.getElementById('proyectos-carrusel');
  const filtros = document.querySelectorAll('[data-filter]');
  filtros.forEach(function (boton) {
    boton.addEventListener('click', function () {
      filtros.forEach(function (b) { b.setAttribute('aria-pressed', String(b === boton)); });
      pista.querySelectorAll('[data-cat]').forEach(function (p) {
        p.hidden = boton.dataset.filter !== 'all' && p.dataset.cat !== boton.dataset.filter;
      });
      pista.scrollLeft = 0;
    });
  });
  document.querySelectorAll('[data-dir]').forEach(function (boton) {
    boton.addEventListener('click', function () {
      const p = pista.querySelector('[data-cat]:not([hidden])');
      pista.scrollBy({ left: boton.dataset.dir * (p.offsetWidth + 20), behavior: quieto.matches ? 'auto' : 'smooth' });
    });
  });

  /* El token de reCAPTCHA no se incluye en el correo */
  const form = document.querySelector('form');
  if (form) form.addEventListener('formdata', function (e) { e.formData.delete('g-recaptcha-response'); });
})();
