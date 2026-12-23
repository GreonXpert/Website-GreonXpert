'use client';
// /projects — keeps the original page's character (world map, alternating
// project rows with a stacked-card slider, Explore buttons) and adds the
// premium site language: brand palette, gradient hairlines, dark-glass panels,
// category filter, portfolio summary and a closing call to action.
import React, { useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import NextLink from 'next/link';
import { Box, Typography, IconButton } from '@mui/material';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCards } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';
import ForestOutlinedIcon from '@mui/icons-material/ForestOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import EnergySavingsLeafOutlinedIcon from '@mui/icons-material/EnergySavingsLeafOutlined';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { T, Section, SectionHeader, Eyebrow, Reveal, CtaButton } from '../Home/common';
import { gradBorder } from '../Solutions/shared';

const ProjectsMap = dynamic(() => import('./ProjectsMap'), { ssr: false, loading: () => <Box sx={{ height: { xs: 470, md: 602 }, borderRadius: '30px', bgcolor: '#EEF4F2' }} /> });
const LeafBackground = dynamic(() => import('../Contact/ThreeJSBackground'), { ssr: false });

const ease = [0.22, 1, 0.36, 1];
const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
const darkPanel = `radial-gradient(420px 260px at 100% 0%, rgba(26,201,159,.32), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, #0A3D34 100%)`;
const dots = { position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(rgba(255,255,255,.6) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)', pointerEvents: 'none' };
const pad = (n) => String(n).padStart(2, '0');

export const iconFor = (cat = '') => (/reduc/i.test(cat) ? TrendingDownRoundedIcon : /carbon|forest|land/i.test(cat) ? ForestOutlinedIcon : /invent|ghg|account/i.test(cat) ? AssessmentOutlinedIcon : EnergySavingsLeafOutlinedIcon);

export function StatusPill({ status, dark }) {
  if (!status) return null;
  const live = /progress|ongoing|active/i.test(status);
  return (
    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1.25, py: 0.5, borderRadius: '999px', fontFamily: T.text, fontSize: 12, fontWeight: 700, bgcolor: dark ? 'rgba(62,224,181,.14)' : 'rgba(26,201,159,.1)', color: dark ? '#3EE0B5' : T.accentDark, border: `1px solid ${dark ? 'rgba(62,224,181,.3)' : T.line}` }}>
      <Box component="span" sx={{ position: 'relative', width: 7, height: 7, borderRadius: '50%', bgcolor: 'currentColor', ...(live && { '&::after': { content: '""', position: 'absolute', inset: -3, borderRadius: '50%', border: '1.5px solid currentColor', animation: 'pjRing 1.8s ease-out infinite' }, '@keyframes pjRing': { from: { transform: 'scale(.6)', opacity: 1 }, to: { transform: 'scale(1.7)', opacity: 0 } }, '@media (prefers-reduced-motion: reduce)': { '&::after': { animation: 'none' } } }) }} />
      {status}
    </Box>
  );
}

