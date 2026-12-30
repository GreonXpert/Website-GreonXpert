// /solutions/:key — one detail page per published Solution record.
import { notFound } from 'next/navigation';
import SolutionDetail from '../../../components/Solutions/SolutionDetail';
import { loadSolutions } from '../../../services/solutionsService';
import { withItems } from '../../../site/items';
import { loadSite, seoMeta } from '../../../site/server';
import { SITE_URL } from '../../../lib/site';

export const revalidate = 60;

async function getData() {
  const [{ solutions }, site] = await Promise.all([loadSolutions({ next: { revalidate: 60 } }), loadSite()]);
  return { solutions: withItems(site, 'solution', solutions) };
}

function relatedFor(s, all) {
  const byKey = Object.fromEntries(all.map((x) => [x.key, x]));
  const keys = s.kind === 'Service' && !(s.related || []).length
    ? [s.product, ...all.filter((x) => x.kind === 'Service' && x.product === s.product && x.key !== s.key).map((x) => x.key)]
    : s.related || [];
  return [...new Set(keys)].map((k) => byKey[k]).filter(Boolean).slice(0, 3);
}

export async function generateMetadata({ params }) {
  const { solutions } = await getData();
  const { slug } = await params;
  const s = solutions.find((x) => x.key === slug);
  if (!s) return { title: 'Solution not found' };
  return seoMeta(s.seo, `/solutions/${s.key}`, SITE_URL);
}

// SoftwareApplication for products, Service for services (brief §8); FAQPage when FAQs show.
function jsonLd(s) {
  const url = `${SITE_URL}/solutions/${s.key}`;
  const graph = [s.kind === 'Service'
    ? { '@type': 'Service', name: s.name, description: s.seo.description, url, provider: { '@type': 'Organization', name: 'GreOn Xpert', url: SITE_URL } }
    : { '@type': 'SoftwareApplication', name: s.name, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: s.seo.description, url, publisher: { '@type': 'Organization', name: 'GreOn Xpert', url: SITE_URL } }];
  if ((s.faqs || []).length) graph.push({ '@type': 'FAQPage', mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export default async function Page({ params }) {
  const { solutions } = await getData();
  const { slug } = await params;
  const s = solutions.find((x) => x.key === slug);
  if (!s) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(s) }} />
      <SolutionDetail s={s} related={relatedFor(s, solutions)} />
    </>
  );
}
