'use client';
// /sustainability-stories — editorial listing of published stories (articles,
// videos, resources). Server-rendered first page; category tabs, search, load
// more run on the client; each story opens on its own page (StoryPage.js).
// Live updates arrive over the public Socket.IO namespace, as on the old page.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import NextLink from 'next/link';
import { Box, Typography, IconButton, CircularProgress } from '@mui/material';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { T, Section, Eyebrow, Reveal } from '../Home/common';
import { gradBorder } from '../Solutions/shared';
import { API_BASE } from '../../services/homeService';
import { fetchStoriesPage, STORY_CATEGORIES, storyHref } from '../../services/storiesService';
import { fill, useContent } from '../../site/runtime';
import { Sec } from '../../site/SiteProvider';
import pageCopy from '../../content/stories';
import { CatChip, Closing, Cover, StoryCard, darkPanel, dots, label, meta } from './parts';

const ease = [0.22, 1, 0.36, 1];

const TABS = ['All', ...STORY_CATEGORIES];

/* ── hero with lead story ────────────────────────────────────────────────── */
function LeadStory({ s, tag }) {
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
      <Box component={NextLink} href={storyHref(s)} aria-label={`${c.cta}: ${s.title}`}
        sx={{ position: 'relative', display: 'block', textDecoration: 'none', overflow: 'hidden', borderRadius: '28px', boxShadow: '0 40px 80px -44px rgb(var(--gx-dark-rgb) / .75)', bgcolor: T.dark,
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

function Hero({ counts, lead, leadTag }) {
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
        <Reveal delay={0.15}><LeadStory s={lead} tag={leadTag} /></Reveal>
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

/* ── page ────────────────────────────────────────────────────────────────── */
export default function StoriesPage({ initial, initialCategory = 'All' }) {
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
      <Hero counts={counts} lead={lead} leadTag={leadTag} />

      <Sec id="stories.stories"><Section id="stories" tone="surface" py={{ xs: 6, md: 8 }} sx={{ overflow: 'clip' }}>
        <FilterBar cat={cat} counts={counts} onCat={onCat} query={query} setQuery={setQuery} />

        {picks.length > 0 && (
          <Box sx={{ mb: { xs: 5, md: 7 } }}>
            <Typography sx={{ ...label, color: T.accentDark, mb: 2 }}>{tx.editorsPicks}</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: `repeat(${picks.length}, 1fr)` }, gap: 2.5 }}>
              {picks.map((s, k) => <Reveal key={s._id} delay={0.06 * k} sx={{ height: '100%' }}><StoryCard s={s} /></Reveal>)}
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
                {visible.map((s) => <StoryCard key={s._id} s={s} />)}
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

      <Closing />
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
