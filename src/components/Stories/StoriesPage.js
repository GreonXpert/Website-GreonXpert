'use client';
// /sustainability-stories — editorial listing of published stories (articles,
// videos, resources). Server-rendered first page; category tabs, search, load
// more and the reader dialog run on the client. Live updates arrive over the
// public Socket.IO namespace, as on the old page.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Box, Typography, Dialog, IconButton, CircularProgress } from '@mui/material';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { T, Section, Eyebrow, Reveal, CtaButton } from '../Home/common';
import { gradBorder } from '../Solutions/shared';
import { API_BASE } from '../../services/homeService';
import { fetchStoriesPage, STORY_CATEGORIES } from '../../services/storiesService';
import { fill, getContent, useContent } from '../../site/runtime';
import { Sec } from '../../site/SiteProvider';
import pageCopy from '../../content/stories';

// the reader body uses DOMPurify (needs `window`), so it loads in the browser only
const ReaderBody = dynamic(() => import('./ReaderBody'), { ssr: false, loading: () => <Box sx={{ py: 8, display: 'grid', placeItems: 'center' }}><CircularProgress sx={{ color: T.accent }} /></Box> });

const ease = [0.22, 1, 0.36, 1];
const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
const darkPanel = `radial-gradient(460px 280px at 100% 0%, rgb(var(--gx-accent-rgb) / .3), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, var(--gx-dark3) 100%)`;
const dots = { position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(rgb(var(--gx-card-rgb) / .6) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)', pointerEvents: 'none' };


const TABS = ['All', ...STORY_CATEGORIES];

const img = (p) => (!p ? null : /^https?:\/\//i.test(p) ? p : `${API_BASE}${p}`);
const when = (s) => {
  const d = new Date(s.date || s.publishedAt || s.createdAt);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
};
const metaOf = (s) => {
  const tx = getContent(pageCopy, 'metaOf');
  if (s.category === 'Video') return s.duration || '';
  if (s.category === 'Resources') return [s.fileType, s.pages ? fill(tx.pagesPages, { pages: s.pages }) : ''].filter(Boolean).join(' · ');
  return s.readTime || '';
};
const meta = (s) => [when(s), metaOf(s)].filter(Boolean).join('  ·  ');

/* ── small pieces ────────────────────────────────────────────────────────── */
function CatChip({ cat, dark }) {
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

function Cover({ s, ratio = '16 / 10', big }) {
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
function StoryCard({ s, onOpen }) {
  const CAT = useContent(pageCopy, 'cat');
  const tx = useContent(pageCopy, 'storyCard');
  const c = CAT[s.category] || CAT.Blog;
  return (
    <Box component="article" sx={{ height: '100%' }}>
      <Box component="button" type="button" onClick={() => onOpen(s)} aria-label={`${c.cta || tx.openAria}: ${s.title}`}
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`); }}
        sx={{ position: 'relative', width: '100%', height: '100%', p: 0, textAlign: 'left', cursor: 'pointer', display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: '24px', ...gradBorder('var(--gx-card)', 0.3), boxShadow: '0 24px 48px -40px rgb(var(--gx-dark-rgb) / .55)', transition: 'all .45s cubic-bezier(.22,1,.36,1)',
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

/* ── hero with lead story ────────────────────────────────────────────────── */
function LeadStory({ s, tag, onOpen }) {
  const CAT = useContent(pageCopy, 'cat');
  const tx = useContent(pageCopy, 'leadStory');
  if (!s) {
    return (
      <Box sx={{ position: 'relative', overflow: 'hidden', minHeight: 360, borderRadius: '28px', background: darkPanel, display: 'grid', placeItems: 'center', boxShadow: '0 40px 80px -44px rgb(var(--gx-dark-rgb) / .75)' }}>
        <Box aria-hidden sx={dots} />
        <Box sx={{ position: 'relative', textAlign: 'center', px: 4 }}>
          <tx.autoStoriesIcon sx={{ fontSize: 56, color: 'rgb(var(--gx-mint-rgb) / .6)', mb: 1.5 }} />
          <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 22, color: 'var(--gx-onDark)' }}>{tx.newStoriesAreOn}</Typography>
        </Box>
      </Box>
    );
  }
  const c = CAT[s.category] || CAT.Blog;
  return (
    <Box sx={{ position: 'relative' }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: '-8% -6%', background: 'radial-gradient(closest-side, rgb(var(--gx-accent-rgb) / .25), transparent 70%)', filter: 'blur(12px)' }} />
      <Box component="button" type="button" onClick={() => onOpen(s)} aria-label={`${c.cta}: ${s.title}`}
        sx={{ position: 'relative', display: 'block', width: '100%', p: 0, border: 0, textAlign: 'left', cursor: 'pointer', overflow: 'hidden', borderRadius: '28px', boxShadow: '0 40px 80px -44px rgb(var(--gx-dark-rgb) / .75)', bgcolor: T.dark,
          '&:hover .cover': { transform: 'scale(1.05)' }, '&:hover .go': { transform: 'translateX(4px)' }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 3 } }}>
        <Cover s={s} ratio="5 / 4" big />
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgb(var(--gx-dark-rgb) / .15) 0%, rgb(var(--gx-dark-rgb) / .35) 40%, rgb(var(--gx-dark-rgb) / .94) 100%)' }} />
        <Box sx={{ position: 'absolute', left: 0, right: 0, top: 0, p: { xs: 2, md: 2.5 }, display: 'flex', gap: 1 }}>
          <Box sx={{ px: 1.25, py: 0.5, borderRadius: '999px', background: T.gradient, color: 'var(--gx-onDark)', ...label, fontSize: 10 }}>{tag}</Box>
          <CatChip cat={s.category} dark />
        </Box>
        <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, p: { xs: 2.5, md: 3.5 } }}>
          <Typography sx={{ fontFamily: T.text, fontSize: 13, fontWeight: 600, color: 'rgb(var(--gx-onDark-rgb) / .7)', mb: 1, whiteSpace: 'pre' }}>{meta(s)}</Typography>
          <Typography component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 22, md: 28 }, lineHeight: 1.25, letterSpacing: '-0.01em', color: 'var(--gx-onDark)', mb: 1.25 }}>{s.title}</Typography>
          {s.description && <Typography sx={{ fontFamily: T.text, fontSize: 15, lineHeight: 1.6, color: 'rgb(var(--gx-onDark-rgb) / .75)', mb: 2, display: { xs: 'none', sm: '-webkit-box' }, WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{s.description}</Typography>}
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, color: 'var(--gx-mint)', fontFamily: T.text, fontWeight: 600, fontSize: 15 }}>
            {c.cta}<ArrowForwardRoundedIcon className="go" sx={{ fontSize: 18, transition: 'transform .25s' }} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function Hero({ counts, lead, leadTag, onOpen }) {
  const CAT = useContent(pageCopy, 'cat');
  const tx = useContent(pageCopy, 'hero');
  const stats = STORY_CATEGORIES.map((k) => [CAT[k].label, counts[k] || 0]);
  return (
    <Sec id="stories.hero"><Box component="section" id="hero" aria-labelledby="stories-title" sx={{
      position: 'relative', overflow: 'hidden', pt: { xs: 14, md: 17 }, pb: { xs: 7, md: 9 },
      background: 'radial-gradient(900px 520px at 92% 0%, rgb(var(--gx-accent-rgb) / .17), transparent 60%), radial-gradient(700px 420px at -10% 100%, rgb(var(--gx-teal-rgb) / .09), transparent 60%), linear-gradient(180deg, var(--gx-surface) 0%, var(--gx-card) 100%)',
    }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.55, backgroundImage: `linear-gradient(${T.lineSolid} 1px, transparent 1px), linear-gradient(90deg, ${T.lineSolid} 1px, transparent 1px)`, backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 30% 30%, #000 10%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at 30% 30%, #000 10%, transparent 70%)' }} />
      <Box sx={{ position: 'relative', maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 5, md: 7 }, alignItems: 'center' }}>
        <Box>
          <Reveal><Eyebrow>{tx.sustainabilityStories}</Eyebrow></Reveal>
          <Reveal delay={0.06}>
            <Typography component="h1" id="stories-title" sx={{ fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.06, fontSize: { xs: 36, sm: 46, md: 56 }, color: T.ink, mb: 2.25 }}>
              {tx.perspectivesFromThe}{' '}
              <Box component="span" sx={{ background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{tx.workOfClimateData}</Box>
            </Typography>
          </Reveal>
          <Reveal delay={0.12}><Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 18 }, lineHeight: 1.7, color: T.body, mb: 4, maxWidth: 520 }}>{tx.articlesVideosAndResources}</Typography></Reveal>
          <Reveal delay={0.18}>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', maxWidth: 480, borderRadius: '20px', overflow: 'hidden', ...gradBorder('rgb(var(--gx-card-rgb) / .85)', 0.45), boxShadow: '0 24px 50px -40px rgb(var(--gx-dark-rgb) / .55)' }}>
              {stats.map(([k, v], i) => (
                <Box key={k} sx={{ p: { xs: 1.75, md: 2.25 }, borderLeft: i ? `1px solid ${T.lineSolid}` : 0 }}>
                  <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 24, md: 30 }, lineHeight: 1, mb: 0.5, background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{String(v).padStart(2, '0')}</Typography>
                  <Typography sx={{ ...label, fontSize: 10, color: T.muted }}>{k}</Typography>
                </Box>
              ))}
            </Box>
          </Reveal>
        </Box>
        <Reveal delay={0.15}><LeadStory s={lead} tag={leadTag} onOpen={onOpen} /></Reveal>
      </Box>
    </Box></Sec>
  );
}

/* ── filter bar ──────────────────────────────────────────────────────────── */
function FilterBar({ cat, counts, onCat, query, setQuery }) {
  const CAT = useContent(pageCopy, 'cat');
  const tx = useContent(pageCopy, 'filterBar');
  return (
    <Box sx={{ position: 'sticky', top: { xs: 76, md: 92 }, zIndex: 5, mb: { xs: 4, md: 5 } }}>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { md: 'center' }, justifyContent: 'space-between', gap: 1.5, p: 1, borderRadius: '22px', bgcolor: 'rgb(var(--gx-card-rgb) / .86)', backdropFilter: 'blur(16px)', border: `1px solid ${T.lineSolid}`, boxShadow: '0 20px 40px -32px rgb(var(--gx-dark-rgb) / .5)' }}>
        <Box role="tablist" aria-label={tx.storyTypeAria} sx={{ display: 'flex', gap: 0.5, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
          {TABS.map((k) => {
            const on = k === cat; const c = CAT[k];
            return (
              <Box key={k} component="button" type="button" role="tab" aria-selected={on} onClick={() => onCat(k)}
                sx={{ position: 'relative', flexShrink: 0, cursor: 'pointer', border: 0, background: 'transparent', display: 'flex', alignItems: 'center', gap: 0.9, px: { xs: 1.5, md: 2 }, py: 1.2, borderRadius: '15px', color: on ? 'var(--gx-onDark)' : T.body, fontFamily: T.head, fontWeight: 600, fontSize: 14.5, transition: 'color .25s', '&:hover': { color: on ? 'var(--gx-onDark)' : T.ink }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } }}>
                {on && <Box component={motion.span} layoutId="story-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} sx={{ position: 'absolute', inset: 0, borderRadius: '15px', background: `linear-gradient(135deg, ${T.dark}, var(--gx-dark4))`, boxShadow: '0 12px 24px -14px rgb(var(--gx-dark-rgb) / .8)' }} />}
                <c.Icon sx={{ position: 'relative', fontSize: 18, color: on ? 'var(--gx-mint)' : T.accentDark }} />
                <Box component="span" sx={{ position: 'relative' }}>{c.short}</Box>
                <Box component="span" sx={{ position: 'relative', minWidth: 22, px: 0.6, py: 0.1, borderRadius: '999px', fontSize: 11.5, fontWeight: 700, textAlign: 'center', bgcolor: on ? 'rgb(var(--gx-mint-rgb) / .18)' : 'var(--gx-placeholder)', color: on ? 'var(--gx-mint)' : T.muted }}>{counts[k] || 0}</Box>
              </Box>
            );
          })}
        </Box>
        <Box component="label" sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.75, height: 46, minWidth: { md: 300 }, borderRadius: '15px', bgcolor: T.surface, border: `1px solid ${T.line}`, transition: 'all .25s', '&:focus-within': { bgcolor: 'var(--gx-card)', borderColor: T.accent, boxShadow: '0 0 0 4px rgb(var(--gx-accent-rgb) / .12)' } }}>
          <SearchRoundedIcon sx={{ fontSize: 20, color: T.muted }} />
          <Box component="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tx.searchStories} aria-label={tx.searchStoriesAria}
            sx={{ flex: 1, minWidth: 0, border: 0, outline: 0, bgcolor: 'transparent', fontFamily: T.text, fontSize: 14.5, color: T.ink, '&::placeholder': { color: T.muted }, '&::-webkit-search-cancel-button': { display: 'none' } }} />
          {query && <IconButton size="small" aria-label={tx.clearSearchAria} onClick={() => setQuery('')}><CloseRoundedIcon sx={{ fontSize: 18 }} /></IconButton>}
        </Box>
      </Box>
    </Box>
  );
}

/* ── reader dialog ───────────────────────────────────────────────────────── */
function Reader({ s, onClose }) {
  const CAT = useContent(pageCopy, 'cat');
  const tx = useContent(pageCopy, 'reader');
  return (
    <Dialog open={!!s} onClose={onClose} fullWidth maxWidth="lg" scroll="paper" aria-labelledby="reader-title"
      PaperProps={{ sx: { borderRadius: { xs: 0, md: '28px' }, m: { xs: 0, md: 4 }, maxHeight: { xs: '100%', md: '90vh' }, height: { xs: '100%', md: 'auto' }, overflow: 'hidden' } }}
      slotProps={{ backdrop: { sx: { bgcolor: 'rgb(var(--gx-dark-rgb) / .55)', backdropFilter: 'blur(6px)' } } }}>
      {s && (
        <>
          <Box sx={{ position: 'relative', overflow: 'hidden', px: { xs: 2.5, md: 4 }, py: { xs: 2.5, md: 3 }, background: darkPanel, color: 'var(--gx-onDark)' }}>
            <Box aria-hidden sx={dots} />
            <Box sx={{ position: 'relative', pr: 6 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.25, flexWrap: 'wrap' }}>
                <CatChip cat={s.category} dark />
                <Typography sx={{ fontFamily: T.text, fontSize: 13, color: 'rgb(var(--gx-onDark-rgb) / .65)', whiteSpace: 'pre' }}>{meta(s)}</Typography>
              </Box>
              <Typography id="reader-title" component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 20, md: 26 }, lineHeight: 1.3 }}>{s.title}</Typography>
            </Box>
            <IconButton aria-label={tx.closeAria} onClick={onClose} sx={{ position: 'absolute', right: { xs: 12, md: 20 }, top: { xs: 12, md: 20 }, color: 'var(--gx-onDark)', bgcolor: 'rgb(var(--gx-onDark-rgb) / .1)', '&:hover': { bgcolor: 'rgb(var(--gx-onDark-rgb) / .2)' } }}><CloseRoundedIcon /></IconButton>
          </Box>
          <Box sx={{ overflowY: 'auto', p: { xs: 2, md: 3.5 } }}>
            <ReaderBody s={s} shareUrl={`${window.location.origin}/sustainability-stories/${CAT[s.category]?.path || 'blog'}/${s._id}`} />
          </Box>
        </>
      )}
    </Dialog>
  );
}

/* ── page ────────────────────────────────────────────────────────────────── */
export default function StoriesPage({ initial, initialCategory = 'All', storyId }) {
  const CAT = useContent(pageCopy, 'cat');
  const tx = useContent(pageCopy, 'storiesPage');
  const reduce = useReducedMotion();
  const [cat, setCat] = useState(initialCategory);
  const [stories, setStories] = useState(initial.stories);
  const [featured, setFeatured] = useState(initial.featured);
  const [counts, setCounts] = useState(initial.counts);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(initial.totalPages);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(!initial.ok);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(null);
  const reqId = useRef(0);

  const load = useCallback(async (c, p) => {
    const id = ++reqId.current;
    setLoading(true);
    try {
      const r = await fetchStoriesPage({ page: p, category: c === 'All' ? undefined : c });
      if (id !== reqId.current) return;
      setStories((prev) => (p === 1 ? r.stories : [...prev, ...r.stories.filter((x) => !prev.some((y) => y._id === x._id))]));
      setTotalPages(r.pagination.totalPages || 1);
      setPage(p);
      setFailed(false);
    } catch {
      if (id === reqId.current) setFailed(true);
    } finally {
      if (id === reqId.current) setLoading(false);
    }
  }, []);

  const onCat = (c) => {
    if (c === cat) return;
    setCat(c); setQuery('');
    window.history.replaceState(null, '', c === 'All' ? '/sustainability-stories' : `/sustainability-stories/${CAT[c].path}`);
    load(c, 1);
  };

  const openStory = useCallback((s) => {
    setOpen(s);
    fetch(`${API_BASE}/api/stories/${s._id}/engagement`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'view' }) }).catch(() => {});
  }, []);

  // deep link: /sustainability-stories/:category/:storyId opens that story
  useEffect(() => {
    if (!storyId) return;
    const hit = [...initial.stories, ...initial.featured].find((x) => x._id === storyId || x.slug === storyId);
    if (hit) { openStory(hit); return; }
    fetch(`${API_BASE}/api/stories/${encodeURIComponent(storyId)}`).then((r) => r.json()).then((b) => { if (b?.data?._id) openStory(b.data); }).catch(() => {});
  }, [storyId]); // eslint-disable-line react-hooks/exhaustive-deps

  // live updates from the admin (public namespace)
  useEffect(() => {
    let socket; let gone = false;
    import('socket.io-client').then(({ default: io }) => {
      if (gone) return;
      socket = io(`${API_BASE}/public`, { transports: ['websocket'], timeout: 10000 });
      socket.on('connect', () => socket.emit('join-story-room', 'sustainabilityStories'));
      const upsert = (list, s) => list.map((x) => (x._id === s._id ? s : x));
      socket.on('story-created', (p) => {
        const s = p?.data; if (!p?.success || !s || s.status !== 'published') return;
        setStories((l) => (l.some((x) => x._id === s._id) ? l : [s, ...l]));
        setCounts((c) => ({ ...c, All: (c.All || 0) + 1, [s.category]: (c[s.category] || 0) + 1 }));
        if (s.featured) setFeatured((l) => [s, ...l]);
      });
      socket.on('story-updated', (p) => { if (p?.success && p.data) { setStories((l) => upsert(l, p.data)); setFeatured((l) => upsert(l, p.data)); } });
      socket.on('story-deleted', (p) => { setStories((l) => l.filter((x) => x._id !== p?.storyId)); setFeatured((l) => l.filter((x) => x._id !== p?.storyId)); });
    }).catch(() => {});
    return () => { gone = true; if (socket) socket.disconnect(); };
  }, []);

  const lead = featured[0] || stories[0] || null;
  const leadTag = featured[0] ? tx.featured : tx.latest;
  const q = query.trim().toLowerCase();
  const visible = useMemo(() => {
    let list = stories;
    if (q) list = list.filter((s) => [s.title, s.description, s.author, ...(s.tags || [])].some((t) => t && String(t).toLowerCase().includes(q)));
    else if (cat === 'All' && lead) list = list.filter((s) => s._id !== lead._id);
    return list;
  }, [stories, q, cat, lead]);
  const picks = cat === 'All' && !q ? featured.slice(1, 4) : [];

  return (
    <Box component="main" sx={{ bgcolor: 'var(--gx-page)' }}>
      <Hero counts={counts} lead={lead} leadTag={leadTag} onOpen={openStory} />

      <Sec id="stories.stories"><Section id="stories" tone="surface" py={{ xs: 6, md: 8 }} sx={{ overflow: 'clip' }}>
        <FilterBar cat={cat} counts={counts} onCat={onCat} query={query} setQuery={setQuery} />

        {picks.length > 0 && (
          <Box sx={{ mb: { xs: 5, md: 7 } }}>
            <Typography sx={{ ...label, color: T.accentDark, mb: 2 }}>{tx.editorsPicks}</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: `repeat(${picks.length}, 1fr)` }, gap: 2.5 }}>
              {picks.map((s, k) => <Reveal key={s._id} delay={0.06 * k} sx={{ height: '100%' }}><StoryCard s={s} onOpen={openStory} /></Reveal>)}
            </Box>
          </Box>
        )}

        <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 2, mb: 2.5, flexWrap: 'wrap' }}>
          <Typography component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 24, md: 30 }, letterSpacing: '-0.02em', color: T.ink }}>
            {q ? fill(tx.resultsForValue, { value: query.trim() }) : cat === 'All' ? (lead ? tx.moreStories : tx.allStories) : CAT[cat].label}
          </Typography>
          <Typography sx={{ fontFamily: T.text, fontSize: 14, color: T.muted }}>
            {q ? fill(tx.countOfCount2Loaded, { count: visible.length, count2: stories.length }) : fill(tx.valuePublished, { value: counts[cat] || 0 })}
          </Typography>
        </Box>

        <Box sx={{ position: 'relative', minHeight: 120 }}>
          {loading && page === 1 && (
            <Box sx={{ position: 'absolute', inset: 0, zIndex: 2, display: 'grid', placeItems: 'start center', pt: 6, bgcolor: 'rgb(var(--gx-surface-rgb) / .6)' }}><CircularProgress sx={{ color: T.accent }} aria-label={tx.loadingStoriesAria} /></Box>
          )}
          {failed && !stories.length ? (
            <Empty title={tx.weCouldntLoadStories} body="Please try again in a moment." action={<ActionButton onClick={() => load(cat, 1)}><tx.refreshIcon sx={{ fontSize: 18, mr: 0.5 }} />{tx.tryAgain}</ActionButton>} />
          ) : visible.length ? (
            <AnimatePresence mode="popLayout" initial={false}>
              <Box component={motion.div} key={`${cat}-${q}`} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: 0.35, ease }}
                sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' }, gap: 2.5 }}>
                {visible.map((s) => <StoryCard key={s._id} s={s} onOpen={openStory} />)}
              </Box>
            </AnimatePresence>
          ) : !loading && (
            q ? <Empty title={tx.noStoriesMatchThat} body="Try a different word, or clear the search to see everything." action={<ActionButton onClick={() => setQuery('')}>{tx.clearSearch}</ActionButton>} />
              : cat === 'All' && lead ? null
                : <Empty title={fill(tx.noValuePublishedYet, { value: CAT[cat].label.toLowerCase() })} body="New pieces appear here as soon as the team publishes them." action={cat !== 'All' ? <ActionButton onClick={() => onCat('All')}>{tx.seeAllStories}</ActionButton> : null} />
          )}
        </Box>

        {!q && page < totalPages && (
          <Box sx={{ mt: 5, textAlign: 'center' }}>
            <Box component="button" type="button" onClick={() => load(cat, page + 1)} disabled={loading}
              sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 1, px: 3.5, height: 52, borderRadius: '999px', border: `1.5px solid ${T.accent}`, bgcolor: 'var(--gx-card)', color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 15, transition: 'all .25s', '&:hover': { bgcolor: 'rgb(var(--gx-accent-rgb) / .08)' }, '&:disabled': { opacity: 0.6, cursor: 'wait' } }}>
              {loading ? <CircularProgress size={18} sx={{ color: T.accent }} /> : null}{tx.loadMoreStories}
            </Box>
          </Box>
        )}
      </Section></Sec>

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

      <Reader s={open} onClose={() => setOpen(null)} />
    </Box>
  );
}

function ActionButton({ onClick, children }) {
  return (
    <Box component="button" type="button" onClick={onClick} sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 3, height: 48, borderRadius: '999px', border: `1.5px solid ${T.accent}`, bgcolor: 'var(--gx-card)', color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 15, transition: 'all .25s', '&:hover': { bgcolor: 'rgb(var(--gx-accent-rgb) / .08)' }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } }}>{children}</Box>
  );
}

function Empty({ title, body, action }) {
  const tx = useContent(pageCopy, 'empty');
  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', textAlign: 'center', py: { xs: 6, md: 8 }, px: 3, borderRadius: '26px', ...gradBorder('var(--gx-card)', 0.35) }}>
      <Box sx={{ width: 64, height: 64, mx: 'auto', mb: 2.5, borderRadius: '20px', display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg, rgb(var(--gx-accent-rgb) / .14), rgb(var(--gx-teal-rgb) / .06))', color: T.accentDark }}><tx.autoStoriesIcon sx={{ fontSize: 30 }} /></Box>
      <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 21, color: T.ink, mb: 0.75 }}>{title}</Typography>
      <Typography sx={{ fontFamily: T.text, fontSize: 15, color: T.body, mb: action ? 3 : 0 }}>{body}</Typography>
      {action}
    </Box>
  );
}
