'use client';
// 4. Ecosystem — platform stack diagram + the three applications in a centred
// swiper (one card in focus, the others peeking; product tabs + arrows; no
// autoplay, as the brief rules out auto-advancing carousels). Each card pairs
// a calm SVG illustration with its hook, pills, "Aligned with" tags and link.
import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { T, Section, SectionHeader, ArrowLink, Pill, Reveal } from '../common';
import { PlatformStack } from './diagrams';
import { AppVisual } from './appVisuals';
import { tint, useContent } from '../../../site/runtime';
import { followTheme } from '../../../site/tokens';
import pageCopy from '../../../content/home';

export const solutionHref = (s) => `/solutions/${s.key}`;
const nameOf = (s) => (Array.isArray(s.title) && s.title.filter(Boolean).join(' ')) || s.tag || s.key;

const VARIANT = { 'zero-carbon': 'carbon', zerocarbon: 'carbon', esglink: 'esg', 'carbon-project-os': 'project' };
const variantFor = (s, i) => s.visual || VARIANT[s.key] || ['carbon', 'esg', 'project'][i % 3];

function AppCard({ s, index, on }) {
  const tx = useContent(pageCopy, 'ui.appCard');
  const color = followTheme(s.primaryColor) || T.accent;
  const num = String(index + 1).padStart(2, '0');
  const [label, category] = (s.categoryLabel || '').split('/').map((x) => x.trim());
  const active = (p) => /active/i.test(p.status || '');

  return (
    <Box sx={{
      height: '100%', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.95fr 1.05fr' }, borderRadius: { xs: '24px', md: '30px' }, overflow: 'hidden',
      bgcolor: 'var(--gx-card)', border: `1px solid ${on ? `${tint(color, '55')}` : T.line}`,
      boxShadow: on ? `0 40px 80px -48px ${color}, 0 20px 40px -30px rgb(var(--gx-dark-rgb) / .35)` : '0 14px 30px -26px rgb(var(--gx-dark-rgb) / .4)',
      transition: 'box-shadow .5s, border-color .5s',
    }}>
      {/* visual */}
      <Box sx={{ position: 'relative', minHeight: { xs: 210, md: 400 }, display: 'flex', alignItems: 'center', justifyContent: 'center', px: { xs: 2, md: 3 }, pt: { xs: 6, md: 7 }, pb: { xs: 5, md: 7 },
        background: `radial-gradient(90% 70% at 50% 40%, ${tint(color, '1F')}, transparent 70%), linear-gradient(160deg, ${tint(color, '14')}, var(--gx-tintC) 60%)`, borderRight: { md: `1px solid ${T.lineSolid}` }, borderBottom: { xs: `1px solid ${T.lineSolid}`, md: 0 } }}>
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.6, backgroundImage: `radial-gradient(${tint(color, '30')} 1px, transparent 1px)`, backgroundSize: '18px 18px', maskImage: 'radial-gradient(70% 70% at 50% 50%, #000, transparent)', WebkitMaskImage: 'radial-gradient(70% 70% at 50% 50%, #000, transparent)' }} />
        <Typography aria-hidden sx={{ position: 'absolute', top: { xs: 14, md: 22 }, left: { xs: 18, md: 26 }, fontFamily: T.head, fontWeight: 800, fontSize: { xs: 40, md: 54 }, lineHeight: 1, color: 'transparent', WebkitTextStroke: `1.5px ${tint(color, '66')}` }}>{num}</Typography>
        <Typography sx={{ position: 'absolute', top: { xs: 20, md: 30 }, right: { xs: 18, md: 26 }, fontFamily: T.text, fontSize: 10.5, fontWeight: 700, letterSpacing: '.14em', color: T.muted }}>{tx.illustrative}</Typography>
        <Box sx={{ position: 'relative', width: '100%', maxWidth: 420, aspectRatio: '360 / 210' }}>
          <AppVisual key={on ? 'on' : 'off'} variant={variantFor(s, index)} color={color} tags={s.alignedWith} play={on} />
        </Box>
        {category && (
          <Box sx={{ position: 'absolute', bottom: { xs: 14, md: 22 }, left: { xs: 18, md: 26 }, px: 1.4, py: 0.5, borderRadius: '999px', bgcolor: 'var(--gx-card)', border: `1px solid ${tint(color, '55')}`, fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.12em', color: T.ink }}>
            {category}
          </Box>
        )}
      </Box>

      {/* content */}
      <Box sx={{ p: { xs: 3, md: 4.5 }, display: 'flex', flexDirection: 'column' }}>
        {label && !/^\d+$/.test(label) && <Typography sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color, mb: 1 }}>{label}</Typography>}
        <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 26, md: 34 }, letterSpacing: '-0.02em', color: T.ink, mb: 1.25, lineHeight: 1.1 }}>{nameOf(s)}</Typography>
        {s.hook && <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: { xs: 16, md: 18 }, lineHeight: 1.45, color: T.ink, mb: 1.25 }}>{s.hook}</Typography>}
        {s.short && <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.65, color: T.body, mb: 2.5 }}>{s.short}</Typography>}

        {s.pills?.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2.5 }}>
            {s.pills.map((p) => (
              <Pill key={p.label} tone={active(p) ? 'accent' : 'muted'} sx={active(p) ? { '&::before': { content: '""', width: 6, height: 6, borderRadius: '50%', bgcolor: T.accent, mr: 0.5, boxShadow: `0 0 0 3px ${tint(T.accent, '33')}` } } : undefined}>
                {p.label}{p.status ? ` · ${p.status}` : ''}
              </Pill>
            ))}
          </Box>
        )}

        <Box sx={{ mt: 'auto' }}>
          {s.alignedWith?.length > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 0.75, borderTop: `1px solid ${T.lineSolid}`, pt: 2, mb: 2.5 }}>
              <Typography sx={{ fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: T.muted, mr: 0.5 }}>{tx.alignedWith}</Typography>
              {s.alignedWith.map((a) => <Pill key={a}>{a}</Pill>)}
            </Box>
          )}
          <ArrowLink href={solutionHref(s)} sx={{ color }}>{tx.explore}{' '}{nameOf(s)}</ArrowLink>
        </Box>
      </Box>
    </Box>
  );
}

