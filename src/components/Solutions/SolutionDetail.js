'use client';
// /solutions/:key — one template for every product and service (brief §3):
// hero, what it solves, what it covers (tabs on desktop, accordions on
// mobile), see it, how it works, standards, FAQs (when present), related, and
// a closing that matches the lead type. Same premium language as the hub:
// mint / teal / deep green; product accents only as small dots.
import React, { useCallback, useEffect, useState } from 'react';
import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import WidgetsOutlinedIcon from '@mui/icons-material/WidgetsOutlined';
import { T, Section, SectionHeader, Eyebrow, Reveal, CtaButton, ArrowLink } from '../Home/common';
import { StatusPill, BrowserFrame, ProductVisual, visualCaption, gradBorder } from './shared';
import { ICON as SERVICE_ICON } from './ServicesExplorer';
import { ENGAGEMENT_STEPS } from '../../data/solutionsContent';

const ease = [0.22, 1, 0.36, 1];
const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
const gradText = { background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' };
const darkPanel = `radial-gradient(460px 280px at 100% 0%, rgba(26,201,159,.3), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, #0A3D34 100%)`;
const dots = { position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(rgba(255,255,255,.6) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)', pointerEvents: 'none' };
const grow = keyframes`from{transform:scaleX(0)}to{transform:scaleX(1)}`;
const kindLabel = (s) => (s.kind === 'Service' ? 'Advisory service' : s.kind === 'Hardware' ? 'Infrastructure' : 'Software application');
const pad = (n) => String(n).padStart(2, '0');

/* ── hero ────────────────────────────────────────────────────────────────── */
function ServiceCard({ s, product }) {
  const Icon = SERVICE_ICON[s.key] || WidgetsOutlinedIcon;
  return (
    <Box sx={{ position: 'relative' }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: '-10% -6%', background: 'radial-gradient(closest-side, rgba(26,201,159,.25), transparent 70%)', filter: 'blur(12px)' }} />
      <Box sx={{ position: 'relative', overflow: 'hidden', p: { xs: 3, md: 3.5 }, borderRadius: '26px', color: '#fff', background: darkPanel, boxShadow: '0 40px 80px -44px rgba(6,46,40,.75)' }}>
        <Box aria-hidden sx={dots} />
        <Typography aria-hidden sx={{ position: 'absolute', right: 20, top: 6, fontFamily: T.head, fontWeight: 700, fontSize: 96, lineHeight: 1, color: 'rgba(255,255,255,.06)' }}>{s.n}</Typography>
        <Box sx={{ position: 'relative' }}>
          <Box sx={{ width: 56, height: 56, borderRadius: '17px', display: 'grid', placeItems: 'center', background: T.gradient, boxShadow: '0 16px 30px -12px rgba(26,201,159,.7)', mb: 2.5 }}><Icon sx={{ fontSize: 27 }} /></Box>
          <Typography sx={{ ...label, fontSize: 10.5, color: '#3EE0B5', mb: 1.25 }}>You receive</Typography>
          <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.1, mb: 3 }}>
            {(s.deliverables || []).map((d, k) => (
              <Box component="li" key={d} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, p: 1.25, borderRadius: '12px', bgcolor: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.1)' }}>
                <Box sx={{ width: 24, height: 24, borderRadius: '50%', display: 'grid', placeItems: 'center', flexShrink: 0, bgcolor: 'rgba(62,224,181,.16)', color: '#3EE0B5', fontFamily: T.head, fontWeight: 700, fontSize: 11 }}>{k + 1}</Box>
                <Typography sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.45, color: '#fff' }}>{d}</Typography>
              </Box>
            ))}
          </Box>
          {product && (
            <Box component={NextLink} href={`/solutions/${product.key}`} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, pt: 2, borderTop: '1px solid rgba(255,255,255,.12)', textDecoration: 'none', color: '#fff', '&:hover .ar': { transform: 'translateX(3px)' } }}>
              <Box>
                <Typography sx={{ ...label, fontSize: 10, color: 'rgba(255,255,255,.5)' }}>Works with</Typography>
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 15, display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <Box component="span" sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: product.accent }} />{product.name}
                </Typography>
              </Box>
              <Box className="ar" sx={{ width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, transition: 'transform .25s' }}><ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}

