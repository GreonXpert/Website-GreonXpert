// Home route — server-rendered from the admin-managed content, refreshed every 60 s.
import HomePage from '../views/HomePage';
import { loadHomeData } from '../services/homeService';
import { SITE_URL } from '../lib/site';

export const revalidate = 60;

const getData = () => loadHomeData({ next: { revalidate: 60 } });

export async function generateMetadata() {
  const { home } = await getData();
  return {
    title: { absolute: home.seo.metaTitle },
    description: home.seo.metaDescription,
    alternates: { canonical: '/' },
    openGraph: { title: home.seo.metaTitle, description: home.seo.metaDescription, url: SITE_URL },
    twitter: { title: home.seo.metaTitle, description: home.seo.metaDescription },
  };
}

function jsonLd(home, solutions) {
  const apps = solutions.filter((s) => s.kind === 'Software' && s.homeFeatured);
  const graph = [
    { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'GreOn Xpert', url: SITE_URL, logo: `${SITE_URL}/logo512.png`, description: home.seo.metaDescription, sameAs: ['https://www.linkedin.com/company/greonxpert'] },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: 'GreOn Xpert', publisher: { '@id': `${SITE_URL}/#org` } },
    ...apps.map((s) => ({
      '@type': 'SoftwareApplication', name: (Array.isArray(s.title) && s.title.join(' ')) || s.tag, applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web', description: s.hook || s.short, url: `${SITE_URL}/solutions/${s.key}`, publisher: { '@id': `${SITE_URL}/#org` },
    })),
  ];
  const film = home.hero.film || {};
  if (film.visible && film.url) graph.push({ '@type': 'VideoObject', name: 'GreOn Xpert film', description: home.hero.teaser, contentUrl: film.url, thumbnailUrl: `${SITE_URL}/logo512.png`, uploadDate: home.updatedAt || undefined });
  // escape "<" so stored text can never close the script tag
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export default async function Page() {
  const data = await getData();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data.home, data.solutions) }} />
      <HomePage initial={data} />
    </>
  );
}
