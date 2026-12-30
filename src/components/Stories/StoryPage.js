'use client';
// /sustainability-stories/:category/:story — one article, video or resource on
// its own page: title and cover, a contents rail beside a comfortable reading
// column, sources as a reference card, then more to read. The article HTML is
// cleaned on the server (src/lib/storyHtml.js).
import React, { useEffect, useState } from 'react';
import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import { T, Section, Reveal, ArrowLink } from '../Home/common';
import { API_BASE } from '../../services/homeService';
import { storyHref } from '../../services/storiesService';
import { SITE_URL } from '../../lib/site';
import { fill, useContent } from '../../site/runtime';
import pageCopy from '../../content/stories';
import { Closing, StoryCard, darkPanel, dots, img, metaOf } from './parts';

const NAV_SPACE = 120; // room for the fixed menu bar above a heading
const ytId = (u) => { const m = String(u || '').match(/(?:youtu\.be\/|v\/|embed\/|watch\?v=|&v=|shorts\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : null; };
// the admin saves lists as an array, one comma-separated string, or an array holding one
const list = (v) => [].concat(v || []).flatMap((x) => (typeof x === 'string' ? x.split(/\n|,/) : [x?.name || x?.title || ''])).map((x) => x.trim()).filter(Boolean);
const initials = (n) => n.replace(/^(dr|mr|mrs|ms|prof)\.?\s+/i, '').split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const longDate = (s) => {
  const d = new Date(s.date || s.publishedAt || s.createdAt);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
};
const engage = (s, action) => fetch(`${API_BASE}/api/stories/${s._id}/engagement`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action }) }).catch(() => {});

const focus = { '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 3 } };
const pill = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1, px: 3, height: 50, borderRadius: '999px', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 15, transition: 'transform .25s', '&:hover': { transform: 'translateY(-2px)' }, ...focus };

/* ── hero ────────────────────────────────────────────────────────────────── */
function Breadcrumb({ s }) {
  const CAT = useContent(pageCopy, 'cat');
  const tx = useContent(pageCopy, 'storyPage');
  const c = CAT[s.category] || CAT.Blog;
  const link = { color: T.muted, textDecoration: 'none', transition: 'color .2s', '&:hover': { color: T.accentDark }, ...focus };
  return (
    <Box component="nav" aria-label={tx.breadcrumbAria} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: { xs: 2.5, md: 3 }, fontFamily: T.text, fontSize: 14, fontWeight: 500 }}>
      <Box component={NextLink} href="/sustainability-stories" sx={link}>{tx.stories}</Box>
      <ChevronRightRoundedIcon aria-hidden sx={{ fontSize: 17, color: T.muted, opacity: 0.6 }} />
      <Box component={NextLink} href={`/sustainability-stories/${c.path}`} sx={{ ...link, color: T.accentDark, fontWeight: 600 }}>{c.label}</Box>
    </Box>
  );
}

