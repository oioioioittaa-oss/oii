// BarberFlow - Etapa 1: interações da página inicial
const header = document.querySelector('.site-header');
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');
const dialog = document.getElementById('soon');

// Menu no celular
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

// Linha sob o cabeçalho ao rolar
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Botões de conta: liberados nas etapas 2 e 3
document.querySelectorAll('[data-soon]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.getElementById('soonTitle').textContent = btn.dataset.soon;
    document.getElementById('soonText').textContent =
      'O cadastro e o login de barbearias serão liberados na próxima etapa do projeto.';
    dialog.showModal();
  });
});
document.getElementById('soonClose').addEventListener('click', () => dialog.close());

document.getElementById('year').textContent = new Date().getFullYear();
