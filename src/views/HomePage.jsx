'use client';
// src/views/HomePage.jsx
//
// Home page per content brief "01 · Home page": twelve hook-plus-link sections
// whose copy, order and visibility are managed in the admin (Website → Home
// page). Rendered on the server from `initial`, then kept live in the browser.
import React, { useMemo } from 'react';
import { Box } from '@mui/material';
import { Sec } from '../site/SiteProvider';
import { homeSolution } from '../site/items';
import { sitePages, useSiteVersion } from '../site/runtime';
import { useHomeData } from '../services/useHomeData';
import HeroSection from '../components/Home/sections/HeroSection';
import RecognitionStrip from '../components/Home/sections/RecognitionStrip';
import ProblemSection from '../components/Home/sections/ProblemSection';
import EcosystemSection from '../components/Home/sections/EcosystemSection';
import ShowcaseSection from '../components/Home/sections/ShowcaseSection';
import ConnectSection from '../components/Home/sections/ConnectSection';
import AdvisorySection from '../components/Home/sections/AdvisorySection';
import FinderSection from '../components/Home/sections/FinderSection';
import SelectedWorkSection from '../components/Home/sections/SelectedWorkSection';
import StandardsSection from '../components/Home/sections/StandardsSection';
import InsightsSection from '../components/Home/sections/InsightsSection';
import WhySection from '../components/Home/sections/WhySection';

import TestimonialsSection from '../components/Home/sections/TestimonialsSection';

export default function HomePage({ initial }) {
  const { home, solutions: records, projects, pbs, stories, testimonials, recognitions, partnerships, features, productIcons } = useHomeData(initial);

  const version = useSiteVersion();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const solutions = useMemo(() => records.map((s) => homeSolution(sitePages(), s)), [records, version]);

  const RENDER = {
    hero: () => <HeroSection hero={home.hero} proofStats={home.proofStats} projects={projects} />,
    recognition: () => <RecognitionStrip recognition={home.recognition} recognitions={recognitions} partnerships={partnerships} productIcons={productIcons} solutions={solutions} />,
    problem: () => <ProblemSection problem={home.problem} />,
    ecosystem: () => <EcosystemSection ecosystem={home.ecosystem} solutions={solutions} />,
    showcase: () => <ShowcaseSection showcase={home.showcase} features={features} />,
    connect: () => <ConnectSection connect={home.connect} />,
    advisory: () => <AdvisorySection advisory={home.advisory} solutions={solutions} />,
    finder: () => <FinderSection finder={home.finder} solutions={solutions} />,
    work: () => <SelectedWorkSection work={home.work} projects={projects} />,
    standards: () => <StandardsSection standards={home.standards} pbs={pbs} />,
    insights: () => <InsightsSection insights={home.insights} stories={stories} />,
    // brief: hide until enough consented quotes exist
    testimonials: () => (testimonials.length >= (home.testimonials?.minCount ?? 3)
      ? <TestimonialsSection heading={home.testimonials?.headline} items={testimonials} />
      : null),
    why: () => <WhySection why={home.why} closing={home.closing} />,
  };

  const sections = [...(home.sections || [])]
    .filter((s) => s.visible && RENDER[s.id])
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <Box component="main" sx={{ bgcolor: 'var(--gx-page)' }}>
      {sections.map((s) => <Sec key={s.id} id={`home.${s.id}`}>{RENDER[s.id]()}</Sec>)}
    </Box>
  );
}