function Byline({ s }) {
  const tx = useContent(pageCopy, 'readerBody');
  const name = s.author || tx.greonXpertTeam;
  const avatar = img(s.authorImage);
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
      {avatar
        ? <Box component="img" src={avatar} alt="" sx={{ width: 48, height: 48, flexShrink: 0, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--gx-card)', boxShadow: `0 0 0 1px ${T.line}` }} />
        : <Box aria-hidden sx={{ width: 48, height: 48, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', fontFamily: T.head, fontWeight: 600, fontSize: 16 }}>{initials(name)}</Box>}
      <Box>
        <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 15.5, lineHeight: 1.4, color: T.ink }}>{name}</Typography>
        <Typography sx={{ fontFamily: T.text, fontSize: 14, lineHeight: 1.5, color: T.muted }}>{[longDate(s), metaOf(s)].filter(Boolean).join(' · ')}</Typography>
      </Box>
    </Box>
  );
}

const frame = { position: 'relative', overflow: 'hidden', borderRadius: { xs: '20px', md: '28px' }, bgcolor: T.dark, boxShadow: '0 50px 90px -50px rgb(var(--gx-dark-rgb) / .6)' };

/** The player, when the video can be played on the page. */
function playerOf(s) {
  if (s.category !== 'Video') return null;
  const id = ytId(s.videoUrl);
  const fill100 = { position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 };
  if (id) return <Box component="iframe" src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`} title={s.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen sx={fill100} />;
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(s.videoUrl || '')) return <Box component="video" controls preload="metadata" poster={img(s.image) || undefined} src={img(s.videoUrl)} sx={fill100} />;
  return null;
}

function Hero({ s }) {
  const tx = useContent(pageCopy, 'readerBody');
  const player = playerOf(s);
  const cover = !player && img(s.image);
  const long = s.title.length > 64;
  return (
    <Box component="header" sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 14, md: 18 }, pb: { xs: 6, md: 10 },
      background: 'radial-gradient(900px 520px at 92% 0%, rgb(var(--gx-accent-rgb) / .15), transparent 60%), radial-gradient(700px 420px at -12% 34%, rgb(var(--gx-teal-rgb) / .08), transparent 60%), linear-gradient(180deg, var(--gx-surface) 0%, var(--gx-card) 100%)' }}>
      <Box sx={{ position: 'relative', maxWidth: 1200, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 }, display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: cover ? 'minmax(0, 1.12fr) minmax(0, .88fr)' : 'minmax(0, 1fr)' }, gap: { xs: 4.5, md: 8 }, alignItems: 'center' }}>
        <Box sx={{ maxWidth: cover ? 'none' : 860 }}>
          <Breadcrumb s={s} />
          <Typography component="h1" sx={{ fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.14, fontSize: long ? { xs: 30, sm: 38, lg: 44 } : { xs: 34, sm: 44, lg: 54 }, color: T.ink, textWrap: 'balance', overflowWrap: 'break-word', mb: 2.5 }}>{s.title}</Typography>
          {s.description && <Typography sx={{ fontFamily: T.text, fontSize: { xs: 17, md: 19 }, lineHeight: 1.65, color: T.body, maxWidth: 640, mb: 4, textWrap: 'pretty' }}>{s.description}</Typography>}
          <Byline s={s} />
          {s.category === 'Video' && !player && /^https?:\/\//i.test(s.videoUrl || '') && (
            <Box component="a" href={s.videoUrl} target="_blank" rel="noopener noreferrer" sx={{ ...pill, mt: 4, background: T.gradient, color: 'var(--gx-onDark)' }}>{tx.openVideoInNew}<tx.launchIcon sx={{ fontSize: 18 }} /></Box>
          )}
        </Box>
        {cover && (
          <Box sx={{ ...frame, aspectRatio: '3 / 2' }}>
            <Box component="img" src={cover} alt="" fetchPriority="high" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          </Box>
        )}
        {player && <Box sx={{ ...frame, aspectRatio: '16 / 9' }}>{player}</Box>}
      </Box>
    </Box>
  );
}

/* ── contents and sharing ────────────────────────────────────────────────── */
/** The heading the reader is under now. */
function useActive(toc) {
  const [active, setActive] = useState(toc[0]?.id);
  useEffect(() => {
    if (!toc.length) return undefined;
    let raf = 0;
    const read = () => {
      raf = 0;
      const passed = toc.filter(({ id }) => { const el = document.getElementById(id); return el && el.getBoundingClientRect().top <= NAV_SPACE + 40; });
      setActive((passed.at(-1) || toc[0]).id);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [toc]);
  return active;
}

function TocLinks({ toc, active }) {
  return (
    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, borderLeft: `1px solid ${T.lineSolid}` }}>
      {toc.map((h) => {
        const on = h.id === active;
        return (
          <li key={h.id}>
            <Box component="a" href={`#${h.id}`} aria-current={on ? 'location' : undefined}
              sx={{ display: 'block', ml: '-1px', pl: 2, py: 0.9, borderLeft: `2px solid ${on ? T.accent : 'transparent'}`, fontFamily: T.text, fontSize: 14, lineHeight: 1.45, fontWeight: on ? 600 : 500, color: on ? T.ink : T.muted, textDecoration: 'none', transition: 'color .2s, border-color .2s', '&:hover': { color: T.accentDark }, ...focus }}>{h.label}</Box>
          </li>
        );
      })}
    </Box>
  );
}

