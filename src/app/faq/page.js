// FAQ — premium page; the questions are also published as FAQPage
// structured data so search engines can show them.
import FaqPage from '../../components/Faq/FaqPage';
import { FAQ } from '../../data/faqContent';
import { SITE_URL } from '../../lib/site';

export const metadata = {
  title: 'FAQ',
  description: 'Answers about GreOn Xpert: our company, products, technology and standards, implementation, pricing approach and support.',
  alternates: { canonical: '/faq' },
  openGraph: { title: 'FAQ | GreOn Xpert', url: `${SITE_URL}/faq` },
};

const ld = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.flatMap((c) => c.items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } }))),
}).replace(/</g, '\\u003c');

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <FaqPage />
    </>
  );
}
