// Ano no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// ---------- Menu mobile ----------
const menu = document.getElementById('menu');
const menuToggle = document.querySelector('.menu-toggle');

function fecharMenu() {
  menu.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menu');
}

menuToggle.addEventListener('click', () => {
  const aberto = menu.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(aberto));
  menuToggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', fecharMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharMenu(); });

// ---------- Cabeçalho: oculta ao descer, reaparece ao subir ----------
const cabecalho = document.querySelector('.site-header');
let ultimaPosicao = window.scrollY;
let rolagemPendente = false;

function atualizarCabecalho() {
  const atual = Math.max(0, window.scrollY);
  if (menu.classList.contains('is-open') || atual < 90 || atual < ultimaPosicao - 5) {
    cabecalho.classList.remove('header-hidden');
  } else if (atual > ultimaPosicao + 5 && atual > 140) {
    cabecalho.classList.add('header-hidden');
  }
  ultimaPosicao = atual;
  rolagemPendente = false;
}
window.addEventListener('scroll', () => {
  if (!rolagemPendente) {
    requestAnimationFrame(atualizarCabecalho);
    rolagemPendente = true;
  }
}, { passive: true });

// ---------- Link ativo no menu conforme a seção visível ----------
const linksMenu = [...menu.querySelectorAll('a')];
const secoes = linksMenu.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);

if ('IntersectionObserver' in window) {
  const observadorSecoes = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        linksMenu.forEach(l => l.classList.toggle('is-current', l.getAttribute('href') === `#${entrada.target.id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secoes.forEach(s => observadorSecoes.observe(s));
}

// ---------- Filtro de projetos ----------
const filtros = document.querySelectorAll('.filter');
const projetos = document.querySelectorAll('.project');

filtros.forEach(botao => {
  botao.addEventListener('click', () => {
    const categoria = botao.dataset.filter;
    filtros.forEach(b => {
      const ativo = b === botao;
      b.classList.toggle('is-active', ativo);
      b.setAttribute('aria-pressed', String(ativo));
    });
    projetos.forEach(p => {
      const categorias = p.dataset.category.split(' ');
      const mostrar = categoria === 'all' || categorias.includes(categoria);
      p.classList.toggle('is-hidden', !mostrar);
      if (mostrar) p.classList.add('is-visible');
    });
  });
});

// ---------- Animação de entrada ----------
const elementosAnimados = document.querySelectorAll('.about-layout, .section-heading, .skill-group, .featured, .project-card, .contact-inner');

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('is-visible');
        obs.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  elementosAnimados.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', `${(i % 3) * 70}ms`);
    observador.observe(el);
  });
}