function Facts({ s }) {
  const facts = s.kind === 'Service'
    ? [['Type', 'Advisory service'], ['Lifecycle', s.phase || '—'], ['Deliverables', `${(s.deliverables || []).length} core outputs`], ['Pricing', 'Follows scoping']]
    : [['Type', kindLabel(s)], [s.kind === 'Hardware' ? 'Sources' : 'Modules', `${(s.modules || []).length} ${s.kind === 'Hardware' ? 'input families' : 'modules'}`], ['Standards', s.standards?.length ? `${s.standards.length} aligned frameworks` : 'Configured per client'], ['Pricing', 'Follows scoping']];
  return (
    <Reveal delay={0.3}>
      <Box sx={{ mt: { xs: 5, md: 7 }, display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, borderRadius: '20px', overflow: 'hidden', ...gradBorder('rgba(255,255,255,.85)', 0.45), backdropFilter: 'blur(10px)', boxShadow: '0 24px 50px -40px rgba(6,46,40,.55)' }}>
        {facts.map(([k, v], i) => (
          <Box key={k} sx={{ p: { xs: 2, md: 2.5 }, borderLeft: { md: i ? `1px solid ${T.lineSolid}` : 0 }, borderTop: { xs: i > 1 ? `1px solid ${T.lineSolid}` : 0, md: 0 }, borderRight: { xs: i % 2 === 0 ? `1px solid ${T.lineSolid}` : 0, md: 0 } }}>
            <Typography sx={{ ...label, fontSize: 10, color: T.muted, mb: 0.5 }}>{k}</Typography>
            <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: { xs: 14, md: 15.5 }, color: T.ink }}>{v}</Typography>
          </Box>
        ))}
      </Box>
    </Reveal>
  );
}

function Hero({ s, related }) {
  const product = s.product && related.find((r) => r.key === s.product);
  return (
    <Box component="section" id="hero" aria-labelledby="hero-title" sx={{
      position: 'relative', overflow: 'hidden', pt: { xs: 14, md: 16 }, pb: { xs: 7, md: 9 },
      background: 'radial-gradient(900px 520px at 92% 0%, rgba(26,201,159,.17), transparent 60%), radial-gradient(700px 420px at -10% 100%, rgba(46,139,139,.09), transparent 60%), linear-gradient(180deg, #F3FBF8 0%, #FFFFFF 100%)',
    }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.55, backgroundImage: `linear-gradient(${T.lineSolid} 1px, transparent 1px), linear-gradient(90deg, ${T.lineSolid} 1px, transparent 1px)`, backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 70% 30%, #000 10%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at 70% 30%, #000 10%, transparent 70%)' }} />
      <Box sx={{ position: 'relative', maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 } }}>
        <Box component="nav" aria-label="Breadcrumb" sx={{ mb: 3, display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1.5, py: 0.6, borderRadius: '999px', bgcolor: 'rgba(255,255,255,.75)', border: `1px solid ${T.lineSolid}`, fontFamily: T.text, fontSize: 13, color: T.muted, '& a': { color: T.muted, textDecoration: 'none' }, '& a:hover': { color: T.accentDark } }}>
          <NextLink href="/solutions">Solutions</NextLink><ChevronRightRoundedIcon sx={{ fontSize: 16 }} />
          <Box component="span" sx={{ color: T.muted }}>{s.kind === 'Service' ? 'Services' : s.kind === 'Hardware' ? 'Infrastructure' : 'Applications'}</Box><ChevronRightRoundedIcon sx={{ fontSize: 16 }} />
          <Box component="span" sx={{ color: T.ink, fontWeight: 600 }}>{s.name}</Box>
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: s.visual ? '1fr 1.02fr' : '1.15fr 0.85fr' }, gap: { xs: 5, md: 7 }, alignItems: 'center' }}>
          <Box>
            <Reveal><Eyebrow>{s.n ? `Service ${s.n} · ` : ''}{kindLabel(s)}</Eyebrow></Reveal>
            <Reveal delay={0.06}>
              <Typography component="h1" id="hero-title" sx={{ fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.06, fontSize: { xs: 34, sm: 44, md: s.kind === 'Service' ? 46 : 56 }, color: T.ink, mb: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                {s.kind !== 'Service' && <Box component="span" aria-hidden sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: s.accent, flexShrink: 0, boxShadow: `0 0 0 6px ${s.accent}22` }} />}{s.name}
              </Typography>
            </Reveal>
            <Reveal delay={0.12}><Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: { xs: 19, md: 24 }, lineHeight: 1.35, mb: 1.75, maxWidth: 600, ...gradText }}>{s.hook}</Typography></Reveal>
            {(s.tagline || s.summary) && <Reveal delay={0.18}><Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 18 }, lineHeight: 1.7, color: T.body, mb: 2.5, maxWidth: 560 }}>{s.tagline || s.summary}</Typography></Reveal>}
            {(s.pills || []).length > 0 && <Reveal delay={0.22}><Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 3.5 }}>{s.pills.map((p) => <StatusPill key={p.label} label={p.label} status={p.status} />)}</Box></Reveal>}
            <Reveal delay={0.26}>
              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', alignItems: 'center' }}>
                <CtaButton href={s.lead.href}>{s.lead.label}</CtaButton>
                <Box component="a" href="#covers" onClick={(e) => { e.preventDefault(); document.getElementById('covers')?.scrollIntoView({ behavior: 'smooth' }); }}
                  sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 3, minHeight: 52, borderRadius: '999px', border: `1.5px solid ${T.accent}`, color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 15.5, textDecoration: 'none', bgcolor: 'rgba(255,255,255,.7)', transition: 'all .25s', '&:hover': { bgcolor: 'rgba(26,201,159,.08)' }, '&:hover .dn': { transform: 'translateY(3px)' } }}>
                  What it covers <Box component="span" className="dn" aria-hidden sx={{ transition: 'transform .25s' }}>↓</Box>
                </Box>
              </Box>
            </Reveal>
          </Box>
          {s.visual ? (
            <Reveal delay={0.15}>
              <Box sx={{ position: 'relative', perspective: '1400px' }}>
                <Box aria-hidden sx={{ position: 'absolute', inset: '-12% -8%', background: 'radial-gradient(closest-side, rgba(26,201,159,.28), transparent 70%)', filter: 'blur(12px)' }} />
                <Box sx={{ position: 'relative', transform: { md: 'rotateY(-7deg) rotateX(3deg)' }, transition: 'transform .6s cubic-bezier(.22,1,.36,1)', '&:hover': { transform: 'none' } }}>
                  <BrowserFrame accent={s.accent} height={{ xs: 230, md: 340 }} caption={visualCaption(s)}><ProductVisual s={s} /></BrowserFrame>
                </Box>
              </Box>
            </Reveal>
          ) : (
            <Reveal delay={0.15}><ServiceCard s={s} product={product} /></Reveal>
          )}
        </Box>
        <Facts s={s} />
      </Box>
    </Box>
  );
}

