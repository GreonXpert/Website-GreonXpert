// src/site/items.js — a solution or project record + its own page settings.
// Used on the server (routes) and in the browser (home page lists).
import { contactOf, imageSrc, isPlain, mapStrings, withContact } from './merge';

const plain = (contact) => (v) => {
  if (v.startsWith('color:')) return v.slice(6) && !v.startsWith('color:#') ? `var(--gx-${v.slice(6)})` : v.slice(6);
  if (v.startsWith('img:')) return imageSrc(v.slice(4));
  if (v.startsWith('icon:')) return v.slice(5);
  return withContact(v, contact);
};
const over = (base, o) => {
  const out = { ...base };
  Object.entries(o).forEach(([k, v]) => { out[k] = isPlain(v) && isPlain(base[k]) ? over(base[k], v) : v; });
  return out;
};

/** The record with what the admin set for it: pages['solution:<key>']. */
export function withItem(pages, kind, key, rec) {
  const set = pages?.[`${kind}:${key}`];
  if (!set) return rec;
  const contact = contactOf(pages);
  return over(rec, { ...mapStrings(set, plain(contact)), customIcon: !!set.icon });
}

export const withItems = (site, kind, list) => list.map((r) => withItem(site.pages, kind, kind === 'solution' ? r.key : r.id, r));

/** Home page cards read the raw solution record. */
export function homeSolution(pages, rec) {
  const set = pages?.[`solution:${rec.key}`];
  if (!set) return rec;
  const s = withItem(pages, 'solution', rec.key, { short: rec.short });
  return { ...rec, ...(set.icon ? { icon: s.icon } : {}), ...(set.visual ? { visual: s.visual } : {}), ...(set.summary ? { short: s.summary } : {}) };
}
