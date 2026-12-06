// Menú móvil
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Animación de aparición y enlace activo
const units = document.querySelectorAll('.unit');
units.forEach(u => u.classList.add('reveal'));
const links = [...nav.querySelectorAll('a')];

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
  });
}, { threshold: 0.2 });
units.forEach(u => observer.observe(u));

// U3: pirámide olfativa
const info = document.getElementById('pyramid-info');
document.querySelectorAll('.level').forEach(level => {
  const show = () => {
    document.querySelectorAll('.level').forEach(l => l.classList.remove('on'));
    level.classList.add('on');
    info.innerHTML = level.dataset.info;
  };
  level.addEventListener('mouseenter', show);
  level.addEventListener('focus', show);
  level.addEventListener('click', show);
});

// U5: mini asesor
const recomendaciones = {
  'dia-calor':      'Cítrica o acuática en Eau de Toilette: fresca y discreta para la oficina.',
  'dia-frio':       'Aromática / fougère en Eau de Toilette: clásica, limpia y profesional.',
  'noche-calor':    'Amaderada ligera en Eau de Parfum: elegante sin saturar.',
  'noche-frio':     'Ámbar / oriental o cuero en Eau de Parfum: cálida, intensa y duradera.',
  'deporte-calor':  'Acuática o Eau Fraîche: ligera y muy refrescante.',
  'deporte-frio':   'Cítrica con fondo amaderado en EDT: fresca, pero dura más.'
};
document.getElementById('advise').addEventListener('click', () => {
  const key = document.getElementById('occasion').value + '-' + document.getElementById('climate').value;
  document.getElementById('advice').textContent = '→ ' + recomendaciones[key];
});
