'use client';
// 1. Hero — eyebrow, H1, teaser, two CTAs, film link, proof strip, 3D globe.
import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Box, Container, Dialog, IconButton, Typography } from '@mui/material';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { T, Eyebrow, CtaButton, GradientHeadline, Reveal } from '../common';
import { useContent } from '../../../site/runtime';
import pageCopy from '../../../content/home';

const HeroGlobe = dynamic(() => import('../../three/HeroGlobe'), { ssr: false, loading: () => null });
const EmissionsChart = dynamic(() => import('../Hero/EmissionsChart'), { ssr: false, loading: () => <Box sx={{ height: 320 }} /> });

function toEmbed(url = '') {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&cc_load_policy=1&rel=0` };
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { kind: 'iframe', src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1&texttrack=en` };
  return { kind: 'video', src: url };
}

function FilmDialog({ open, onClose, film }) {
  const tx = useContent(pageCopy, 'ui.filmDialog');
  if (!open) return null; // nothing loads until the visitor clicks
  const embed = toEmbed(film.url);
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth aria-label={tx.corporateFilmAria} PaperProps={{ sx: { bgcolor: '#000', borderRadius: 3, overflow: 'hidden' } }}>
      <IconButton onClick={onClose} aria-label={tx.closeFilmAria} sx={{ position: 'absolute', top: 8, right: 8, color: 'var(--gx-onDark)', zIndex: 1, bgcolor: 'rgba(0,0,0,0.45)' }}>
        <CloseRoundedIcon />
      </IconButton>
      <Box sx={{ position: 'relative', pt: '56.25%' }}>
        {embed.kind === 'iframe' ? (
          <Box component="iframe" src={embed.src} title={tx.greonXpertFilm} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }} />
        ) : (
          <Box component="video" src={embed.src} controls autoPlay playsInline sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            {film.captionsUrl && <track kind="captions" src={film.captionsUrl} srcLang="en" label={tx.english} default />}
          </Box>
        )}
      </Box>
    </Dialog>
  );
}

