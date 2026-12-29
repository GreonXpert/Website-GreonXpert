'use client';
// Company · 4. Our approach (four steps with "you get") and
// 5. What we stand for (one strip of four words).
import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useReducedMotion } from 'framer-motion';
import { T, Section, SectionHeader, Reveal } from '../../Home/common';
import { useContent } from '../../../site/runtime';
import pageCopy from '../../../content/company';



export function ApproachSection({ approach }) {
  const STEP_ICONS = useContent(pageCopy, 'ui.stepIcons');
  const tx = useContent(pageCopy, 'ui.approachSection');
  const steps = approach.steps || [];
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (reduce || held || steps.length < 2) return undefined;
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 3000);
    return () => clearInterval(t);
  }, [reduce, held, steps.length]);
  const pct = steps.length > 1 ? (active / (steps.length - 1)) * 100 : 100;

  return (
    <Section id="approach" tone="mint" orbs>
      <SectionHeader id="approach" eyebrow={approach.eyebrow} headline={approach.headline} teaser={approach.teaser} align="center" />
      <Box sx={{ position: 'relative' }} onMouseLeave={() => setHeld(false)}>
        {/* progress rail (desktop) */}
        <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', top: 36, left: '12.5%', right: '12.5%', height: 4, borderRadius: 2, bgcolor: 'rgb(var(--gx-accent-rgb) / .15)', overflow: 'hidden' }}>
          <Box sx={{ height: '100%', width: `${pct}%`, background: T.gradient, borderRadius: 2, transition: 'width .6s cubic-bezier(.22,1,.36,1)' }} />
        </Box>
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 2, md: 2.5 } }}>
          {steps.map((s, i) => {
            const Icon = STEP_ICONS[i % STEP_ICONS.length];
            const on = i === active;
            const reached = i <= active;
            return (
              <Reveal as="li" key={s.title} delay={0.08 * i}>
                <Box tabIndex={0} onMouseEnter={() => { setHeld(true); setActive(i); }} onFocus={() => { setHeld(true); setActive(i); }} onBlur={() => setHeld(false)}
                  sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', height: '100%', outline: 'none', '&:focus-visible .badge': { outline: `3px solid ${T.accent}`, outlineOffset: 3 } }}>
                  <Box className="badge" sx={{
                    position: 'relative', zIndex: 1, width: 76, height: 76, borderRadius: '50%', display: 'grid', placeItems: 'center',
                    background: reached ? T.gradient : 'var(--gx-card)', color: reached ? 'var(--gx-onDark)' : T.accentDark,
                    border: `2px solid ${reached ? 'transparent' : 'rgb(var(--gx-accent-rgb) / .35)'}`,
                    boxShadow: on ? '0 0 0 10px rgb(var(--gx-accent-rgb) / .16), 0 18px 34px -14px rgb(var(--gx-accent-rgb) / .8)' : '0 10px 24px -16px rgb(var(--gx-dark-rgb) / .5)',
                    transform: on ? 'scale(1.08)' : 'scale(1)', transition: 'all .45s cubic-bezier(.22,1,.36,1)',
                  }}>
                    <Icon sx={{ fontSize: 32 }} />
                  </Box>
                  <Box sx={{
                    mt: 2.5, p: { xs: 2.5, md: 3 }, flex: 1, width: '100%', borderRadius: '22px', bgcolor: 'rgb(var(--gx-card-rgb) / .8)', backdropFilter: 'blur(12px)',
                    border: `1px solid ${on ? 'rgb(var(--gx-accent-rgb) / .45)' : T.line}`, boxShadow: on ? T.shadowHover : '0 14px 34px -28px rgb(var(--gx-shade-rgb) / .55)', transition: 'all .45s cubic-bezier(.22,1,.36,1)',
                  }}>
                    <Typography sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '.14em', color: T.accentDark }}>{String(i + 1).padStart(2, '0')}</Typography>
                    <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 22, color: T.ink, mt: 0.5, mb: 1.25 }}>{s.title}</Typography>
                    <Typography sx={{ fontFamily: T.text, fontSize: 11.5, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: T.muted, mb: 0.5 }}>{tx.youGet}</Typography>
                    <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.55, color: T.body }}>{s.get}</Typography>
                  </Box>
                </Box>
              </Reveal>
            );
          })}
        </Box>
      </Box>
    </Section>
  );
}

export function ValuesStrip({ values }) {
  const tx = useContent(pageCopy, 'ui.valuesStrip');
  const words = values.words || [];
  return (
    <Box component="section" aria-label={tx.whatWeStandForAria} sx={{
      position: 'relative', overflow: 'hidden', py: { xs: 7, md: 9 },
      background: `radial-gradient(700px 300px at 50% 0%, rgb(var(--gx-accent-rgb) / 0.25), transparent 65%), linear-gradient(160deg, ${T.dark} 0%, ${T.dark2} 100%)`,
    }}>
      <Box sx={{ maxWidth: 1100, mx: 'auto', px: { xs: 2.5, md: 4 }, textAlign: 'center' }}>
        <Reveal>
          <Box component="p" sx={{ m: 0, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', columnGap: { xs: 1.5, md: 3 }, rowGap: 1,
            '@media (hover: hover)': { '&:hover .w': { opacity: 0.35, filter: 'blur(1px)' }, '& .w:hover': { opacity: 1, filter: 'none', transform: 'scale(1.1) translateY(-4px)', textShadow: '0 0 40px rgb(var(--gx-mint-rgb) / .35)' } } }}>
            {words.map((w, i) => (
              <React.Fragment key={w}>
                {i > 0 && <Box component="span" aria-hidden sx={{ width: { xs: 8, md: 12 }, height: { xs: 8, md: 12 }, borderRadius: '50%', background: T.gradient, boxShadow: '0 0 0 6px rgb(var(--gx-accent-rgb) / .15)' }} />}
                <Box component="span" className="w" sx={{
                  display: 'inline-block', cursor: 'default', transition: 'opacity .35s, filter .35s, transform .45s cubic-bezier(.22,1,.36,1)',
                  fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.02em', fontSize: { xs: 30, sm: 44, md: 62 }, lineHeight: 1.15,
                  background: i % 2 ? 'linear-gradient(135deg,var(--gx-mint),var(--gx-mintSoft))' : 'linear-gradient(135deg,var(--gx-card),var(--gx-tintA))',
                  WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                }}>{w}</Box>
              </React.Fragment>
            ))}
          </Box>
        </Reveal>
        <Reveal delay={0.12}>
          <Typography sx={{ mt: 3, mx: 'auto', maxWidth: 640, fontFamily: T.text, fontSize: { xs: 15.5, md: 17.5 }, lineHeight: 1.7, color: 'rgb(var(--gx-onDark-rgb) / .78)' }}>
            {values.teaser}
          </Typography>
        </Reveal>
      </Box>
    </Box>
  );
}
