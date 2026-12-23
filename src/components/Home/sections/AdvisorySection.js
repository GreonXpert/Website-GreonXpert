'use client';
// 7. Advisory — 3D journey (four platforms), the delivery steps as an animated
// journey bar, and the nine services as linked glass tiles (names only, as the
// brief asks — no descriptions).
import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import NextLink from 'next/link';
import { keyframes } from '@emotion/react';
import { motion, useReducedMotion } from 'framer-motion';
import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded';
import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import TollRoundedIcon from '@mui/icons-material/TollRounded';
import SolarPowerRoundedIcon from '@mui/icons-material/SolarPowerRounded';
import EnergySavingsLeafRoundedIcon from '@mui/icons-material/EnergySavingsLeafRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import SensorsRoundedIcon from '@mui/icons-material/SensorsRounded';
import WorkOutlineRoundedIcon from '@mui/icons-material/WorkOutlineRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import { T, Section, SectionHeader, ArrowLink, Reveal } from '../common';
import { EngagementCycle } from './cycle';

const nameOf = (s) => (Array.isArray(s.title) && s.title.filter(Boolean).join(' ')) || s.tag || s.key;

// icon per service key (falls back to a briefcase for new services)
const ICON_BY_KEY = {
  'carbon-accounting': CalculateRoundedIcon,
  'esg-reporting': AssessmentRoundedIcon,
  decarbonisation: TrendingDownRoundedIcon,
  'carbon-project-development': ForestRoundedIcon,
  'carbon-credits': TollRoundedIcon,
  'green-energy': SolarPowerRoundedIcon,
  'energy-efficiency': EnergySavingsLeafRoundedIcon,
  'product-carbon-lca': Inventory2RoundedIcon,
  'iot-monitoring': SensorsRoundedIcon,
};
const STEP_COLORS = ['#60A5FA', '#A78BFA', '#1AC99F', '#3EE0B5'];

const flowDash = keyframes`to{background-position:120px 0}`;

