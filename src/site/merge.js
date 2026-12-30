// src/site/merge.js — pure helpers shared by the server and the browser.
import site from '../content/site';

export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || process.env.REACT_APP_API_BASE || 'https://api.manage.greonxpert.com';

export const isPlain = (v) => !!v && typeof v === 'object' && !Array.isArray(v);

const isMarks = (list) => /^(icon|color):/.test(list[0]);

/** Stored changes over defaults. Lists are replaced as a whole; one of only icons or colours cannot be empty. */
export function merge(base, over) {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base)) return Array.isArray(over) && (over.length || !isMarks(base)) ? over : base;
  if (!isPlain(base)) return typeof over === 'object' ? base : over;
  if (!isPlain(over)) return base;
  const out = { ...base };
  Object.keys(over).forEach((k) => { out[k] = k in base ? merge(base[k], over[k]) : over[k]; });
  return out;
}

export const imageSrc = (v) => (/^\/uploads\//.test(v || '') ? `${API_BASE}${v}` : v || '');
export const contactOf = (pages) => merge(site.data, pages?.site).contact;

/** Put the site contact details into '{{email}}', '{{phone}}', … */
export function withContact(s, contact) {
  if (!s.includes('{{')) return s;
  const out = s.replace(/\{\{(\w+)\}\}/g, (m, k) => (typeof contact[k] === 'string' ? contact[k] : m));
  return out.startsWith('tel:') ? out.replace(/\s/g, '') : out;
}

/** Apply `leaf` to every string in a value. */
export function mapStrings(v, leaf) {
  if (typeof v === 'string') return leaf(v);
  if (Array.isArray(v)) return v.map((x) => mapStrings(x, leaf));
  if (isPlain(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, mapStrings(x, leaf)]));
  return v;
}
