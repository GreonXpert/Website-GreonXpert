// FAQ — premium page; the questions are also published as FAQPage
// structured data so search engines can show them.
import FaqPage from '../../components/Faq/FaqPage';
import page from '../../content/faq';
import { contentFor, loadSite, seoMeta } from '../../site/server';
import { SITE_URL } from '../../lib/site';

export const revalidate = 60;

export async function generateMetadata() {
  const content = contentFor(await loadSite(), page);
  return seoMeta(content.seo, '/faq', SITE_URL);
}

const jsonLd = (groups) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: groups.flatMap((c) => c.items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } }))),
}).replace(/</g, '\\u003c');

export default async function Page() {
  const ld = jsonLd(contentFor(await loadSite(), page).groups);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <FaqPage />
    </>
  );
}
