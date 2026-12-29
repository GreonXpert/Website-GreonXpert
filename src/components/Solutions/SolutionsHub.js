'use client';
// Solutions hub per brief "03 · Solutions": hero, solution finder, software
// showcase, infrastructure, a 3×3 services grid, standards, industries, and
// how engagements start. Brand palette (mint / teal / deep green); product
// accents appear only as small dots (brief §9).
import React, { useCallback, useEffect, useState } from 'react';
import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { T, Section, SectionHeader, Eyebrow, GradientHeadline, Reveal, CtaButton } from '../Home/common';
import { StatusPill, BrowserFrame, ProductVisual, visualCaption, gradBorder } from './shared';
import ServicesExplorer from './ServicesExplorer';
import { InfraShowcase, StandardsExplorer, IndustriesShowcase } from './HubSections';
import { fill, tint, useContent } from '../../site/runtime';
import { Sec } from '../../site/SiteProvider';
import pageCopy from '../../content/solutions';

const href = (s) => `/solutions/${s.key}`;
const ease = [0.22, 1, 0.36, 1];
const gradText = { background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' };
const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };


const scrollTo = (sel) => (e) => { e.preventDefault(); document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' }); };

/* ── 1. Hero ─────────────────────────────────────────────────────────────── */
function PlatformCard({ software, hardware, services }) {
  const tx = useContent(pageCopy, 'ui.platformCard');
  const Row = ({ to, k, title, children, delay }) => (
    <Box component={motion.a} href={to} onClick={scrollTo(to)}
      initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease, delay }}
      sx={{ position: 'relative', display: 'grid', gridTemplateColumns: '34px 1fr auto', alignItems: 'center', gap: 1.5, p: 1.75, borderRadius: '14px', textDecoration: 'none', bgcolor: 'var(--gx-card)', border: `1px solid ${T.lineSolid}`, transition: 'all .3s cubic-bezier(.22,1,.36,1)',
        '&:hover': { borderColor: 'rgb(var(--gx-accent-rgb) / .55)', boxShadow: '0 18px 36px -24px rgb(var(--gx-dark-rgb) / .5)', transform: 'translateX(-4px)' }, '&:hover .go': { opacity: 1, transform: 'none' } }}>
      <Box sx={{ width: 34, height: 34, borderRadius: '10px', display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg, rgb(var(--gx-accent-rgb) / .16), rgb(var(--gx-teal-rgb) / .08))', color: T.accentDark, fontFamily: T.head, fontWeight: 700, fontSize: 13 }}>{k}</Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography sx={{ ...label, fontSize: 10, color: T.muted, mb: 0.4 }}>{title}</Typography>
        {children}
      </Box>
      <ArrowForwardRoundedIcon className="go" sx={{ fontSize: 18, color: T.accentDark, opacity: 0, transform: 'translateX(-6px)', transition: 'all .25s' }} />
    </Box>
  );
  return (
    <Box sx={{ position: 'relative' }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: '-10% -6%', background: 'radial-gradient(closest-side, rgb(var(--gx-accent-rgb) / .22), transparent 70%)', filter: 'blur(10px)' }} />
      <Box sx={{ position: 'relative', p: { xs: 2, md: 2.5 }, borderRadius: '24px', ...gradBorder('rgb(var(--gx-card-rgb) / .86)', 0.7), backdropFilter: 'blur(14px)', boxShadow: '0 40px 80px -48px rgb(var(--gx-dark-rgb) / .6)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, px: 0.5 }}>
          <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 15, color: T.ink }}>{tx.theGreonPlatform}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, ...label, fontSize: 10, color: T.accentDark }}>
            <Box component="span" sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: T.accent, boxShadow: '0 0 0 4px rgb(var(--gx-accent-rgb) / .18)' }} />{tx.governed}
          </Box>
        </Box>
        <Box sx={{ display: 'grid', gap: 1 }}>
          <Row to="#software" k="01" title={tx.applications} delay={0.2}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
              {software.map((s) => (
                <Box key={s.key} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.6, fontFamily: T.head, fontWeight: 600, fontSize: 13.5, color: T.ink }}>
                  <Box component="span" sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: s.accent }} />{s.name}
                </Box>
              ))}
            </Box>
          </Row>
          <Row to="#infrastructure" k="02" title={tx.connectedData} delay={0.3}>
            <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 13.5, color: T.ink }}>{hardware.map((h) => h.name).join(' · ')}</Typography>
          </Row>
          <Row to="#services" k="03" title={tx.advisoryServices} delay={0.4}>
            <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 13.5, color: T.ink }}>
              <Box component="span" sx={gradText}>{services.length}{' '}{tx.serviceAreas}</Box>{' '}{tx.measureDisclose}
            </Typography>
          </Row>
        </Box>
        <Box sx={{ mt: 1.5, py: 1.1, borderRadius: '12px', textAlign: 'center', background: T.gradient, color: 'var(--gx-onDark)', fontFamily: T.text, fontWeight: 600, fontSize: 12.5, letterSpacing: '.04em' }}>
          {tx.oneGovernedDataFoundation}
        </Box>
      </Box>
    </Box>
  );
}

