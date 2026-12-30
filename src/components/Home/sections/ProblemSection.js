'use client';
// 3. The problem — scattered sources → (3D convergence) → governed outputs,
// evidence line under the scattered half, AEO answer block.
import React from 'react';
import { Box, Typography } from '@mui/material';
import { T, Section, SectionHeader, ArrowLink, Reveal, cardSx } from '../common';
import { GovernanceFlow } from './diagrams';
import { useContent } from '../../../site/runtime';
import pageCopy from '../../../content/home';

const YEAR_MS = 365 * 24 * 3600 * 1000;
const SOURCE_COLORS = ['var(--gx-amber)', 'var(--gx-blue)', 'var(--gx-violet)', 'var(--gx-pink)', 'var(--gx-slate)'];

// Hide the external figure when it has not been reviewed within 12 months (brief comment).
export const evidenceIsFresh = (ev) =>
  !!(ev && ev.visible && ev.value && ev.reviewedAt && Date.now() - new Date(ev.reviewedAt).getTime() < YEAR_MS);

export default function ProblemSection({ problem }) {
  const tx = useContent(pageCopy, 'ui.problemSection');
  const ev = problem.evidence || {};
  const showEvidence = evidenceIsFresh(ev);
  return (
    <Section id="problem" tone="surface" orbs>
      <SectionHeader id="problem" eyebrow={problem.eyebrow} headline={problem.headline} teaser={problem.teaser} />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.1fr 1fr' }, gap: { xs: 3, md: 3 }, alignItems: 'center' }}>
        {/* scattered sources */}
        <Reveal>
          <Box sx={{ ...cardSx, '&:hover': {} }}>
            <Typography sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: T.muted, mb: 2 }}>{tx.scatteredAcrossTeams}</Typography>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.1 }}>
              {problem.sources.map((s, i) => (
                <Box component="li" key={s} sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 1.75, py: 1.1, borderRadius: '12px', bgcolor: 'rgb(var(--gx-card-rgb) / 0.8)', border: `1px dashed ${T.lineSolid}`, fontFamily: T.text, fontSize: 14.5, color: T.body, transform: `rotate(${[-1.2, 0.8, -0.5, 1, -0.8][i % 5]}deg)` }}>
                  <Box aria-hidden sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: SOURCE_COLORS[i % SOURCE_COLORS.length], flexShrink: 0 }} />
                  {s}
                </Box>
              ))}
            </Box>
          </Box>
          {showEvidence && (
            <Box sx={{ mt: 2.5, display: 'flex', gap: 1.75, alignItems: 'flex-start' }}>
              <Typography sx={{ fontFamily: T.head, fontWeight: 800, fontSize: 36, lineHeight: 1, background: 'linear-gradient(135deg,var(--gx-amber),var(--gx-dangerDot))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{ev.value}</Typography>
              <Box>
                <Typography sx={{ fontFamily: T.text, fontSize: 14.5, color: T.body, lineHeight: 1.55 }}>{ev.text}</Typography>
                {ev.sourceLabel && (
                  <Typography sx={{ fontFamily: T.text, fontSize: 12.5, color: T.muted, mt: 0.5 }}>
                    {tx.source}{' '}
                    {ev.sourceUrl ? <Box component="a" href={ev.sourceUrl} target="_blank" rel="noopener noreferrer" sx={{ color: 'inherit' }}>{ev.sourceLabel}</Box> : ev.sourceLabel}
                  </Typography>
                )}
              </Box>
            </Box>
          )}
        </Reveal>

        {/* governance flow: sources → gate → outputs */}
        <GovernanceFlow sources={problem.sources} outputs={problem.outputs} />

        {/* governed outputs */}
        <Reveal delay={0.1}>
          <Box sx={{ ...cardSx, '&:hover': {}, borderColor: 'rgb(var(--gx-accent-rgb) / 0.35)' }}>
            <Typography sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: T.accentDark, mb: 2 }}>{tx.governedOutputs}</Typography>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.5 }}>
              {problem.outputs.map((o) => (
                <Box component="li" key={o} sx={{ display: 'flex', alignItems: 'center', gap: 1.25, fontFamily: T.text, fontSize: 16, fontWeight: 600, color: T.ink }}>
                  <tx.checkCircleIcon sx={{ color: T.accent, fontSize: 22 }} aria-hidden />{o}
                </Box>
              ))}
            </Box>
          </Box>
        </Reveal>
      </Box>

      {problem.aeo?.question && problem.aeo?.answer && (
        <Reveal sx={{ mt: { xs: 6, md: 8 } }}>
          <Box sx={{ ...cardSx, '&:hover': {}, flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 1.5, md: 4 }, alignItems: { md: 'center' } }}>
            <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 19, md: 22 }, color: T.ink, flex: { md: '0 0 32%' } }}>{problem.aeo.question}</Typography>
            <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.75, color: T.body }}>{problem.aeo.answer}</Typography>
          </Box>
        </Reveal>
      )}

      <Box sx={{ mt: 4 }}><ArrowLink href={problem.link?.href}>{problem.link?.label}</ArrowLink></Box>
    </Section>
  );
}
