// src/services/projectsService.js
//
// Loads the approved projects on the server (the route revalidates) and
// normalises each record for the Projects page: image URLs resolved, legacy
// fields (year, area, architect) kept, client hidden when the record says so.
import { API_BASE } from './homeService';
import { liveFetch } from '../lib/liveFetch';

const baseFor = () => (typeof window === 'undefined' && process.env.API_INTERNAL_BASE) || API_BASE;

export const resolveImageUrl = (u) => {
  if (!u) return '';
  if (/^https?:\/\//i.test(u)) return u;
  return `${API_BASE}${u.startsWith('/') ? u : `/${u}`}`;
};

const images = (p) => {
  const out = [];
  if (p.mainImage) out.push(resolveImageUrl(p.mainImage));
  for (const it of Array.isArray(p.images) ? p.images : []) {
    if (typeof it === 'string') out.push(resolveImageUrl(it));
    else if (it?.url) out.push(resolveImageUrl(it.url));
  }
  return [...new Set(out.filter(Boolean))];
};

// Colours a project gets when nobody chose any (backend defaults) are ignored.
const UNSET = new Set(['', '#1976D2', '#1AC99F', '#E3F2FD', '#667EEA', '#764BA2']);
const chosen = (v) => (/^#[0-9a-f]{6}$/i.test(v || '') && !UNSET.has(v.toUpperCase()) ? v : '');
function styleOf(st = {}) {
  const from = chosen(st.gradient?.from); const to = chosen(st.gradient?.to);
  return { ink: chosen(st.color), accent: chosen(st.accent), bg: chosen(st.bg), gradient: from && to ? [from, to] : null };
}

export function normalizeProject(p) {
  const coords = Array.isArray(p.coordinates) && p.coordinates.length >= 2 && (p.coordinates[0] || p.coordinates[1]) ? p.coordinates.map(Number) : null;
  return {
    id: p._id || p.id,
    title: p.title || 'Untitled project',
    category: p.category || 'Project',
    status: p.status || '',
    statusNote: p.statusNote || '',
    stage: p.stage || '',
    standard: p.standard || '',
    role: p.role || '',
    region: p.region || '',
    location: p.location || p.region || '',
    description: p.description || p.about || '',
    client: p.clientDisplay === 'withheld' ? '' : (p.client || ''),
    clientWithheld: p.clientDisplay === 'withheld',
    architect: p.architect || '',
    completedYear: p.completedYear || '',
    area: p.area || '',
    featured: !!p.featured,
    order: p.order ?? 0,
    coordinates: coords,
    images: images(p),
    style: styleOf(p.style || undefined),
  };
}

export async function loadProjects(init) {
  try {
    const res = await liveFetch(`${baseFor()}/api/projects`, { headers: { Accept: 'application/json' }, ...init });
    if (!res.ok) throw new Error(`projects → ${res.status}`);
    const body = await res.json();
    const list = Array.isArray(body?.data) ? body.data : Array.isArray(body) ? body : [];
    return { ok: true, projects: list.filter((p) => p.approved !== false).map(normalizeProject).sort((a, b) => a.order - b.order) };
  } catch (e) {
    console.warn('[projects]', e.message);
    return { ok: false, projects: [] };
  }
}