/* ── what it solves: challenge → answer ──────────────────────────────────── */
function Solves({ s }) {
  if (!s.problem) return null;
  const answer = s.kind === 'Service' ? s.hook : (s.tagline || s.summary || s.hook);
  return (
    <Section id="solves" tone="white">
      <SectionHeader id="solves" eyebrow="What it solves" headline="From the real problem to a governed answer." />
      <Box sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2, md: 3 } }}>
        <Reveal sx={{ height: '100%' }}>
          <Box sx={{ height: '100%', p: { xs: 3, md: 4 }, borderRadius: '26px', ...gradBorder('#fff', 0.35), boxShadow: '0 24px 50px -44px rgba(6,46,40,.55)' }}>
            <Box sx={{ width: 46, height: 46, borderRadius: '14px', display: 'grid', placeItems: 'center', mb: 2.5, bgcolor: T.surface, border: `1px solid ${T.line}`, color: T.accentDark }}><ReportProblemOutlinedIcon /></Box>
            <Typography sx={{ ...label, color: T.muted, mb: 1 }}>The challenge</Typography>
            <Typography component="p" sx={{ fontFamily: T.head, fontWeight: 600, fontSize: { xs: 20, md: 25 }, lineHeight: 1.4, color: T.ink }}>{s.problem}</Typography>
          </Box>
        </Reveal>
        <Box aria-hidden sx={{ display: { xs: 'none', md: 'grid' }, position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', zIndex: 2, width: 52, height: 52, borderRadius: '50%', placeItems: 'center', background: T.gradient, color: '#fff', boxShadow: '0 0 0 8px #fff, 0 16px 30px -10px rgba(26,201,159,.7)' }}>
          <ArrowForwardRoundedIcon />
        </Box>
        <Reveal delay={0.1} sx={{ height: '100%' }}>
          <Box sx={{ position: 'relative', overflow: 'hidden', height: '100%', p: { xs: 3, md: 4 }, borderRadius: '26px', color: '#fff', background: darkPanel, boxShadow: '0 40px 80px -48px rgba(6,46,40,.75)' }}>
            <Box aria-hidden sx={dots} />
            <Box sx={{ position: 'relative' }}>
              <Box sx={{ width: 46, height: 46, borderRadius: '14px', display: 'grid', placeItems: 'center', mb: 2.5, background: T.gradient }}><AutoAwesomeOutlinedIcon /></Box>
              <Typography sx={{ ...label, color: '#3EE0B5', mb: 1 }}>How {s.name} answers it</Typography>
              <Typography component="p" sx={{ fontFamily: T.head, fontWeight: 600, fontSize: { xs: 20, md: 25 }, lineHeight: 1.4 }}>{answer}</Typography>
            </Box>
          </Box>
        </Reveal>
      </Box>
    </Section>
  );
}

/* ── what it covers ──────────────────────────────────────────────────────── */
const DURATION = 7;

