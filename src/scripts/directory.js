const form = document.getElementById('filters');
const cards = [...document.querySelectorAll('.store')];
const count = document.getElementById('count');
const empty = document.getElementById('empty');
const letters = [...document.querySelectorAll('.az button')];
const mallNames = Object.fromEntries([...form.mall.options].map((o) => [o.value, o.text]));
let letter = '';

const params = new URLSearchParams(location.search);
form.q.value = params.get('q') ?? '';
if (params.get('mall') in mallNames) form.mall.value = params.get('mall');
const wanted = form.querySelector(`[name=cat][value="${CSS.escape(params.get('cat') ?? '')}"]`);
if (wanted) wanted.checked = true;

const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '');

function apply() {
  const q = fold(form.q.value.trim());
  const mall = form.mall.value;
  const cat = form.cat.value;
  const available = new Set();
  let shown = 0;
  for (const card of cards) {
    const inMall = !mall || card.dataset.malls.split(' ').includes(mall);
    const base = inMall && (!cat || card.dataset.cat === cat) && fold(card.dataset.search).includes(q);
    if (base) available.add(card.dataset.letter);
    card.hidden = !base || (letter && card.dataset.letter !== letter);
    if (card.hidden) continue;
    shown++;
    for (const li of card.querySelectorAll('.store-places li')) li.hidden = Boolean(mall) && li.dataset.mall !== mall;
    // Only show a storefront photo taken at the mall being viewed.
    let found = false;
    for (const img of card.querySelectorAll('img')) {
      const show = !found && (!mall || img.dataset.mall === mall);
      img.hidden = !show;
      found ||= show;
    }
  }
  for (const b of letters) {
    b.disabled = b.value !== '' && !available.has(b.value) && b.value !== letter;
    b.setAttribute('aria-pressed', b.value === letter);
  }
  count.textContent = `${shown} ${shown === 1 ? 'store' : 'stores'}${mall ? ` in ${mallNames[mall]}` : ''}`;
  empty.hidden = shown > 0;

  const url = new URLSearchParams();
  if (form.q.value.trim()) url.set('q', form.q.value.trim());
  if (mall) url.set('mall', mall);
  if (cat) url.set('cat', cat);
  history.replaceState(null, '', url.size ? `?${url}` : location.pathname);
}

form.addEventListener('input', apply);
form.addEventListener('submit', (e) => e.preventDefault());
for (const b of letters) b.addEventListener('click', () => { letter = letter === b.value ? '' : b.value; apply(); });
document.getElementById('clear').addEventListener('click', () => {
  form.reset();
  form.q.value = '';
  form.mall.value = '';
  form.querySelector('[name=cat][value=""]').checked = true;
  letter = '';
  apply();
  form.q.focus();
});
apply();
