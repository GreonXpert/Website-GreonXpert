// src/services/homeService.js
//
// Loads everything the Home page needs. `loadHomeData` runs on the server
// (Next.js, always the newest content) so the page arrives fully rendered;
// `useHomeData` keeps it live in the browser through the public Socket.IO
// namespace. Each call fails soft: a broken list only hides its own section,
// and the copy falls back to the brief defaults.
import { homeDefaults } from '../data/homeDefaults';
import { liveFetch } from '../lib/liveFetch';

export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE || process.env.REACT_APP_API_BASE || 'https://api.manage.greonxpert.com';

// Server-side requests may need a different address (e.g. the Docker service
// name); browsers always use the public one.
const baseFor = () => (typeof window === 'undefined' && process.env.API_INTERNAL_BASE) || API_BASE;

const get = async (path, init) => {
  const res = await liveFetch(`${baseFor()}${path}`, { headers: { Accept: 'application/json' }, ...init });
  if (!res.ok) throw new Error(`${path} → ${res.status}`);
  return res.json();
};
const soft = (p, fallback) => p.catch((e) => { console.warn('[home]', e.message); return fallback; });

// Merge stored copy over defaults one section deep, so a new field added in a
// later release still has text before an editor saves it.
export function mergeHome(stored) {
  const d = homeDefaults();
  if (!stored) return d;
  const out = { ...d };
  Object.keys(stored).forEach((k) => {
    const v = stored[k];
    if (v && typeof v === 'object' && !Array.isArray(v) && d[k] && typeof d[k] === 'object' && !Array.isArray(d[k])) out[k] = { ...d[k], ...v };
    else if (v !== undefined && v !== null) out[k] = v;
  });
  return out;
}

export const emptyHomeData = () => ({
  home: homeDefaults(), solutions: [], projects: [], pbs: { categories: [], frameworks: [] },
  stories: [], testimonials: [], recognitions: [], partnerships: [], features: [], productIcons: [],
});

const arr = (v) => (Array.isArray(v) ? v : []);

export async function loadHomeData(init) {
  const [home, solutions, projects, cats, fws, stories, testimonials, recognitions, partnerships, features, productIcons] = await Promise.all([
    soft(get('/api/website/home', init).then((r) => r.data), null),
    soft(get('/api/website/solutions?status=published', init).then((r) => r.data), []),
    soft(get('/api/website/projects', init).then((r) => r.data), []),
    soft(get('/api/website/pbs/categories', init).then((r) => r.data), []),
    soft(get('/api/website/pbs/frameworks', init).then((r) => r.data), []),
    soft(get('/api/website/stories?status=published&limit=6&sort=-createdAt', init).then((r) => r.data && r.data.stories), []),
    soft(get('/api/website/testimonials?status=approved&sort=-rating,-createdAt&limit=20', init).then((r) => r.data), []),
    soft(get('/api/website/trusted/recognitions', init).then((r) => r.data), []),
    soft(get('/api/website/trusted/partnerships', init).then((r) => r.data), []),
    soft(get('/api/website/climate-intelligence/features', init).then((r) => r.data), []),
    soft(get('/api/website/trusted/product-icons', init).then((r) => r.data), []),
  ]);
  return {
    home: mergeHome(home),
    solutions: arr(solutions), projects: arr(projects),
    pbs: { categories: arr(cats), frameworks: arr(fws) },
    stories: arr(stories), testimonials: arr(testimonials),
    recognitions: arr(recognitions), partnerships: arr(partnerships), features: arr(features),
    productIcons: arr(productIcons),
  };
}
