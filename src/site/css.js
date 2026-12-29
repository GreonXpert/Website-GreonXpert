// src/site/css.js — theme and section settings → CSS. Values are checked again
// here, so a bad stored value can never break out of the style block.
import { DEFAULT_THEME, FONTS, isHex, shadesOf, varsOf } from './tokens';
import { imageSrc } from './merge';

const safeUrl = (u) => (/^(\/(?!\/)|https:\/\/)[\w\-./%?=&~]+$/.test(u || '') ? imageSrc(u) : '');

export function themeColors(theme = {}) {
  const c = { ...DEFAULT_THEME.colors };
  Object.entries(theme.colors || {}).forEach(([k, v]) => { if (k in c && isHex(v)) c[k] = v; });
  return c;
}

// Sections whose own design is light text on dark.
const DARK = new Set(['site.footer', 'home.connect', 'home.closing', 'company.mission', 'company.values', 'company.closing', 'solutions.software', 'solutions.engagement',
  'solution.see-it', 'solution.closing', 'projects.glance', 'project.stands', 'stories.closing', 'careers.hiring']);
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, part) => { const y = rgb(b); return `#${rgb(a).map((n, i) => Math.round(n + (y[i] - n) * part).toString(16).padStart(2, '0')).join('')}`; };
const bright = (hex) => { const [r, g, b] = rgb(hex); return (r * 0.299 + g * 0.587 + b * 0.114) / 255; };

/** Readable text and cards when a chosen background is the opposite of the section's design. */
function readable(id, bg, c) {
  const light = bright(bg) > 0.55;
  if (light !== DARK.has(id)) return {};
  const all = (keys, v) => Object.fromEntries(keys.map((k) => [k, v]));
  if (light) return { onDark: c.ink, footerInk: c.ink, ...all(['mint', 'mintText', 'mintSoft'], c.accentDark), ...all(['dark', 'dark2', 'dark3', 'dark4', 'dark5', 'dark6', 'footer'], mix(bg, '#FFFFFF', 0.45)) };
  return {
    ink: c.onDark, body: mix(c.onDark, bg, 0.2), muted: mix(c.onDark, bg, 0.35), label: mix(c.onDark, bg, 0.3), navText: mix(c.onDark, bg, 0.2), accentDark: c.mint, accent: bright(c.accent) < 0.5 ? c.mint : c.accent,
    teal: mix(c.teal, '#FFFFFF', 0.4), ...all(['tealDeep', 'relSoftware'], c.mint), inkSolid: mix(bg, '#000000', 0.35),
    ...all(['page', 'card', 'surface', 'mintBand', 'field', 'placeholder', 'navBg', 'heroEnd', 'bar', ...Object.keys(c).filter((k) => /^tint/.test(k))], mix(bg, '#FFFFFF', 0.08)), ...all(['line', 'navLine', 'barLine'], mix(bg, '#FFFFFF', 0.2)),
  };
}

export function sectionCss(id, s, colors = DEFAULT_THEME.colors) {
  if (!/^[\w-]+\.[\w-]+$/.test(id) || !s) return '';
  const sel = `[data-sec="${id}"]`;
  const out = [];
  const vars = [];
  const img = safeUrl(s.bgImage);
  if (isHex(s.bg) || img) {
    const shade = img && isHex(s.bg) && s.bgShade ? Math.max(0, Math.min(95, Number(s.bgShade) || 0)) / 100 : 0;
    const n = isHex(s.bg) ? parseInt(s.bg.slice(1), 16) : 0;
    const veil = `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${shade})`;
    out.push(img
      ? `${sel}>*{background:linear-gradient(${veil},${veil}),url("${img}") center/cover no-repeat${isHex(s.bg) ? ` ${s.bg}` : ''}!important}`
      : `${sel}>*{background:${s.bg}!important}`);
  }
  const accent = isHex(s.accent) ? { accent: s.accent, ...shadesOf(s.accent) } : {};
  if (isHex(s.accent)) vars.push(varsOf(accent));
  if (isHex(s.bg)) { const v = varsOf(readable(id, s.bg, { ...colors, ...accent })); if (v) vars.push(v); }
  if (isHex(s.text)) vars.push(varsOf({ body: s.text, muted: s.text, onDark: s.text }));
  if (vars.length) out.push(`${sel}{${vars.join(';')}}`);
  if (isHex(s.heading)) out.push(`${sel} :is(h1,h2){color:${s.heading}!important}`);
  return out.join('');
}

export function siteCss({ theme = {}, styles = {} }) {
  const head = FONTS[theme.fontHead] || FONTS[DEFAULT_THEME.fontHead];
  const colors = themeColors(theme);
  const text = FONTS[theme.fontText] || FONTS[DEFAULT_THEME.fontText];
  return `:root{${varsOf(colors)};--gx-font-head:${head};--gx-font-text:${text}}${Object.entries(styles).map(([id, s]) => sectionCss(id, s, colors)).join('')}`;
}
