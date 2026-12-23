// Solutions hub — server-rendered from the published Solution records
// (refreshed every 60 s) plus the brief content in data/solutionsContent.
import SolutionsHub from '../../components/Solutions/SolutionsHub';
import { loadSolutions } from '../../services/solutionsService';
import { hub } from '../../data/solutionsContent';
import { SITE_URL } from '../../lib/site';

export const revalidate = 60;

export const metadata = {
  title: { absolute: hub.seo.metaTitle },
  description: hub.seo.metaDescription,
  alternates: { canonical: '/solutions' },
  openGraph: { title: hub.seo.metaTitle, description: hub.seo.metaDescription, url: `${SITE_URL}/solutions` },
};

// ItemList of every detail page (brief §8)
function jsonLd(solutions) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'GreOn Xpert solutions',
    itemListElement: solutions.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${SITE_URL}/solutions/${s.key}` })),
  }).replace(/</g, '\\u003c');
}

export default async function Page() {
  const { ok, solutions } = await loadSolutions({ next: { revalidate: 60 } });
  return (
    <>
      {solutions.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(solutions) }} />}
      <SolutionsHub solutions={solutions} ok={ok} />
    </>
  );
}
