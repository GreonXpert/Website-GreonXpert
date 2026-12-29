// Company route — server-rendered; team, advisors and journey refresh every 60 s.
import CompanyPage from '../../views/CompanyPage';
import page from '../../content/company';
import { contentFor, loadSite, seoMeta } from '../../site/server';
import { loadCompanyData } from '../../services/companyService';
import { SITE_URL } from '../../lib/site';

export const revalidate = 60;

const seoOf = ({ seo }) => ({ title: seo.metaTitle, description: seo.metaDescription, image: seo.image });

export async function generateMetadata() {
  return seoMeta(seoOf(contentFor(await loadSite(), page)), '/company', SITE_URL);
}

// AboutPage + Organization (brief §5). Person entries are added only for
// approved leaders, so none are emitted here yet.
function jsonLd(content) {
  const c = content.corporate;
  const graph = [
    {
      '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'GreOn Xpert', legalName: c.legalName, url: SITE_URL,
      logo: `${SITE_URL}/logo512.png`, foundingDate: '2025-03-04', description: content.seo.metaDescription,
      address: { '@type': 'PostalAddress', streetAddress: 'Pallath Heights, FACT Road, Kalamassery', addressLocality: 'Kochi', addressRegion: 'Kerala', postalCode: '683104', addressCountry: 'IN' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: c.email },
      sameAs: ['https://www.linkedin.com/company/greonxpert'],
    },
    { '@type': 'AboutPage', '@id': `${SITE_URL}/company#page`, url: `${SITE_URL}/company`, name: content.seo.metaTitle, description: content.seo.metaDescription, about: { '@id': `${SITE_URL}/#org` } },
  ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export default async function Page() {
  const [data, site] = await Promise.all([loadCompanyData({ next: { revalidate: 60 } }), loadSite()]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(contentFor(site, page)) }} />
      <CompanyPage team={data.team} advisors={data.advisors} journey={data.journey} />
    </>
  );
}
