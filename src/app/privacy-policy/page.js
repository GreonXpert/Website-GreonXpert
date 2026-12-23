import LegalPage from '../../components/Legal/LegalPage';
import { PRIVACY } from '../../data/legalContent';

export const metadata = { title: 'Privacy policy', description: 'How GreOn Xpert collects, uses and protects personal data.', alternates: { canonical: '/privacy-policy' } };

export default function Page() {
  return <LegalPage doc={PRIVACY} />;
}
