'use client';
// Shared pieces of the stories listing and the story page.
import React from 'react';
import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import { T, Section, Reveal, CtaButton } from '../Home/common';
import { gradBorder } from '../Solutions/shared';
import { API_BASE } from '../../services/homeService';
import { storyHref } from '../../services/storiesService';
import { fill, getContent, useContent } from '../../site/runtime';
import { Sec } from '../../site/SiteProvider';
import pageCopy from '../../content/stories';

export const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
export const darkPanel = `radial-gradient(460px 280px at 100% 0%, rgb(var(--gx-accent-rgb) / .3), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, var(--gx-dark3) 100%)`;
export const dots = { position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(rgb(var(--gx-card-rgb) / .6) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)', pointerEvents: 'none' };


export const img = (p) => (!p ? null : /^https?:\/\//i.test(p) ? p : `${API_BASE}${p}`);
export const when = (s) => {
  const d = new Date(s.date || s.publishedAt || s.createdAt);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
};
export const metaOf = (s) => {
  const tx = getContent(pageCopy, 'metaOf');
  if (s.category === 'Video') return s.duration || '';
  if (s.category === 'Resources') return [s.fileType, s.pages ? fill(tx.pagesPages, { pages: s.pages }) : ''].filter(Boolean).join(' · ');
  return s.readTime || '';
};
export const meta = (s) => [when(s), metaOf(s)].filter(Boolean).join('  ·  ');

/* ── small pieces ────────────────────────────────────────────────────────── */
export function CatChip({ cat, dark }) {
  const CAT = useContent(pageCopy, 'cat');
  const tx = useContent(pageCopy, 'catChip');
  const c = CAT[cat] || CAT.Blog;
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.6, px: 1.1, py: 0.45, borderRadius: '999px', ...label, fontSize: 10, letterSpacing: '.12em',
      bgcolor: dark ? 'rgb(var(--gx-dark-rgb) / .55)' : 'rgb(var(--gx-card-rgb) / .88)', color: dark ? 'var(--gx-mint)' : T.accentDark, backdropFilter: 'blur(8px)', border: `1px solid ${dark ? 'rgb(var(--gx-onDark-rgb) / .14)' : T.line}` }}>
      <c.Icon sx={{ fontSize: 14 }} />{c.short === 'All' ? tx.story : c.short.replace(/s$/, '')}
    </Box>
  );
}

export function Cover({ s, ratio = '16 / 10', big }) {
  const CAT = useContent(pageCopy, 'cat');
  const src = img(s.image);
  const c = CAT[s.category] || CAT.Blog;
  return (
    <Box sx={{ position: 'relative', aspectRatio: ratio, overflow: 'hidden', bgcolor: T.dark }}>
      {src ? (
        <Box component="img" className="cover" src={src} alt="" loading="lazy" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .9s cubic-bezier(.22,1,.36,1)' }} />
      ) : (
        <Box className="cover" sx={{ position: 'absolute', inset: 0, background: darkPanel, display: 'grid', placeItems: 'center', transition: 'transform .9s cubic-bezier(.22,1,.36,1)' }}>
          <Box aria-hidden sx={dots} />
          <c.Icon sx={{ fontSize: big ? 72 : 44, color: 'rgb(var(--gx-mint-rgb) / .5)' }} />
        </Box>
      )}
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgb(var(--gx-dark-rgb) / 0) 45%, rgb(var(--gx-dark-rgb) / .55) 100%)' }} />
      {s.category === 'Video' && (
        <Box className="play" aria-hidden sx={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: big ? 72 : 54, height: big ? 72 : 54, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-card-rgb) / .92)', color: T.accentDark, boxShadow: '0 0 0 8px rgb(var(--gx-onDark-rgb) / .18)', transition: 'all .35s' }}>
          <PlayArrowRoundedIcon sx={{ fontSize: big ? 38 : 30 }} />
        </Box>
      )}
    </Box>
  );
}