function Hero({ software, hardware, services }) {
  const hub = useContent(pageCopy, 'hub');
  const tx = useContent(pageCopy, 'ui.hero');
  const h = hub.hero;
  return (
    <Sec id="solutions.hero"><Box component="section" id="hero" aria-labelledby="hero-title" sx={{
      position: 'relative', overflow: 'hidden', pt: { xs: 14, md: 17 }, pb: { xs: 8, md: 12 },
      background: 'radial-gradient(900px 520px at 92% 0%, rgb(var(--gx-accent-rgb) / 0.16), transparent 60%), radial-gradient(700px 420px at -10% 100%, rgb(var(--gx-teal-rgb) / 0.10), transparent 60%), linear-gradient(180deg, var(--gx-surface) 0%, var(--gx-card) 100%)',
    }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.55, backgroundImage: `linear-gradient(${T.lineSolid} 1px, transparent 1px), linear-gradient(90deg, ${T.lineSolid} 1px, transparent 1px)`, backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 70% 30%, #000 10%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at 70% 30%, #000 10%, transparent 70%)' }} />
      <Box sx={{ position: 'relative', maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.12fr 0.88fr' }, gap: { xs: 6, md: 8 }, alignItems: 'center' }}>
        <Box>
          <Reveal><Eyebrow>{h.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.08}><GradientHeadline as="h1" id="hero-title" text={h.headline} sx={{ fontSize: { xs: 32, sm: 42, md: 46, lg: 54 }, mb: 2.5 }} /></Reveal>
          <Reveal delay={0.16}><Typography sx={{ fontFamily: T.text, fontSize: { xs: 16.5, md: 18.5 }, lineHeight: 1.7, color: T.body, maxWidth: 560, mb: 4 }}>{h.teaser}</Typography></Reveal>
          <Reveal delay={0.24}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <CtaButton href={h.primaryCta.href}>{h.primaryCta.label}</CtaButton>
              <Box component="a" href="#finder" onClick={scrollTo('#finder')}
                sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 3, minHeight: 52, borderRadius: '999px', border: `1.5px solid ${T.accent}`, color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 15.5, textDecoration: 'none', bgcolor: 'rgb(var(--gx-card-rgb) / .7)', transition: 'all .25s', '&:hover': { bgcolor: 'rgb(var(--gx-accent-rgb) / .08)' }, '&:hover .dn': { transform: 'translateY(3px)' } }}>
                {h.secondaryCta.label} <Box component="span" className="dn" aria-hidden sx={{ transition: 'transform .25s' }}>↓</Box>
              </Box>
            </Box>
          </Reveal>
          <Reveal delay={0.32}>
            <Box sx={{ mt: 5, display: 'flex', gap: { xs: 3, md: 5 }, flexWrap: 'wrap' }}>
              {[[software.length, tx.applications], [hardware.length, tx.dataLayer], [services.length, tx.serviceAreas]].map(([n, t]) => (
                <Box key={t}>
                  <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 30, lineHeight: 1, ...gradText }}>{n}</Typography>
                  <Typography sx={{ mt: 0.5, fontFamily: T.text, fontSize: 13, color: T.muted }}>{t}</Typography>
                </Box>
              ))}
            </Box>
          </Reveal>
        </Box>
        <PlatformCard software={software} hardware={hardware} services={services} />
      </Box>
    </Box></Sec>
  );
}

