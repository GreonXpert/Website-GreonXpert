'use client';
// src/views/CompanyPage.jsx
//
// Company page per content brief "02 · Company page" (reviewed): who GreOn
// Xpert is, how it delivers, who is behind it and where it works. Copy comes
// from content/company; team, advisors and journey from the admin.
import React from 'react';
import { Box } from '@mui/material';
import company from '../content/company';
import { useContent } from '../site/runtime';
import { Sec } from '../site/SiteProvider';
import CompanyHero from '../components/Company/sections/CompanyHero';
import { MissionSection, DeliverySection } from '../components/Company/sections/MissionDelivery';
import { ApproachSection, ValuesStrip } from '../components/Company/sections/ApproachValues';
import JourneySection from '../components/Company/sections/JourneySection';
import { TeamSection, AdvisorsSection } from '../components/Company/sections/PeopleSection';
import FootprintSection from '../components/Company/sections/FootprintSection';
import { FilmSection, CorporateSection, ClosingBand } from '../components/Company/sections/ClosingSection';

// The scroll progress bar and section navigator are site-wide (PageScrollUI
// in the root layout); they pick up this page's sections by id.
export default function CompanyPage({ team = [], advisors = [], journey = [] }) {
  const c = useContent(company);
  return (
    <Box component="main" sx={{ bgcolor: 'var(--gx-page)' }}>
      <Sec id="company.hero"><CompanyHero hero={c.hero} facts={c.facts} /></Sec>
      <Sec id="company.mission"><MissionSection mission={c.mission} /></Sec>
      <Sec id="company.delivery"><DeliverySection delivery={c.delivery} /></Sec>
      <Sec id="company.approach"><ApproachSection approach={c.approach} /></Sec>
      <Sec id="company.values"><ValuesStrip values={c.values} /></Sec>
      <Sec id="company.journey"><JourneySection journey={c.journey} milestones={journey} /></Sec>
      <Sec id="company.team"><TeamSection team={c.team} members={team} /></Sec>
      <Sec id="company.advisors"><AdvisorsSection advisors={c.advisors} members={advisors} /></Sec>
      <Sec id="company.footprint"><FootprintSection footprint={c.footprint} /></Sec>
      <Sec id="company.film"><FilmSection film={c.film} /></Sec>
      <Sec id="company.corporate"><CorporateSection corporate={c.corporate} aeo={c.aeo} careers={c.careers} /></Sec>
      <Sec id="company.closing"><ClosingBand closing={c.closing} /></Sec>
    </Box>
  );
}
