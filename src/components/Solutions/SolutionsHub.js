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
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { T, Section, SectionHeader, Eyebrow, GradientHeadline, Reveal, CtaButton, ArrowLink } from '../Home/common';
import { StatusPill, BrowserFrame, ProductVisual, visualCaption, gradBorder } from './shared';
import { hub, ENGAGEMENT_STEPS } from '../../data/solutionsContent';
import ServicesExplorer from './ServicesExplorer';
import { InfraShowcase, StandardsExplorer, IndustriesShowcase } from './HubSections';

const href = (s) => `/solutions/${s.key}`;
const ease = [0.22, 1, 0.36, 1];
const gradText = { background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' };
const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };


const scrollTo = (sel) => (e) => { e.preventDefault(); document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' }); };

/* ── 1. Hero ─────────────────────────────────────────────────────────────── */
function PlatformCard({ software, hardware, services }) {
  const Row = ({ to, k, title, children, delay }) => (
    <Box component={motion.a} href={to} onClick={scrollTo(to)}
      initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease, delay }}
      sx={{ position: 'relative', display: 'grid', gridTemplateColumns: '34px 1fr auto', alignItems: 'center', gap: 1.5, p: 1.75, borderRadius: '14px', textDecoration: 'none', bgcolor: '#fff', border: `1px solid ${T.lineSolid}`, transition: 'all .3s cubic-bezier(.22,1,.36,1)',
        '&:hover': { borderColor: 'rgba(26,201,159,.55)', boxShadow: '0 18px 36px -24px rgba(6,46,40,.5)', transform: 'translateX(-4px)' }, '&:hover .go': { opacity: 1, transform: 'none' } }}>
      <Box sx={{ width: 34, height: 34, borderRadius: '10px', display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg, rgba(26,201,159,.16), rgba(46,139,139,.08))', color: T.accentDark, fontFamily: T.head, fontWeight: 700, fontSize: 13 }}>{k}</Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography sx={{ ...label, fontSize: 10, color: T.muted, mb: 0.4 }}>{title}</Typography>
        {children}
      </Box>
      <ArrowForwardRoundedIcon className="go" sx={{ fontSize: 18, color: T.accentDark, opacity: 0, transform: 'translateX(-6px)', transition: 'all .25s' }} />
    </Box>
  );
  return (
    <Box sx={{ position: 'relative' }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: '-10% -6%', background: 'radial-gradient(closest-side, rgba(26,201,159,.22), transparent 70%)', filter: 'blur(10px)' }} />
      <Box sx={{ position: 'relative', p: { xs: 2, md: 2.5 }, borderRadius: '24px', ...gradBorder('rgba(255,255,255,.86)', 0.7), backdropFilter: 'blur(14px)', boxShadow: '0 40px 80px -48px rgba(6,46,40,.6)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, px: 0.5 }}>
          <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 15, color: T.ink }}>The GreOn platform</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, ...label, fontSize: 10, color: T.accentDark }}>
            <Box component="span" sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: T.accent, boxShadow: '0 0 0 4px rgba(26,201,159,.18)' }} />Governed
          </Box>
        </Box>
        <Box sx={{ display: 'grid', gap: 1 }}>
          <Row to="#software" k="01" title="Applications" delay={0.2}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
              {software.map((s) => (
                <Box key={s.key} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.6, fontFamily: T.head, fontWeight: 600, fontSize: 13.5, color: T.ink }}>
                  <Box component="span" sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: s.accent }} />{s.name}
                </Box>
              ))}
            </Box>
          </Row>
          <Row to="#infrastructure" k="02" title="Connected data" delay={0.3}>
            <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 13.5, color: T.ink }}>{hardware.map((h) => h.name).join(' · ')}</Typography>
          </Row>
          <Row to="#services" k="03" title="Advisory services" delay={0.4}>
            <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 13.5, color: T.ink }}>
              <Box component="span" sx={gradText}>{services.length} service areas</Box> · Measure → Disclose
            </Typography>
          </Row>
        </Box>
        <Box sx={{ mt: 1.5, py: 1.1, borderRadius: '12px', textAlign: 'center', background: T.gradient, color: '#fff', fontFamily: T.text, fontWeight: 600, fontSize: 12.5, letterSpacing: '.04em' }}>
          One governed data foundation
        </Box>
      </Box>
    </Box>
  );
}

