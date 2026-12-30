// src/services/solutionsService.js
//
// Loads the published Solution records on the server (the route revalidates)
// and enriches each with the brief content for its key. Fails soft: on an API
// error the hub shows a contact prompt instead of "Coming Soon".
import { API_BASE } from './homeService';
import { liveFetch } from '../lib/liveFetch';
import { enrich } from '../data/solutionsContent';

const baseFor = () => (typeof window === 'undefined' && process.env.API_INTERNAL_BASE) || API_BASE;

export async function loadSolutions(init) {
  try {
    const res = await liveFetch(`${baseFor()}/api/website/solutions?status=published`, { headers: { Accept: 'application/json' }, ...init });
    if (!res.ok) throw new Error(`solutions → ${res.status}`);
    const body = await res.json();
    const list = Array.isArray(body?.data) ? body.data : [];
    return {
      ok: true,
      solutions: list.filter((s) => s.key).sort((a, b) => (a.order || 0) - (b.order || 0)).map(enrich),
    };
  } catch (e) {
    console.warn('[solutions]', e.message);
    return { ok: false, solutions: [] };
  }
}