/* ── generated slides when a project has no photos ───────────────────────── */
function InfoSlide({ p, kind, n }) {
  const Icon = iconFor(p.category);
  const body = {
    overview: { k: p.category, big: p.title, sub: p.location, I: Icon },
    standard: { k: 'Standard / method', big: p.standard || '—', sub: p.role, I: VerifiedOutlinedIcon },
    stage: { k: 'Current stage', big: p.stage || p.status || '—', sub: p.status, I: LayersOutlinedIcon },
  }[kind];
  return (
    <Box sx={{ position: 'relative', boxSizing: 'border-box', width: '100%', height: '100%', overflow: 'hidden', borderRadius: '18px', background: darkPanel, color: '#fff', p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <Box aria-hidden sx={dots} />
      <Typography aria-hidden sx={{ position: 'absolute', right: 16, top: 4, fontFamily: T.head, fontWeight: 700, fontSize: 84, lineHeight: 1, color: 'rgba(255,255,255,.06)' }}>{pad(n)}</Typography>
      <Box sx={{ position: 'relative', width: 46, height: 46, borderRadius: '14px', display: 'grid', placeItems: 'center', background: T.gradient, boxShadow: '0 14px 28px -12px rgba(26,201,159,.8)' }}><body.I /></Box>
      <Box sx={{ position: 'relative' }}>
        <Typography sx={{ ...label, fontSize: 10, color: '#3EE0B5', mb: 0.75 }}>{body.k}</Typography>
        <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: kind === 'overview' ? 19 : 22, lineHeight: 1.25, mb: 0.75, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{body.big}</Typography>
        {body.sub && <Typography sx={{ fontFamily: T.text, fontSize: 13, color: 'rgba(255,255,255,.7)', display: 'flex', alignItems: 'center', gap: 0.5 }}>{kind === 'overview' && <PlaceRoundedIcon sx={{ fontSize: 15, color: '#3EE0B5' }} />}{body.sub}</Typography>}
      </Box>
    </Box>
  );
}

/* ── stacked-card slider (kept from the original page) ───────────────────── */
export function CardStack({ p, n }) {
  const swiperRef = useRef(null);
  const reduce = useReducedMotion();
  const slides = p.images.length ? p.images.map((src) => ({ src })) : [{ kind: 'overview' }, { kind: 'standard' }, { kind: 'stage' }];
  const navBtn = { position: 'absolute', top: '50%', zIndex: 10, width: 40, height: 40, bgcolor: 'rgba(255,255,255,.95)', color: T.accentDark, border: `1px solid ${T.line}`, boxShadow: '0 10px 20px -10px rgba(6,46,40,.5)', transition: 'all .2s', '&:hover': { bgcolor: '#fff', color: '#fff', background: T.gradient } };
  return (
    <Box sx={{ position: 'relative', width: { xs: 290, sm: 340, lg: 380 }, aspectRatio: '4 / 3', mx: 'auto' }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: '-14% -12%', background: 'radial-gradient(closest-side, rgba(26,201,159,.28), transparent 70%)', filter: 'blur(14px)' }} />
      <IconButton onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous slide" size="small" sx={{ ...navBtn, left: -20, transform: 'translateY(-50%)' }}><ArrowBackIosNewRoundedIcon sx={{ fontSize: 16 }} /></IconButton>
      <IconButton onClick={() => swiperRef.current?.slideNext()} aria-label="Next slide" size="small" sx={{ ...navBtn, right: -20, transform: 'translateY(-50%)' }}><ArrowForwardIosRoundedIcon sx={{ fontSize: 16 }} /></IconButton>
      <Swiper modules={[Autoplay, EffectCards]} effect="cards" cardsEffect={{ slideShadows: false, rotate: true, perSlideRotate: 4, perSlideOffset: 7 }}
        rewind speed={550} autoplay={reduce ? false : { delay: 4500 + (n % 3) * 600, disableOnInteraction: false, pauseOnMouseEnter: true }}
        onSwiper={(sw) => { swiperRef.current = sw; }}
        style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        {slides.map((s, i) => (
          <SwiperSlide key={i} style={{ borderRadius: 18, boxShadow: '0 30px 60px -30px rgba(6,46,40,.55)' }}>
            {s.src ? (
              <Box sx={{ position: 'relative', width: '100%', height: '100%', borderRadius: '18px', overflow: 'hidden', bgcolor: T.dark }}>
                <Box component="img" src={s.src} alt={`${p.title} — image ${i + 1}`} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6,46,40,0) 55%, rgba(6,46,40,.45) 100%)' }} />
              </Box>
            ) : <InfoSlide p={p} kind={s.kind} n={n} />}
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}

/* ── project row (alternating, as before) ────────────────────────────────── */
function ProjectRow({ p, n, reversed }) {
  const Icon = iconFor(p.category);
  const facts = [
    ['Our role', p.role], ['Stage', p.stage], ['Standard', p.standard],
    ['Year', p.completedYear], ['Area', p.area], ['Architect', p.architect],
    ['Client', p.client || (p.clientWithheld ? 'Withheld at client’s request' : '')],
  ].filter(([, v]) => v);
  const showDesc = p.description && ![p.role, p.standard].filter(Boolean).every((x) => p.description.includes(x));
  return (
    <Box component="article" sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center', py: { xs: 5, md: 7 } }}>
      <Reveal sx={{ order: { xs: 2, md: reversed ? 2 : 1 } }}><CardStack p={p} n={n} /></Reveal>
      <Reveal delay={0.08} sx={{ order: { xs: 1, md: reversed ? 1 : 2 }, position: 'relative' }}>
        <Typography aria-hidden sx={{ position: 'absolute', right: { xs: 0, md: reversed ? 'auto' : 0 }, left: { md: reversed ? 0 : 'auto' }, top: { xs: -40, md: -70 }, fontFamily: T.head, fontWeight: 700, fontSize: { xs: 90, md: 140 }, lineHeight: 1, color: 'rgba(26,201,159,.07)', pointerEvents: 'none' }}>{pad(n)}</Typography>
        <Box sx={{ position: 'relative' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2, flexWrap: 'wrap' }}>
            <Box sx={{ width: 50, height: 50, borderRadius: '15px', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', boxShadow: '0 14px 28px -12px rgba(26,201,159,.75)' }}><Icon /></Box>
            <Box sx={{ px: 1.5, py: 0.6, borderRadius: '999px', bgcolor: 'rgba(26,201,159,.1)', border: `1px solid ${T.line}`, ...label, fontSize: 10.5, color: T.accentDark }}>{p.category}</Box>
            <StatusPill status={p.status} />
          </Box>
          <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 500, letterSpacing: '-0.02em', fontSize: { xs: 28, sm: 32, md: 38 }, lineHeight: 1.15, color: T.ink, mb: 1.5 }}>{p.title}</Typography>
          {p.location && <Typography sx={{ fontFamily: T.text, fontSize: 15, color: T.body, display: 'flex', alignItems: 'center', gap: 0.75, mb: showDesc ? 1.5 : 3 }}><PlaceRoundedIcon sx={{ fontSize: 18, color: T.accent }} />{p.location}</Typography>}
          {showDesc && <Typography sx={{ fontFamily: T.text, fontSize: 16, lineHeight: 1.7, color: T.body, mb: 3, maxWidth: 560 }}>{p.description}</Typography>}
          {facts.length > 0 && (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, borderRadius: '20px', overflow: 'hidden', mb: 3, ...gradBorder('rgba(255,255,255,.9)', 0.4), boxShadow: '0 24px 50px -44px rgba(6,46,40,.55)' }}>
              {facts.map(([k, v], i) => (
                <Box key={k} sx={{ p: 2, borderTop: { xs: i ? `1px solid ${T.lineSolid}` : 0, sm: i > 1 ? `1px solid ${T.lineSolid}` : 0 }, borderLeft: { sm: i % 2 ? `1px solid ${T.lineSolid}` : 0 } }}>
                  <Typography sx={{ ...label, fontSize: 9.5, color: T.muted, mb: 0.4 }}>{k}</Typography>
                  <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 14.5, lineHeight: 1.35, color: k === 'Client' && p.clientWithheld ? T.muted : T.ink, fontStyle: k === 'Client' && p.clientWithheld ? 'italic' : 'normal' }}>{v}</Typography>
                </Box>
              ))}
            </Box>
          )}
          <Box component={NextLink} href={`/projects/${p.id}`} sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, pl: 3, pr: 0.75, height: 52, borderRadius: '999px', background: T.gradient, color: '#fff', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 15, letterSpacing: '.02em', boxShadow: '0 16px 30px -14px rgba(26,201,159,.8)', transition: 'all .3s', '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 20px 36px -14px rgba(26,201,159,.9)' }, '&:hover .ar': { transform: 'translateX(3px)' } }}>
            Explore project
            <Box className="ar" component="span" sx={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgba(255,255,255,.2)', transition: 'transform .25s' }}><ArrowForwardRoundedIcon sx={{ fontSize: 19 }} /></Box>
          </Box>
        </Box>
      </Reveal>
    </Box>
  );
}

