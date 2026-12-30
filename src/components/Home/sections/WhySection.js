'use client';
// 12. Why GreOn Xpert (reason hub diagram + stepper) and the closing band.
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Box, Container, Typography } from '@mui/material';
import { T, Section, SectionHeader, CtaButton } from '../common';
import { ReasonHub } from './reasons';
import { keyframes } from '@emotion/react';
import { Sec } from '../../../site/SiteProvider';
import { useContent } from '../../../site/runtime';
import pageCopy from '../../../content/home';


const COLS = ['var(--gx-accent)', 'var(--gx-sea)', 'var(--gx-teal)', 'var(--gx-aqua)', 'var(--gx-sky)', 'var(--gx-mint)'];
const STEP_MS = 4200;
const grow = keyframes`from{transform:scaleX(0)}to{transform:scaleX(1)}`;

/** One row of the reasons stepper: number, title; the active row opens to show its line and a progress bar. */
function ReasonRow({ p, i, on, playing, onSelect }) {
  const ICONS = useContent(pageCopy, 'ui.icons2');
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
          bgcolor: on ? 'var(--gx-card)' : 'transparent', boxShadow: on ? T.shadow : 'none', border: `1px solid ${on ? 'rgb(var(--gx-accent-rgb) / .35)' : 'transparent'}`,
          transition: 'background-color .35s, box-shadow .35s, border-color .35s',
          '&:hover': { bgcolor: on ? 'var(--gx-card)' : 'rgb(var(--gx-card-rgb) / .55)' },
          '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2 },
        }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
          <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: '12px', display: 'grid', placeItems: 'center', bgcolor: on ? c : 'rgb(var(--gx-accent-rgb) / .10)', color: on ? 'var(--gx-onDark)' : T.accentDark, transition: 'all .35s' }}>
            <Icon sx={{ fontSize: 20 }} />
          </Box>
          <Typography sx={{ fontFamily: T.head, fontWeight: 800, fontSize: 13, color: on ? c : 'rgb(var(--gx-ink-rgb) / .35)', width: 22, transition: 'color .35s' }}>{String(i + 1).padStart(2, '0')}</Typography>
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
          <Box aria-hidden sx={{ position: 'absolute', left: 0, bottom: 0, height: 3, width: '100%', bgcolor: 'rgb(var(--gx-accent-rgb) / .12)' }}>
            <Box key={`${i}-${playing}`} sx={{ height: '100%', bgcolor: c, transformOrigin: 'left', transform: playing ? 'scaleX(0)' : 'scaleX(1)', animation: playing && !reduce ? `${grow} ${STEP_MS}ms linear forwards` : 'none' }} />
          </Box>
        )}
      </Box>
    </Box>
  );
}

const navBtn = {
  all: 'unset', cursor: 'pointer', width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center',
  bgcolor: 'var(--gx-card)', border: `1px solid ${T.line}`, color: T.accentDark, fontSize: 22, lineHeight: 1, boxShadow: '0 8px 20px -14px rgb(var(--gx-shade-rgb) / .6)',
  transition: 'transform .2s, background-color .2s', '&:hover': { transform: 'scale(1.08)', bgcolor: 'var(--gx-surface)' }, '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2 },
};

function WhyGrid({ points }) {
  const ICONS = useContent(pageCopy, 'ui.icons2');
  const tx = useContent(pageCopy, 'ui.whyGrid');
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
          <Box component="button" type="button" aria-label={tx.previousReasonAria} onClick={() => go(-1)} sx={navBtn}>‹</Box>
          <Box sx={{ display: 'flex', gap: 0.75 }} role="tablist" aria-label={tx.reasonsAria}>
            {items.map((p, i) => (
              <Box key={p.title} component="button" type="button" role="tab" aria-selected={i === active} aria-label={p.title} onClick={() => { setHeld(true); setActive(i); }}
                sx={{ all: 'unset', cursor: 'pointer', height: 8, width: i === active ? 28 : 8, borderRadius: 4, bgcolor: i === active ? COLS[i % COLS.length] : 'rgb(var(--gx-accent-rgb) / .25)', transition: 'all .35s', '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2 } }} />
            ))}
          </Box>
          <Box component="button" type="button" aria-label={tx.nextReasonAria} onClick={() => go(1)} sx={navBtn}>›</Box>
        </Box>
      </Box>

      {/* stepper */}
      <Box component="ul" sx={{ m: 0, p: { xs: 0.75, md: 1 }, display: 'grid', gap: 0.5, borderRadius: '24px', bgcolor: 'rgb(var(--gx-card-rgb) / .45)', border: `1px solid ${T.line}`, backdropFilter: 'blur(10px)' }}>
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
            sx={{ display: 'inline-block', mr: '0.26em', ...(grad ? { background: 'linear-gradient(135deg,var(--gx-mint),var(--gx-mintSoft))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' } : {}) }}>
            {w}
          </Box>
        );
      }))}
    </Typography>
  );
}

