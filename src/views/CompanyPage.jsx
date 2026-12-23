'use client';
// src/views/CompanyPage.jsx
//
// Company page per content brief "02 · Company page" (reviewed): who GreOn
// Xpert is, how it delivers, who is behind it and where it works. Copy comes
// from data/companyDefaults; team, advisors and journey from the admin.
import React from 'react';
import { Box } from '@mui/material';
import CompanyHero from '../components/Company/sections/CompanyHero';
import { MissionSection, DeliverySection } from '../components/Company/sections/MissionDelivery';
import { ApproachSection, ValuesStrip } from '../components/Company/sections/ApproachValues';
import JourneySection from '../components/Company/sections/JourneySection';
import { TeamSection, AdvisorsSection } from '../components/Company/sections/PeopleSection';
import FootprintSection from '../components/Company/sections/FootprintSection';
import { FilmSection, CorporateSection, ClosingBand } from '../components/Company/sections/ClosingSection';

// The scroll progress bar and section navigator are site-wide (PageScrollUI
// in the root layout); they pick up this page's sections by id.
export default function CompanyPage({ content, team = [], advisors = [], journey = [] }) {
  const c = content;
  return (
    <Box component="main" sx={{ bgcolor: '#FFFFFF' }}>
      <CompanyHero hero={c.hero} facts={c.facts} />
      <MissionSection mission={c.mission} />
      <DeliverySection delivery={c.delivery} />
      <ApproachSection approach={c.approach} />
      <ValuesStrip values={c.values} />
      <JourneySection journey={c.journey} milestones={journey} />
      <TeamSection team={c.team} members={team} />
      <AdvisorsSection advisors={c.advisors} members={advisors} />
      <FootprintSection footprint={c.footprint} />
      <FilmSection film={c.film} />
      <CorporateSection corporate={c.corporate} aeo={c.aeo} careers={c.careers} />
      <ClosingBand closing={c.closing} />
    </Box>
  );
}
