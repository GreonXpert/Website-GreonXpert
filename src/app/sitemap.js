// /sitemap.xml — fixed pages plus every published solution and project.
// Story links are left out: their pages point search engines to the listing.
import { loadSolutions } from '../services/solutionsService';
import { loadProjects } from '../services/projectsService';
import { SITE_URL } from '../lib/site';

export const revalidate = 3600;

const PAGES = ['', '/company', '/solutions', '/projects', '/sustainability-stories', '/careers', '/contact-us', '/faq', '/privacy-policy', '/terms', '/cookie-policy', '/dpdp-notice'];

export default async function sitemap() {
  const init = { next: { revalidate: 3600 } };
  const [{ solutions }, { projects }] = await Promise.all([loadSolutions(init), loadProjects(init)]);
  const paths = [...PAGES, ...solutions.map((s) => `/solutions/${encodeURIComponent(s.key)}`), ...projects.map((p) => `/projects/${p.id}`)];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
