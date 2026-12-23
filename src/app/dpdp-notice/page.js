import LegalPage from '../../components/Legal/LegalPage';
import { DPDP } from '../../data/legalContent';

export const metadata = { title: 'DPDP Act notice', description: 'What personal data the GreOn Xpert website collects, why, and how to use your rights under India’s DPDP Act, 2023.', alternates: { canonical: '/dpdp-notice' } };

export default function Page() {
  return <LegalPage doc={DPDP} />;
}