/* ── 2. Solution finder ──────────────────────────────────────────────────── */
function MiniCard({ s, note }) {
  const tx = useContent(pageCopy, 'ui.miniCard');
  if (!s) return null;
  return (
    <Box component={NextLink} href={href(s)} sx={{
      display: 'block', textDecoration: 'none', p: 2.25, borderRadius: '14px', bgcolor: 'rgb(var(--gx-onDark-rgb) / .06)', border: '1px solid rgb(var(--gx-onDark-rgb) / .12)',
      transition: 'all .3s', '&:hover': { bgcolor: 'rgb(var(--gx-onDark-rgb) / .1)', borderColor: 'rgb(var(--gx-mint-rgb) / .5)' }, '&:hover .ar': { transform: 'translate(2px,-2px)' },
    }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mb: 0.75 }}>
        <Typography sx={{ ...label, fontSize: 10, color: 'rgb(var(--gx-onDark-rgb) / .55)' }}>
          {s.kind === 'Service' ? fill(tx.serviceValue, { value: s.n || '' }) : s.kind === 'Hardware' ? tx.infrastructure : tx.application}
        </Typography>
        <ArrowOutwardRoundedIcon className="ar" sx={{ fontSize: 17, color: 'var(--gx-mint)', transition: 'transform .25s' }} />
      </Box>
      <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 16, color: 'var(--gx-onDark)', lineHeight: 1.3, display: 'flex', alignItems: 'center', gap: 0.75 }}>
        {s.kind !== 'Service' && <Box component="span" sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: s.accent, flexShrink: 0 }} />}
        <span>{s.name}{note ? <Box component="span" sx={{ fontWeight: 500, color: 'rgb(var(--gx-onDark-rgb) / .55)' }}> ({note})</Box> : null}</span>
      </Typography>
      <Typography sx={{ mt: 0.5, fontFamily: T.text, fontSize: 13.5, lineHeight: 1.55, color: 'rgb(var(--gx-onDark-rgb) / .7)' }}>{s.hook}</Typography>
    </Box>
  );
}

