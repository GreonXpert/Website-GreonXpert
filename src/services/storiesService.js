// src/services/storiesService.js
//
// Loads published sustainability stories on the server (the route revalidates):
// the first page of the requested category, the featured list, and a count per
// category for the filter bar. Fails soft so the page can show a retry state.
import { API_BASE } from './homeService';
import { liveFetch } from '../lib/liveFetch';

export const STORY_CATEGORIES = ['Blog', 'Video', 'Resources'];
export const PAGE_SIZE = 12;

const baseFor = () => (typeof window === 'undefined' && process.env.API_INTERNAL_BASE) || API_BASE;

async function get(path, init) {
  const res = await liveFetch(`${baseFor()}/api/stories${path}`, { headers: { Accept: 'application/json' }, ...init });
  if (!res.ok) throw new Error(`stories${path} → ${res.status}`);
  return res.json();
}

const qs = (o) => new URLSearchParams(Object.entries(o).filter(([, v]) => v != null && v !== '')).toString();

export async function fetchStoriesPage({ page = 1, category, limit = PAGE_SIZE } = {}, init) {
  const body = await get(`?${qs({ status: 'published', page, limit, sort: '-createdAt', category })}`, init);
  return { stories: body?.data?.stories || [], pagination: body?.data?.pagination || { totalPages: 1, totalItems: 0 } };
}

/** Address of a story's own page. */
export const storyHref = (s) => `/sustainability-stories/${String(s.category || 'blog').toLowerCase()}/${encodeURIComponent(s.slug || s._id)}`;

/** One published story by slug or id. ok: false means the backend did not answer. */
export async function loadStory(idOrSlug) {
  try {
    const body = await get(`/${encodeURIComponent(idOrSlug)}`, { live: true });
    return { ok: true, story: body?.data || null };
  } catch (e) {
    if (e.message !== '404') console.warn('[story]', e.message);
    return { ok: e.message === '404', story: null };
  }
}

/** A story without its article text, for cards. */
export const brief = ({ content, ...s }) => s;

export async function loadStories(category, init) {
  try {
    const [first, featured, ...counts] = await Promise.all([
      fetchStoriesPage({ category }, init),
      get('/featured', init).then((b) => (Array.isArray(b?.data) ? b.data : [])).catch(() => []),
      ...STORY_CATEGORIES.map((c) => fetchStoriesPage({ category: c, limit: 1 }, init).then((r) => r.pagination.totalItems || 0).catch(() => 0)),
    ]);
    const byCat = Object.fromEntries(STORY_CATEGORIES.map((c, i) => [c, counts[i]]));
    return {
      ok: true,
      stories: first.stories,
      totalPages: first.pagination.totalPages || 1,
      featured,
      counts: { All: counts.reduce((a, b) => a + b, 0), ...byCat },
    };
  } catch (e) {
    console.warn('[stories]', e.message);
    return { ok: false, stories: [], totalPages: 1, featured: [], counts: { All: 0, Blog: 0, Video: 0, Resources: 0 } };
  }
}
