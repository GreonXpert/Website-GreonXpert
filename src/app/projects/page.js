// Projects — server-rendered from the approved project records (refreshed every 60 s).
import ProjectsPage from '../../components/Projects/ProjectsPage';
import { loadProjects } from '../../services/projectsService';
import { SITE_URL } from '../../lib/site';

export const revalidate = 60;

export const metadata = {
  title: 'Projects',
  description: 'Selected engagements across carbon inventories, reduction programmes and climate project development.',
  alternates: { canonical: '/projects' },
  openGraph: { title: 'Projects | GreOn Xpert', url: `${SITE_URL}/projects` },
};

function jsonLd(projects) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'GreOn Xpert projects',
    itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: `${SITE_URL}/projects/${p.id}` })),
  }).replace(/</g, '\\u003c');
}

export default async function Page() {
  const { ok, projects } = await loadProjects({ next: { revalidate: 60 } });
  return (
    <>
      {projects.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(projects) }} />}
      <ProjectsPage projects={projects} ok={ok} />
    </>
  );
}