function Finder({ byKey }) {
  const hub = useContent(pageCopy, 'hub');
  const tx = useContent(pageCopy, 'ui.finder');
  const f = hub.finder;
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const row = f.rows[i] || f.rows[0];
  if (!row) return null;
  return (
    <Sec id="solutions.finder"><Section id="finder" tone="white">
      <SectionHeader id="finder" eyebrow={f.eyebrow} headline={f.headline} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.95fr 1.05fr' }, gap: { xs: 2.5, md: 4 }, alignItems: 'stretch' }}>
        <Box role="tablist" aria-label={tx.chooseYourChallengeAria} aria-orientation="vertical" sx={{ display: 'grid', gap: 1, alignContent: 'start' }}>
          <Typography sx={{ ...label, color: T.muted, mb: 0.5 }}>{tx.ifYouSay}</Typography>
          {f.rows.map((r, k) => {
            const on = k === i;
            return (
              <Box key={r.say} component="button" type="button" role="tab" aria-selected={on} id={`finder-tab-${k}`} aria-controls="finder-panel"
                onClick={() => setI(k)}
                onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setI((k + 1) % f.rows.length); } if (e.key === 'ArrowUp') { e.preventDefault(); setI((k - 1 + f.rows.length) % f.rows.length); } }}
                sx={{
                  position: 'relative', overflow: 'hidden', textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1.5, p: 2, borderRadius: '14px',
                  ...(on ? gradBorder('var(--gx-surface)', 0.9) : { border: `1px solid ${T.lineSolid}`, bgcolor: 'var(--gx-card)' }),
                  boxShadow: on ? '0 18px 36px -28px rgb(var(--gx-dark-rgb) / .55)' : 'none',
                  fontFamily: T.text, fontSize: 15, fontWeight: on ? 600 : 500, color: on ? T.ink : T.body, transition: 'all .25s',
                  '&::before': { content: '""', position: 'absolute', left: 0, top: 10, bottom: 10, width: 3, borderRadius: 3, background: T.gradient, transform: on ? 'scaleY(1)' : 'scaleY(0)', transition: 'transform .3s' },
                  '&:hover': { borderColor: 'rgb(var(--gx-accent-rgb) / .45)' }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 },
                }}>
                <tx.chatBubbleIcon sx={{ fontSize: 19, color: on ? T.accentDark : T.muted, flexShrink: 0 }} />
                <Box component="span" sx={{ flex: 1 }}>“{r.say}”</Box>
                <ArrowForwardRoundedIcon sx={{ fontSize: 18, color: T.accentDark, opacity: on ? 1 : 0, transform: on ? 'none' : 'translateX(-6px)', transition: 'all .25s' }} />
              </Box>
            );
          })}
        </Box>
        <Box id="finder-panel" role="tabpanel" aria-labelledby={`finder-tab-${i}`} sx={{
          position: 'relative', overflow: 'hidden', p: { xs: 2.5, md: 3.5 }, borderRadius: '24px', color: 'var(--gx-onDark)',
          background: `radial-gradient(520px 300px at 100% 0%, rgb(var(--gx-accent-rgb) / .28), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, var(--gx-dark3) 100%)`,
          boxShadow: '0 40px 80px -40px rgb(var(--gx-dark-rgb) / .7)',
        }}>
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.18, backgroundImage: 'radial-gradient(rgb(var(--gx-card-rgb) / .5) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)' }} />
          <Box sx={{ position: 'relative' }}>
            <Typography sx={{ ...label, color: 'var(--gx-mint)', mb: 2.25 }}>{tx.wePointYouTo}</Typography>
            <AnimatePresence mode="wait" initial={false}>
              <Box component={motion.div} key={i} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }}>
                <Box sx={{ display: 'grid', gap: 1.25 }}>
                  {row.products.map((k) => <MiniCard key={k} s={byKey[k]} note={row.productNote} />)}
                  <Box aria-hidden sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'rgb(var(--gx-onDark-rgb) / .4)', ...label, fontSize: 10 }}>
                    <Box sx={{ flex: 1, height: '1px', bgcolor: 'rgb(var(--gx-onDark-rgb) / .14)' }} />{tx.with}<Box sx={{ flex: 1, height: '1px', bgcolor: 'rgb(var(--gx-onDark-rgb) / .14)' }} />
                  </Box>
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: row.services.length > 1 ? '1fr 1fr' : '1fr' }, gap: 1.25 }}>
                    {row.services.map((k) => <MiniCard key={k} s={byKey[k]} />)}
                  </Box>
                </Box>
                <Box sx={{ mt: 3 }}><CtaButton href={tx.contactUsLink}>{row.button}</CtaButton></Box>
              </Box>
            </AnimatePresence>
          </Box>
        </Box>
      </Box>
    </Section></Sec>
  );
}

/* ── 3. Software showcase ────────────────────────────────────────────────── */
const DURATION = 8;
const grow = keyframes`from{transform:scaleX(0)}to{transform:scaleX(1)}`;

