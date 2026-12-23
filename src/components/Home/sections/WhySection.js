'use client';
// 12. Why GreOn Xpert (reason hub diagram + stepper) and the closing band.
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Box, Container, Typography } from '@mui/material';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import SensorsRoundedIcon from '@mui/icons-material/SensorsRounded';
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import { T, Section, SectionHeader, CtaButton } from '../common';
import { ReasonHub } from './reasons';
import { keyframes } from '@emotion/react';

const ICONS = [HubRoundedIcon, SensorsRoundedIcon, VerifiedUserRoundedIcon, ForestRoundedIcon, SchoolRoundedIcon, AutorenewRoundedIcon];
const COLS = ['#1AC99F', '#22B8A0', '#2E8B8B', '#4FC3C7', '#7FA8F0', '#3EE0B5'];
const STEP_MS = 4200;
const grow = keyframes`from{transform:scaleX(0)}to{transform:scaleX(1)}`;

/** One row of the reasons stepper: number, title; the active row opens to show its line and a progress bar. */
function ReasonRow({ p, i, on, playing, onSelect }) {
  const reduce = useReducedMotion();
  const Icon = ICONS[i % ICONS.length];
  const c = COLS[i % COLS.length];
  return (
    <Box component={motion.li}
      initial={reduce ? false : { opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
      sx={{ listStyle: 'none' }}>
      <Box component="button" type="button" onClick={onSelect} onMouseEnter={onSelect} aria-expanded={on} aria-controls={`why-reason-${i}`}
        sx={{
          all: 'unset', boxSizing: 'border-box', width: '100%', cursor: 'pointer', position: 'relative', overflow: 'hidden',
          display: 'block', px: { xs: 2, md: 2.5 }, py: { xs: 1.6, md: 1.8 }, borderRadius: '18px',
          bgcolor: on ? '#fff' : 'transparent', boxShadow: on ? T.shadow : 'none', border: `1px solid ${on ? 'rgba(26,201,159,.35)' : 'transparent'}`,
          transition: 'background-color .35s, box-shadow .35s, border-color .35s',
          '&:hover': { bgcolor: on ? '#fff' : 'rgba(255,255,255,.55)' },
          '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2 },
        }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
          <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: '12px', display: 'grid', placeItems: 'center', bgcolor: on ? c : 'rgba(26,201,159,.10)', color: on ? '#fff' : T.accentDark, transition: 'all .35s' }}>
            <Icon sx={{ fontSize: 20 }} />
          </Box>
          <Typography sx={{ fontFamily: T.head, fontWeight: 800, fontSize: 13, color: on ? c : 'rgba(15,42,36,.35)', width: 22, transition: 'color .35s' }}>{String(i + 1).padStart(2, '0')}</Typography>
          <Typography component="h3" sx={{ flex: 1, fontFamily: T.head, fontWeight: on ? 700 : 600, fontSize: { xs: 15.5, md: 16.5 }, color: on ? T.ink : T.body, lineHeight: 1.35, transition: 'color .35s' }}>{p.title}</Typography>
        </Box>
        <AnimatePresence initial={false}>
          {on && (
            <motion.div id={`why-reason-${i}`} key="body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} style={{ overflow: 'hidden' }}>
              {p.line && <Typography sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.6, color: T.body, pl: '78px', pt: 0.75 }}>{p.line}</Typography>}
            </motion.div>
          )}
        </AnimatePresence>
        {/* progress bar while this reason is on show */}
        {on && (
          <Box aria-hidden sx={{ position: 'absolute', left: 0, bottom: 0, height: 3, width: '100%', bgcolor: 'rgba(26,201,159,.12)' }}>
            <Box key={`${i}-${playing}`} sx={{ height: '100%', bgcolor: c, transformOrigin: 'left', transform: playing ? 'scaleX(0)' : 'scaleX(1)', animation: playing && !reduce ? `${grow} ${STEP_MS}ms linear forwards` : 'none' }} />
          </Box>
        )}
      </Box>
    </Box>
  );
}

const navBtn = {
  all: 'unset', cursor: 'pointer', width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center',
  bgcolor: '#fff', border: `1px solid ${T.line}`, color: T.accentDark, fontSize: 22, lineHeight: 1, boxShadow: '0 8px 20px -14px rgba(14,90,74,.6)',
  transition: 'transform .2s, background-color .2s', '&:hover': { transform: 'scale(1.08)', bgcolor: '#F3FBF8' }, '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2 },
};