function Deliverables({ s, product }) {
  return (
    <Section id="covers" tone="surface">
      <SectionHeader id="covers" eyebrow="What it covers" headline="Three core deliverables." />
      <Box sx={{ position: 'relative' }}>
        <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', left: '16.6%', right: '16.6%', top: 34, height: '2px', background: `linear-gradient(90deg, ${T.accent}, rgba(46,139,139,.35))` }} />
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: { xs: 2, md: 3 } }}>
          {s.deliverables.map((d, k) => (
            <Reveal as="li" key={d} delay={0.08 * k} sx={{ height: '100%' }}>
              <Box sx={{ position: 'relative', height: '100%', textAlign: { md: 'center' }, display: 'flex', flexDirection: { xs: 'row', md: 'column' }, alignItems: { xs: 'flex-start', md: 'center' }, gap: 2,
                '&:hover .node': { transform: 'scale(1.08)', boxShadow: '0 0 0 10px rgba(26,201,159,.16)' }, '&:hover .card': { transform: 'translateY(-4px)', boxShadow: '0 30px 60px -40px rgba(6,46,40,.6)' } }}>
                <Box className="node" sx={{ position: 'relative', zIndex: 1, width: 68, height: 68, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', fontFamily: T.head, fontWeight: 700, fontSize: 20, boxShadow: '0 0 0 8px rgba(26,201,159,.12)', transition: 'all .35s' }}>{pad(k + 1)}</Box>
                <Box className="card" sx={{ flex: 1, width: '100%', p: 3, borderRadius: '22px', ...gradBorder('#fff', 0.4), boxShadow: '0 20px 40px -36px rgba(6,46,40,.5)', transition: 'all .35s cubic-bezier(.22,1,.36,1)' }}>
                  <Typography sx={{ ...label, fontSize: 10, color: T.accentDark, mb: 0.75 }}>Deliverable {k + 1}</Typography>
                  <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 18.5, lineHeight: 1.35, color: T.ink }}>{d}</Typography>
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Box>
      {product && (
        <Reveal delay={0.2}>
          <Box component={NextLink} href={`/solutions/${product.key}`} sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, p: { xs: 2.5, md: 3 }, borderRadius: '22px', textDecoration: 'none', ...gradBorder('#fff', 0.5), '&:hover .ar': { transform: 'translateX(4px)' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ width: 46, height: 46, borderRadius: '14px', display: 'grid', placeItems: 'center', bgcolor: T.surface, border: `1px solid ${T.line}` }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: product.accent }} /></Box>
              <Box>
                <Typography sx={{ ...label, fontSize: 10, color: T.muted }}>Delivered with</Typography>
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 17, color: T.ink }}>{product.name} <Box component="span" sx={{ fontWeight: 500, color: T.body, fontSize: 15 }}>— {product.hook}</Box></Typography>
              </Box>
            </Box>
            <Box className="ar" sx={{ width: 42, height: 42, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', transition: 'transform .25s' }}><ArrowForwardRoundedIcon /></Box>
          </Box>
        </Reveal>
      )}
    </Section>
  );
}