function ShareButtons({ s }) {
  const tx = useContent(pageCopy, 'storyPage');
  const { linkCopied } = useContent(pageCopy, 'readerBody');
  const [copied, setCopied] = useState(false);
  const url = `${SITE_URL}${storyHref(s)}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* the browser said no */ }
  };
  const round = { cursor: 'pointer', width: 44, height: 44, p: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', border: `1px solid ${T.lineSolid}`, bgcolor: 'var(--gx-card)', color: T.body, transition: 'all .25s', '&:hover': { borderColor: T.accent, color: T.accentDark, transform: 'translateY(-2px)' }, ...focus };
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Box component="a" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label={tx.linkedinAria} title={tx.linkedinAria} sx={round}><tx.linkedinIcon sx={{ fontSize: 20 }} /></Box>
      <Box component="button" type="button" onClick={copy} aria-label={tx.copyAria} title={tx.copyAria} sx={round}>{copied ? <CheckRoundedIcon sx={{ fontSize: 20, color: T.accent }} /> : <tx.linkIcon sx={{ fontSize: 20 }} />}</Box>
      <Box component="span" role="status" sx={{ fontFamily: T.text, fontSize: 13, fontWeight: 600, color: T.accentDark }}>{copied ? linkCopied : ''}</Box>
    </Box>
  );
}

/* ── reading column ──────────────────────────────────────────────────────── */
const prose = {
  fontFamily: T.text, fontSize: { xs: 17, md: 18 }, lineHeight: 1.78, color: T.body, overflowWrap: 'break-word',
  '& > :first-of-type': { mt: 0 }, '& > :last-child': { mb: 0 },
  '& p': { my: '1.35em' },
  '& > p:first-of-type': { fontSize: { xs: 18.5, md: 20.5 }, lineHeight: 1.7, color: T.ink },
  '& h2, & h3, & h4, & h5, & h6': { fontFamily: T.head, color: T.ink, fontWeight: 700, textWrap: 'balance', scrollMarginTop: `${NAV_SPACE}px` },
  '& h2': { fontSize: { xs: 25, md: 30 }, lineHeight: 1.28, letterSpacing: '-0.02em', mt: { xs: '1.9em', md: '2.1em' }, mb: '.65em' },
  '& h3': { fontSize: { xs: 20, md: 22 }, lineHeight: 1.35, letterSpacing: '-0.012em', mt: '1.9em', mb: '.6em' },
  '& h4, & h5, & h6': { fontSize: 18, lineHeight: 1.4, mt: '1.7em', mb: '.5em' },
  '& h2 + h3': { mt: '.9em' },
  '& :is(h2,h3,h4) strong': { fontWeight: 'inherit' },
  '& :is(h2,h3,h4) + :is(p,ul,ol)': { mt: 0 },
  '& strong, & b': { fontWeight: 600, color: T.ink },
  '& a': { color: T.accentDark, fontWeight: 500, textDecorationThickness: '1px', textDecorationColor: 'rgb(var(--gx-accentDark-rgb) / .4)', textUnderlineOffset: '4px', transition: 'text-decoration-color .2s', '&:hover': { textDecorationColor: 'currentColor' } },
  '& img': { display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '18px', my: '2em' },
  '& figure': { m: 0, my: '2em' }, '& figure img': { my: 0 }, '& figcaption': { mt: 1.25, fontSize: 14, color: T.muted },
  '& blockquote': { position: 'relative', m: 0, my: '2em', pl: { xs: 2.5, md: 3.5 }, fontFamily: T.head, fontWeight: 500, fontSize: { xs: 20, md: 23 }, lineHeight: 1.5, letterSpacing: '-0.01em', color: T.ink, '&::before': { content: '""', position: 'absolute', left: 0, top: 4, bottom: 4, width: 3, borderRadius: 3, background: T.gradient }, '& p': { my: '.5em' } },
  '& ul, & ol': { listStyle: 'none', p: 0, my: '1.5em' },
  '& li': { position: 'relative', pl: '1.9em', my: '.8em' }, '& li > p': { my: '.4em' },
  '& ul > li::before': { content: '""', position: 'absolute', left: 4, top: '.68em', width: 8, height: 8, borderRadius: '50%', background: T.gradient },
  '& ol': { counterReset: 'n' }, '& ol > li': { counterIncrement: 'n', '&::before': { content: 'counter(n) "."', position: 'absolute', left: 0, top: 0, fontFamily: T.head, fontWeight: 600, fontSize: '.95em', color: T.accentDark } },
  // a bold point with its explanation (see joinPairs in storyHtml.js)
  '& .points': { borderTop: `1px solid ${T.lineSolid}` },
  '& .points > li': { my: 0, py: '1em', borderBottom: `1px solid ${T.lineSolid}`, '& > strong': { display: 'block', fontFamily: T.head, fontSize: 17, lineHeight: 1.5 }, '& > span': { display: 'block', mt: '.15em', fontSize: 16.5, lineHeight: 1.65 } },
  '& ul.points > li::before': { top: '1.55em' }, '& ol.points > li::before': { top: '.95em' },
  '& .table': { my: '2em', overflowX: 'auto', borderRadius: '18px', border: `1px solid ${T.lineSolid}` },
  '& table': { width: '100%', borderCollapse: 'collapse', fontSize: 15.5, lineHeight: 1.55 },
  '& th, & td': { px: 2.25, py: 1.6, textAlign: 'left', verticalAlign: 'top', borderBottom: `1px solid ${T.lineSolid}`, '& p': { my: 0 } }, '& tr:last-child > td': { borderBottom: 0 },
  '& th': { bgcolor: T.surface, fontFamily: T.head, fontWeight: 600, fontSize: 14.5, color: T.ink },
  '& pre': { p: 2.5, borderRadius: '16px', bgcolor: 'var(--gx-tintI)', overflowX: 'auto', fontSize: 14.5, lineHeight: 1.65 }, '& :not(pre) > code': { fontSize: '.88em', bgcolor: 'var(--gx-tintI)', borderRadius: '6px', px: 0.75, py: 0.25 },
  '& mark': { bgcolor: 'rgb(var(--gx-accent-rgb) / .18)', color: 'inherit' },
  '& hr': { width: 64, height: 2, border: 0, borderRadius: 2, my: '2.75em', mx: 0, background: T.gradient },
};

function Sources({ sources }) {
  const tx = useContent(pageCopy, 'storyPage');
  return (
    <Box component="section" aria-label={tx.sources} sx={{ mt: { xs: 6, md: 8 }, px: { xs: 2.5, md: 4 }, pt: { xs: 3, md: 3.5 }, pb: { xs: 1, md: 1.5 }, borderRadius: '24px', bgcolor: T.surface }}>
      <Typography component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 20, letterSpacing: '-0.01em', color: T.ink, mb: 1 }}>{tx.sources}</Typography>
      {sources.map((x, i) => (
        <Box key={`${x.href}-${i}`} component="a" href={x.href} target="_blank" rel="noopener noreferrer"
          sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 2, borderTop: i ? `1px solid ${T.lineSolid}` : 0, textDecoration: 'none', '&:hover .t': { color: T.accentDark }, '&:hover .ar': { background: T.gradient, borderColor: 'transparent', color: 'var(--gx-onDark)' }, ...focus }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontFamily: T.text, fontSize: 13, fontWeight: 600, color: T.accentDark, mb: 0.25 }}>{x.publisher}</Typography>
            <Typography className="t" sx={{ fontFamily: T.text, fontSize: 15.5, fontWeight: 500, lineHeight: 1.5, color: T.ink, transition: 'color .2s' }}>{x.title}</Typography>
          </Box>
          <Box className="ar" aria-hidden sx={{ width: 36, height: 36, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', border: `1px solid ${T.lineSolid}`, bgcolor: 'var(--gx-card)', color: T.accentDark, transition: 'all .25s' }}><ArrowOutwardRoundedIcon sx={{ fontSize: 17 }} /></Box>
        </Box>
      ))}
    </Box>
  );
}

function ResourcePanel({ s }) {
  const tx = useContent(pageCopy, 'readerBody');
  const includes = list(s.resourceIncludes || s.includes);
  const file = img(s.filePath) || s.downloadUrl;
  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', mb: { xs: 5, md: 6 }, p: { xs: 3, md: 4 }, borderRadius: '24px', background: darkPanel, color: 'var(--gx-onDark)' }}>
      <Box aria-hidden sx={dots} />
      <Box sx={{ position: 'relative', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 3 }}>
        <Box>
          <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 20 }}>{tx.resource}</Typography>
          <Typography sx={{ fontFamily: T.text, fontSize: 15, color: 'rgb(var(--gx-onDark-rgb) / .75)' }}>{[s.fileType, s.pages ? fill(tx.pagesPages, { pages: s.pages }) : '', s.fileSize].filter(Boolean).join(' · ') || tx.document}</Typography>
        </Box>
        {file && <Box component="a" href={file} target="_blank" rel="noopener noreferrer" download onClick={() => engage(s, 'download')} sx={{ ...pill, background: T.gradient, color: 'var(--gx-onDark)' }}><DownloadRoundedIcon sx={{ fontSize: 20 }} />{tx.download}</Box>}
      </Box>
      {includes.length > 0 && (
        <Box component="ul" sx={{ position: 'relative', listStyle: 'none', m: 0, mt: 3, p: 0, pt: 3, borderTop: `1px solid ${T.darkLine}`, display: 'grid', gridTemplateColumns: { sm: '1fr 1fr' }, gap: 1.25 }}>
          {includes.map((x) => <Box component="li" key={x} sx={{ display: 'flex', gap: 1, fontFamily: T.text, fontSize: 15, lineHeight: 1.5 }}><CheckRoundedIcon sx={{ fontSize: 19, color: 'var(--gx-mint)', mt: '1px' }} />{x}</Box>)}
        </Box>
      )}
    </Box>
  );
}

function Speakers({ names }) {
  const tx = useContent(pageCopy, 'readerBody');
  return (
    <Box sx={{ mb: { xs: 5, md: 6 }, pb: { xs: 4, md: 5 }, borderBottom: `1px solid ${T.lineSolid}` }}>
      <Typography component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 20, letterSpacing: '-0.01em', color: T.ink, mb: 2 }}>{tx.speakers}</Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 4, rowGap: 2 }}>
        {names.map((n) => (
          <Box key={n} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Box aria-hidden sx={{ width: 42, height: 42, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-accent-rgb) / .12)', color: T.accentDark, fontFamily: T.head, fontWeight: 600, fontSize: 14 }}>{initials(n)}</Box>
            <Typography sx={{ fontFamily: T.text, fontWeight: 600, fontSize: 15.5, color: T.ink }}>{n}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

/* ── page ────────────────────────────────────────────────────────────────── */
export default function StoryPage({ story: s, html, toc, sources, related }) {
  const tx = useContent(pageCopy, 'storyPage');
  const listing = useContent(pageCopy, 'storiesPage');
  const { shareThisStory } = useContent(pageCopy, 'readerBody');
  const contents = toc.length > 1 ? toc : [];
  const active = useActive(toc);
  const speakers = list(s.speakers);
  const tags = list(s.tags);

  useEffect(() => { engage(s, 'view'); }, [s._id]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Box component="main" sx={{ bgcolor: 'var(--gx-page)' }}>
      <article>
        <Hero s={s} />
        <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 }, pt: { xs: 2, md: 4 }, pb: { xs: 8, md: 12 }, display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '220px minmax(0, 720px)' }, columnGap: { md: 8, lg: 12 }, alignItems: 'start' }}>
          <Box component="aside" sx={{ display: { xs: 'none', md: 'block' }, position: 'sticky', top: NAV_SPACE, maxHeight: `calc(100vh - ${NAV_SPACE + 24}px)`, overflowY: 'auto', p: 0.5, m: -0.5 }}>
            {contents.length > 0 && (
              <Box component="nav" aria-label={tx.onThisPage} sx={{ mb: 4 }}>
                <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 14.5, color: T.ink, mb: 1.5 }}>{tx.onThisPage}</Typography>
                <TocLinks toc={contents} active={active} />
              </Box>
            )}
            <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 14.5, color: T.ink, mb: 1.25 }}>{tx.share}</Typography>
            <ShareButtons s={s} />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            {contents.length > 0 && (
              <Box component="details" sx={{ display: { md: 'none' }, mb: 4, borderRadius: '18px', bgcolor: T.surface, '&[open] .chev': { transform: 'rotate(180deg)' } }}>
                <Box component="summary" sx={{ cursor: 'pointer', listStyle: 'none', '&::-webkit-details-marker': { display: 'none' }, display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 54, px: 2.5, fontFamily: T.head, fontWeight: 600, fontSize: 15, color: T.ink, borderRadius: '18px', ...focus }}>{tx.onThisPage}<ExpandMoreRoundedIcon className="chev" sx={{ transition: 'transform .25s', color: T.accentDark }} /></Box>
                <Box sx={{ px: 2.5, pb: 2.5 }}><TocLinks toc={contents} active={active} /></Box>
              </Box>
            )}
            {speakers.length > 0 && <Speakers names={speakers} />}
            {s.category === 'Resources' && <ResourcePanel s={s} />}
            {html && <Box sx={prose} dangerouslySetInnerHTML={{ __html: html }} />}
            {sources.length > 0 && <Sources sources={sources} />}
            <Box component="footer" sx={{ mt: { xs: 5, md: 6 }, pt: 4, borderTop: `1px solid ${T.lineSolid}`, display: 'grid', gap: 4 }}>
              {tags.length > 0 && (
                <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {tags.map((t) => <Box component="li" key={t} sx={{ px: 1.75, py: 0.75, borderRadius: '999px', border: `1px solid ${T.lineSolid}`, fontFamily: T.text, fontSize: 13.5, fontWeight: 500, color: T.body }}>{t}</Box>)}
                </Box>
              )}
              <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 16, color: T.ink }}>{shareThisStory}</Typography>
                <ShareButtons s={s} />
              </Box>
            </Box>
          </Box>
        </Box>
      </article>

      {related.length > 0 && (
        <Section tone="surface" py={{ xs: 7, md: 10 }} aria-label={tx.keepReading}>
          <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: { xs: 3, md: 4 } }}>
            <Typography component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 26, md: 34 }, letterSpacing: '-0.02em', color: T.ink }}>{tx.keepReading}</Typography>
            <ArrowLink href="/sustainability-stories">{listing.seeAllStories}</ArrowLink>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: related.length > 1 ? '1fr 1fr' : 'minmax(0, 560px)', md: related.length > 1 ? `repeat(${related.length}, 1fr)` : 'minmax(0, 560px)' }, gap: 2.5 }}>
            {related.map((r, i) => <Reveal key={r._id} delay={0.06 * i} sx={{ height: '100%' }}><StoryCard s={r} /></Reveal>)}
          </Box>
        </Section>
      )}
      <Closing />
    </Box>
  );
}
