// src/site/runtime.js
//
// The link between the admin panel and the components. Defaults live in
// src/content/*.js; the admin stores only what differs. Components call
//
//   const tx = useContent(pageCopy, 'roleCard');   // <h2>{tx.title}</h2>
//
// and get the merged, ready-to-render values. Marked strings become values:
//   'icon:MailRounded' → icon component · 'color:accent' / 'color:#112233' → colour
//   'img:/brand/logo.png' → image address · '{{email}}' → site contact detail
import { useMemo, useSyncExternalStore } from 'react';
import { DEFAULT_THEME, isHex, turn } from './tokens';
import { API_BASE, contactOf, imageSrc, mapStrings, merge, withContact } from './merge';
import { iconFor } from './icons';

const EMPTY = { version: 'default', pages: {}, styles: {}, theme: {} };
let current = EMPTY;
let cache = new Map();
const listeners = new Set();

/** Called by SiteProvider while it renders, before any child reads. */
export function setSite(next) {
  if (next.version === current.version) return;
  current = { ...EMPTY, ...next };
  cache = new Map();
}
export const announce = () => listeners.forEach((l) => l());

const NoIcon = () => null;
/** Icon component for a stored icon name or uploaded image ('' → nothing). */
export const iconOf = (name) => (name ? iconFor(name, API_BASE) : NoIcon);

export const sitePages = () => current.pages;

export const contactInfo = () => contactOf(current.pages);

export const hydrate = (value) => {
  const contact = contactInfo();
  return mapStrings(value, (v) => {
    if (v.startsWith('icon:')) return iconOf(v.slice(5));
    if (v.startsWith('color:')) return isHex(v.slice(6)) || !v.slice(6) ? v.slice(6) : `var(--gx-${v.slice(6)})`;
    if (v.startsWith('img:')) return imageSrc(v.slice(4));
    return withContact(v, contact);
  });
};

/** Merged values of a content page (or one part of it), outside React. */
export function getContent(page, path = '') {
  const id = `${page.id}|${path}`;
  if (!cache.has(id)) {
    const merged = merge(page.data, current.pages[page.id]);
    cache.set(id, hydrate(path ? path.split('.').reduce((a, k) => a?.[k], merged) : merged));
  }
  return cache.get(id);
}

const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
const version = () => current.version;
export const useSiteVersion = () => useSyncExternalStore(subscribe, version, version);

/** Merged values of a content page; re-renders when the admin saves a change. */
export function useContent(page, path = '') {
  const v = useSiteVersion();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => getContent(page, path), [page, path, v]);
}

export const sectionStyle = (id) => current.styles[id] || {};

/** 'Open roles: {n}' + { n: 3 } → 'Open roles: 3' */
export const fill = (text, values) => String(text ?? '').replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k] ?? '') : m));

/* ── colours ─────────────────────────────────────────────────────────────── */
const themeColor = (k) => (isHex(current.theme.colors?.[k]) ? current.theme.colors[k] : DEFAULT_THEME.colors[k]);
/** Real colour values (H.accent → '#1AC99F'), for WebGL and maps. */
export const H = Object.defineProperties({}, Object.fromEntries(Object.keys(DEFAULT_THEME.colors).map((k) => [k, { enumerable: true, get: () => themeColor(k) }])));
/** A fixed drawing tint that follows the accent; unchanged in the GreOn theme. */
export const turned = (hex) => turn(hex, themeColor('accent'));
/** A list or map of theme colours that always reads the current theme. */
export const live = (make) => new Proxy(make(), {
  get: (_, k) => { const v = make(); const x = v[k]; return typeof x === 'function' ? x.bind(v) : x; },
  has: (_, k) => k in make(),
});
const VAR = /^var\(--gx-(\w+)\)$/;
/** Any colour string → a real colour WebGL understands. */
export const real = (v) => { const m = VAR.exec(v || ''); return m ? themeColor(m[1]) : v; };
/** Colour with opacity 0–1; works for theme colours and plain hex. */
export function alpha(color, a) {
  const m = VAR.exec(color || '');
  if (m) return `rgb(var(--gx-${m[1]}-rgb) / ${a})`;
  if (isHex(color)) return `rgba(${[1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)).join(', ')}, ${a})`;
  return `color-mix(in srgb, ${color} ${Math.round(a * 1000) / 10}%, transparent)`;
}
/** Colour with a two-digit hex opacity ('26'). */
export const tint = (color, hh) => (isHex(color) ? `${color}${hh}` : alpha(color, Math.round((parseInt(hh, 16) / 255) * 1000) / 1000));