function Hero({ software, hardware, services }) {
  const h = hub.hero;
  return (
    <Box component="section" id="hero" aria-labelledby="hero-title" sx={{
      position: 'relative', overflow: 'hidden', pt: { xs: 14, md: 17 }, pb: { xs: 8, md: 12 },
      background: 'radial-gradient(900px 520px at 92% 0%, rgba(26,201,159,0.16), transparent 60%), radial-gradient(700px 420px at -10% 100%, rgba(46,139,139,0.10), transparent 60%), linear-gradient(180deg, #F3FBF8 0%, #FFFFFF 100%)',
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
                sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 3, minHeight: 52, borderRadius: '999px', border: `1.5px solid ${T.accent}`, color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 15.5, textDecoration: 'none', bgcolor: 'rgba(255,255,255,.7)', transition: 'all .25s', '&:hover': { bgcolor: 'rgba(26,201,159,.08)' }, '&:hover .dn': { transform: 'translateY(3px)' } }}>
                {h.secondaryCta.label} <Box component="span" className="dn" aria-hidden sx={{ transition: 'transform .25s' }}>↓</Box>
              </Box>
            </Box>
          </Reveal>
          <Reveal delay={0.32}>
            <Box sx={{ mt: 5, display: 'flex', gap: { xs: 3, md: 5 }, flexWrap: 'wrap' }}>
              {[[software.length, 'Applications'], [hardware.length, 'Data layer'], [services.length, 'Service areas']].map(([n, t]) => (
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
    </Box>
  );
}

/* ── 2. Solution finder ──────────────────────────────────────────────────── */
function MiniCard({ s, note }) {
  if (!s) return null;
  return (
    <Box component={NextLink} href={href(s)} sx={{
      display: 'block', textDecoration: 'none', p: 2.25, borderRadius: '14px', bgcolor: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.12)',
      transition: 'all .3s', '&:hover': { bgcolor: 'rgba(255,255,255,.1)', borderColor: 'rgba(62,224,181,.5)' }, '&:hover .ar': { transform: 'translate(2px,-2px)' },
    }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mb: 0.75 }}>
        <Typography sx={{ ...label, fontSize: 10, color: 'rgba(255,255,255,.55)' }}>
          {s.kind === 'Service' ? `Service ${s.n || ''}` : s.kind === 'Hardware' ? 'Infrastructure' : 'Application'}
        </Typography>
        <ArrowOutwardRoundedIcon className="ar" sx={{ fontSize: 17, color: '#3EE0B5', transition: 'transform .25s' }} />
      </Box>
      <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 16, color: '#fff', lineHeight: 1.3, display: 'flex', alignItems: 'center', gap: 0.75 }}>
        {s.kind !== 'Service' && <Box component="span" sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: s.accent, flexShrink: 0 }} />}
        <span>{s.name}{note ? <Box component="span" sx={{ fontWeight: 500, color: 'rgba(255,255,255,.55)' }}> ({note})</Box> : null}</span>
      </Typography>
      <Typography sx={{ mt: 0.5, fontFamily: T.text, fontSize: 13.5, lineHeight: 1.55, color: 'rgba(255,255,255,.7)' }}>{s.hook}</Typography>
    </Box>
  );
}

