'use client';
// Company · 10. Corporate film (only when published), 11. Corporate
// information, "Who is GreOn Xpert?" (AEO), careers teaser and closing band.
import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { T, Section, SectionHeader, Eyebrow, GradientHeadline, Reveal, CtaButton } from '../../Home/common';
import { Magnetic } from './interactive';
import { fill, useContent } from '../../../site/runtime';
import pageCopy from '../../../content/company';

export function FilmSection({ film }) {
  const tx = useContent(pageCopy, 'ui.filmSection');
  const [play, setPlay] = useState(false);
  if (!film?.visible || !film.url) return null;
  return (
    <Section id="film" tone="white">
      <SectionHeader id="film" headline={film.headline} align="center" />
      <Reveal>
        <Box sx={{ position: 'relative', maxWidth: 960, mx: 'auto', pt: '56.25%', borderRadius: '28px', overflow: 'hidden', bgcolor: T.dark, boxShadow: T.shadow }}>
          {play ? (
            <Box component="video" src={film.url} controls autoPlay playsInline sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
              {film.captionsUrl && <track kind="captions" src={film.captionsUrl} srcLang="en" label={tx.english} default />}
            </Box>
          ) : (
            <Box component="button" type="button" onClick={() => setPlay(true)} aria-label={tx.playTheCorporateFilmAria}
              sx={{ position: 'absolute', inset: 0, border: 0, cursor: 'pointer', display: 'grid', placeItems: 'center', background: `radial-gradient(60% 60% at 50% 50%, rgb(var(--gx-accent-rgb) / .35), transparent 70%), ${T.dark}` }}>
              <Box sx={{ width: 84, height: 84, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', boxShadow: '0 0 0 12px rgb(var(--gx-accent-rgb) / .2)' }}><PlayArrowRoundedIcon sx={{ fontSize: 46 }} /></Box>
            </Box>
          )}
        </Box>
      </Reveal>
      {film.transcript && <Typography sx={{ maxWidth: 820, mx: 'auto', mt: 3, fontFamily: T.text, fontSize: 14.5, lineHeight: 1.7, color: T.body }}>{film.transcript}</Typography>}
    </Section>
  );
}

function CopyBtn({ value, label }) {
  const tx = useContent(pageCopy, 'ui.copyBtn');
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1600); } catch { /* clipboard blocked: ignore */ }
  };
  return (
    <Box component="button" type="button" onClick={copy} aria-label={done ? fill(tx.labelCopied, { label }) : fill(tx.copyLabel, { label })}
      sx={{ ml: 'auto', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 0.6, px: { xs: 0, sm: 1.4, md: 0, lg: 1.4 }, width: { xs: 36, sm: 'auto', md: 36, lg: 'auto' }, height: 36, borderRadius: '999px', cursor: 'pointer',
        border: `1px solid ${done ? 'var(--gx-mint)' : 'rgb(var(--gx-onDark-rgb) / .2)'}`, bgcolor: done ? 'rgb(var(--gx-mint-rgb) / .16)' : 'transparent', color: done ? 'var(--gx-mint)' : 'rgb(var(--gx-onDark-rgb) / .78)',
        fontFamily: T.text, fontSize: 12.5, fontWeight: 600, transition: 'color .25s, border-color .25s, background-color .25s',
        '&:hover': { color: 'var(--gx-mint)', borderColor: 'var(--gx-mint)' }, '&:focus-visible': { outline: '2px solid var(--gx-mint)', outlineOffset: 2 } }}>
      {done ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />}
      <Box component="span" sx={{ display: { xs: 'none', sm: 'inline', md: 'none', lg: 'inline' } }}>{done ? tx.copied : tx.copy}</Box>
    </Box>
  );
}