function WhyGrid({ points }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const items = points.slice(0, 6);
  const playing = !reduce && !held && items.length > 1;
  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => setActive((a) => (a + 1) % items.length), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, active, items.length]);
  if (!items.length) return null;
  const go = (d) => { setHeld(true); setActive((a) => (a + d + items.length) % items.length); };

  return (
    <Box onMouseLeave={() => setHeld(false)} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2, md: 6 }, alignItems: 'center' }}>
      {/* 3D reason cube + controls */}
      <Box>
        <Box sx={{ px: { xs: 2, sm: 3 }, py: { xs: 1, md: 2 } }}>
          <ReasonHub items={items} active={active} icons={ICONS} colors={COLS} onPick={(i) => { setHeld(true); setActive(i); }} />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mt: 1 }}>
          <Box component="button" type="button" aria-label="Previous reason" onClick={() => go(-1)} sx={navBtn}>‹</Box>
          <Box sx={{ display: 'flex', gap: 0.75 }} role="tablist" aria-label="Reasons">
            {items.map((p, i) => (
              <Box key={p.title} component="button" type="button" role="tab" aria-selected={i === active} aria-label={p.title} onClick={() => { setHeld(true); setActive(i); }}
                sx={{ all: 'unset', cursor: 'pointer', height: 8, width: i === active ? 28 : 8, borderRadius: 4, bgcolor: i === active ? COLS[i % COLS.length] : 'rgba(26,201,159,.25)', transition: 'all .35s', '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2 } }} />
            ))}
          </Box>
          <Box component="button" type="button" aria-label="Next reason" onClick={() => go(1)} sx={navBtn}>›</Box>
        </Box>
      </Box>

      {/* stepper */}
      <Box component="ul" sx={{ m: 0, p: { xs: 0.75, md: 1 }, display: 'grid', gap: 0.5, borderRadius: '24px', bgcolor: 'rgba(255,255,255,.45)', border: `1px solid ${T.line}`, backdropFilter: 'blur(10px)' }}>
        {items.map((p, i) => <ReasonRow key={p.title} p={p} i={i} on={i === active} playing={playing} onSelect={() => { setHeld(true); setActive(i); }} />)}
      </Box>
    </Box>
  );
}

/* ── closing band ─────────────────────────────────────────────────────── */
const sheen = keyframes`0%{background-position:-200% 0}100%{background-position:200% 0}`;
const drift = keyframes`from{transform:translate(0,0) scale(1)}to{transform:translate(8%,10%) scale(1.12)}`;
const breathe = keyframes`0%,100%{opacity:.75}50%{opacity:1}`;
const gridRun = keyframes`from{background-position:0 0}to{background-position:0 64px}`;

/** Button wrapper that drifts toward the cursor (desktop pointers only). */
function Magnetic({ children, strength = 0.35 }) {
  const ref = React.useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el || !window.matchMedia('(hover: hover)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = 'translate(0, 0)'; };
  return (
    <Box ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} sx={{ display: 'inline-flex', width: { xs: '100%', sm: 'auto' }, transition: 'transform .35s cubic-bezier(.22,1,.36,1)' }}>
      {children}
    </Box>
  );
}

