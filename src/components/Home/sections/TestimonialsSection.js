'use client';
// Testimonials — editorial pull-quote: one large centred quote whose words
// fade in on change, the author beneath, and a row of client avatars to pick
// another quote. Manual only (brief: no auto-advancing carousels). Uses the
// approved testimonials the Home page already loads; HomePage hides the
// section until enough consented quotes exist.
import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { T, Section, Reveal, GradientHeadline } from '../common';
import { API_BASE } from '../../../utils/api';
import { fill, useContent } from '../../../site/runtime';
import pageCopy from '../../../content/home';

const spin = keyframes`to{transform:rotate(360deg)}`;

const photoOf = (t) => {
  const p = (t.photoUrl || t.avatar || '').trim();
  if (!p) return '';
  return p.startsWith('http') ? p : `${API_BASE}/${p.replace(/^\//, '')}`;
};
const roleOf = (t) => [t.position, t.company].filter(Boolean).join(', ');

function Face({ t, size }) {
  const [err, setErr] = useState(false);
  const src = photoOf(t);
  return (
    <Box sx={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', fontFamily: T.head, fontWeight: 700, fontSize: size * 0.38 }}>
      {src && !err ? <Box component="img" src={src} alt="" loading="lazy" onError={() => setErr(true)} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : (t.name || '?').trim().charAt(0).toUpperCase()}
    </Box>
  );
}

const arrowSx = {
  all: 'unset', boxSizing: 'border-box', cursor: 'pointer', width: 52, height: 52, borderRadius: '50%', display: 'grid', placeItems: 'center',
  color: T.ink, border: `1px solid ${T.lineSolid}`, bgcolor: 'rgb(var(--gx-card-rgb) / .7)', backdropFilter: 'blur(8px)', transition: 'all .3s',
  '&:hover': { bgcolor: 'var(--gx-inkSolid, var(--gx-ink))', color: 'var(--gx-onDark)', borderColor: T.ink, transform: 'scale(1.05)' }, '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 3 },
};

export default function TestimonialsSection({ heading, items = [] }) {
  const tx = useContent(pageCopy, 'ui.testimonialsSection');
  const reduce = useReducedMotion();
  const list = items.filter((t) => (t.content || '').trim()).slice(0, 8);
  const [idx, setIdx] = useState(0);
  if (!list.length) return null;
  const i = Math.min(idx, list.length - 1);
  const t = list[i];
  const words = t.content.trim().split(/\s+/);
  const big = words.length <= 45;
  const go = (d) => setIdx((i + d + list.length) % list.length);
  const stars = Math.round(Number(t.rating) || 0);

  return (
    <Section id="testimonials" tone="white" py={{ xs: 9, md: 14 }}>
      {/* backdrop: soft glows + slow concentric rings behind the quote */}
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', left: '50%', top: '52%', width: { xs: 520, md: 1000 }, height: { xs: 520, md: 1000 }, transform: 'translate(-50%,-50%)', borderRadius: '50%', background: 'radial-gradient(closest-side, rgb(var(--gx-accent-rgb) / .13), rgb(var(--gx-accent-rgb) / .04) 60%, transparent)' }} />
        <Box component="svg" viewBox="0 0 1000 1000" sx={{ position: 'absolute', left: '50%', top: '52%', width: { xs: 620, md: 1100 }, height: { xs: 620, md: 1100 }, transform: 'translate(-50%,-50%)' }}>
          <Box component="g" sx={{ transformOrigin: '500px 500px', animation: reduce ? 'none' : `${spin} 120s linear infinite` }}>
            <circle cx="500" cy="500" r="300" fill="none" stroke="rgb(var(--gx-accent-rgb) / .16)" strokeWidth="1" strokeDasharray="2 10" />
            <circle cx="500" cy="200" r="5" fill="var(--gx-accent)" opacity=".5" />
          </Box>
          <circle cx="500" cy="500" r="400" fill="none" stroke="rgb(var(--gx-accent-rgb) / .10)" strokeWidth="1" />
          <circle cx="500" cy="500" r="480" fill="none" stroke="rgb(var(--gx-accent-rgb) / .06)" strokeWidth="1" />
        </Box>
      </Box>

      <Box sx={{ position: 'relative', maxWidth: 980, mx: 'auto', textAlign: 'center' }}>
        <Reveal>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
            <Box sx={{ width: 28, height: '1px', bgcolor: T.accent }} />
            <Typography sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '.2em', color: T.accentDark }}>{tx.inTheirWords}</Typography>
            <Box sx={{ width: 28, height: '1px', bgcolor: T.accent }} />
          </Box>
          <GradientHeadline id="testimonials-title" as="h2" text={heading || tx.whatClientsSay} sx={{ mb: { xs: 5, md: 7 } }} />
        </Reveal>

        {/* quote mark */}
        <Box aria-hidden component="svg" viewBox="0 0 64 48" sx={{ width: { xs: 48, md: 64 }, height: 'auto', mb: { xs: 2.5, md: 3.5 } }}>
          <defs><linearGradient id="tq" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--gx-mint)" /><stop offset="1" stopColor="var(--gx-teal)" /></linearGradient></defs>
          <path d="M0 48V28C0 12 8 3 24 0l3 6C18 9 14 15 14 22h12v26H0zm36 0V28c0-16 8-25 24-28l3 6c-9 3-13 9-13 16h12v26H36z" fill="url(#tq)" />
        </Box>

        {/* quote */}
        <Box sx={{ position: 'relative', minHeight: { xs: 220, sm: 200, md: big ? 230 : 200 }, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={t._id || i} exit={reduce ? undefined : { opacity: 0, y: -10, transition: { duration: 0.25 } }} style={{ width: '100%' }}>
              <Typography component="blockquote" sx={{ m: 0, fontFamily: T.head, fontWeight: 500, letterSpacing: '-0.015em', color: T.ink,
                fontSize: big ? { xs: 21, sm: 26, md: 33 } : { xs: 18, sm: 21, md: 24 }, lineHeight: 1.42 }}>
                {words.map((w, k) => (
                  <Box key={k} component={motion.span} initial={reduce ? false : { opacity: 0, y: 8, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.45, delay: Math.min(k * 0.025, 0.9), ease: [0.22, 1, 0.36, 1] }} sx={{ display: 'inline-block', mr: '0.27em' }}>
                    {w}
                  </Box>
                ))}
              </Typography>
              <Box component={motion.div} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.5 }}
                sx={{ mt: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75 }}>
                {stars > 0 && (
                  <Box aria-label={fill(tx.ratedStarsOutOf, { stars })} sx={{ display: 'flex' }}>
                    {[0, 1, 2, 3, 4].map((s) => <tx.starIcon key={s} sx={{ fontSize: 18, color: s < stars ? 'var(--gx-star)' : 'rgb(var(--gx-ink-rgb) / .14)' }} />)}
                  </Box>
                )}
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 16, md: 17.5 }, color: T.ink }}>{t.name}</Typography>
                {roleOf(t) && <Typography sx={{ fontFamily: T.text, fontSize: 14.5, color: T.muted }}>{roleOf(t)}</Typography>}
              </Box>
            </motion.div>
          </AnimatePresence>

          {list.length > 1 && (
            <>
              <Box component="button" type="button" aria-label={tx.previousTestimonialAria} onClick={() => go(-1)} sx={{ ...arrowSx, display: { xs: 'none', md: 'grid' }, position: 'absolute', left: -110, top: '30%' }}><tx.westIcon /></Box>
              <Box component="button" type="button" aria-label={tx.nextTestimonialAria} onClick={() => go(1)} sx={{ ...arrowSx, display: { xs: 'none', md: 'grid' }, position: 'absolute', right: -110, top: '30%' }}><tx.eastIcon /></Box>
            </>
          )}
        </Box>

        {/* avatar selector */}
        {list.length > 1 && (
          <Box role="tablist" aria-label={tx.chooseATestimonialAria} sx={{ mt: { xs: 4, md: 5 }, display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: { xs: 1.5, md: 2 } }}>
            {list.map((x, k) => {
              const on = k === i;
              return (
                <Box key={x._id || k} component="button" type="button" role="tab" aria-selected={on} aria-label={`${x.name}${x.company ? `, ${x.company}` : ''}`} onClick={() => setIdx(k)}
                  sx={{
                    all: 'unset', cursor: 'pointer', position: 'relative', borderRadius: '50%', p: '3px', transition: 'transform .35s cubic-bezier(.22,1,.36,1), opacity .3s',
                    opacity: on ? 1 : 0.55, transform: on ? 'scale(1.15)' : 'scale(1)',
                    background: on ? 'conic-gradient(from 180deg, var(--gx-mint), var(--gx-teal), var(--gx-mint))' : 'transparent',
                    '&:hover': { opacity: 1 }, '&:hover .nm': { opacity: 1, transform: 'translate(-50%, 0)' },
                    '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 4 },
                  }}>
                  <Box sx={{ borderRadius: '50%', p: '2px', bgcolor: 'var(--gx-card)' }}><Face t={x} size={on ? 50 : 44} /></Box>
                  <Box className="nm" sx={{ position: 'absolute', bottom: 'calc(100% + 10px)', left: '50%', transform: 'translate(-50%, 4px)', opacity: 0, transition: 'all .25s', pointerEvents: 'none',
                    px: 1.25, py: 0.5, borderRadius: '8px', bgcolor: 'var(--gx-inkSolid, var(--gx-ink))', color: 'var(--gx-onDark)', fontFamily: T.text, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap' }}>{x.name}</Box>
                </Box>
              );
            })}
          </Box>
        )}
        {list.length > 1 && (
          <Box sx={{ display: { xs: 'flex', md: 'none' }, justifyContent: 'center', gap: 1.5, mt: 3 }}>
            <Box component="button" type="button" aria-label={tx.previousTestimonialAria} onClick={() => go(-1)} sx={{ ...arrowSx, width: 44, height: 44 }}><tx.westIcon fontSize="small" /></Box>
            <Box component="button" type="button" aria-label={tx.nextTestimonialAria} onClick={() => go(1)} sx={{ ...arrowSx, width: 44, height: 44 }}><tx.eastIcon fontSize="small" /></Box>
          </Box>
        )}
      </Box>
    </Section>
  );
}
