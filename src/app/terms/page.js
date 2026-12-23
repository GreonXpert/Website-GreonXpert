import LegalPage from '../../components/Legal/LegalPage';
import { TERMS } from '../../data/legalContent';

export const metadata = { title: 'Terms of service', description: 'Terms of service for the GreOn Xpert website.', alternates: { canonical: '/terms' } };

export default function Page() {
  return <LegalPage doc={TERMS} />;
}