function Finder({ byKey }) {
  const f = hub.finder;
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const row = f.rows[i];
  return (
    <Section id="finder" tone="white">
      <SectionHeader id="finder" eyebrow={f.eyebrow} headline={f.headline} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.95fr 1.05fr' }, gap: { xs: 2.5, md: 4 }, alignItems: 'stretch' }}>
        <Box role="tablist" aria-label="Choose your challenge" aria-orientation="vertical" sx={{ display: 'grid', gap: 1, alignContent: 'start' }}>
          <Typography sx={{ ...label, color: T.muted, mb: 0.5 }}>If you say…</Typography>
          {f.rows.map((r, k) => {
            const on = k === i;
            return (
              <Box key={r.say} component="button" type="button" role="tab" aria-selected={on} id={`finder-tab-${k}`} aria-controls="finder-panel"
                onClick={() => setI(k)}
                onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setI((k + 1) % f.rows.length); } if (e.key === 'ArrowUp') { e.preventDefault(); setI((k - 1 + f.rows.length) % f.rows.length); } }}
                sx={{
                  position: 'relative', overflow: 'hidden', textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1.5, p: 2, borderRadius: '14px',
                  ...(on ? gradBorder('#F3FBF8', 0.9) : { border: `1px solid ${T.lineSolid}`, bgcolor: '#fff' }),
                  boxShadow: on ? '0 18px 36px -28px rgba(6,46,40,.55)' : 'none',
                  fontFamily: T.text, fontSize: 15, fontWeight: on ? 600 : 500, color: on ? T.ink : T.body, transition: 'all .25s',
                  '&::before': { content: '""', position: 'absolute', left: 0, top: 10, bottom: 10, width: 3, borderRadius: 3, background: T.gradient, transform: on ? 'scaleY(1)' : 'scaleY(0)', transition: 'transform .3s' },
                  '&:hover': { borderColor: 'rgba(26,201,159,.45)' }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 },
                }}>
                <ChatBubbleOutlineRoundedIcon sx={{ fontSize: 19, color: on ? T.accentDark : T.muted, flexShrink: 0 }} />
                <Box component="span" sx={{ flex: 1 }}>“{r.say}”</Box>
                <ArrowForwardRoundedIcon sx={{ fontSize: 18, color: T.accentDark, opacity: on ? 1 : 0, transform: on ? 'none' : 'translateX(-6px)', transition: 'all .25s' }} />
              </Box>
            );
          })}
        </Box>
        <Box id="finder-panel" role="tabpanel" aria-labelledby={`finder-tab-${i}`} sx={{
          position: 'relative', overflow: 'hidden', p: { xs: 2.5, md: 3.5 }, borderRadius: '24px', color: '#fff',
          background: `radial-gradient(520px 300px at 100% 0%, rgba(26,201,159,.28), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, #0A3D34 100%)`,
          boxShadow: '0 40px 80px -40px rgba(6,46,40,.7)',
        }}>
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.18, backgroundImage: 'radial-gradient(rgba(255,255,255,.5) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)' }} />
          <Box sx={{ position: 'relative' }}>
            <Typography sx={{ ...label, color: '#3EE0B5', mb: 2.25 }}>We point you to</Typography>
            <AnimatePresence mode="wait" initial={false}>
              <Box component={motion.div} key={i} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }}>
                <Box sx={{ display: 'grid', gap: 1.25 }}>
                  {row.products.map((k) => <MiniCard key={k} s={byKey[k]} note={row.productNote} />)}
                  <Box aria-hidden sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'rgba(255,255,255,.4)', ...label, fontSize: 10 }}>
                    <Box sx={{ flex: 1, height: '1px', bgcolor: 'rgba(255,255,255,.14)' }} />with<Box sx={{ flex: 1, height: '1px', bgcolor: 'rgba(255,255,255,.14)' }} />
                  </Box>
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: row.services.length > 1 ? '1fr 1fr' : '1fr' }, gap: 1.25 }}>
                    {row.services.map((k) => <MiniCard key={k} s={byKey[k]} />)}
                  </Box>
                </Box>
                <Box sx={{ mt: 3 }}><CtaButton href="/contact-us">{row.button}</CtaButton></Box>
              </Box>
            </AnimatePresence>
          </Box>
        </Box>
      </Box>
    </Section>
  );
}

/* ── 3. Software showcase ────────────────────────────────────────────────── */
const DURATION = 8;
const grow = keyframes`from{transform:scaleX(0)}to{transform:scaleX(1)}`;

