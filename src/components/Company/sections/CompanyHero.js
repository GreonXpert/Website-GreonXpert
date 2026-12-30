'use client';
// Company · 1. Hero — eyebrow, H1, teaser, two CTAs. Right side: brand artwork
// (orbiting rings around the three delivery parts) holding the "Facts" glass
// card the brief asks for (GEO). No stock photography.
import React from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { useReducedMotion } from 'framer-motion';
import { T, Eyebrow, CtaButton, GradientHeadline, Reveal } from '../../Home/common';
import { TiltCard, Magnetic } from './interactive';
import { useContent } from '../../../site/runtime';
import pageCopy from '../../../content/company';

const spin = keyframes`to{transform:translate(-50%,-50%) rotate(360deg)}`;
const spinBack = keyframes`to{transform:translate(-50%,-50%) rotate(-360deg)}`;
const bob = keyframes`0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}`;



function Ring({ size, dur, reverse, dashed, reduce }) {
  return (
    <Box aria-hidden sx={{
      position: 'absolute', top: '50%', left: '50%', width: size, height: size, borderRadius: '50%',
      border: `1.5px ${dashed ? 'dashed' : 'solid'} rgb(var(--gx-accent-rgb) / ${dashed ? 0.35 : 0.22})`,
      transform: 'translate(-50%,-50%)',
      animation: reduce ? 'none' : `${reverse ? spinBack : spin} ${dur}s linear infinite`,
      '&::after': { content: '""', position: 'absolute', top: -5, left: '50%', width: 10, height: 10, ml: '-5px', borderRadius: '50%', background: T.gradient, boxShadow: '0 0 0 5px rgb(var(--gx-accent-rgb) / .18)' },
    }} />
  );
}

function FactsCard({ facts }) {
  const tx = useContent(pageCopy, 'ui.factsCard');
  return (
    <Box component="dl" aria-label={tx.greonXpertFactsAria} sx={{
      position: 'relative', zIndex: 2, m: 0, width: { xs: '100%', sm: 400 }, p: { xs: 2.5, md: 3 },
      borderRadius: '26px', bgcolor: 'rgb(var(--gx-card-rgb) / .82)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)',
      border: `1px solid ${T.line}`, boxShadow: '0 40px 80px -40px rgb(var(--gx-dark-rgb) / .55)',
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <tx.verifiedIcon sx={{ color: T.accent, fontSize: 22 }} />
        <Typography sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: T.accentDark }}>{tx.facts}</Typography>
      </Box>
      {facts.map((f, i) => (
        <Box key={f.label} sx={{ display: 'grid', gridTemplateColumns: '112px 1fr', gap: 1.5, py: 1.25, borderTop: i ? `1px solid ${T.lineSolid}` : 'none' }}>
          <Typography component="dt" sx={{ fontFamily: T.text, fontSize: 12.5, color: T.muted, pt: '1px' }}>{f.label}</Typography>
          <Typography component="dd" sx={{ m: 0, fontFamily: T.head, fontWeight: 600, fontSize: 14, lineHeight: 1.45, color: T.ink }}>{f.value}</Typography>
        </Box>
      ))}
    </Box>
  );
}

