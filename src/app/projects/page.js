// Projects — server-rendered from the approved project records (refreshed every 60 s).
import ProjectsPage from '../../components/Projects/ProjectsPage';
import { loadProjects } from '../../services/projectsService';
import page from '../../content/projects';
import { withItems } from '../../site/items';
import { contentFor, loadSite, seoMeta } from '../../site/server';
import { SITE_URL } from '../../lib/site';

export const revalidate = 60;

export async function generateMetadata() {
  const content = contentFor(await loadSite(), page);
  return seoMeta(content.seo, '/projects', SITE_URL);
}

function jsonLd(projects) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'GreOn Xpert projects',
    itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: `${SITE_URL}/projects/${p.id}` })),
  }).replace(/</g, '\\u003c');
}

export default async function Page() {
  const [{ ok, projects: records }, site] = await Promise.all([loadProjects({ next: { revalidate: 60 } }), loadSite()]);
  const projects = withItems(site, 'project', records);
  return (
    <>
      {projects.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(projects) }} />}
      <ProjectsPage projects={projects} ok={ok} />
    </>
  );
}