function SoftwareShowcase({ software }) {
  const tx = useContent(pageCopy, 'ui.softwareShowcase');
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = software.length;
  const go = useCallback((d) => setI((x) => (x + d + n) % n), [n]);
  const s = software[i];
  useEffect(() => { setI((x) => Math.min(x, n - 1)); }, [n]);
  if (!s) return null;

  return (
    <Box onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {/* selector */}
      <Box role="tablist" aria-label={tx.applicationsAria} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: `repeat(${n}, 1fr)` }, gap: 1, p: 0.75, mb: 3, borderRadius: '18px', bgcolor: 'rgb(var(--gx-onDark-rgb) / .05)', border: `1px solid ${T.darkLine}` }}>
        {software.map((x, k) => {
          const on = k === i;
          return (
            <Box key={x.key} component="button" type="button" role="tab" aria-selected={on} id={`sw-tab-${k}`} aria-controls="sw-panel" onClick={() => setI(k)}
              onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } }}
              sx={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', textAlign: 'left', p: { xs: 1.5, md: 2 }, borderRadius: '13px', border: 0,
                bgcolor: on ? 'rgb(var(--gx-onDark-rgb) / .1)' : 'transparent', boxShadow: on ? 'inset 0 0 0 1px rgb(var(--gx-mint-rgb) / .35)' : 'none', transition: 'background .3s',
                '&:hover': { bgcolor: on ? 'rgb(var(--gx-onDark-rgb) / .1)' : 'rgb(var(--gx-onDark-rgb) / .05)' }, '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: x.accent, boxShadow: on ? `0 0 0 4px ${tint(x.accent, '33')}` : 'none', transition: 'box-shadow .3s' }} />
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 15, md: 16.5 }, color: on ? 'var(--gx-onDark)' : 'rgb(var(--gx-onDark-rgb) / .65)' }}>{x.name}</Typography>
                <Typography sx={{ ml: 'auto', fontFamily: T.head, fontWeight: 600, fontSize: 12, color: 'rgb(var(--gx-onDark-rgb) / .35)' }}>0{k + 1}</Typography>
              </Box>
              <Typography sx={{ display: { xs: 'none', md: 'block' }, mt: 0.5, pl: 2, fontFamily: T.text, fontSize: 12.5, color: 'rgb(var(--gx-onDark-rgb) / .5)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{x.hook}</Typography>
              {on && !reduce && (
                <Box key={`bar-${i}`} aria-hidden onAnimationEnd={() => go(1)} sx={{ position: 'absolute', left: 0, bottom: 0, height: 2, width: '100%', background: T.gradient, transformOrigin: '0 50%',
                  animation: `${grow} ${DURATION}s linear forwards`, animationPlayState: paused ? 'paused' : 'running' }} />
              )}
            </Box>
          );
        })}
      </Box>

      {/* panel */}
      <Box id="sw-panel" role="tabpanel" aria-labelledby={`sw-tab-${i}`} sx={{ position: 'relative', borderRadius: '28px', p: { xs: 2.5, md: 4.5 }, overflow: 'hidden',
        background: 'linear-gradient(160deg, rgb(var(--gx-onDark-rgb) / .07), rgb(var(--gx-onDark-rgb) / .02))', border: `1px solid ${T.darkLine}`, backdropFilter: 'blur(10px)' }}>
        <Box aria-hidden sx={{ position: 'absolute', right: '-10%', top: '-30%', width: '60%', height: '120%', background: 'radial-gradient(closest-side, rgb(var(--gx-accent-rgb) / .22), transparent 70%)', pointerEvents: 'none' }} />
        <AnimatePresence mode="wait" initial={false}>
          <Box component={motion.div} key={s.key} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }}
            sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.95fr 1.05fr' }, gap: { xs: 4, md: 6 }, alignItems: 'center' }}>
            <Box>
              <Typography sx={{ ...label, color: 'var(--gx-mint)', mb: 1.5 }}>{tx.application}{' '}{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</Typography>
              <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 30, md: 40 }, letterSpacing: '-0.02em', lineHeight: 1.1, color: 'var(--gx-onDark)', mb: 1.25, display: 'flex', alignItems: 'center', gap: 1.25 }}>
                <Box component="span" aria-hidden sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: s.accent, flexShrink: 0 }} />{s.name}
              </Typography>
              <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: { xs: 17, md: 19 }, lineHeight: 1.4, mb: 1.5, background: 'linear-gradient(90deg, var(--gx-mint), var(--gx-tintH))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{s.hook}</Typography>
              <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.7, color: 'rgb(var(--gx-onDark-rgb) / .72)', mb: 2.25, maxWidth: 520 }}>{s.summary}</Typography>
              {(s.pills || []).length > 0 && <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2.5 }}>{s.pills.map((p) => <StatusPill key={p.label} label={p.label} status={p.status} />)}</Box>}
              {(s.modules || []).length > 0 && (
                <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mb: 3.5, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, columnGap: 2, rowGap: 1.1 }}>
                  {s.modules.map((m) => (
                    <Box component="li" key={m.title} sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: T.text, fontSize: 14, color: 'rgb(var(--gx-onDark-rgb) / .88)' }}>
                      <Box component="span" sx={{ width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-mint-rgb) / .15)', flexShrink: 0 }}>
                        <CheckRoundedIcon sx={{ fontSize: 13, color: 'var(--gx-mint)' }} />
                      </Box>
                      {m.code ? <Box component="span" sx={{ color: 'rgb(var(--gx-onDark-rgb) / .45)', fontWeight: 600 }}>{m.code}</Box> : null}{m.title}
                    </Box>
                  ))}
                </Box>
              )}
              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                <CtaButton href={href(s)}>{tx.explore}{' '}{s.name}</CtaButton>
                <CtaButton href={tx.contactUsLink} variant="secondary" dark>{tx.bookADemo}</CtaButton>
              </Box>
            </Box>
            <Box sx={{ perspective: '1400px' }}>
              <Box sx={{ transform: { md: 'rotateY(-7deg) rotateX(3deg)' }, transformStyle: 'preserve-3d', transition: 'transform .6s cubic-bezier(.22,1,.36,1)', '&:hover': { transform: { md: 'rotateY(0) rotateX(0)' } } }}>
                <BrowserFrame dark accent={s.accent} height={{ xs: 230, md: 340 }} caption={visualCaption(s)}><ProductVisual s={s} /></BrowserFrame>
              </Box>
            </Box>
          </Box>
        </AnimatePresence>
      </Box>
    </Box>
  );
}

