// Company route — server-rendered; team, advisors and journey refresh every 60 s.
import CompanyPage from '../../views/CompanyPage';
import { companyDefaults } from '../../data/companyDefaults';
import { loadCompanyData } from '../../services/companyService';
import { SITE_URL } from '../../lib/site';

export const revalidate = 60;

const content = companyDefaults();

export const metadata = {
  title: { absolute: content.seo.metaTitle },
  description: content.seo.metaDescription,
  alternates: { canonical: '/company' },
  openGraph: { title: content.seo.metaTitle, description: content.seo.metaDescription, url: `${SITE_URL}/company` },
  twitter: { title: content.seo.metaTitle, description: content.seo.metaDescription },
};

// AboutPage + Organization (brief §5). Person entries are added only for
// approved leaders, so none are emitted here yet.
function jsonLd() {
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
  const data = await loadCompanyData({ next: { revalidate: 60 } });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />
      <CompanyPage content={content} team={data.team} advisors={data.advisors} journey={data.journey} />
    </>
  );
}