const arrowSx = {
  all: 'unset', boxSizing: 'border-box', cursor: 'pointer', width: 46, height: 46, borderRadius: '50%', display: 'grid', placeItems: 'center',
  bgcolor: 'var(--gx-card)', color: T.ink, border: `1px solid ${T.line}`, boxShadow: '0 10px 24px -18px rgb(var(--gx-dark-rgb) / .6)',
  transition: 'all .25s', '&:hover:not(:disabled)': { bgcolor: 'var(--gx-inkSolid, var(--gx-ink))', color: 'var(--gx-onDark)', borderColor: T.ink }, '&:disabled': { opacity: 0.35, cursor: 'default' },
  '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2 },
};

export default function EcosystemSection({ ecosystem, solutions }) {
  const tx = useContent(pageCopy, 'ui.ecosystemSection');
  const swiperRef = useRef(null);
  const [idx, setIdx] = useState(0);
  const tabsRef = useRef(null);
  useEffect(() => {
    const list = tabsRef.current;
    const tab = list?.children[idx];
    if (list && tab) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [idx]);
  const apps = solutions
    .filter((s) => s.kind === 'Software' && s.homeFeatured)
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .slice(0, 3);
  if (!apps.length) return null;
  const go = (i) => swiperRef.current?.slideTo(i);

  return (
    <Section id="ecosystem" tone="white" orbs>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' }, gap: { xs: 0, md: 4 }, alignItems: 'center', mb: { xs: 2, md: 4 } }}>
        <SectionHeader id="ecosystem" eyebrow={ecosystem.eyebrow} headline={ecosystem.headline} teaser={ecosystem.teaser} sx={{ mb: { xs: 2, md: 0 } }} />
        <PlatformStack apps={apps} hrefOf={solutionHref} nameOf={nameOf} />
      </Box>

      <Reveal y={30}>
        {/* tabs + arrows */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: { xs: 2, md: 3 } }}>
          <Box ref={tabsRef} role="tablist" aria-label={tx.applicationsAria} sx={{ position: 'relative', minWidth: 0, display: 'flex', gap: 0.5, p: 0.5, borderRadius: '999px', bgcolor: 'rgb(var(--gx-accent-rgb) / .08)', border: `1px solid ${T.line}`, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
            {apps.map((s, i) => {
              const on = i === idx;
              return (
                <Box key={s.key} component="button" type="button" role="tab" aria-selected={on} onClick={() => go(i)}
                  sx={{ all: 'unset', boxSizing: 'border-box', position: 'relative', cursor: 'pointer', px: { xs: 1.5, sm: 2.25 }, py: 1, borderRadius: '999px', whiteSpace: 'nowrap', fontFamily: T.head, fontWeight: 600, fontSize: { xs: 13, sm: 14.5 }, color: on ? 'var(--gx-onDark)' : T.body, transition: 'color .3s', '&:focus-visible': { outline: `2px solid ${T.accent}` } }}>
                  {on && <Box component={motion.span} layoutId="eco-tab" transition={{ type: 'spring', stiffness: 420, damping: 34 }} sx={{ position: 'absolute', inset: 0, borderRadius: '999px', background: T.gradient, boxShadow: '0 8px 18px -10px rgb(var(--gx-accentDark-rgb) / .9)' }} />}
                  <Box component="span" sx={{ position: 'relative' }}>
                    <Box component="span" sx={{ opacity: 0.6, mr: 0.75, fontSize: '0.85em' }}>{String(i + 1).padStart(2, '0')}</Box>{nameOf(s)}
                  </Box>
                </Box>
              );
            })}
          </Box>
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1 }}>
            <Box component="button" type="button" aria-label={tx.previousApplicationAria} disabled={idx === 0} onClick={() => go(idx - 1)} sx={arrowSx}><ChevronLeftRoundedIcon /></Box>
            <Box component="button" type="button" aria-label={tx.nextApplicationAria} disabled={idx === apps.length - 1} onClick={() => go(idx + 1)} sx={arrowSx}><ChevronRightRoundedIcon /></Box>
          </Box>
        </Box>

        <Box sx={{
          mx: { xs: -2, sm: -3, lg: -6 },
          '& .swiper': { px: { xs: 2, sm: 3, lg: 6 }, py: 3, overflow: 'hidden' },
          '& .swiper-slide': { height: 'auto', transition: 'opacity .5s, transform .5s cubic-bezier(.22,1,.36,1)', opacity: 0.45, transform: 'scale(.94)', cursor: 'grab' },
          '& .swiper-slide-active': { opacity: 1, transform: 'scale(1)', cursor: 'auto' },
        }}>
          <Swiper
            modules={[A11y, Keyboard]}
            onSwiper={(sw) => { swiperRef.current = sw; }}
            onSlideChange={(sw) => setIdx(sw.activeIndex)}
            slidesPerView={1.06}
            spaceBetween={14}
            centeredSlides
            slideToClickedSlide
            keyboard={{ enabled: true, onlyInViewport: true }}
            a11y={{ prevSlideMessage: 'Previous application', nextSlideMessage: 'Next application' }}
            breakpoints={{ 600: { slidesPerView: 1.12, spaceBetween: 20 }, 900: { slidesPerView: 1.22, spaceBetween: 28 }, 1200: { slidesPerView: 1.32, spaceBetween: 32 } }}
          >
            {apps.map((s, i) => (
              <SwiperSlide key={s._id || s.key}><AppCard s={s} index={i} on={i === idx} /></SwiperSlide>
            ))}
          </Swiper>
        </Box>

        {/* progress */}
        <Box aria-hidden sx={{ display: 'flex', justifyContent: 'center', gap: 0.75, mt: 1 }}>
          {apps.map((s, i) => (
            <Box key={s.key} onClick={() => go(i)} sx={{ cursor: 'pointer', height: 4, width: i === idx ? 36 : 14, borderRadius: 2, bgcolor: i === idx ? T.accent : 'rgb(var(--gx-accent-rgb) / .25)', transition: 'all .35s' }} />
          ))}
        </Box>
      </Reveal>
    </Section>
  );
}
