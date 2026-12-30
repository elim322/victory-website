for (const quote of document.querySelectorAll('.reviews blockquote')) {
  if (quote.scrollHeight <= quote.clientHeight + 2) continue;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'more';
  btn.setAttribute('aria-expanded', 'false');
  btn.textContent = 'Read more';
  quote.after(btn);
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    quote.classList.toggle('open', !open);
    btn.textContent = open ? 'Read more' : 'Show less';
  });
}