export default function HeroSection({ hero, proofStats = [], projects = [] }) {
  const tx = useContent(pageCopy, 'ui.heroSection');
  const [filmOpen, setFilmOpen] = useState(false);
  const film = hero.film || {};
  const showFilm = film.visible && film.url;
  const stats = proofStats.filter((s) => s.visible && s.value);

  return (
    <Box component="section" id="hero" aria-labelledby="hero-title"
      sx={{
        position: 'relative', overflow: 'hidden',
        minHeight: { xs: 'auto', md: '100vh' },
        display: 'flex', alignItems: 'center',
        pt: { xs: 13, md: 14 }, pb: { xs: 6, md: 8 },
        background: 'radial-gradient(1100px 600px at 80% 20%, rgb(var(--gx-accent-rgb) / 0.16), transparent 60%), radial-gradient(800px 500px at 0% 100%, rgb(var(--gx-teal-rgb) / 0.12), transparent 60%), linear-gradient(180deg, var(--gx-heroEnd) 0%, var(--gx-card) 100%)',
      }}
    >
      {/* floating glass shapes behind everything */}

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, px: { xs: 2.5, sm: 3, md: 5 } }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2, md: 4 }, alignItems: 'center' }}>
          {/* copy */}
          <Box sx={{ position: 'relative', zIndex: 2, order: { xs: 2, md: 1 }, textAlign: { xs: 'center', md: 'left' } }}>
            <Reveal><Eyebrow>{hero.eyebrow}</Eyebrow></Reveal>
            <Reveal delay={0.08}>
              <GradientHeadline as="h1" id="hero-title" text={hero.headline}
                sx={{ mb: 2.5, maxWidth: 680, mx: { xs: 'auto', md: 0 }, fontSize: { xs: 34, sm: 46, md: 50, lg: 64 } }} />
            </Reveal>
            <Reveal delay={0.16}>
              <Typography sx={{ fontFamily: T.text, fontSize: { xs: 16.5, md: 19 }, lineHeight: 1.65, color: T.body, maxWidth: 580, mx: { xs: 'auto', md: 0 }, mb: 4 }}>
                {hero.teaser}
              </Typography>
            </Reveal>
            <Reveal delay={0.24}>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, flexWrap: 'wrap', alignItems: 'center', justifyContent: { xs: 'center', md: 'flex-start' }, gap: 1.5 }}>
                <CtaButton href={hero.primaryCta?.href} sx={{ width: { xs: '100%', sm: 'auto' } }}>{hero.primaryCta?.label}</CtaButton>
                <CtaButton href={hero.secondaryCta?.href} variant="secondary" sx={{ width: { xs: '100%', sm: 'auto' } }}>{hero.secondaryCta?.label}</CtaButton>
                {showFilm && (
                  <Box component="button" type="button" onClick={() => setFilmOpen(true)}
                    sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, px: 1, minHeight: 52, bgcolor: 'transparent', border: 0, color: T.ink, cursor: 'pointer', fontFamily: T.text, fontSize: 15.5, fontWeight: 600, '&:hover .play': { transform: 'scale(1.08)' }, '&:focus-visible': { outline: `3px solid ${T.accent}`, borderRadius: 2 } }}>
                    <Box className="play" sx={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', boxShadow: '0 0 0 6px rgb(var(--gx-accent-rgb) / 0.18)', transition: 'transform .25s' }}>
                      <PlayArrowRoundedIcon aria-hidden />
                    </Box>
                    {film.label}{film.duration ? ` · ${film.duration}` : ''}
                  </Box>
                )}
              </Box>
            </Reveal>

            {stats.length > 0 && (
              <Reveal delay={0.32}>
                <Box component="ul" aria-label={tx.greonXpertAtAAria}
                  sx={{ listStyle: 'none', p: 0, m: 0, mt: { xs: 4, md: 5 }, display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: `repeat(${Math.min(stats.length, 4)}, 1fr)` }, gap: 1.5, maxWidth: 640, mx: { xs: 'auto', md: 0 } }}>
                  {stats.map((s) => (
                    <Box component="li" key={`${s.value}-${s.label}`} title={s.definition || undefined}
                      sx={{ p: { xs: 1.75, md: 2 }, borderRadius: '18px', bgcolor: T.glass, backdropFilter: 'blur(12px)', border: `1px solid ${T.line}`, boxShadow: '0 12px 30px -22px rgb(var(--gx-shade-rgb) / 0.5)', textAlign: 'left' }}>
                      <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 24, md: 28 }, lineHeight: 1.1, background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{s.value}</Typography>
                      <Typography sx={{ fontFamily: T.text, fontSize: 13, color: T.muted, mt: 0.25 }}>{s.label}</Typography>
                    </Box>
                  ))}
                </Box>
              </Reveal>
            )}
          </Box>

          {/* visual */}
          <Box sx={{ position: 'relative', order: { xs: 1, md: 2 }, height: { xs: 340, sm: 460, md: 620, lg: 700 }, mx: { xs: -2.5, md: 0 } }}>
            {hero.visual === 'chart' ? (
              <Box sx={{ position: 'absolute', inset: { xs: 16, md: 40 }, bgcolor: T.glass, backdropFilter: 'blur(14px)', borderRadius: '24px', border: `1px solid ${T.line}`, p: 2, boxShadow: T.shadow }}>
                <Typography sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: T.muted, mb: 1 }}>{hero.chartLabel || tx.illustrativeData}</Typography>
                <EmissionsChart />
              </Box>
            ) : (
              <>
                <Box aria-hidden sx={{ position: 'absolute', inset: '12%', borderRadius: '50%', background: 'radial-gradient(circle, rgb(var(--gx-accent-rgb) / 0.28), transparent 65%)', filter: 'blur(20px)' }} />
                <HeroGlobe projects={projects} />
              </>
            )}
          </Box>
        </Box>
      </Container>
      <FilmDialog open={filmOpen} onClose={() => setFilmOpen(false)} film={film} />
    </Box>
  );
}
