// Contact — premium page with the enquiry form (posts to /api/contact-forms).
import ContactPage from '../../components/ContactUs/ContactPage';
import { SITE_URL } from '../../lib/site';

export const metadata = {
  title: 'Contact us',
  description: 'Talk to the GreOn Xpert team about carbon management, ESG reporting or your next climate project.',
  alternates: { canonical: '/contact-us' },
  openGraph: { title: 'Contact us | GreOn Xpert', url: `${SITE_URL}/contact-us` },
};

const ld = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: `${SITE_URL}/contact-us`,
  mainEntity: {
    '@type': 'Organization',
    name: 'Greon Xpert Pvt Ltd',
    email: 'info@greonxpert.com',
    telephone: '+91 98460 70403',
    address: { '@type': 'PostalAddress', streetAddress: 'Door No. 230/A6, Pallath Heights, Fact Road, Kalamassery', addressLocality: 'Ernakulam', addressRegion: 'Kerala', postalCode: '683104', addressCountry: 'IN' },
  },
}).replace(/</g, '\\u003c');

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <ContactPage />
    </>
  );
}
