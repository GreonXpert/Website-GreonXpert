// /sitemap.xml — fixed pages plus every published solution, project and story.
import { loadSolutions } from '../services/solutionsService';
import { loadProjects } from '../services/projectsService';
import { fetchStoriesPage, storyHref } from '../services/storiesService';
import { SITE_URL } from '../lib/site';

export const revalidate = 3600;

const PAGES = ['', '/company', '/solutions', '/projects', '/sustainability-stories', '/careers', '/contact-us', '/faq', '/privacy-policy', '/terms', '/cookie-policy', '/dpdp-notice'];

export default async function sitemap() {
  const init = { next: { revalidate: 3600 } };
  const [{ solutions }, { projects }, { stories }] = await Promise.all([loadSolutions(init), loadProjects(init), fetchStoriesPage({ limit: 500 }, init).catch(() => ({ stories: [] }))]);
  const paths = [...PAGES, ...solutions.map((s) => `/solutions/${encodeURIComponent(s.key)}`), ...projects.map((p) => `/projects/${p.id}`), ...stories.map(storyHref)];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