export default function CompanyHero({ hero, facts = [] }) {
  const ORBIT_CHIPS = useContent(pageCopy, 'ui.orbitChips');
  const reduce = useReducedMotion();
  // soft light that follows the cursor across the hero
  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--hx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--hy', `${e.clientY - r.top}px`);
  };
  return (
    <Box component="section" id="hero" aria-labelledby="hero-title" onPointerMove={onMove} sx={{
      '&::before': { content: '""', position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(520px circle at var(--hx,70%) var(--hy,40%), rgb(var(--gx-accent-rgb) / .16), transparent 60%)', transition: 'background .1s' },
      position: 'relative', overflow: 'hidden',
      pt: { xs: 14, md: 18 }, pb: { xs: 8, md: 12 },
      background: 'radial-gradient(1000px 560px at 85% 25%, rgb(var(--gx-accent-rgb) / 0.18), transparent 60%), radial-gradient(760px 480px at 0% 100%, rgb(var(--gx-teal-rgb) / 0.12), transparent 60%), linear-gradient(180deg, var(--gx-heroEnd) 0%, var(--gx-card) 100%)',
    }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.6, backgroundImage: 'radial-gradient(rgb(var(--gx-accent-rgb) / .18) 1px, transparent 1px)', backgroundSize: '24px 24px', maskImage: 'radial-gradient(55% 60% at 75% 45%, #000, transparent)', WebkitMaskImage: 'radial-gradient(55% 60% at 75% 45%, #000, transparent)' }} />
      <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 1280, mx: 'auto', px: { xs: 2.5, sm: 3, md: 5 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' }, gap: { xs: 6, md: 4 }, alignItems: 'center' }}>
        <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
          <Reveal><Eyebrow>{hero.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.08}>
            <GradientHeadline as="h1" id="hero-title" text={hero.headline}
              sx={{ mb: 2.75, maxWidth: 660, mx: { xs: 'auto', md: 0 }, fontSize: { xs: 34, sm: 44, md: 50, lg: 58 } }} />
          </Reveal>
          <Reveal delay={0.16}>
            <Typography sx={{ fontFamily: T.text, fontSize: { xs: 16.5, md: 19 }, lineHeight: 1.7, color: T.body, maxWidth: 560, mx: { xs: 'auto', md: 0 }, mb: 4.5 }}>
              {hero.teaser}
            </Typography>
          </Reveal>
          <Reveal delay={0.24}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, justifyContent: { xs: 'center', md: 'flex-start' }, alignItems: 'center' }}>
              <Magnetic sx={{ width: { xs: '100%', sm: 'auto' } }}><CtaButton href={hero.primaryCta?.href} sx={{ width: { xs: '100%', sm: 'auto' } }}>{hero.primaryCta?.label}</CtaButton></Magnetic>
              <Magnetic sx={{ width: { xs: '100%', sm: 'auto' } }}><CtaButton href={hero.secondaryCta?.href} variant="secondary" sx={{ width: { xs: '100%', sm: 'auto' } }}>{hero.secondaryCta?.label} →</CtaButton></Magnetic>
            </Box>
          </Reveal>
        </Box>

        <Reveal delay={0.2}>
          <Box sx={{ position: 'relative', minHeight: { xs: 460, sm: 520, md: 560 }, display: 'grid', placeItems: 'center' }}>
            <Box aria-hidden sx={{ position: 'absolute', top: '50%', left: '50%', width: '70%', aspectRatio: '1', transform: 'translate(-50%,-50%)', borderRadius: '50%', background: 'radial-gradient(circle, rgb(var(--gx-accent-rgb) / .28), transparent 65%)', filter: 'blur(24px)' }} />
            <Ring size={{ xs: 300, sm: 400, md: 470 }} dur={60} reduce={reduce} />
            <Ring size={{ xs: 380, sm: 500, md: 560 }} dur={90} reverse dashed reduce={reduce} />
            {ORBIT_CHIPS.map((c, i) => (
              <Box key={c.label} aria-hidden sx={{
                position: 'absolute', top: c.top, left: c.left, zIndex: 3, display: { xs: 'none', sm: 'inline-flex' }, alignItems: 'center', gap: 1,
                px: 1.75, py: 0.9, borderRadius: '999px', bgcolor: 'var(--gx-card)', border: `1px solid ${T.line}`, boxShadow: '0 16px 30px -18px rgb(var(--gx-dark-rgb) / .5)',
                fontFamily: T.head, fontWeight: 600, fontSize: 13.5, color: T.ink,
                animation: reduce ? 'none' : `${bob} ${5 + i}s ease-in-out ${i * 0.6}s infinite`,
                '&::before': { content: '""', width: 8, height: 8, borderRadius: '50%', background: T.gradient },
              }}>{c.label}</Box>
            ))}
            <TiltCard max={10} radius="26px" sx={{ height: 'auto', zIndex: 2, width: { xs: '100%', sm: 'auto' } }}><FactsCard facts={facts} /></TiltCard>
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}
