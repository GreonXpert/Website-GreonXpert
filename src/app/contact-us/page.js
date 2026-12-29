// Contact — premium page with the enquiry form (posts to /api/contact-forms).
import ContactPage from '../../components/ContactUs/ContactPage';
import page from '../../content/contact';
import site from '../../content/site';
import { contactOf } from '../../site/merge';
import { contentFor, loadSite, seoMeta } from '../../site/server';
import { SITE_URL } from '../../lib/site';

export const revalidate = 60;

export async function generateMetadata() {
  const content = contentFor(await loadSite(), page);
  return seoMeta(content.seo, '/contact-us', SITE_URL);
}

// the address split into parts for search engines; an address changed in the admin is sent as written
const PARTS = { '@type': 'PostalAddress', streetAddress: 'Door No. 230/A6, Pallath Heights, Fact Road, Kalamassery', addressLocality: 'Ernakulam', addressRegion: 'Kerala', postalCode: '683104', addressCountry: 'IN' };

const jsonLd = (c) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: `${SITE_URL}/contact-us`,
  mainEntity: {
    '@type': 'Organization',
    name: c.company,
    email: c.email,
    telephone: c.phone,
    address: c.address === site.data.contact.address ? PARTS : { '@type': 'PostalAddress', streetAddress: c.address, addressCountry: 'IN' },
  },
}).replace(/</g, '\\u003c');

export default async function Page() {
  const ld = jsonLd(contactOf((await loadSite()).pages));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <ContactPage />
    </>
  );
}