function JourneyBar({ steps, active, setActive, setHeld }) {
  if (!steps.length) return null;
  const pct = steps.length > 1 ? (active / (steps.length - 1)) * 100 : 100;

  return (
    <Box sx={{ position: 'relative', mt: { xs: 1, md: 2 }, px: { xs: 0.5, sm: 2 } }} onMouseLeave={() => setHeld(false)}>
      {/* rail + fill */}
      <Box aria-hidden sx={{ position: 'absolute', top: 21, left: { xs: 26, sm: 40 }, right: { xs: 26, sm: 40 }, height: 4, borderRadius: 2, bgcolor: 'rgba(26,201,159,.14)', overflow: 'hidden' }}>
        <Box sx={{ height: '100%', width: `${pct}%`, borderRadius: 2, background: `linear-gradient(90deg, ${STEP_COLORS.join(',')})`, transition: 'width .6s cubic-bezier(.22,1,.36,1)' }} />
      </Box>
      <Box component="ol" aria-label="How we deliver" sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
        {steps.map((st, i) => {
          const on = i === active;
          const reached = i <= active;
          const c = STEP_COLORS[i % STEP_COLORS.length];
          return (
            <Box component="li" key={st} tabIndex={0}
              onMouseEnter={() => { setHeld(true); setActive(i); }} onFocus={() => { setHeld(true); setActive(i); }} onBlur={() => setHeld(false)}
              sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, cursor: 'default', outline: 'none', '&:focus-visible .dot': { outline: `2px solid ${T.accent}`, outlineOffset: 3 } }}>
              <Box className="dot" sx={{
                width: 46, height: 46, borderRadius: '50%', display: 'grid', placeItems: 'center',
                bgcolor: reached ? c : '#fff', color: reached ? '#fff' : T.muted,
                border: `2px solid ${reached ? c : T.lineSolid}`,
                fontFamily: T.head, fontWeight: 700, fontSize: 15,
                boxShadow: on ? `0 0 0 8px ${c}26, 0 12px 26px -12px ${c}` : 'none',
                transform: on ? 'scale(1.1)' : 'scale(1)',
                transition: 'all .45s cubic-bezier(.22,1,.36,1)',
              }}>{i + 1}</Box>
              <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 13.5, sm: 15.5 }, color: on ? T.ink : T.body, transition: 'color .3s' }}>{st}</Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

const grid = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const tile = { hidden: { opacity: 0, y: 22, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } };

function ServiceTile({ s, index }) {
  const Icon = ICON_BY_KEY[s.key] || WorkOutlineRoundedIcon;
  return (
    <Box component={motion.li} variants={tile} sx={{ listStyle: 'none' }}>
      <Box component={NextLink} href={`/solutions/${s.key}`}
        sx={{
          position: 'relative', display: 'flex', alignItems: 'center', gap: 1.75, height: '100%', textDecoration: 'none',
          p: { xs: 1.75, md: 2.25 }, borderRadius: '18px', overflow: 'hidden',
          bgcolor: 'rgba(255,255,255,.78)', backdropFilter: 'blur(12px)', border: `1px solid ${T.line}`,
          boxShadow: '0 14px 34px -26px rgba(14,90,74,.55)',
          transition: 'transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s, border-color .35s',
          '&::before': { content: '""', position: 'absolute', inset: 0, background: T.gradient, opacity: 0, transition: 'opacity .35s', zIndex: 0 },
          '@media (hover: hover)': {
            '&:hover': { transform: 'translateY(-5px)', boxShadow: T.shadowHover, borderColor: 'transparent' },
            '&:hover::before': { opacity: 1 },
            '&:hover .ic': { bgcolor: 'rgba(255,255,255,.2)', color: '#fff', transform: 'rotate(-8deg) scale(1.08)' },
            '&:hover .nm, &:hover .ar': { color: '#fff' },
            '&:hover .ar': { transform: 'translate(3px,-3px)' },
          },
          '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 },
        }}>
        <Box className="ic" sx={{ position: 'relative', zIndex: 1, width: 44, height: 44, flexShrink: 0, borderRadius: '13px', display: 'grid', placeItems: 'center', bgcolor: 'rgba(26,201,159,.12)', color: T.accentDark, transition: 'all .35s' }}>
          <Icon sx={{ fontSize: 23 }} />
        </Box>
        <Typography className="nm" sx={{ position: 'relative', zIndex: 1, flex: 1, fontFamily: T.head, fontWeight: 600, fontSize: { xs: 14.5, md: 15.5 }, lineHeight: 1.35, color: T.ink, transition: 'color .35s' }}>
          {nameOf(s)}
        </Typography>
        <ArrowOutwardRoundedIcon className="ar" sx={{ position: 'relative', zIndex: 1, fontSize: 20, color: T.accentDark, transition: 'all .35s' }} />
        <Typography aria-hidden sx={{ position: 'absolute', right: 10, bottom: -14, zIndex: 0, fontFamily: T.head, fontWeight: 800, fontSize: 54, color: 'rgba(26,201,159,.07)', lineHeight: 1 }}>
          {String(index + 1).padStart(2, '0')}
        </Typography>
      </Box>
    </Box>
  );
}

export default function AdvisorySection({ advisory, solutions }) {
  const steps = advisory.steps || [];
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (reduce || held || steps.length < 2) return undefined;
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 3200);
    return () => clearInterval(t);
  }, [reduce, held, steps.length]);
  const services = solutions.filter((s) => s.kind === 'Service').sort((a, b) => (a.order || 0) - (b.order || 0));
  return (
    <Section id="advisory" tone="mint" orbs>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' }, gap: { xs: 1, md: 5 }, alignItems: 'center' }}>
        <Box>
          <SectionHeader id="advisory" eyebrow={advisory.eyebrow} headline={advisory.headline} teaser={advisory.teaser} sx={{ mb: { xs: 3, md: 4 } }} />
          <Reveal delay={0.1}><JourneyBar steps={steps} active={active} setActive={setActive} setHeld={setHeld} /></Reveal>
        </Box>
        <Reveal delay={0.15}><EngagementCycle steps={steps} active={active} onPick={(i) => { setHeld(true); setActive(i); }} onLeave={() => setHeld(false)} /></Reveal>
      </Box>

      {services.length > 0 && (
        <Box sx={{ mt: { xs: 5, md: 7 } }}>
          <Reveal>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
              <Typography sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: T.accentDark }}>
                {services.length} specialist services
              </Typography>
              <Box aria-hidden sx={{ flex: 1, height: 2, backgroundImage: `linear-gradient(90deg, ${T.accent} 50%, transparent 50%)`, backgroundSize: '12px 2px', opacity: 0.45, animation: `${flowDash} 5s linear infinite` }} />
            </Box>
          </Reveal>
          <Box component={motion.ul} variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} aria-label="Advisory services"
            sx={{ m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' }, gap: { xs: 1.25, md: 1.75 } }}>
            {services.map((s, i) => <ServiceTile key={s._id || s.key} s={s} index={i} />)}
          </Box>
        </Box>
      )}

      <Box sx={{ mt: { xs: 3.5, md: 4.5 } }}><ArrowLink href={advisory.link?.href}>{advisory.link?.label}</ArrowLink></Box>
    </Section>
  );
}
