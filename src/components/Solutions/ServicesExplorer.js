'use client';
// Advisory services explorer: a Measure → Manage → Decarbonise → Disclose
// lifecycle bar that spotlights the services in each phase, and cards whose
// problem + deliverables glide up on hover (shown inline on touch screens).
import React, { useRef, useState } from 'react';
import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import { motion, useReducedMotion } from 'framer-motion';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import CalculateOutlinedIcon from '@mui/icons-material/CalculateOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';
import ForestOutlinedIcon from '@mui/icons-material/ForestOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SolarPowerOutlinedIcon from '@mui/icons-material/SolarPowerOutlined';
import ApartmentOutlinedIcon from '@mui/icons-material/ApartmentOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import SensorsOutlinedIcon from '@mui/icons-material/SensorsOutlined';
import StraightenRoundedIcon from '@mui/icons-material/StraightenRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import EnergySavingsLeafOutlinedIcon from '@mui/icons-material/EnergySavingsLeafOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import { T, Reveal } from '../Home/common';
import { gradBorder } from './shared';
import { PHASES } from '../../data/solutionsContent';

const ease = [0.22, 1, 0.36, 1];
const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };

export const ICON = {
  'carbon-accounting': CalculateOutlinedIcon,
  'esg-reporting': AssessmentOutlinedIcon,
  decarbonisation: TrendingDownRoundedIcon,
  'carbon-project-development': ForestOutlinedIcon,
  'carbon-credits': VerifiedOutlinedIcon,
  'green-energy': SolarPowerOutlinedIcon,
  'energy-efficiency': ApartmentOutlinedIcon,
  'product-carbon-lca': Inventory2OutlinedIcon,
  'iot-monitoring': SensorsOutlinedIcon,
};
const PHASE_ICON = { Measure: StraightenRoundedIcon, Manage: TuneRoundedIcon, Decarbonise: EnergySavingsLeafOutlinedIcon, Disclose: DescriptionOutlinedIcon };

/* ── lifecycle bar ───────────────────────────────────────────────────────── */
function Lifecycle({ phase, setPhase, counts }) {
  const reduce = useReducedMotion();
  const idx = PHASES.indexOf(phase);
  return (
    <Box sx={{ mb: { xs: 3.5, md: 5 } }}>
      <Box role="tablist" aria-label="Filter services by lifecycle phase" sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 1, md: 0 }, p: { md: 0.75 }, borderRadius: { md: '999px' },
        bgcolor: { md: '#fff' }, border: { md: `1px solid ${T.lineSolid}` }, boxShadow: { md: '0 20px 40px -34px rgba(6,46,40,.5)' } }}>
        {/* track line behind the phases (desktop) */}
        <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', left: '12.5%', right: '12.5%', bottom: -14, height: '3px', bgcolor: T.lineSolid, borderRadius: 3 }}>
          <Box component={motion.div} initial={false} animate={{ scaleX: idx < 0 ? 1 : idx / (PHASES.length - 1) }} transition={{ duration: reduce ? 0 : 0.6, ease }}
            sx={{ height: '100%', background: T.gradient, transformOrigin: '0 50%', borderRadius: 2 }} />
        </Box>
        {PHASES.map((p, k) => {
          const on = phase === p;
          const passed = idx >= 0 && k <= idx;
          const Icon = PHASE_ICON[p];
          return (
            <Box key={p} component="button" type="button" role="tab" aria-selected={on} onClick={() => setPhase(on ? null : p)}
              sx={{ position: 'relative', zIndex: 1, cursor: 'pointer', border: 0, background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: { md: 'center' }, gap: 1.25, py: { xs: 1.25, md: 1 }, px: { xs: 1.5, md: 1 },
                borderRadius: '999px',
                '@media (max-width: 899px)': { ...gradBorder(on ? T.surface : '#fff', on ? 0.9 : 0.25) },
                '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } }}>
              {on && (
                <Box component={motion.span} layoutId="phase-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', inset: 0, borderRadius: '999px', background: 'linear-gradient(135deg, rgba(26,201,159,.14), rgba(46,139,139,.08))', boxShadow: 'inset 0 0 0 1px rgba(26,201,159,.45)' }} />
              )}
              <Box sx={{ position: 'relative', width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', flexShrink: 0, transition: 'all .35s',
                background: on || passed ? T.gradient : '#fff', color: on || passed ? '#fff' : T.accentDark, border: on || passed ? 0 : `1px solid ${T.lineSolid}`, boxShadow: on ? '0 0 0 5px rgba(26,201,159,.16)' : 'none' }}>
                <Icon sx={{ fontSize: 17 }} />
              </Box>
              <Box sx={{ position: 'relative', textAlign: 'left' }}>
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 15, color: on ? T.ink : T.body, lineHeight: 1.1 }}>{p}</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 11.5, color: T.muted }}>{counts[p] || 0} service{counts[p] === 1 ? '' : 's'}</Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
      <Typography aria-live="polite" sx={{ mt: { xs: 1.5, md: 4 }, textAlign: { md: 'center' }, fontFamily: T.text, fontSize: 13, color: T.muted }}>
        {phase ? <>Showing <b style={{ color: T.ink }}>{phase}</b> services · <Box component="button" type="button" onClick={() => setPhase(null)} sx={{ border: 0, background: 'none', p: 0, cursor: 'pointer', color: T.accentDark, fontWeight: 600, fontSize: 13, textDecoration: 'underline' }}>show all</Box></> : 'Choose a phase to focus the services, or hover a card to see what you receive.'}
      </Typography>
    </Box>
  );
}