function Modules({ s }) {
  const reduce = useReducedMotion();
  const mods = s.modules;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((d) => setI((x) => (x + d + mods.length) % mods.length), [mods.length]);
  const m = mods[i];
  return (
    <Section id="covers" tone="surface">
      <SectionHeader id="covers" eyebrow="What it covers" headline={s.kind === 'Hardware' ? 'Sources it connects.' : 'Modules, at a glance.'} />
      {/* desktop: tabs + dark panel */}
      <Box onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} sx={{ display: { xs: 'none', md: 'grid' }, gridTemplateColumns: '0.85fr 1.15fr', gap: 3, alignItems: 'stretch' }}>
        <Box role="tablist" aria-orientation="vertical" aria-label="Modules" sx={{ display: 'grid', gap: 0.75, alignContent: 'start', p: 0.75, borderRadius: '22px', bgcolor: '#fff', border: `1px solid ${T.lineSolid}`, boxShadow: '0 20px 40px -36px rgba(6,46,40,.5)' }}>
          {mods.map((mm, k) => {
            const on = k === i;
            return (
              <Box key={mm.title} component="button" type="button" role="tab" aria-selected={on} id={`mod-tab-${k}`} aria-controls="mod-panel" onClick={() => setI(k)}
                onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); go(1); } if (e.key === 'ArrowUp') { e.preventDefault(); go(-1); } }}
                sx={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 1.5, px: 2, py: 1.6, borderRadius: '15px', border: 0, background: 'transparent', '&:hover': { bgcolor: on ? 'transparent' : T.surface }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } }}>
                {on && <Box component={motion.span} layoutId="mod-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} sx={{ position: 'absolute', inset: 0, borderRadius: '15px', background: 'linear-gradient(135deg, rgba(26,201,159,.13), rgba(46,139,139,.06))', boxShadow: 'inset 0 0 0 1px rgba(26,201,159,.45)' }} />}
                <Box sx={{ position: 'relative', minWidth: 36, height: 28, px: 0.75, borderRadius: '8px', display: 'grid', placeItems: 'center', background: on ? T.gradient : '#EEF4F2', color: on ? '#fff' : T.body, fontFamily: T.head, fontWeight: 700, fontSize: 12, transition: 'all .25s' }}>{mm.code || pad(k + 1)}</Box>
                <Typography sx={{ position: 'relative', flex: 1, fontFamily: T.head, fontWeight: on ? 700 : 600, fontSize: 15.5, color: on ? T.ink : T.body }}>{mm.title}</Typography>
                {mm.status && <StatusPill status={mm.status} sx={{ position: 'relative' }} />}
                {on && !reduce && (
                  <Box key={`bar-${i}`} aria-hidden onAnimationEnd={() => go(1)} sx={{ position: 'absolute', left: 14, right: 14, bottom: 0, height: 2, borderRadius: 2, background: T.gradient, transformOrigin: '0 50%', animation: `${grow} ${DURATION}s linear forwards`, animationPlayState: paused ? 'paused' : 'running' }} />
                )}
              </Box>
            );
          })}
        </Box>
        <Box id="mod-panel" role="tabpanel" aria-labelledby={`mod-tab-${i}`} sx={{ position: 'relative', p: 4.5, borderRadius: '28px', overflow: 'hidden', minHeight: 300, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: darkPanel, boxShadow: '0 40px 80px -44px rgba(6,46,40,.75)' }}>
          <Box aria-hidden sx={dots} />
          <AnimatePresence mode="wait" initial={false}>
            <Box component={motion.div} key={i} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }} sx={{ position: 'relative' }}>
              <Typography aria-hidden sx={{ position: 'absolute', right: 0, top: -110, fontFamily: T.head, fontWeight: 700, fontSize: 110, lineHeight: 1, color: 'rgba(255,255,255,.06)' }}>{m.code || pad(i + 1)}</Typography>
              <Typography sx={{ ...label, color: '#3EE0B5', mb: 1.25 }}>{s.name} · {m.code ? `Module ${m.code}` : `${pad(i + 1)} / ${pad(mods.length)}`}</Typography>
              <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 36, letterSpacing: '-0.02em', color: '#fff', mb: 1.5 }}>{m.title}</Typography>
              {m.status && <Box sx={{ mb: 1.5 }}><StatusPill status={m.status} /></Box>}
              {m.line && <Typography sx={{ fontFamily: T.text, fontSize: 17, lineHeight: 1.7, color: 'rgba(255,255,255,.75)', maxWidth: 480 }}>{m.line}</Typography>}
              <Box sx={{ mt: 3.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ flex: 1, display: 'flex', gap: 0.75 }}>
                  {mods.map((_, k) => <Box key={k} component="button" type="button" aria-label={`Show ${mods[k].title}`} onClick={() => setI(k)} sx={{ cursor: 'pointer', border: 0, p: 0, height: 4, flex: k === i ? 3 : 1, borderRadius: 3, bgcolor: k === i ? '#3EE0B5' : 'rgba(255,255,255,.18)', transition: 'flex .4s, background .3s' }} />)}
                </Box>
                <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 13, color: 'rgba(255,255,255,.55)' }}>{pad(i + 1)} / {pad(mods.length)}</Typography>
              </Box>
            </Box>
          </AnimatePresence>
        </Box>
      </Box>
      {/* mobile: native accordions (work without JavaScript) */}
      <Box sx={{ display: { xs: 'grid', md: 'none' }, gap: 1 }}>
        {mods.map((mm, k) => (
          <Box component="details" key={mm.title} open={k === 0} sx={{ borderRadius: '16px', ...gradBorder('#fff', 0.3), '&[open]': gradBorder('#fff', 0.8), '&[open] .chev': { transform: 'rotate(180deg)' } }}>
            <Box component="summary" sx={{ listStyle: 'none', '&::-webkit-details-marker': { display: 'none' }, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1.25, p: 2 }}>
              <Box sx={{ minWidth: 34, height: 26, px: 0.5, borderRadius: '8px', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', fontFamily: T.head, fontWeight: 700, fontSize: 11.5 }}>{mm.code || pad(k + 1)}</Box>
              <Typography sx={{ flex: 1, fontFamily: T.head, fontWeight: 600, fontSize: 15, color: T.ink }}>{mm.title}</Typography>
              <ExpandMoreRoundedIcon className="chev" sx={{ color: T.muted, transition: 'transform .25s' }} />
            </Box>
            {(mm.line || mm.status) && (
              <Box sx={{ px: 2, pb: 2 }}>
                {mm.status && <StatusPill status={mm.status} sx={{ mb: 1 }} />}
                {mm.line && <Typography sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.6, color: T.body }}>{mm.line}</Typography>}
              </Box>
            )}
          </Box>
        ))}
      </Box>
      {s.plus && (
        <Reveal>
          <Box sx={{ mt: 3, display: 'flex', alignItems: 'flex-start', gap: 1.5, p: 2.25, borderRadius: '18px', ...gradBorder('#fff', 0.4) }}>
            <Box sx={{ width: 34, height: 34, borderRadius: '10px', display: 'grid', placeItems: 'center', flexShrink: 0, background: T.gradient, color: '#fff' }}><AutoAwesomeOutlinedIcon sx={{ fontSize: 18 }} /></Box>
            <Typography sx={{ fontFamily: T.text, fontSize: 15, lineHeight: 1.6, color: T.body, pt: 0.5 }}>
              <Box component="b" sx={{ color: T.ink }}>{/^Hardware:/i.test(s.plus) ? 'Hardware · ' : 'Also included · '}</Box>{s.plus.replace(/^Hardware:\s*/i, '')}
            </Typography>
          </Box>
        </Reveal>
      )}
    </Section>
  );
}