function WordReveal({ text = '', dark }) {
  const reduce = useReducedMotion();
  // second sentence (if any) gets the light gradient, like the other headlines
  const m = text.match(/^(.+?[.!?])\s+(.+)$/);
  const one = !m && text.match(/^(.+)\s+(\S+\s+\S+)$/); // single sentence → last two words
  const parts = m ? [[m[1], false], [m[2], true]] : one ? [[one[1], false], [one[2], true]] : [[text, false]];
  let k = 0;
  return (
    <Typography id="closing-title" component="h2" sx={{ fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.12, fontSize: { xs: 30, sm: 40, md: 52 }, color: dark ? T.white : T.ink, mb: 2.5 }}>
      {parts.map(([chunk, grad]) => chunk.split(' ').map((w) => {
        const i = k++;
        return (
          <Box key={i} component={motion.span} initial={reduce ? false : { opacity: 0, y: 26, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            sx={{ display: 'inline-block', mr: '0.26em', ...(grad ? { background: 'linear-gradient(135deg,#3EE0B5,#9AF0DA)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' } : {}) }}>
            {w}
          </Box>
        );
      }))}
    </Typography>
  );
}

function ClosingBand({ closing }) {
  const reduce = useReducedMotion();
  return (
    <Box component="section" id="closing" aria-labelledby="closing-title"
      sx={{ position: 'relative', overflow: 'hidden', color: T.white, pt: { xs: 9, md: 12 }, pb: { xs: 14, md: 18 }, background: `linear-gradient(180deg, ${T.dark} 0%, #08392F 55%, ${T.dark2} 100%)` }}>
      {/* lightweight scene (CSS + one SVG, no WebGL): drifting aurora, horizon glow, perspective grid floor */}
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <Box sx={{ position: 'absolute', width: '55%', height: '70%', left: '-10%', top: '-20%', borderRadius: '50%', background: 'radial-gradient(circle, rgba(26,201,159,.22), transparent 65%)', filter: 'blur(30px)', animation: reduce ? 'none' : `${drift} 18s ease-in-out infinite alternate` }} />
        <Box sx={{ position: 'absolute', width: '50%', height: '65%', right: '-12%', top: '-10%', borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,195,199,.16), transparent 65%)', filter: 'blur(30px)', animation: reduce ? 'none' : `${drift} 22s ease-in-out -6s infinite alternate-reverse` }} />
        {/* horizon */}
        <Box sx={{ position: 'absolute', left: '50%', bottom: { xs: '20%', md: '24%' }, width: { xs: '160%', md: '120%' }, height: 260, transform: 'translate(-50%, 50%)', borderRadius: '50%', background: 'radial-gradient(50% 50% at 50% 50%, rgba(62,224,181,.35), rgba(26,201,159,.08) 55%, transparent 72%)', filter: 'blur(6px)', animation: reduce ? 'none' : `${breathe} 7s ease-in-out infinite` }} />
        <Box component="svg" viewBox="0 0 1000 120" preserveAspectRatio="none" sx={{ position: 'absolute', left: 0, right: 0, bottom: { xs: '20%', md: '24%' }, width: '100%', height: 120, transform: 'translateY(50%)' }}>
          <defs>
            <linearGradient id="closing-hz" x1="0" x2="1">
              <stop offset="0" stopColor="#3EE0B5" stopOpacity="0" />
              <stop offset=".5" stopColor="#9AF0DA" stopOpacity=".9" />
              <stop offset="1" stopColor="#3EE0B5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,118 Q500,-10 1000,118" fill="none" stroke="url(#closing-hz)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </Box>
        {/* grid floor */}
        <Box sx={{ position: 'absolute', left: '-50%', right: '-50%', bottom: 0, height: { xs: '20%', md: '24%' }, perspective: '360px', overflow: 'hidden' }}>
          <Box sx={{
            position: 'absolute', inset: '-100% 0 0 0', transformOrigin: 'bottom', transform: 'rotateX(68deg)',
            backgroundImage: 'linear-gradient(rgba(62,224,181,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(62,224,181,.45) 1px, transparent 1px)',
            backgroundSize: '64px 64px', animation: reduce ? 'none' : `${gridRun} 6s linear infinite`,
            maskImage: 'linear-gradient(to top, #000 10%, transparent 85%)', WebkitMaskImage: 'linear-gradient(to top, #000 10%, transparent 85%)',
          }} />
        </Box>
      </Box>
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center', px: { xs: 2, sm: 3 } }}>
        <Box sx={{
          position: 'relative', borderRadius: { xs: '26px', md: '34px' }, px: { xs: 2.5, sm: 5, md: 8 }, py: { xs: 5, md: 7 },
          background: 'linear-gradient(180deg, rgba(255,255,255,.07), rgba(255,255,255,.02))', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(154,240,218,.18)', boxShadow: '0 40px 80px -40px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.08)',
          '&::before': { content: '""', position: 'absolute', top: -1, left: '20%', right: '20%', height: '1px', background: 'linear-gradient(90deg, transparent, #9AF0DA, transparent)' },
        }}>
        <Box component={motion.div} initial={reduce ? false : { opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 2.5, px: 1.75, py: 0.6, borderRadius: '999px', border: '1px solid rgba(62,224,181,.45)', bgcolor: 'rgba(26,201,159,.12)', fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '.14em', color: '#9AF0DA' }}>
          <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#3EE0B5', boxShadow: '0 0 0 4px rgba(62,224,181,.25)' }} />LET&apos;S BUILD IT TOGETHER
        </Box>
        <WordReveal text={closing.headline} dark />
        <Box component={motion.div} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.35 }}>
          <Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 19 }, color: 'rgba(255,255,255,0.82)', mb: 5, maxWidth: 640, mx: 'auto', lineHeight: 1.6 }}>{closing.teaser}</Typography>
        </Box>
        <Box component={motion.div} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.5 }}
          sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.75, justifyContent: 'center', alignItems: 'center' }}>
          <Magnetic>
            <CtaButton href={closing.primaryCta?.href} sx={{
              width: { xs: '100%', sm: 'auto' }, minHeight: 56, px: { sm: 4.5 }, fontSize: 16.5,
              backgroundImage: 'linear-gradient(110deg, #1AC99F 0%, #3EE0B5 40%, #9AF0DA 50%, #3EE0B5 60%, #1AC99F 100%)', backgroundSize: '200% 100%',
              color: '#062E28', animation: reduce ? 'none' : `${sheen} 3.5s linear infinite`,
              boxShadow: '0 0 0 6px rgba(26,201,159,.15), 0 18px 40px -14px rgba(26,201,159,.85)',
            }}>{closing.primaryCta?.label}</CtaButton>
          </Magnetic>
          <Magnetic strength={0.25}>
            <CtaButton href={closing.secondaryCta?.href} variant="secondary" dark sx={{ width: { xs: '100%', sm: 'auto' }, minHeight: 56, px: { sm: 4 }, fontSize: 16.5 }}>{closing.secondaryCta?.label}</CtaButton>
          </Magnetic>
        </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default function WhySection({ why, closing }) {
  return (
    <>
      <Section id="why" tone="mint" orbs>
        <SectionHeader id="why" headline={why.headline} teaser={why.teaser} align="center" />
        <WhyGrid points={why.points || []} />
      </Section>

      <ClosingBand closing={closing} />
    </>
  );
}