function SoftwareShowcase({ software }) {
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
      <Box role="tablist" aria-label="Applications" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: `repeat(${n}, 1fr)` }, gap: 1, p: 0.75, mb: 3, borderRadius: '18px', bgcolor: 'rgba(255,255,255,.05)', border: `1px solid ${T.darkLine}` }}>
        {software.map((x, k) => {
          const on = k === i;
          return (
            <Box key={x.key} component="button" type="button" role="tab" aria-selected={on} id={`sw-tab-${k}`} aria-controls="sw-panel" onClick={() => setI(k)}
              onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } }}
              sx={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', textAlign: 'left', p: { xs: 1.5, md: 2 }, borderRadius: '13px', border: 0,
                bgcolor: on ? 'rgba(255,255,255,.1)' : 'transparent', boxShadow: on ? 'inset 0 0 0 1px rgba(62,224,181,.35)' : 'none', transition: 'background .3s',
                '&:hover': { bgcolor: on ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.05)' }, '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: x.accent, boxShadow: on ? `0 0 0 4px ${x.accent}33` : 'none', transition: 'box-shadow .3s' }} />
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 15, md: 16.5 }, color: on ? '#fff' : 'rgba(255,255,255,.65)' }}>{x.name}</Typography>
                <Typography sx={{ ml: 'auto', fontFamily: T.head, fontWeight: 600, fontSize: 12, color: 'rgba(255,255,255,.35)' }}>0{k + 1}</Typography>
              </Box>
              <Typography sx={{ display: { xs: 'none', md: 'block' }, mt: 0.5, pl: 2, fontFamily: T.text, fontSize: 12.5, color: 'rgba(255,255,255,.5)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{x.hook}</Typography>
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
        background: 'linear-gradient(160deg, rgba(255,255,255,.07), rgba(255,255,255,.02))', border: `1px solid ${T.darkLine}`, backdropFilter: 'blur(10px)' }}>
        <Box aria-hidden sx={{ position: 'absolute', right: '-10%', top: '-30%', width: '60%', height: '120%', background: 'radial-gradient(closest-side, rgba(26,201,159,.22), transparent 70%)', pointerEvents: 'none' }} />
        <AnimatePresence mode="wait" initial={false}>
          <Box component={motion.div} key={s.key} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }}
            sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.95fr 1.05fr' }, gap: { xs: 4, md: 6 }, alignItems: 'center' }}>
            <Box>
              <Typography sx={{ ...label, color: '#3EE0B5', mb: 1.5 }}>Application 0{i + 1} / 0{n}</Typography>
              <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 30, md: 40 }, letterSpacing: '-0.02em', lineHeight: 1.1, color: '#fff', mb: 1.25, display: 'flex', alignItems: 'center', gap: 1.25 }}>
                <Box component="span" aria-hidden sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: s.accent, flexShrink: 0 }} />{s.name}
              </Typography>
              <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: { xs: 17, md: 19 }, lineHeight: 1.4, mb: 1.5, background: 'linear-gradient(90deg, #3EE0B5, #9FF0DA)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{s.hook}</Typography>
              <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.7, color: 'rgba(255,255,255,.72)', mb: 2.25, maxWidth: 520 }}>{s.summary}</Typography>
              {(s.pills || []).length > 0 && <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2.5 }}>{s.pills.map((p) => <StatusPill key={p.label} label={p.label} status={p.status} />)}</Box>}
              {(s.modules || []).length > 0 && (
                <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mb: 3.5, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, columnGap: 2, rowGap: 1.1 }}>
                  {s.modules.map((m) => (
                    <Box component="li" key={m.title} sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: T.text, fontSize: 14, color: 'rgba(255,255,255,.88)' }}>
                      <Box component="span" sx={{ width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgba(62,224,181,.15)', flexShrink: 0 }}>
                        <CheckRoundedIcon sx={{ fontSize: 13, color: '#3EE0B5' }} />
                      </Box>
                      {m.code ? <Box component="span" sx={{ color: 'rgba(255,255,255,.45)', fontWeight: 600 }}>{m.code}</Box> : null}{m.title}
                    </Box>
                  ))}
                </Box>
              )}
              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                <CtaButton href={href(s)}>Explore {s.name}</CtaButton>
                <CtaButton href="/contact-us" variant="secondary" dark>Book a demo</CtaButton>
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
  const e = hub.engagement;
  return (
    <Section id="engagement" tone="dark" orbs>
      <SectionHeader id="engagement" eyebrow={e.eyebrow} headline={e.headline} dark />
      <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(5, 1fr)' }, gap: { xs: 1.5, md: 0 }, position: 'relative' }}>
        {ENGAGEMENT_STEPS.map((st, i) => (
          <Reveal as="li" key={st} delay={0.07 * i}>
            <Box sx={{ position: 'relative', pr: { md: 2 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                <Box sx={{ width: 42, height: 42, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', fontFamily: T.head, fontWeight: 700, fontSize: 15, flexShrink: 0, boxShadow: '0 0 0 6px rgba(26,201,159,.15)' }}>{i + 1}</Box>
                {i < ENGAGEMENT_STEPS.length - 1 && <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, flex: 1, height: 2, ml: 1.5, background: 'linear-gradient(90deg, rgba(62,224,181,.6), rgba(62,224,181,.1))' }} />}
              </Box>
              <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 16, color: '#fff', lineHeight: 1.35 }}>{st}</Typography>
            </Box>
          </Reveal>
        ))}
      </Box>
      <Reveal delay={0.2}>
        <Box sx={{ mt: { xs: 5, md: 7 }, p: { xs: 2.5, md: 3.5 }, borderRadius: '22px', bgcolor: 'rgba(255,255,255,.05)', border: `1px solid ${T.darkLine}`, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, alignItems: { md: 'center' }, justifyContent: 'space-between' }}>
          <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.7, color: 'rgba(255,255,255,.8)', maxWidth: 620 }}>{e.commercial}</Typography>
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            <CtaButton href={e.primaryCta.href}>{e.primaryCta.label}</CtaButton>
            <CtaButton href={e.secondaryCta.href} variant="secondary" dark>{e.secondaryCta.label}</CtaButton>
          </Box>
        </Box>
      </Reveal>
    </Section>
  );
}

