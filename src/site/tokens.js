// src/site/tokens.js
//
// Every colour the site uses has a name here. Components use the names (CSS
// variables), so changing one value in the admin (Website → Theme) recolours
// the whole site. The values below are the GreOn theme and the reset values.
//
// [name, default, group, label]
export const COLOR_TOKENS = [
  ['accent', '#1AC99F', 'Brand', 'Main accent'],
  ['accentDark', '#0E9A78', 'Brand', 'Accent, darker (small text, links)'],
  ['accentLight', '#4EDCB9', 'Brand', 'Accent, lighter'],
  ['teal', '#2E8B8B', 'Brand', 'Second colour (gradient end)'],
  ['mint', '#3EE0B5', 'Brand', 'Bright accent on dark'],
  ['mintText', '#7BE7C9', 'Brand', 'Accent text on dark'],
  ['mintSoft', '#9AF0DA', 'Brand', 'Soft accent on dark'],

  ['ink', '#0F2A24', 'Text', 'Headings'],
  ['body', '#3E5550', 'Text', 'Body text'],
  ['muted', '#6B7F7A', 'Text', 'Small, quiet text'],
  ['onDark', '#FFFFFF', 'Text', 'Text on dark and on buttons'],
  ['label', '#4A6860', 'Text', 'Drawing labels'],

  ['page', '#FFFFFF', 'Backgrounds', 'Page'],
  ['card', '#FFFFFF', 'Backgrounds', 'Cards'],
  ['surface', '#F3FBF8', 'Backgrounds', 'Light section'],
  ['mintBand', '#E8F8F2', 'Backgrounds', 'Mint band'],
  ['field', '#F7FBFA', 'Backgrounds', 'Form fields and quiet boxes'],
  ['placeholder', '#EEF4F2', 'Backgrounds', 'Empty image and tag background'],
  ['dark', '#062E28', 'Backgrounds', 'Dark section, start'],
  ['dark2', '#0B4A40', 'Backgrounds', 'Dark section, end'],
  ['dark3', '#0A3D34', 'Backgrounds', 'Dark panel'],
  ['dark4', '#0E4A3F', 'Backgrounds', 'Dark panel, lighter'],
  ['dark5', '#0B3B33', 'Backgrounds', 'Dark panel, deeper'],
  ['footer', '#041F1B', 'Backgrounds', 'Footer, bottom'],

  ['line', '#E1EEEA', 'Lines and shadows', 'Borders'],
  ['shade', '#0E5A4A', 'Lines and shadows', 'Card shadow tint'],

  ['navText', '#6C757D', 'Menu bar', 'Menu text'],
  ['navBg', '#F8F9FA', 'Menu bar', 'Menu background tint'],
  ['navLine', '#E9ECEF', 'Menu bar', 'Menu border'],

  ['danger', '#E5484D', 'Messages', 'Error and map marker'],
  ['dangerText', '#C9363B', 'Messages', 'Error text'],
  ['amber', '#F59E0B', 'Messages', 'Warning'],
  ['star', '#F5B301', 'Messages', 'Rating stars'],

  ['blue', '#60A5FA', 'Charts and drawings', 'Blue'],
  ['violet', '#A78BFA', 'Charts and drawings', 'Violet'],
  ['pink', '#F472B6', 'Charts and drawings', 'Pink'],
  ['aqua', '#4FC3C7', 'Charts and drawings', 'Aqua'],
  ['sea', '#22B8A0', 'Charts and drawings', 'Sea green'],
  ['sky', '#7FA8F0', 'Charts and drawings', 'Soft blue'],
  ['slate', '#94A3B8', 'Charts and drawings', 'Grey blue'],
  ['chartBlue', '#3498DB', 'Charts and drawings', 'Emissions chart, scope 3'],
  ['chartText', '#555555', 'Charts and drawings', 'Emissions chart text'],

  ['danger2', '#FFF6F5', 'Fine tints', 'Error field'],
  ['notice', '#2A1416', 'Fine tints', 'Dark error notice'],
  ['tintA', '#CFF6EA', 'Fine tints', 'Values strip'],
  ['heroEnd', '#F2FBF8', 'Fine tints', 'Hero, lower end'],
  ['tintB', '#F6FCFA', 'Fine tints', 'Footprint map'],
  ['photoA', '#DDF7EF', 'Fine tints', 'Photo placeholder, start'],
  ['photoB', '#BFEBDD', 'Fine tints', 'Photo placeholder, middle'],
  ['photoC', '#9FD9C8', 'Fine tints', 'Photo placeholder, end'],
  ['danger3', '#FFF8F7', 'Fine tints', 'Contact form error field'],
  ['danger4', '#FFF4F3', 'Fine tints', 'Contact form error box'],
  ['danger5', '#9F2A2E', 'Fine tints', 'Contact form error box text'],
  ['footerInk', '#E9F7F2', 'Fine tints', 'Footer text'],
  ['chartInk', '#333333', 'Fine tints', 'Emissions chart, strong text'],
  ['chartUp', '#E74C3C', 'Fine tints', 'Emissions chart, increase'],
  ['chartDown', '#2ECC71', 'Fine tints', 'Emissions chart, decrease'],
  ['glow', '#4ECDC4', 'Fine tints', 'Dark section, soft glow'],
  ['tintC', '#F6FBF9', 'Fine tints', 'Application card'],
  ['dangerDot', '#EF4444', 'Fine tints', 'Problem section, gradient end'],
  ['tintD', '#F6FAF9', 'Fine tints', 'Product screen background'],
  ['shade2', '#0B2420', 'Fine tints', 'Product screen shadow'],
  ['bar', '#F3F7F6', 'Fine tints', 'Product window bar'],
  ['barLine', '#E3ECE9', 'Fine tints', 'Product window border'],
  ['relSoftware', '#13A883', 'Fine tints', 'Standards: software'],
  ['relMethod', '#4F7FD6', 'Fine tints', 'Standards: methodology'],
  ['relReady', '#C9861E', 'Fine tints', 'Standards: readiness'],
  ['relNone', '#A9C2BC', 'Fine tints', 'Standards: other'],
  ['dark6', '#08392F', 'Fine tints', 'Closing band'],
  ['tintE', '#E6F8F2', 'Fine tints', 'Diagram, start'],
  ['tintF', '#BFEDE0', 'Fine tints', 'Diagram, end'],
  ['tealDeep', '#0B5E4C', 'Fine tints', 'Diagram text'],
  ['warnBg', '#FFF8EB', 'Fine tints', 'Legal warning box'],
  ['warnLine', '#F3DFB4', 'Fine tints', 'Legal warning border'],
  ['warnText', '#A86A00', 'Fine tints', 'Legal warning text'],
  ['tintG', '#E4EEEA', 'Fine tints', 'Project image background'],
  ['tintH', '#9FF0DA', 'Fine tints', 'Software card highlight'],
  ['tintI', '#F4F7F6', 'Fine tints', 'Quiet panel'],
  ['up', '#F87171', 'Fine tints', 'Drawing red'],
  ['mid', '#FBBF24', 'Fine tints', 'Drawing yellow'],
  ['ok', '#34D399', 'Fine tints', 'Drawing green'],
];

