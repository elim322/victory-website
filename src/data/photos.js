import { existsSync } from 'node:fs';

// Malls waiting for the owner's own photo. Drop the file at this path and rebuild;
// until then the site shows a designed panel instead. Sizes are in README.md.
const pending = ['guagua', 'lemery', 'tanauan'];

export const photoOf = (id) => {
  const src = `/img/malls/${id}.jpg`;
  return pending.includes(id) && existsSync(`${process.cwd()}/public${src}`) ? src : null;
};
