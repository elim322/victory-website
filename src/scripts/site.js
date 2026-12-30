const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
const panelBtn = document.querySelector('.has-panel > button');
const panel = document.getElementById('malls-panel');

const setMenu = (open) => {
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
  nav.classList.toggle('open', open);
  document.documentElement.classList.toggle('menu-open', open);
};
const setPanel = (open) => {
  panelBtn.setAttribute('aria-expanded', open);
  panel.hidden = !open;
};
menuBtn.addEventListener('click', () => {
  const open = menuBtn.getAttribute('aria-expanded') !== 'true';
  setMenu(open);
  setPanel(open);
});
panelBtn.addEventListener('click', () => setPanel(panel.hidden));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (nav.classList.contains('open')) {
    setMenu(false);
    setPanel(false);
    menuBtn.focus();
  } else if (!panel.hidden) {
    setPanel(false);
    panelBtn.focus();
  }
});
document.addEventListener('click', (e) => {
  if (!panel.hidden && !nav.classList.contains('open') && !e.target.closest('.has-panel')) setPanel(false);
});
document.querySelector('.has-panel').addEventListener('focusout', (e) => {
  if (!nav.classList.contains('open') && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setPanel(false);
});

const hour = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', hourCycle: 'h23' }).format(new Date()));
for (const el of document.querySelectorAll('.status[data-open]')) {
  const open = hour >= Number(el.dataset.open) && hour < Number(el.dataset.close);
  el.classList.add(open ? 'is-open' : 'is-closed');
  el.querySelector('.status-now').textContent = open ? 'Open now' : 'Closed now';
}

for (const rail of document.querySelectorAll('.rail')) {
  const list = rail.querySelector('ul');
  for (const btn of rail.querySelectorAll('.rail-btns button')) {
    btn.addEventListener('click', () => list.scrollBy({ left: Number(btn.value) * list.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  }
}