/* ── 8. Engagement + closing ─────────────────────────────────────────────── */
function Engagement() {
  const hub = useContent(pageCopy, 'hub');
  const ENGAGEMENT_STEPS = useContent(pageCopy, 'steps');
  const e = hub.engagement;
  return (
    <Sec id="solutions.engagement"><Section id="engagement" tone="dark" orbs>
      <SectionHeader id="engagement" eyebrow={e.eyebrow} headline={e.headline} dark />
      <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(5, 1fr)' }, gap: { xs: 1.5, md: 0 }, position: 'relative' }}>
        {ENGAGEMENT_STEPS.map((st, i) => (
          <Reveal as="li" key={st} delay={0.07 * i}>
            <Box sx={{ position: 'relative', pr: { md: 2 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                <Box sx={{ width: 42, height: 42, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', fontFamily: T.head, fontWeight: 700, fontSize: 15, flexShrink: 0, boxShadow: '0 0 0 6px rgb(var(--gx-accent-rgb) / .15)' }}>{i + 1}</Box>
                {i < ENGAGEMENT_STEPS.length - 1 && <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, flex: 1, height: 2, ml: 1.5, background: 'linear-gradient(90deg, rgb(var(--gx-mint-rgb) / .6), rgb(var(--gx-mint-rgb) / .1))' }} />}
              </Box>
              <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 16, color: 'var(--gx-onDark)', lineHeight: 1.35 }}>{st}</Typography>
            </Box>
          </Reveal>
        ))}
      </Box>
      <Reveal delay={0.2}>
        <Box sx={{ mt: { xs: 5, md: 7 }, p: { xs: 2.5, md: 3.5 }, borderRadius: '22px', bgcolor: 'rgb(var(--gx-onDark-rgb) / .05)', border: `1px solid ${T.darkLine}`, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, alignItems: { md: 'center' }, justifyContent: 'space-between' }}>
          <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.7, color: 'rgb(var(--gx-onDark-rgb) / .8)', maxWidth: 620 }}>{e.commercial}</Typography>
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            <CtaButton href={e.primaryCta.href}>{e.primaryCta.label}</CtaButton>
            <CtaButton href={e.secondaryCta.href} variant="secondary" dark>{e.secondaryCta.label}</CtaButton>
          </Box>
        </Box>
      </Reveal>
    </Section></Sec>
  );
}