/* ── page ────────────────────────────────────────────────────────────────── */
export default function SolutionsHub({ solutions = [], ok = true }) {
  const byKey = Object.fromEntries(solutions.map((s) => [s.key, s]));
  const software = solutions.filter((s) => s.kind === 'Software');
  const hardware = solutions.filter((s) => s.kind === 'Hardware');
  const services = solutions.filter((s) => s.kind === 'Service');

  return (
    <Box component="main" sx={{ bgcolor: '#fff' }}>
      <Hero software={software} hardware={hardware} services={services} />
      {!ok || !solutions.length ? (
        <Section id="empty" tone="white">
          <Box sx={{ textAlign: 'center', maxWidth: 560, mx: 'auto' }}>
            <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 24, color: T.ink, mb: 1 }}>We could not load our solutions just now.</Typography>
            <Typography sx={{ fontFamily: T.text, color: T.body, mb: 3 }}>Tell us what you are working on and we will point you to the right capability.</Typography>
            <CtaButton href="/contact-us">Talk to an expert</CtaButton>
          </Box>
        </Section>
      ) : (
        <>
          <Finder byKey={byKey} />
          {software.length > 0 && (
            <Section id="software" tone="dark" orbs>
              <SectionHeader id="software" eyebrow={hub.software.eyebrow} headline={hub.software.headline} dark />
              <SoftwareShowcase software={software} />
            </Section>
          )}
          {hardware.length > 0 && (
            <Section id="infrastructure" tone="surface">
              <SectionHeader id="infrastructure" eyebrow={hub.infrastructure.eyebrow} headline={hub.infrastructure.headline} />
              <Box sx={{ display: 'grid', gap: 6 }}>{hardware.map((s) => <InfraShowcase key={s.key} s={s} />)}</Box>
            </Section>
          )}
          {services.length > 0 && (
            <Section id="services" tone="mint">
              <SectionHeader id="services" eyebrow={hub.services.eyebrow} headline={hub.services.headline} teaser={hub.services.teaser} />
              <ServicesExplorer services={services} byKey={byKey} />
            </Section>
          )}
          <Section id="standards" tone="surface">
            <SectionHeader id="standards" eyebrow={hub.standards.eyebrow} headline={hub.standards.headline} />
            <StandardsExplorer />
          </Section>
          <Section id="industries" tone="white">
            <SectionHeader id="industries" eyebrow={hub.industries.eyebrow} headline={hub.industries.headline} />
            <IndustriesShowcase />
          </Section>
        </>
      )}
      <Engagement />
    </Box>
  );
}
