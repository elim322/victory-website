import tenants from './tenants.json';
import images from './images.json';

const byName = new Map();
for (const t of tenants) {
  if (!byName.has(t.name)) byName.set(t.name, { name: t.name, cat: t.cat, places: [] });
  const store = byName.get(t.name);
  const seen = store.places.find((p) => p.mall === t.mall);
  if (!seen) store.places.push({ mall: t.mall, floor: t.floor, photo: t.photo && images.stores[t.photo].src });
}

const sortKey = (n) => n.replace(/^the /i, '').toLowerCase();
export const stores = [...byName.values()].sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name), 'en', { numeric: true }));
export const letterOf = (name) => {
  const c = sortKey(name)[0].toUpperCase();
  return /[A-Z]/.test(c) ? c : '#';
};
export const storesIn = (mall) => stores
  .filter((s) => s.places.some((p) => p.mall === mall))
  .map((s) => ({ ...s, place: s.places.find((p) => p.mall === mall) }));
