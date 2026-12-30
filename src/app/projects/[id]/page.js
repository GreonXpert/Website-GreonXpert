// Project detail — server-rendered from the approved project list (revalidates
// every 60s), so the page also knows its neighbours for prev/next.
import { notFound } from 'next/navigation';
import ProjectDetailPage from '../../../components/Projects/ProjectDetailPage';
import { loadProjects } from '../../../services/projectsService';
import { withItems } from '../../../site/items';
import { loadSite, seoMeta } from '../../../site/server';
import { SITE_URL } from '../../../lib/site';

export const revalidate = 60;

async function find(id) {
  const [{ ok, projects: records }, site] = await Promise.all([loadProjects({ next: { revalidate: 60 } }), loadSite()]);
  const projects = withItems(site, 'project', records);
  const i = projects.findIndex((p) => String(p.id) === String(id));
  return { ok, projects, i };
}

export async function generateMetadata({ params }) {
  const { projects, i } = await find((await params).id);
  const p = projects[i];
  if (!p) return { title: 'Project', alternates: { canonical: '/projects' } };
  const description = p.seo?.description || [p.category, p.role, p.standard, p.location].filter(Boolean).join(' · ');
  return seoMeta({ title: p.seo?.title || `${p.title} · GreOn Xpert`, description, image: p.seo?.image }, `/projects/${p.id}`, SITE_URL);
}

export default async function Page({ params }) {
  const { ok, projects, i } = await find((await params).id);
  if (i === -1) {
    // API down at build/render time: show nothing rather than a false 404
    if (!ok) return <main style={{ minHeight: '60vh' }} />;
    notFound();
  }
  const p = projects[i];
  const total = projects.length;
  const prev = total > 1 ? projects[(i - 1 + total) % total] : null;
  const next = total > 1 ? projects[(i + 1) % total] : null;
  const others = projects.map((o, k) => ({ ...o, n: k + 1 })).filter((o) => o.id !== p.id).slice(0, 3);
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.title, about: p.category, locationCreated: p.location || undefined, url: `${SITE_URL}/projects/${p.id}`, creator: { '@type': 'Organization', name: 'GreOn Xpert' } }).replace(/</g, '\\u003c');
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <ProjectDetailPage project={p} n={i + 1} total={total} prev={prev} next={next} others={others} />
    </>
  );
}
