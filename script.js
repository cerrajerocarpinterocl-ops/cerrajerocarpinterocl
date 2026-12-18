'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const nav = $('#navLinks'), menu = $('#menuToggle');
function closeMenu() {
  nav.classList.remove('active');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir menú');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('active');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('active')) {
    closeMenu(); menu.focus();
  }
});
document.addEventListener('click', e => { if (!e.target.closest('.header')) closeMenu(); });
$('#year').textContent = new Date().getFullYear();
const navSections = $$('.nav-links a').map(a => $(a.hash));
let ticking = false;
function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('.progress').style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0) + ')';
  let current = navSections[0];
  for (const section of navSections) if (section.getBoundingClientRect().top <= 140) current = section;
  for (const a of $$('.nav-links a')) {
    if (a.hash === '#' + current.id) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
  ticking = false;
}
addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(updateScroll); }
}, {passive: true});
addEventListener('resize', updateScroll);
updateScroll();
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const hero = $('.hero'), photo = $('.hero-photo');
hero.addEventListener('pointermove', e => {
  if (reduced.matches || e.pointerType !== 'mouse') return;
  const rect = hero.getBoundingClientRect();
  photo.style.setProperty('--pan', ((e.clientX - rect.left) / rect.width - 0.5) * 12 + 'px');
});
hero.addEventListener('pointerleave', () => photo.style.setProperty('--pan', '0px'));
$$('[data-service]').forEach(a => a.addEventListener('click', () => {
  $('#quickService').value = a.dataset.service;
  $('#contactService').value = a.dataset.service;
}));
$$('[data-commune]').forEach(a => a.addEventListener('click', () => {
  $('#quickCommune').value = a.dataset.commune;
  $('#contactCommune').value = a.dataset.commune === 'Otra comuna' ? '' : a.dataset.commune;
}));
function whatsapp(message) {
  window.location.assign('https://wa.me/56935285965?text=' + encodeURIComponent(message));
}
$('#quickForm').addEventListener('submit', e => {
  e.preventDefault();
  const values = new FormData(e.currentTarget);
  whatsapp(['Hola, quisiera cotizar un servicio con Cerrajero Carpintero.', 'Servicio: ' + values.get('service'), 'Comuna: ' + values.get('commune'), 'Urgencia: ' + values.get('urgency')].join('\n'));
});
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const values = new FormData(e.currentTarget);
  const val = key => String(values.get(key) || '').trim();
  for (const key of ['name','phone','service','commune']) if (!val(key)) {
    e.currentTarget.elements[key].focus(); return;
  }
  whatsapp(['Hola, quisiera cotizar un servicio con Cerrajero Carpintero.', 'Nombre: ' + val('name'), 'Teléfono: ' + val('phone'), 'Servicio: ' + val('service'), 'Comuna: ' + val('commune'), 'Detalle: ' + (val('message') || 'Sin detalle adicional')].join('\n'));
});