function Covers({ s, related }) {
  if ((s.modules || []).length) return <Modules s={s} />;
  if ((s.deliverables || []).length) return <Deliverables s={s} product={s.product && related.find((r) => r.key === s.product)} />;
  return null;
}

/* ── see it (dark band) ──────────────────────────────────────────────────── */
function SeeIt({ s }) {
  if (!s.visual) return null;
  return (
    <Section id="see-it" tone="dark" orbs>
      <SectionHeader id="see-it" eyebrow="See it" headline={`${s.name}, in practice.`} dark />
      <Reveal>
        <Box sx={{ position: 'relative', maxWidth: 1020, mx: 'auto', perspective: '1600px' }}>
          <Box aria-hidden sx={{ position: 'absolute', inset: '-8% 4%', background: 'radial-gradient(closest-side, rgba(26,201,159,.32), transparent 70%)', filter: 'blur(16px)' }} />
          <Box sx={{ position: 'relative', transform: { md: 'rotateX(6deg)' }, transformOrigin: '50% 100%', transition: 'transform .7s cubic-bezier(.22,1,.36,1)', '&:hover': { transform: 'none' } }}>
            <BrowserFrame dark accent={s.accent} height={{ xs: 240, md: 440 }} caption={visualCaption(s)}><ProductVisual s={s} /></BrowserFrame>
          </Box>
        </Box>
      </Reveal>
    </Section>
  );
}

