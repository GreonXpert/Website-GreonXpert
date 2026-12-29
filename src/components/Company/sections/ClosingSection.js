'use client';
// Company · 10. Corporate film (only when published), 11. Corporate
// information, "Who is GreOn Xpert?" (AEO), careers teaser and closing band.
import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { T, Section, SectionHeader, Eyebrow, GradientHeadline, Reveal, CtaButton, ArrowLink } from '../../Home/common';
import { TiltCard, Magnetic } from './interactive';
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
      sx={{ ml: 'auto', flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1.25, height: 30, borderRadius: '999px', cursor: 'pointer',
        border: `1px solid ${done ? T.accent : T.lineSolid}`, bgcolor: done ? 'rgb(var(--gx-accent-rgb) / .12)' : 'var(--gx-card)', color: done ? T.accentDark : T.muted,
        fontFamily: T.text, fontSize: 12, fontWeight: 600, transition: 'all .25s', opacity: { xs: 1, md: 0 },
        '&:hover, &:focus-visible': { color: T.accentDark, borderColor: T.accent }, '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2, opacity: 1 } }}>
      {done ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />}
      {done ? tx.copied : tx.copy}
    </Box>
  );
}

function InfoRow({ icon: Icon, children, copy, copyLabel }) {
  return (
    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', py: 1.25, px: 1, mx: -1, borderRadius: '14px', transition: 'background .25s',
      '&:hover': { bgcolor: 'rgb(var(--gx-accent-rgb) / .06)' }, '&:hover button': { opacity: 1 } }}>
      <Box sx={{ width: 36, height: 36, flexShrink: 0, borderRadius: '11px', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-accent-rgb) / .12)', color: T.accentDark }}><Icon sx={{ fontSize: 19 }} /></Box>
      <Box sx={{ fontFamily: T.text, fontSize: 15, lineHeight: 1.6, color: T.body, pt: 0.75, '& a': { color: T.ink, fontWeight: 600, textDecoration: 'none' }, '& a:hover': { color: T.accentDark, textDecoration: 'underline' } }}>{children}</Box>
      {copy && <Box sx={{ ml: 'auto', pt: 0.4 }}><CopyBtn value={copy} label={copyLabel} /></Box>}
    </Box>
  );
}

export function CorporateSection({ corporate, aeo, careers }) {
  const tx = useContent(pageCopy, 'ui.corporateSection');
  return (
    <Section id="corporate" tone="surface" orbs>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' }, gap: { xs: 3, md: 4 } }}>
        <Reveal>
          <Box sx={{ height: '100%', p: { xs: 3, md: 4.5 }, borderRadius: '28px', bgcolor: 'var(--gx-card)', border: `1px solid ${T.lineSolid}`, boxShadow: T.shadow }}>
            <Eyebrow>{corporate.eyebrow}</Eyebrow>
            <Typography component="h2" id="corporate-title" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 24, md: 30 }, color: T.ink, mb: 2 }}>{aeo.question}</Typography>
            <Typography sx={{ fontFamily: T.text, fontSize: { xs: 15.5, md: 16.5 }, lineHeight: 1.75, color: T.body, mb: 3 }}>{aeo.answer}</Typography>
            <Box component="address" sx={{ fontStyle: 'normal', borderTop: `1px solid ${T.lineSolid}`, pt: 1.5 }}>
              <InfoRow icon={tx.businessIcon}><b style={{ color: T.ink }}>{corporate.legalName}</b></InfoRow>
              <InfoRow icon={tx.locationOnIcon}>{corporate.address}</InfoRow>
              <InfoRow icon={tx.mailIcon} copy={corporate.email} copyLabel="email"><a href={`mailto:${corporate.email}`}>{corporate.email}</a></InfoRow>
              {corporate.phone && <InfoRow icon={tx.phoneIcon} copy={corporate.phone} copyLabel="phone number"><a href={`tel:${corporate.phone.replace(/\s+/g, '')}`}>{corporate.phone}</a></InfoRow>}
            </Box>
          </Box>
        </Reveal>
        <Reveal delay={0.12} sx={{ height: '100%' }}>
          <TiltCard max={7} radius="28px" glow="rgb(var(--gx-mint-rgb) / .25)">
          <Box sx={{
            position: 'relative', height: '100%', minHeight: 300, p: { xs: 3, md: 4.5 }, borderRadius: '28px', overflow: 'hidden', color: 'var(--gx-onDark)',
            display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
            background: `radial-gradient(500px 300px at 90% 0%, rgb(var(--gx-mint-rgb) / .45), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, ${T.dark2} 100%)`,
          }}>
            <Box aria-hidden sx={{ position: 'absolute', top: -40, right: -40, width: 220, height: 220, borderRadius: '50%', border: '1.5px dashed rgb(var(--gx-mintText-rgb) / .35)' }} />
            <Box aria-hidden sx={{ position: 'absolute', top: 10, right: 10, width: 120, height: 120, borderRadius: '50%', border: '1.5px solid rgb(var(--gx-mintText-rgb) / .25)' }} />
            <Box sx={{ width: 56, height: 56, borderRadius: '18px', display: 'grid', placeItems: 'center', background: T.gradient, mb: 'auto', boxShadow: '0 16px 30px -12px rgb(var(--gx-accent-rgb) / .8)' }}>
              <tx.rocketLaunchIcon sx={{ fontSize: 28 }} />
            </Box>
            <Typography component="h3" sx={{ mt: 6, fontFamily: T.head, fontWeight: 700, fontSize: { xs: 24, md: 30 }, lineHeight: 1.2 }}>{careers.title}</Typography>
            <Typography sx={{ mt: 1.25, mb: 3, fontFamily: T.text, fontSize: 16, lineHeight: 1.65, color: 'rgb(var(--gx-onDark-rgb) / .8)' }}>{careers.text}</Typography>
            <ArrowLink href={careers.link?.href} dark>{careers.link?.label}</ArrowLink>
          </Box>
          </TiltCard>
        </Reveal>
      </Box>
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
