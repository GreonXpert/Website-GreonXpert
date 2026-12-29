import LegalPage from '../../components/Legal/LegalPage';
import page from '../../content/legal';
import { contentFor, loadSite, seoMeta } from '../../site/server';
import { SITE_URL } from '../../lib/site';

export const revalidate = 60;

export async function generateMetadata() {
  const content = contentFor(await loadSite(), page);
  return seoMeta(content.docs.privacy.seo, '/privacy-policy', SITE_URL);
}

export default function Page() {
  return <LegalPage name="privacy" />;
}