/* ── card ────────────────────────────────────────────────────────────────── */
function ServiceTile({ s, product, dim, i }) {
  const ref = useRef(null);
  const Icon = ICON[s.key] || CalculateOutlinedIcon;
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Reveal delay={0.05 * (i % 3)} sx={{ height: '100%', order: dim ? 1 : 0 }}>
      <Box ref={ref} component={NextLink} href={`/solutions/${s.key}`} onMouseMove={onMove} aria-label={`${s.name} — ${s.hook}`}
        sx={{
          position: 'relative', height: '100%', minHeight: { xs: 0, md: 320 }, display: 'flex', flexDirection: 'column', textDecoration: 'none', p: 3, borderRadius: '24px', overflow: 'hidden', isolation: 'isolate',
          ...gradBorder('#fff', 0.35), boxShadow: '0 24px 48px -40px rgba(6,46,40,.55)',
          opacity: dim ? 0.32 : 1, filter: dim ? 'saturate(.4)' : 'none', transform: dim ? 'scale(.97)' : 'none',
          transition: 'opacity .45s, filter .45s, transform .45s cubic-bezier(.22,1,.36,1), box-shadow .45s',
          // cursor spotlight
          '&::before': { content: '""', position: 'absolute', inset: 0, zIndex: -1, background: 'radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), rgba(26,201,159,.16), transparent 70%)', opacity: 0, transition: 'opacity .3s' },
          '@media (hover: hover)': {
            '&:hover, &:focus-visible': { transform: dim ? 'scale(.97)' : 'translateY(-6px)', boxShadow: '0 40px 70px -40px rgba(6,46,40,.65)' },
            '&:hover::before': { opacity: 1 },
            '&:hover .reveal, &:focus-visible .reveal': { transform: 'translateY(0)' },
            '&:hover .front, &:focus-visible .front': { opacity: 0.0, transform: 'translateY(-10px)' },
          },
          '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 3 },
        }}>
        {/* front */}
        <Box className="front" sx={{ display: 'flex', flexDirection: 'column', height: '100%', transition: 'opacity .35s, transform .45s cubic-bezier(.22,1,.36,1)' }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 3 }}>
            <Box sx={{ width: 52, height: 52, borderRadius: '16px', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', boxShadow: '0 14px 28px -14px rgba(14,154,120,.8)' }}>
              <Icon sx={{ fontSize: 25 }} />
            </Box>
            <Typography aria-hidden sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.04em', background: 'linear-gradient(180deg, rgba(26,201,159,.28), rgba(26,201,159,.04))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{s.n}</Typography>
          </Box>
          <Typography sx={{ ...label, fontSize: 10.5, color: T.accentDark, mb: 0.75 }}>{s.phase}</Typography>
          <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 18.5, lineHeight: 1.3, color: T.ink, mb: 1.25 }}>{s.name}</Typography>
          <Typography sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.65, color: T.body, mb: 2.5 }}>{s.hook}</Typography>
          {/* touch screens: deliverables inline */}
          <Box component="ul" sx={{ display: 'none', '@media (hover: none)': { display: 'grid' }, listStyle: 'none', m: 0, p: 0, mb: 2.5, gap: 0.75 }}>
            {(s.deliverables || []).map((d) => (
              <Box component="li" key={d} sx={{ display: 'flex', gap: 0.9, fontFamily: T.text, fontSize: 13, color: T.body }}><CheckRoundedIcon sx={{ fontSize: 15, color: T.accentDark, mt: '2px' }} />{d}</Box>
            ))}
          </Box>
          <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {product ? (
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, fontFamily: T.text, fontSize: 12.5, fontWeight: 600, color: T.body }}>
                <Box component="span" sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: product.accent }} />Works with {product.name}
              </Box>
            ) : <span />}
            <Box sx={{ width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', border: `1px solid ${T.lineSolid}`, color: T.accentDark }}><ArrowOutwardRoundedIcon sx={{ fontSize: 17 }} /></Box>
          </Box>
        </Box>

        {/* hover reveal */}
        <Box className="reveal" aria-hidden sx={{
          display: 'none', '@media (hover: hover)': { display: 'flex' }, position: 'absolute', inset: 0, flexDirection: 'column', p: 3, color: '#fff',
          background: `radial-gradient(360px 220px at 100% 0%, rgba(26,201,159,.35), transparent 60%), linear-gradient(165deg, ${T.dark} 0%, #0A3D34 100%)`,
          transform: 'translateY(101%)', transition: 'transform .5s cubic-bezier(.22,1,.36,1)',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
            <Box sx={{ width: 36, height: 36, borderRadius: '11px', display: 'grid', placeItems: 'center', bgcolor: 'rgba(62,224,181,.15)', color: '#3EE0B5' }}><Icon sx={{ fontSize: 19 }} /></Box>
            <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 15, lineHeight: 1.25 }}>{s.name}</Typography>
          </Box>
          <Typography sx={{ ...label, fontSize: 10, color: '#3EE0B5', mb: 0.75 }}>The problem</Typography>
          <Typography sx={{ fontFamily: T.text, fontSize: 14, lineHeight: 1.55, color: 'rgba(255,255,255,.82)', mb: 2 }}>{s.problem}</Typography>
          <Typography sx={{ ...label, fontSize: 10, color: '#3EE0B5', mb: 1 }}>You receive</Typography>
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 0.85 }}>
            {(s.deliverables || []).map((d) => (
              <Box component="li" key={d} sx={{ display: 'flex', gap: 1, fontFamily: T.text, fontSize: 13.5, lineHeight: 1.4, color: '#fff' }}>
                <Box component="span" sx={{ width: 18, height: 18, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgba(62,224,181,.18)', flexShrink: 0, mt: '1px' }}><CheckRoundedIcon sx={{ fontSize: 12, color: '#3EE0B5' }} /></Box>{d}
              </Box>
            ))}
          </Box>
          <Box sx={{ mt: 'auto', pt: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,.12)' }}>
            <Typography sx={{ fontFamily: T.text, fontWeight: 600, fontSize: 14, color: '#fff' }}>Explore the service</Typography>
            <Box sx={{ width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient }}><ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
          </Box>
        </Box>
      </Box>
    </Reveal>
  );
}

export default function ServicesExplorer({ services, byKey }) {
  const [phase, setPhase] = useState(null);
  const counts = services.reduce((a, s) => ({ ...a, [s.phase]: (a[s.phase] || 0) + 1 }), {});
  return (
    <>
      <Lifecycle phase={phase} setPhase={setPhase} counts={counts} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: 2.5 }}>
        {services.map((s, i) => <ServiceTile key={s.key} s={s} product={byKey[s.product]} dim={!!phase && s.phase !== phase} i={i} />)}
      </Box>
    </>
  );
}