/* ── page ────────────────────────────────────────────────────────────────── */
export default function ProjectsPage({ projects, ok }) {
  const reduce = useReducedMotion();
  const cats = useMemo(() => ['All', ...[...new Set(projects.map((p) => p.category))]], [projects]);
  const [cat, setCat] = useState('All');
  const shown = cat === 'All' ? projects : projects.filter((p) => p.category === cat);
  const uniq = (k) => [...new Set(projects.map((p) => p[k]).filter(Boolean))];
  const regions = uniq('region');
  const standards = uniq('standard');
  const live = projects.filter((p) => /progress|ongoing|active/i.test(p.status)).length;
  const stats = [['Projects', projects.length], ['Regions', regions.length], ['Standards applied', standards.length], ['In progress', live]];

  return (
    <Box component="main" sx={{ bgcolor: '#fff' }}>
      {/* hero + map */}
      <Box component="section" id="hero" aria-labelledby="projects-title" sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 14, md: 16 }, pb: { xs: 7, md: 10 }, background: 'radial-gradient(900px 520px at 90% 0%, rgba(26,201,159,.16), transparent 60%), radial-gradient(700px 420px at -10% 60%, rgba(46,139,139,.08), transparent 60%), linear-gradient(180deg, #F3FBF8 0%, #FFFFFF 100%)' }}>
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.5 }}><LeafBackground /></Box>
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.5, backgroundImage: `linear-gradient(${T.lineSolid} 1px, transparent 1px), linear-gradient(90deg, ${T.lineSolid} 1px, transparent 1px)`, backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 50% 10%, #000 10%, transparent 65%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 10%, #000 10%, transparent 65%)' }} />
        <Box sx={{ position: 'relative', maxWidth: 1320, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: 820, mx: 'auto', mb: { xs: 4, md: 5 } }}>
            <Reveal><Eyebrow>Projects</Eyebrow></Reveal>
            <Reveal delay={0.06}>
              <Typography component="h1" id="projects-title" sx={{ fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.06, fontSize: { xs: 36, sm: 46, md: 58 }, color: T.ink, mt: 1.5, mb: 2 }}>
                Our projects{' '}<Box component="span" sx={{ background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>around the world.</Box>
              </Typography>
            </Reveal>
            <Reveal delay={0.12}><Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 18 }, lineHeight: 1.7, color: T.body }}>Selected engagements across carbon inventories, reduction programmes and climate project development. Select a marker or a project to explore.</Typography></Reveal>
          </Box>
          <Reveal delay={0.16}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, maxWidth: 820, mx: 'auto', mb: { xs: 4, md: 5 }, borderRadius: '20px', overflow: 'hidden', ...gradBorder('rgba(255,255,255,.85)', 0.45), backdropFilter: 'blur(10px)', boxShadow: '0 24px 50px -40px rgba(6,46,40,.55)' }}>
              {stats.map(([k, v], i) => (
                <Box key={k} sx={{ p: { xs: 1.75, md: 2.25 }, textAlign: 'center', borderLeft: { xs: i % 2 ? `1px solid ${T.lineSolid}` : 0, md: i ? `1px solid ${T.lineSolid}` : 0 }, borderTop: { xs: i > 1 ? `1px solid ${T.lineSolid}` : 0, md: 0 } }}>
                  <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 26, md: 32 }, lineHeight: 1, mb: 0.5, background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{pad(v)}</Typography>
                  <Typography sx={{ ...label, fontSize: 10, color: T.muted }}>{k}</Typography>
                </Box>
              ))}
            </Box>
          </Reveal>
          <Reveal delay={0.2}><ProjectsMap projects={projects} /></Reveal>
        </Box>
      </Box>

      {/* portfolio rows */}
      <Section id="portfolio" tone="surface" sx={{ overflow: 'clip' }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { md: 'flex-end' }, justifyContent: 'space-between', gap: 3, mb: { xs: 2, md: 3 } }}>
          <SectionHeader id="portfolio" eyebrow="Portfolio" headline="Every engagement, in detail." teaser="Role, stage and the standard each project follows — written the way the work actually stands today." sx={{ mb: 0 }} />
        </Box>
        {cats.length > 2 && (
          <Box sx={{ position: 'sticky', top: { xs: 76, md: 92 }, zIndex: 5, display: 'flex', justifyContent: 'center', mb: { xs: 2, md: 3 } }}>
            <Box role="tablist" aria-label="Filter projects by type" sx={{ display: 'flex', gap: 0.5, p: 0.75, maxWidth: '100%', overflowX: 'auto', borderRadius: '999px', bgcolor: 'rgba(255,255,255,.88)', backdropFilter: 'blur(14px)', border: `1px solid ${T.lineSolid}`, boxShadow: '0 20px 40px -30px rgba(6,46,40,.5)', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
              {cats.map((c) => {
                const on = c === cat; const Icon = c === 'All' ? LayersOutlinedIcon : iconFor(c);
                const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
                return (
                  <Box key={c} component="button" type="button" role="tab" aria-selected={on} onClick={() => setCat(c)}
                    sx={{ position: 'relative', flexShrink: 0, cursor: 'pointer', border: 0, background: 'transparent', display: 'flex', alignItems: 'center', gap: 0.9, px: 2, py: 1.1, borderRadius: '999px', color: on ? '#fff' : T.body, fontFamily: T.head, fontWeight: 600, fontSize: 14.5, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } }}>
                    {on && <Box component={motion.span} layoutId="pj-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} sx={{ position: 'absolute', inset: 0, borderRadius: '999px', background: `linear-gradient(135deg, ${T.dark}, #0E4A3F)` }} />}
                    <Icon sx={{ position: 'relative', fontSize: 18, color: on ? '#3EE0B5' : T.accentDark }} />
                    <Box component="span" sx={{ position: 'relative' }}>{c === 'All' ? 'All projects' : c}</Box>
                    <Box component="span" sx={{ position: 'relative', minWidth: 22, px: 0.6, borderRadius: '999px', fontSize: 11.5, fontWeight: 700, textAlign: 'center', bgcolor: on ? 'rgba(62,224,181,.18)' : '#EEF4F2', color: on ? '#3EE0B5' : T.muted }}>{count}</Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}

        {!ok && !projects.length ? (
          <Box sx={{ textAlign: 'center', py: 8, borderRadius: '26px', ...gradBorder('#fff', 0.35) }}>
            <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 21, color: T.ink, mb: 1 }}>Projects couldn’t be loaded just now.</Typography>
            <Typography sx={{ fontFamily: T.text, color: T.body }}>Please refresh in a moment.</Typography>
          </Box>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <Box component={motion.div} key={cat} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }}>
              {shown.map((p, i) => (
                <Box key={p.id}>
                  {i > 0 && <Box aria-hidden sx={{ height: '1px', background: `linear-gradient(90deg, transparent, ${T.line} 20%, rgba(26,201,159,.35) 50%, ${T.line} 80%, transparent)` }} />}
                  <ProjectRow p={p} n={projects.indexOf(p) + 1} reversed={i % 2 === 1} />
                </Box>
              ))}
            </Box>
          </AnimatePresence>
        )}
      </Section>

      {/* portfolio at a glance */}
      {projects.length > 0 && (
        <Section id="glance" tone="dark" orbs>
          <SectionHeader id="glance" eyebrow="At a glance" headline="Where the portfolio stands." dark />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' }, gap: 2.5 }}>
            <Reveal>
              <Box sx={{ height: '100%', p: { xs: 3, md: 4 }, borderRadius: '26px', bgcolor: 'rgba(255,255,255,.05)', border: `1px solid ${T.darkLine}` }}>
                <Typography sx={{ ...label, color: '#3EE0B5', mb: 2.5 }}>By stage</Typography>
                <Box sx={{ display: 'grid', gap: 1.5 }}>
                  {projects.map((p, i) => (
                    <Box key={p.id} sx={{ display: 'grid', gridTemplateColumns: '28px 1fr auto', gap: 1.5, alignItems: 'center' }}>
                      <Box sx={{ width: 28, height: 28, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', fontFamily: T.head, fontWeight: 700, fontSize: 12 }}>{i + 1}</Box>
                      <Typography sx={{ fontFamily: T.text, fontSize: 14.5, color: 'rgba(255,255,255,.85)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</Typography>
                      <Box sx={{ px: 1.25, py: 0.4, borderRadius: '999px', bgcolor: 'rgba(62,224,181,.12)', border: '1px solid rgba(62,224,181,.25)', fontFamily: T.text, fontSize: 12, fontWeight: 600, color: '#3EE0B5', whiteSpace: 'nowrap' }}>{p.stage || p.status || '—'}</Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Reveal>
            <Box sx={{ display: 'grid', gap: 2.5 }}>
              <Reveal delay={0.08}>
                <Box sx={{ p: { xs: 3, md: 3.5 }, borderRadius: '26px', bgcolor: 'rgba(255,255,255,.05)', border: `1px solid ${T.darkLine}` }}>
                  <Typography sx={{ ...label, color: '#3EE0B5', mb: 2 }}>Standards & methods applied</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>{standards.map((s) => <Box key={s} sx={{ px: 1.5, py: 0.75, borderRadius: '10px', bgcolor: 'rgba(255,255,255,.07)', border: `1px solid ${T.darkLine}`, fontFamily: T.text, fontSize: 13.5, fontWeight: 600, color: '#fff' }}>{s}</Box>)}</Box>
                </Box>
              </Reveal>
              <Reveal delay={0.14}>
                <Box sx={{ p: { xs: 3, md: 3.5 }, borderRadius: '26px', bgcolor: 'rgba(255,255,255,.05)', border: `1px solid ${T.darkLine}` }}>
                  <Typography sx={{ ...label, color: '#3EE0B5', mb: 2 }}>Regions</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>{regions.map((r) => <Box key={r} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1.5, py: 0.75, borderRadius: '10px', bgcolor: 'rgba(255,255,255,.07)', border: `1px solid ${T.darkLine}`, fontFamily: T.text, fontSize: 13.5, fontWeight: 600, color: '#fff' }}><PlaceRoundedIcon sx={{ fontSize: 15, color: '#3EE0B5' }} />{r}</Box>)}</Box>
                </Box>
              </Reveal>
            </Box>
          </Box>
          <Typography sx={{ mt: 3, fontFamily: T.text, fontSize: 13, color: 'rgba(255,255,255,.5)', display: 'flex', gap: 1, alignItems: 'flex-start' }}>
            <InfoOutlinedIcon sx={{ fontSize: 16, mt: '2px' }} />Stages describe our scope of work. Applying a standard or method does not mean a project has been validated, verified or issued credits.
          </Typography>
        </Section>
      )}

      {/* closing */}
      <Section id="closing" tone="mint" py={{ xs: 8, md: 10 }}>
        <Reveal>
          <Box sx={{ position: 'relative', overflow: 'hidden', maxWidth: 980, mx: 'auto', textAlign: 'center', p: { xs: 3.5, md: 6 }, borderRadius: '32px', background: darkPanel, boxShadow: '0 50px 100px -60px rgba(6,46,40,.8)' }}>
            <Box aria-hidden sx={dots} />
            <Box sx={{ position: 'relative' }}>
              <Typography sx={{ ...label, color: '#3EE0B5', mb: 1.5 }}>Start a project</Typography>
              <Typography component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 28, md: 40 }, letterSpacing: '-0.02em', lineHeight: 1.2, color: '#fff', mb: 1.75, maxWidth: 680, mx: 'auto' }}>Have a site, a programme or an idea to scope?</Typography>
              <Typography sx={{ fontFamily: T.text, fontSize: 16, color: 'rgba(255,255,255,.72)', mb: 4 }}>We start with feasibility and a clear boundary, then build the documentation from there.</Typography>
              <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
                <CtaButton href="/contact-us">Discuss a scope</CtaButton>
                <CtaButton href="/solutions" variant="secondary" dark>Explore solutions</CtaButton>
              </Box>
            </Box>
          </Box>
        </Reveal>
      </Section>
    </Box>
  );
}