function InfoRow({ icon: Icon, label, children, copy, copyLabel }) {
  return (
    <Box sx={{ display: 'flex', gap: { xs: 1.5, sm: 2 }, alignItems: 'center' }}>
      <Box sx={{ width: { xs: 38, sm: 44 }, height: { xs: 38, sm: 44 }, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-onDark-rgb) / .1)', color: 'var(--gx-mintText)' }}><Icon sx={{ fontSize: 21 }} /></Box>
      <Box sx={{ minWidth: 0, fontFamily: T.text, fontSize: { xs: 14.5, sm: 15.5 }, fontWeight: 600, lineHeight: 1.5, overflowWrap: 'anywhere',
        '& a': { color: 'var(--gx-onDark)', textDecoration: 'none', borderRadius: '4px' }, '& a:hover': { color: 'var(--gx-mintText)', textDecoration: 'underline', textUnderlineOffset: 4 },
        '& a:focus-visible': { outline: '2px solid var(--gx-mint)', outlineOffset: 3 } }}>
        {label && <Box component="span" sx={{ display: 'block', mb: 0.25, fontSize: 13.5, fontWeight: 500, color: 'var(--gx-mintSoft)' }}>{label}</Box>}
        {children}
      </Box>
      {copy && <CopyBtn value={copy} label={copyLabel} />}
    </Box>
  );
}