function ClosingBand({ closing }) {
  const tx = useContent(pageCopy, 'ui.closingBand');
  const reduce = useReducedMotion();
  return (
    <Box component="section" id="closing" aria-labelledby="closing-title"
      sx={{ position: 'relative', overflow: 'hidden', color: T.white, pt: { xs: 9, md: 12 }, pb: { xs: 14, md: 18 }, background: `linear-gradient(180deg, ${T.dark} 0%, var(--gx-dark6) 55%, ${T.dark2} 100%)` }}>
      {/* lightweight scene (CSS + one SVG, no WebGL): drifting aurora, horizon glow, perspective grid floor */}
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <Box sx={{ position: 'absolute', width: '55%', height: '70%', left: '-10%', top: '-20%', borderRadius: '50%', background: 'radial-gradient(circle, rgb(var(--gx-accent-rgb) / .22), transparent 65%)', filter: 'blur(30px)', animation: reduce ? 'none' : `${drift} 18s ease-in-out infinite alternate` }} />
        <Box sx={{ position: 'absolute', width: '50%', height: '65%', right: '-12%', top: '-10%', borderRadius: '50%', background: 'radial-gradient(circle, rgb(var(--gx-aqua-rgb) / .16), transparent 65%)', filter: 'blur(30px)', animation: reduce ? 'none' : `${drift} 22s ease-in-out -6s infinite alternate-reverse` }} />
        {/* horizon */}
        <Box sx={{ position: 'absolute', left: '50%', bottom: { xs: '20%', md: '24%' }, width: { xs: '160%', md: '120%' }, height: 260, transform: 'translate(-50%, 50%)', borderRadius: '50%', background: 'radial-gradient(50% 50% at 50% 50%, rgb(var(--gx-mint-rgb) / .35), rgb(var(--gx-accent-rgb) / .08) 55%, transparent 72%)', filter: 'blur(6px)', animation: reduce ? 'none' : `${breathe} 7s ease-in-out infinite` }} />
        <Box component="svg" viewBox="0 0 1000 120" preserveAspectRatio="none" sx={{ position: 'absolute', left: 0, right: 0, bottom: { xs: '20%', md: '24%' }, width: '100%', height: 120, transform: 'translateY(50%)' }}>
          <defs>
            <linearGradient id="closing-hz" x1="0" x2="1">
              <stop offset="0" stopColor="var(--gx-mint)" stopOpacity="0" />
              <stop offset=".5" stopColor="var(--gx-mintSoft)" stopOpacity=".9" />
              <stop offset="1" stopColor="var(--gx-mint)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,118 Q500,-10 1000,118" fill="none" stroke="url(#closing-hz)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </Box>
        {/* grid floor */}
        <Box sx={{ position: 'absolute', left: '-50%', right: '-50%', bottom: 0, height: { xs: '20%', md: '24%' }, perspective: '360px', overflow: 'hidden' }}>
          <Box sx={{
            position: 'absolute', inset: '-100% 0 0 0', transformOrigin: 'bottom', transform: 'rotateX(68deg)',
            backgroundImage: 'linear-gradient(rgb(var(--gx-mint-rgb) / .45) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--gx-mint-rgb) / .45) 1px, transparent 1px)',
            backgroundSize: '64px 64px', animation: reduce ? 'none' : `${gridRun} 6s linear infinite`,
            maskImage: 'linear-gradient(to top, #000 10%, transparent 85%)', WebkitMaskImage: 'linear-gradient(to top, #000 10%, transparent 85%)',
          }} />
        </Box>
      </Box>
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center', px: { xs: 2, sm: 3 } }}>
        <Box sx={{
          position: 'relative', borderRadius: { xs: '26px', md: '34px' }, px: { xs: 2.5, sm: 5, md: 8 }, py: { xs: 5, md: 7 },
          background: 'linear-gradient(180deg, rgb(var(--gx-onDark-rgb) / .07), rgb(var(--gx-onDark-rgb) / .02))', backdropFilter: 'blur(10px)',
          border: '1px solid rgb(var(--gx-mintSoft-rgb) / .18)', boxShadow: '0 40px 80px -40px rgba(0,0,0,.6), inset 0 1px 0 rgb(var(--gx-onDark-rgb) / .08)',
          '&::before': { content: '""', position: 'absolute', top: -1, left: '20%', right: '20%', height: '1px', background: 'linear-gradient(90deg, transparent, var(--gx-mintSoft), transparent)' },
        }}>
        <Box component={motion.div} initial={reduce ? false : { opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 2.5, px: 1.75, py: 0.6, borderRadius: '999px', border: '1px solid rgb(var(--gx-mint-rgb) / .45)', bgcolor: 'rgb(var(--gx-accent-rgb) / .12)', fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '.14em', color: 'var(--gx-mintSoft)' }}>
          <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: 'var(--gx-mint)', boxShadow: '0 0 0 4px rgb(var(--gx-mint-rgb) / .25)' }} />{tx.letsBuildItTogether}
        </Box>
        <WordReveal text={closing.headline} dark />
        <Box component={motion.div} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.35 }}>
          <Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 19 }, color: 'rgb(var(--gx-onDark-rgb) / 0.82)', mb: 5, maxWidth: 640, mx: 'auto', lineHeight: 1.6 }}>{closing.teaser}</Typography>
        </Box>
        <Box component={motion.div} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.5 }}
          sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.75, justifyContent: 'center', alignItems: 'center' }}>
          <Magnetic>
            <CtaButton href={closing.primaryCta?.href} sx={{
              width: { xs: '100%', sm: 'auto' }, minHeight: 56, px: { sm: 4.5 }, fontSize: 16.5,
              backgroundImage: 'linear-gradient(110deg, var(--gx-accent) 0%, var(--gx-mint) 40%, var(--gx-mintSoft) 50%, var(--gx-mint) 60%, var(--gx-accent) 100%)', backgroundSize: '200% 100%',
              color: 'var(--gx-dark)', animation: reduce ? 'none' : `${sheen} 3.5s linear infinite`,
              boxShadow: '0 0 0 6px rgb(var(--gx-accent-rgb) / .15), 0 18px 40px -14px rgb(var(--gx-accent-rgb) / .85)',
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

      <Sec id="home.closing"><ClosingBand closing={closing} /></Sec>
    </>
  );
}