/* ── how it works: animated pilot rail ───────────────────────────────────── */
function HowItWorks() {
  const reduce = useReducedMotion();
  const [k, setK] = useState(0);
  const [hold, setHold] = useState(false);
  const n = ENGAGEMENT_STEPS.length;
  useEffect(() => {
    if (reduce || hold) return undefined;
    const t = setInterval(() => setK((x) => (x + 1) % n), 1800);
    return () => clearInterval(t);
  }, [reduce, hold, n]);
  return (
    <Section id="how" tone="mint">
      <SectionHeader id="how" eyebrow="How it works" headline="Start with a scoped pilot." />
      <Box onMouseLeave={() => setHold(false)} sx={{ position: 'relative', p: { xs: 2.5, md: 4 }, borderRadius: '28px', ...gradBorder('#fff', 0.45), boxShadow: '0 30px 60px -48px rgba(6,46,40,.6)' }}>
        <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', left: 'calc(10% + 16px)', right: 'calc(10% + 16px)', top: { md: 'calc(32px + 26px)' }, height: '3px', borderRadius: 3, bgcolor: T.lineSolid }}>
          <Box component={motion.div} initial={false} animate={{ scaleX: k / (n - 1) }} transition={{ duration: reduce ? 0 : 0.6, ease }} sx={{ height: '100%', borderRadius: 3, background: T.gradient, transformOrigin: '0 50%' }} />
        </Box>
        <Box component="ol" sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: `repeat(${n}, 1fr)` }, gap: { xs: 1.5, md: 1 } }}>
          {ENGAGEMENT_STEPS.map((st, j) => {
            const done = j <= k; const on = j === k;
            return (
              <Box component="li" key={st} tabIndex={0} onMouseEnter={() => { setHold(true); setK(j); }} onFocus={() => { setHold(true); setK(j); }}
                sx={{ display: 'flex', flexDirection: { xs: 'row', md: 'column' }, alignItems: 'center', textAlign: { md: 'center' }, gap: { xs: 1.5, md: 1.5 }, p: { xs: 1, md: 0 }, cursor: 'default', outline: 'none', '&:focus-visible .nd': { outline: `3px solid ${T.accent}`, outlineOffset: 3 } }}>
                <Box className="nd" sx={{ position: 'relative', width: 52, height: 52, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', fontFamily: T.head, fontWeight: 700, fontSize: 17, transition: 'all .4s',
                  background: done ? T.gradient : '#fff', color: done ? '#fff' : T.muted, border: done ? 0 : `1.5px solid ${T.lineSolid}`, boxShadow: on ? '0 0 0 8px rgba(26,201,159,.16), 0 14px 28px -12px rgba(26,201,159,.7)' : 'none' }}>
                  {done && !on ? <CheckRoundedIcon sx={{ fontSize: 22 }} /> : j + 1}
                </Box>
                <Box>
                  <Typography sx={{ ...label, fontSize: 9.5, color: on ? T.accentDark : T.muted, mb: 0.25 }}>Step {j + 1}</Typography>
                  <Typography sx={{ fontFamily: T.head, fontWeight: on ? 700 : 600, fontSize: 15.5, lineHeight: 1.3, color: on ? T.ink : T.body, transition: 'color .3s' }}>{st}</Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
        <Typography sx={{ mt: { xs: 2.5, md: 3.5 }, pt: 2.5, borderTop: `1px dashed ${T.lineSolid}`, fontFamily: T.text, fontSize: 14, color: T.body, textAlign: { md: 'center' } }}>
          Annual platform subscription based on agreed scope, a one-time implementation fee and optional add-ons. <Box component="b" sx={{ color: T.ink }}>Pricing follows scoping.</Box>
        </Typography>
      </Box>
    </Section>
  );
}

/* ── standards ───────────────────────────────────────────────────────────── */
function StandardsBlock({ s }) {
  if (!(s.standards || []).length) return null;
  return (
    <Section id="standards" tone="white">
      <SectionHeader id="standards" eyebrow="Standards" headline="Frameworks this work aligns with." />
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)', md: `repeat(${Math.min(s.standards.length, 5)}, 1fr)` }, gap: 1.5 }}>
        {s.standards.map((x, k) => (
          <Reveal as="li" key={x} delay={0.05 * k}>
            <Box sx={{ position: 'relative', height: '100%', p: 2.25, borderRadius: '18px', ...gradBorder('#fff', 0.3), transition: 'all .3s cubic-bezier(.22,1,.36,1)', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 24px 40px -28px rgba(6,46,40,.55)', ...gradBorder('#fff', 0.9) }, '&:hover .bar': { transform: 'scaleX(1)' } }}>
              <Box className="bar" aria-hidden sx={{ position: 'absolute', left: 16, right: 16, top: 0, height: 2, borderRadius: 2, background: T.gradient, transform: 'scaleX(0)', transition: 'transform .35s' }} />
              <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 12, color: 'rgba(26,201,159,.8)', mb: 0.75 }}>{pad(k + 1)}</Typography>
              <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 15.5, lineHeight: 1.3, color: T.ink }}>{x}</Typography>
            </Box>
          </Reveal>
        ))}
      </Box>
      <Typography sx={{ mt: 2.5, fontFamily: T.text, fontSize: 13, color: T.muted, display: 'flex', gap: 1, alignItems: 'flex-start' }}>
        <InfoOutlinedIcon sx={{ fontSize: 16, mt: '2px' }} />Framework experience or support does not mean certification, accreditation, regulatory endorsement or registry partnership.
      </Typography>
    </Section>
  );
}