// Height lines of a map, drawn once as plain SVG paths around the office pin.
const CONTOURS = Array.from({ length: 22 }, (_, n) => {
  const i = n + 1;
  let d = '';
  for (let deg = 0; deg < 360; deg += 4) {
    const t = (deg * Math.PI) / 180;
    const r = i * 20 * (1 + 0.16 * Math.sin(2 * t + 0.7 + i * 0.09) + 0.08 * Math.sin(3 * t - i * 0.13) + 0.04 * Math.cos(5 * t + i * 0.2));
    d += `${deg ? 'L' : 'M'}${(r * 1.25 * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
  }
  return { d: `${d}Z`, opacity: (0.6 - (0.42 * i) / 22).toFixed(2) };
});

function OfficePanel({ corporate, tx }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${corporate.legalName}, ${corporate.address}`)}`;
  return (
    <Box sx={{ position: 'relative', height: '100%', overflow: 'hidden', borderRadius: { xs: '22px', md: '26px' }, color: 'var(--gx-onDark)',
      display: 'flex', flexDirection: 'column', p: { xs: 1.5, sm: 3, md: 3.5 },
      background: `linear-gradient(150deg, ${T.dark} 0%, ${T.dark2} 100%)` }}>
      <Box sx={{ position: 'relative', flexGrow: 1, minHeight: { xs: 210, md: 240 }, display: 'grid', placeItems: 'center' }}>
        <Box component="svg" aria-hidden viewBox="-450 -450 900 900" fill="none" stroke="var(--gx-mintText)" strokeWidth="1.2"
          sx={{ position: 'absolute', top: '50%', left: '50%', width: 900, height: 900, transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}>
          {CONTOURS.map((c) => <path key={c.d} d={c.d} strokeOpacity={c.opacity} />)}
        </Box>
        <Box aria-hidden sx={{ position: 'relative', width: 68, height: 68, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient,
          boxShadow: '0 0 0 14px rgb(var(--gx-accent-rgb) / .2)',
          '&::after': { content: '""', position: 'absolute', inset: -14, borderRadius: '50%', border: '1.5px solid rgb(var(--gx-mint-rgb) / .7)', animation: 'gxOfficePulse 3.2s ease-out infinite' },
          '@keyframes gxOfficePulse': { '0%': { transform: 'scale(1)', opacity: 0.9 }, '70%, 100%': { transform: 'scale(1.75)', opacity: 0 } } }}>
          <tx.locationOnIcon sx={{ fontSize: 32 }} />
        </Box>
      </Box>
      <Box component="address" sx={{ position: 'relative', fontStyle: 'normal', display: 'grid', gap: 2, p: { xs: 2, sm: 3 }, borderRadius: '20px',
        bgcolor: 'rgb(var(--gx-dark3-rgb) / .94)', border: '1px solid rgb(var(--gx-onDark-rgb) / .14)' }}>
        <InfoRow icon={tx.businessIcon} label={corporate.legalName}><a href={mapUrl} target="_blank" rel="noopener noreferrer">{corporate.address}</a></InfoRow>
        <InfoRow icon={tx.mailIcon} copy={corporate.email} copyLabel="email"><a href={`mailto:${corporate.email}`}>{corporate.email}</a></InfoRow>
        {corporate.phone && <InfoRow icon={tx.phoneIcon} copy={corporate.phone} copyLabel="phone number"><a href={`tel:${corporate.phone.replace(/\s+/g, '')}`}>{corporate.phone}</a></InfoRow>}
      </Box>
    </Box>
  );
}

export function CorporateSection({ corporate, aeo, careers }) {
  const tx = useContent(pageCopy, 'ui.corporateSection');
  return (
    <Section id="corporate" tone="surface" orbs>
      <Reveal>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.1fr) minmax(0, .9fr)' }, p: { xs: 1.25, md: 2 }, borderRadius: { xs: '30px', md: '40px' },
          bgcolor: 'var(--gx-card)', border: `1px solid ${T.lineSolid}`, boxShadow: '0 44px 90px -48px rgb(var(--gx-shade-rgb) / .5)' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', px: { xs: 1.75, sm: 3, md: 5 }, pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 4 } }}>
            <Eyebrow>{corporate.eyebrow}</Eyebrow>
            <Typography component="h2" id="corporate-title" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 30, sm: 38, lg: 44 }, lineHeight: 1.12, letterSpacing: '-0.02em', color: T.ink, mb: 2.5 }}>{aeo.question}</Typography>
            <Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 17 }, lineHeight: 1.75, color: T.body, mb: 4 }}>{aeo.answer}</Typography>
            <Box sx={{ width: '100%', mt: 'auto', pt: 3.5, borderTop: `1px solid ${T.lineSolid}`, display: 'flex', flexWrap: { xs: 'wrap', sm: 'nowrap', md: 'wrap', lg: 'nowrap' }, alignItems: 'center', gap: 2.5 }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', flexGrow: 1 }}>
                <Box aria-hidden sx={{ width: 44, height: 44, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-accent-rgb) / .12)', color: T.accentDark }}><tx.rocketLaunchIcon sx={{ fontSize: 22 }} /></Box>
                <Box>
                  <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 21, lineHeight: 1.25, color: T.ink }}>{careers.title}</Typography>
                  <Typography sx={{ mt: 0.5, fontFamily: T.text, fontSize: 15, lineHeight: 1.55, color: T.body }}>{careers.text}</Typography>
                </Box>
              </Box>
              <CtaButton href={careers.link?.href} sx={{ flexShrink: 0, whiteSpace: 'nowrap', width: { xs: '100%', sm: 'auto' } }}>{careers.link?.label}</CtaButton>
            </Box>
          </Box>
          <OfficePanel corporate={corporate} tx={tx} />
        </Box>
      </Reveal>
    </Section>
  );
}

export function ClosingBand({ closing }) {
  return (
    <Section id="closing" tone="dark" orbs py={{ xs: 9, md: 12 }}>
      <Reveal sx={{ textAlign: 'center', maxWidth: 760, mx: 'auto' }}>
        <GradientHeadline id="closing-title" text={closing.headline} dark sx={{ fontSize: { xs: 32, sm: 42, md: 54 } }} />
        <Box sx={{ mt: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, justifyContent: 'center', alignItems: 'center' }}>
          <Magnetic sx={{ width: { xs: '100%', sm: 'auto' } }}><CtaButton href={closing.primaryCta?.href} sx={{ width: { xs: '100%', sm: 'auto' } }}>{closing.primaryCta?.label}</CtaButton></Magnetic>
          <Magnetic sx={{ width: { xs: '100%', sm: 'auto' } }}><CtaButton href={closing.secondaryCta?.href} variant="secondary" dark sx={{ width: { xs: '100%', sm: 'auto' } }}>{closing.secondaryCta?.label}</CtaButton></Magnetic>
        </Box>
      </Reveal>
    </Section>
  );
}