export const FONTS = {
  Poppins: '"Poppins", "Inter", sans-serif',
  Inter: '"Inter", "Poppins", sans-serif',
  System: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  Georgia: 'Georgia, "Times New Roman", serif',
};
export const DEFAULT_THEME = {
  colors: Object.fromEntries(COLOR_TOKENS.map(([k, v]) => [k, v])),
  fontHead: 'Poppins',
  fontText: 'Inter',
};

export const isHex = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
export const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');

const toHsl = (hex) => {
  const [r, g, b] = rgbOf(hex).split(' ').map((n) => n / 255);
  const max = Math.max(r, g, b); const min = Math.min(r, g, b); const d = max - min; const l = (max + min) / 2;
  if (!d) return [0, 0, l];
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, d / (1 - Math.abs(2 * l - 1)), l];
};
const toHex = ([h, s, l]) => {
  const c = (1 - Math.abs(2 * l - 1)) * s; const m = l - c / 2;
  const f = (n) => { const k = (n + h / 60) % 6; return Math.round((m + c - c * Math.max(0, Math.min(1, Math.min(k, 4 - k)))) * 255).toString(16).padStart(2, '0'); };
  return `#${f(5)}${f(3)}${f(1)}`.toUpperCase();
};
const clamp = (n) => Math.max(0, Math.min(1, n));

/** A fixed tint from the original drawings, turned by as much as the accent was. */
export function turn(hex, accent) {
  const base = DEFAULT_THEME.colors.accent;
  if (!isHex(accent) || accent.toUpperCase() === base) return hex;
  const [h, s, l] = toHsl(hex); const [h1, s1] = toHsl(accent);
  return toHex([(h + h1 - toHsl(base)[0] + 360) % 360, s1 < 0.08 ? s1 : s, l]);
}

const BRAND = COLOR_TOKENS.filter(([, , group]) => group === 'Brand');
/** A stored colour that is one of GreOn's original brand colours follows the theme. */
export const followTheme = (hex) => { const t = BRAND.find(([, v]) => v === String(hex || '').toUpperCase()); return t ? `var(--gx-${t[0]})` : hex; };

/** The brand shades that go with one accent, spaced as in the GreOn theme. */
export function shadesOf(accent) {
  const base = DEFAULT_THEME.colors;
  if (!isHex(accent) || accent.toUpperCase() === base.accent) return {};
  const [h0, s0, l0] = toHsl(base.accent); const [h, s, l] = toHsl(accent);
  const out = { accent: accent.toUpperCase() };
  ['accentDark', 'accentLight', 'teal', 'mint', 'mintText', 'mintSoft'].forEach((k) => {
    const [h1, s1, l1] = toHsl(base[k]);
    out[k] = toHex([(h + h1 - h0 + 360) % 360, clamp(s * (s1 / s0)), clamp(l + l1 - l0)]);
  });
  return out;
}

export const varsOf = (colors) => Object.entries(colors).filter(([, v]) => isHex(v)).map(([k, v]) => `--gx-${k}:${v};--gx-${k}-rgb:${rgbOf(v)}`).join(';');
/** Same as varsOf, as a React style object. */
export const varStyle = (colors) => Object.fromEntries(Object.entries(colors).filter(([, v]) => isHex(v)).flatMap(([k, v]) => [[`--gx-${k}`, v], [`--gx-${k}-rgb`, rgbOf(v)]]));