/* ── story card ──────────────────────────────────────────────────────────── */
export function StoryCard({ s }) {
  const CAT = useContent(pageCopy, 'cat');
  const tx = useContent(pageCopy, 'storyCard');
  const c = CAT[s.category] || CAT.Blog;
  return (
    <Box component="article" sx={{ height: '100%' }}>
      <Box component={NextLink} href={storyHref(s)} aria-label={`${c.cta || tx.openAria}: ${s.title}`}
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`); }}
        sx={{ position: 'relative', height: '100%', boxSizing: 'border-box', textDecoration: 'none', display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: '24px', ...gradBorder('var(--gx-card)', 0.3), boxShadow: '0 24px 48px -40px rgb(var(--gx-dark-rgb) / .55)', transition: 'all .45s cubic-bezier(.22,1,.36,1)',
          '&::after': { content: '""', position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0, transition: 'opacity .3s', background: 'radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgb(var(--gx-accent-rgb) / .10), transparent 60%)' },
          '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 40px 70px -42px rgb(var(--gx-dark-rgb) / .7)', ...gradBorder('var(--gx-card)', 0.9) }, '&:hover::after': { opacity: 1 },
          '&:hover .cover': { transform: 'scale(1.06)' }, '&:hover .play': { transform: 'translate(-50%,-50%) scale(1.1)' }, '&:hover .ar': { background: T.gradient, color: 'var(--gx-onDark)', transform: 'rotate(45deg)' },
          '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 3 } }}>
        <Box sx={{ position: 'relative', m: 1, borderRadius: '18px', overflow: 'hidden' }}>
          <Cover s={s} />
          <Box sx={{ position: 'absolute', left: 12, top: 12 }}><CatChip cat={s.category} /></Box>
          {s.category === 'Resources' && s.fileType && <Box sx={{ position: 'absolute', right: 12, top: 12, px: 1, py: 0.35, borderRadius: '8px', bgcolor: T.dark, color: 'var(--gx-mint)', ...label, fontSize: 10 }}>{s.fileType}</Box>}
        </Box>
        <Box sx={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', px: 2.75, pt: 1.5, pb: 2.5 }}>
          <Typography sx={{ fontFamily: T.text, fontSize: 12.5, fontWeight: 600, color: T.muted, mb: 1, whiteSpace: 'pre' }}>{meta(s)}</Typography>
          <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 19, lineHeight: 1.32, color: T.ink, mb: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{s.title}</Typography>
          {s.description && <Typography sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.6, color: T.body, mb: 2.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{s.description}</Typography>}
          <Box sx={{ mt: 'auto', pt: 2, borderTop: `1px solid ${T.lineSolid}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
            <Typography sx={{ fontFamily: T.text, fontSize: 13, fontWeight: 600, color: T.body, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.author || tx.greonXpertTeam}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
              <Typography sx={{ fontFamily: T.text, fontSize: 13.5, fontWeight: 600, color: T.accentDark }}>{c.cta || tx.open}</Typography>
              <Box className="ar" sx={{ width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', border: `1px solid ${T.lineSolid}`, color: T.accentDark, transition: 'all .35s' }}><ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} /></Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

/* ── closing band ────────────────────────────────────────────────────────── */
export function Closing() {
  const tx = useContent(pageCopy, 'storiesPage');
  return (
    <Sec id="stories.closing"><Section id="closing" tone="dark" orbs py={{ xs: 8, md: 10 }}>
      <Reveal>
        <Box sx={{ position: 'relative', overflow: 'hidden', maxWidth: 980, mx: 'auto', textAlign: 'center', p: { xs: 3.5, md: 6 }, borderRadius: '32px', bgcolor: 'rgb(var(--gx-onDark-rgb) / .05)', border: `1px solid ${T.darkLine}`, backdropFilter: 'blur(10px)' }}>
          <Box aria-hidden sx={{ position: 'absolute', left: '50%', top: '-60%', width: '80%', height: '120%', transform: 'translateX(-50%)', background: 'radial-gradient(closest-side, rgb(var(--gx-accent-rgb) / .3), transparent 70%)', pointerEvents: 'none' }} />
          <Box sx={{ position: 'relative' }}>
            <Typography sx={{ ...label, color: 'var(--gx-mint)', mb: 1.5 }}>{tx.fromReadingToDoing}</Typography>
            <Typography component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 28, md: 40 }, letterSpacing: '-0.02em', lineHeight: 1.2, color: 'var(--gx-onDark)', mb: 1.75, maxWidth: 680, mx: 'auto' }}>{tx.haveAQuestionAbout}</Typography>
            <Typography sx={{ fontFamily: T.text, fontSize: 16, color: 'rgb(var(--gx-onDark-rgb) / .72)', mb: 4 }}>{tx.talkToTheTeam}</Typography>
            <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
              <CtaButton href={tx.contactUsLink}>{tx.talkToOurTeam}</CtaButton>
              <CtaButton href={tx.solutionsLink} variant="secondary" dark>{tx.exploreSolutions}</CtaButton>
            </Box>
          </Box>
        </Box>
      </Reveal>
    </Section></Sec>
  );
}