/* ── page ────────────────────────────────────────────────────────────────── */
export default function SolutionsHub({ solutions = [], ok = true }) {
  const hub = useContent(pageCopy, 'hub');
  const tx = useContent(pageCopy, 'ui.solutionsHub');
  const byKey = Object.fromEntries(solutions.map((s) => [s.key, s]));
  const software = solutions.filter((s) => s.kind === 'Software');
  const hardware = solutions.filter((s) => s.kind === 'Hardware');
  const services = solutions.filter((s) => s.kind === 'Service');

  return (
    <Box component="main" sx={{ bgcolor: 'var(--gx-page)' }}>
      <Hero software={software} hardware={hardware} services={services} />
      {!ok || !solutions.length ? (
        <Sec id="solutions.empty"><Section id="empty" tone="white">
          <Box sx={{ textAlign: 'center', maxWidth: 560, mx: 'auto' }}>
            <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 24, color: T.ink, mb: 1 }}>{tx.weCouldNotLoad}</Typography>
            <Typography sx={{ fontFamily: T.text, color: T.body, mb: 3 }}>{tx.tellUsWhatYou}</Typography>
            <CtaButton href={tx.contactUsLink}>{tx.talkToAnExpert}</CtaButton>
          </Box>
        </Section></Sec>
      ) : (
        <>
          <Finder byKey={byKey} />
          {software.length > 0 && (
            <Sec id="solutions.software"><Section id="software" tone="dark" orbs>
              <SectionHeader id="software" eyebrow={hub.software.eyebrow} headline={hub.software.headline} dark />
              <SoftwareShowcase software={software} />
            </Section></Sec>
          )}
          {hardware.length > 0 && (
            <Sec id="solutions.infrastructure"><Section id="infrastructure" tone="surface">
              <SectionHeader id="infrastructure" eyebrow={hub.infrastructure.eyebrow} headline={hub.infrastructure.headline} />
              <Box sx={{ display: 'grid', gap: 6 }}>{hardware.map((s) => <InfraShowcase key={s.key} s={s} />)}</Box>
            </Section></Sec>
          )}
          {services.length > 0 && (
            <Sec id="solutions.services"><Section id="services" tone="mint">
              <SectionHeader id="services" eyebrow={hub.services.eyebrow} headline={hub.services.headline} teaser={hub.services.teaser} />
              <ServicesExplorer services={services} byKey={byKey} />
            </Section></Sec>
          )}
          <Sec id="solutions.standards"><Section id="standards" tone="surface">
            <SectionHeader id="standards" eyebrow={hub.standards.eyebrow} headline={hub.standards.headline} />
            <StandardsExplorer />
          </Section></Sec>
          <Sec id="solutions.industries"><Section id="industries" tone="white">
            <SectionHeader id="industries" eyebrow={hub.industries.eyebrow} headline={hub.industries.headline} />
            <IndustriesShowcase />
          </Section></Sec>
        </>
      )}
      <Engagement />
    </Box>
  );
}