function Faqs({ s }) {
  if (!(s.faqs || []).length) return null;
  return (
    <Section id="faqs" tone="surface">
      <SectionHeader id="faqs" eyebrow="FAQs" headline="Questions we hear." />
      <Box sx={{ display: 'grid', gap: 1, maxWidth: 860 }}>
        {s.faqs.map((f) => (
          <Box component="details" key={f.q} sx={{ borderRadius: '16px', ...gradBorder('#fff', 0.35), p: 2.25 }}>
            <Box component="summary" sx={{ cursor: 'pointer', fontFamily: T.head, fontWeight: 600, fontSize: 16, color: T.ink }}>{f.q}</Box>
            <Typography sx={{ mt: 1.25, fontFamily: T.text, fontSize: 15, lineHeight: 1.7, color: T.body }}>{f.a}</Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}

/* ── related ─────────────────────────────────────────────────────────────── */
function Related({ related }) {
  if (!related.length) return null;
  return (
    <Section id="related" tone="surface">
      <SectionHeader id="related" eyebrow="Related" headline="Often paired with." />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: 2.5 }}>
        {related.map((r, k) => {
          const Icon = SERVICE_ICON[r.key];
          return (
            <Reveal key={r.key} delay={0.06 * k} sx={{ height: '100%' }}>
              <Box component={NextLink} href={`/solutions/${r.key}`} sx={{ position: 'relative', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column', textDecoration: 'none', p: 3, borderRadius: '24px', ...gradBorder('#fff', 0.35), boxShadow: '0 24px 48px -40px rgba(6,46,40,.55)', transition: 'all .4s cubic-bezier(.22,1,.36,1)',
                '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 40px 70px -40px rgba(6,46,40,.65)', ...gradBorder('#fff', 0.9) }, '&:hover .ic': { background: T.gradient, color: '#fff' }, '&:hover .ar': { background: T.gradient, color: '#fff', transform: 'rotate(45deg)' } }}>
                {r.n && <Typography aria-hidden sx={{ position: 'absolute', right: 20, top: 10, fontFamily: T.head, fontWeight: 700, fontSize: 56, lineHeight: 1, color: 'rgba(26,201,159,.08)' }}>{r.n}</Typography>}
                <Box className="ic" sx={{ position: 'relative', width: 48, height: 48, borderRadius: '15px', display: 'grid', placeItems: 'center', mb: 2.25, background: 'linear-gradient(135deg, rgba(26,201,159,.14), rgba(46,139,139,.06))', color: T.accentDark, transition: 'all .35s' }}>
                  {Icon ? <Icon sx={{ fontSize: 23 }} /> : <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: r.accent }} />}
                </Box>
                <Typography sx={{ ...label, fontSize: 10, color: T.accentDark, mb: 0.75 }}>{kindLabel(r)}</Typography>
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 18.5, lineHeight: 1.3, color: T.ink, mb: 1 }}>{r.name}</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.6, color: T.body, mb: 2.5 }}>{r.hook}</Typography>
                <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography sx={{ fontFamily: T.text, fontWeight: 600, fontSize: 14, color: T.accentDark }}>Explore</Typography>
                  <Box className="ar" sx={{ width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center', border: `1px solid ${T.lineSolid}`, color: T.accentDark, transition: 'all .35s' }}><ArrowOutwardRoundedIcon sx={{ fontSize: 17 }} /></Box>
                </Box>
              </Box>
            </Reveal>
          );
        })}
      </Box>
    </Section>
  );
}

/* ── closing ─────────────────────────────────────────────────────────────── */
function Closing({ s }) {
  return (
    <Section id="closing" tone="dark" orbs py={{ xs: 8, md: 11 }}>
      <Reveal>
        <Box sx={{ position: 'relative', overflow: 'hidden', maxWidth: 980, mx: 'auto', textAlign: 'center', p: { xs: 3.5, md: 6 }, borderRadius: '32px', bgcolor: 'rgba(255,255,255,.05)', border: `1px solid ${T.darkLine}`, backdropFilter: 'blur(10px)' }}>
          <Box aria-hidden sx={{ position: 'absolute', left: '50%', top: '-60%', width: '80%', height: '120%', transform: 'translateX(-50%)', background: 'radial-gradient(closest-side, rgba(26,201,159,.3), transparent 70%)', pointerEvents: 'none' }} />
          <Box sx={{ position: 'relative' }}>
            <Typography sx={{ ...label, color: '#3EE0B5', mb: 1.5 }}>{s.kind === 'Service' ? 'Discuss a scope' : 'Book a demo'}</Typography>
            <Typography component="h2" id="closing-title" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 28, md: 42 }, letterSpacing: '-0.02em', lineHeight: 1.18, color: '#fff', mb: 1.75, maxWidth: 720, mx: 'auto' }}>
              {s.kind === 'Service' ? `Scope ${s.name} for your organisation.` : `See ${s.name} with your own boundary in mind.`}
            </Typography>
            <Typography sx={{ fontFamily: T.text, fontSize: 16, color: 'rgba(255,255,255,.72)', mb: 4 }}>Pricing follows scoping. Security, residency and SSO are confirmed at scoping.</Typography>
            <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
              <CtaButton href={s.lead.href}>{s.lead.label}</CtaButton>
              <CtaButton href="/contact-us" variant="secondary" dark>Request product information</CtaButton>
            </Box>
            {s.updatedAt && <Typography sx={{ mt: 4, fontFamily: T.text, fontSize: 12.5, color: 'rgba(255,255,255,.45)' }}>Last updated {new Date(s.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</Typography>}
          </Box>
        </Box>
      </Reveal>
      <Box sx={{ mt: 4, textAlign: 'center' }}><ArrowLink href="/solutions" dark>All solutions</ArrowLink></Box>
    </Section>
  );
}

export default function SolutionDetail({ s, related = [] }) {
  return (
    <Box component="main" sx={{ bgcolor: '#fff' }}>
      <Hero s={s} related={related} />
      <Solves s={s} />
      <Covers s={s} related={related} />
      <SeeIt s={s} />
      <HowItWorks />
      <StandardsBlock s={s} />
      <Faqs s={s} />
      <Related related={related} />
      <Closing s={s} />
    </Box>
  );
}
