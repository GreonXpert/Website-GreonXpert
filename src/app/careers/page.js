// Careers — active openings rendered on the server (revalidates every 60s),
// with JobPosting structured data for each role.
import CareersPage from '../../components/Careers/CareersPage';
import { loadJobs } from '../../services/careersService';
import { SITE_URL } from '../../lib/site';

export const revalidate = 60;

export const metadata = {
  title: 'Careers',
  description: 'Join GreOn Xpert and help companies measure, report and reduce carbon. See open roles and apply online.',
  alternates: { canonical: '/careers' },
  openGraph: { title: 'Careers | GreOn Xpert', url: `${SITE_URL}/careers` },
};

const strip = (h = '') => String(h).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

export default async function Page() {
  const { ok, jobs } = await loadJobs({ next: { revalidate: 60 } });
  const ld = jobs.map((j) => ({
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: j.jobRole,
    description: strip(j.jobDescription || j.shortDescription) || j.jobRole,
    datePosted: j.publishedAt || undefined,
    validThrough: j.expiresAt || undefined,
    employmentType: { 'Full-time': 'FULL_TIME', 'Part-time': 'PART_TIME', Contract: 'CONTRACTOR', Internship: 'INTERN' }[j.jobType] || undefined,
    jobLocationType: j.jobType === 'Remote' ? 'TELECOMMUTE' : undefined,
    hiringOrganization: { '@type': 'Organization', name: 'GreOn Xpert', sameAs: SITE_URL },
    jobLocation: j.location ? { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: j.location, addressCountry: 'IN' } } : undefined,
    url: `${SITE_URL}/careers?role=${j._id}`,
  }));
  return (
    <>
      {ld.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />}
      <CareersPage jobs={jobs} ok={ok} />
    </>
  );
}
