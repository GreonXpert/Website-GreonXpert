import LegalPage from '../../components/Legal/LegalPage';
import { COOKIES } from '../../data/legalContent';

export const metadata = { title: 'Cookie policy', description: 'What the GreOn Xpert website stores in your browser, which outside services are involved, and how to control it.', alternates: { canonical: '/cookie-policy' } };

export default function Page() {
  return <LegalPage doc={COOKIES} />;
}
