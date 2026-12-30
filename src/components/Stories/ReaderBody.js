'use client';
// Body of the story reader dialog — one premium layout for articles, videos and
// resources. Article HTML comes from the admin and is sanitised with DOMPurify
// before it is rendered (the dialog only opens in the browser).
import React, { useMemo, useState } from 'react';
import DOMPurify from 'dompurify';
import { Box, Typography } from '@mui/material';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { T } from '../Home/common';
import { gradBorder } from '../Solutions/shared';
import { API_BASE } from '../../services/homeService';
import { fill, useContent } from '../../site/runtime';
import pageCopy from '../../content/stories';

const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
const abs = (p) => (!p ? null : /^https?:\/\//i.test(p) ? p : `${API_BASE}${p}`);
const ytId = (u) => { const m = String(u || '').match(/(?:youtu\.be\/|v\/|embed\/|watch\?v=|&v=|shorts\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : null; };
const list = (v) => (Array.isArray(v) ? v : typeof v === 'string' && v ? v.split(/\n|,/) : []).map((x) => (typeof x === 'string' ? x.trim() : x?.name || x?.title || '')).filter(Boolean);

function Media({ s }) {
  const id = s.category === 'Video' && ytId(s.videoUrl);
  if (id) {
    return (
      <Box sx={{ position: 'relative', aspectRatio: '16 / 9', borderRadius: '20px', overflow: 'hidden', bgcolor: T.dark, boxShadow: '0 30px 60px -40px rgb(var(--gx-dark-rgb) / .7)' }}>
        <Box component="iframe" src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`} title={s.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }} />
      </Box>
    );
  }
  if (s.category === 'Video' && s.videoUrl && /\.(mp4|webm|ogg)(\?|$)/i.test(s.videoUrl)) {
    return <Box component="video" controls preload="metadata" poster={abs(s.image) || undefined} src={abs(s.videoUrl)} sx={{ width: '100%', borderRadius: '20px', bgcolor: T.dark }} />;
  }
  const src = abs(s.image);
  if (!src) return null;
  return <Box component="img" src={src} alt="" sx={{ display: 'block', width: '100%', maxHeight: 420, objectFit: 'cover', borderRadius: '20px', boxShadow: '0 30px 60px -40px rgb(var(--gx-dark-rgb) / .7)' }} />;
}

export default function ReaderBody({ s, shareUrl }) {
  const tx = useContent(pageCopy, 'readerBody');
  const [copied, setCopied] = useState(false);
  const html = useMemo(() => (s.content ? DOMPurify.sanitize(s.content, { ADD_ATTR: ['target'] }) : ''), [s.content]);
  const fileUrl = s.category === 'Resources' ? abs(s.filePath) || s.downloadUrl : null;
  const includes = list(s.resourceIncludes || s.includes);
  const speakers = list(s.speakers);
  const tags = (s.tags || []).filter(Boolean);
  const avatar = abs(s.authorImage);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: s.title, url: shareUrl });
      else { await navigator.clipboard.writeText(shareUrl); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    } catch { /* dismissed */ }
  };
  const track = () => fetch(`${API_BASE}/api/stories/${s._id}/engagement`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'download' }) }).catch(() => {});

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 280px' }, gap: { xs: 3, md: 4 }, alignItems: 'start' }}>
      <Box sx={{ minWidth: 0 }}>
        <Media s={s} />
        {s.description && (
          <Typography sx={{ mt: 3, fontFamily: T.head, fontWeight: 600, fontSize: { xs: 18, md: 21 }, lineHeight: 1.5, color: T.ink, pl: 2.5, borderLeft: '3px solid', borderImage: `${T.gradient} 1` }}>{s.description}</Typography>
        )}
        {html && (
          <Box className="story-body" dangerouslySetInnerHTML={{ __html: html }} sx={{
            mt: 3, fontFamily: T.text, fontSize: 16.5, lineHeight: 1.8, color: T.body, overflowWrap: 'anywhere',
            '& h1, & h2, & h3, & h4': { fontFamily: T.head, color: T.ink, lineHeight: 1.3, mt: 4, mb: 1.5 },
            '& h2': { fontSize: 24 }, '& h3': { fontSize: 20 }, '& p': { my: 1.75 },
            '& a': { color: T.accentDark, textDecorationColor: 'rgb(var(--gx-accentDark-rgb) / .4)', textUnderlineOffset: '3px' },
            '& img': { maxWidth: '100%', height: 'auto', borderRadius: '14px', my: 2 },
            '& blockquote': { m: 0, my: 3, px: 3, py: 2, borderRadius: '14px', bgcolor: T.surface, borderLeft: `3px solid ${T.accent}`, color: T.ink, fontStyle: 'italic' },
            '& ul, & ol': { pl: 3 }, '& li': { my: 0.75 }, '& li::marker': { color: T.accent },
            '& table': { width: '100%', borderCollapse: 'collapse', my: 2, fontSize: 14.5 }, '& th, & td': { border: `1px solid ${T.lineSolid}`, p: 1 },
            '& pre, & code': { fontSize: 14, bgcolor: 'var(--gx-tintI)', borderRadius: '6px', px: 0.75 },
          }} />
        )}
      </Box>

      <Box component="aside" sx={{ position: { md: 'sticky' }, top: 0, display: 'grid', gap: 2 }}>
        <Box sx={{ p: 2.25, borderRadius: '18px', ...gradBorder('var(--gx-card)', 0.35) }}>
          <Typography sx={{ ...label, fontSize: 10, color: T.muted, mb: 1.25 }}>{tx.writtenBy}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            {avatar
              ? <Box component="img" src={avatar} alt="" sx={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
              : <Box sx={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', fontFamily: T.head, fontWeight: 700 }}>{(s.author || 'G')[0]}</Box>}
            <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 15, color: T.ink }}>{s.author || tx.greonXpertTeam}</Typography>
          </Box>
        </Box>

        {speakers.length > 0 && (
          <Box sx={{ p: 2.25, borderRadius: '18px', ...gradBorder('var(--gx-card)', 0.35) }}>
            <Typography sx={{ ...label, fontSize: 10, color: T.muted, mb: 1 }}>{tx.speakers}</Typography>
            {speakers.map((x) => <Typography key={x} sx={{ fontFamily: T.text, fontSize: 14.5, color: T.ink, py: 0.4 }}>{x}</Typography>)}
          </Box>
        )}

        {s.category === 'Resources' && (
          <Box sx={{ p: 2.25, borderRadius: '18px', color: 'var(--gx-onDark)', background: `radial-gradient(260px 160px at 100% 0%, rgb(var(--gx-accent-rgb) / .3), transparent 60%), linear-gradient(160deg, ${T.dark}, var(--gx-dark3))` }}>
            <Typography sx={{ ...label, fontSize: 10, color: 'var(--gx-mint)', mb: 1 }}>{tx.resource}</Typography>
            <Typography sx={{ fontFamily: T.text, fontSize: 14, color: 'rgb(var(--gx-onDark-rgb) / .8)', mb: includes.length ? 1.5 : 2 }}>{[s.fileType, s.pages ? fill(tx.pagesPages, { pages: s.pages }) : '', s.fileSize].filter(Boolean).join(' · ') || tx.document}</Typography>
            {includes.length > 0 && (
              <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mb: 2, display: 'grid', gap: 0.75 }}>
                {includes.map((x) => <Box component="li" key={x} sx={{ display: 'flex', gap: 0.75, fontFamily: T.text, fontSize: 13.5, color: 'var(--gx-onDark)' }}><CheckRoundedIcon sx={{ fontSize: 16, color: 'var(--gx-mint)', mt: '2px' }} />{x}</Box>)}
              </Box>
            )}
            {fileUrl && (
              <Box component="a" href={fileUrl} target="_blank" rel="noopener noreferrer" download onClick={track}
                sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, height: 46, borderRadius: '999px', background: T.gradient, color: 'var(--gx-onDark)', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 14.5, boxShadow: '0 12px 24px -12px rgb(var(--gx-accent-rgb) / .8)' }}>
                <DownloadRoundedIcon sx={{ fontSize: 19 }} />{tx.download}
              </Box>
            )}
          </Box>
        )}

        {s.category === 'Video' && s.videoUrl && (
          <Box component="a" href={s.videoUrl} target="_blank" rel="noopener noreferrer" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, height: 46, borderRadius: '999px', border: `1.5px solid ${T.accent}`, color: T.accentDark, textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 14.5 }}>
            {tx.openVideoInNew}<tx.launchIcon sx={{ fontSize: 17 }} />
          </Box>
        )}

        {tags.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {tags.map((t) => <Box key={t} sx={{ px: 1.25, py: 0.5, borderRadius: '999px', bgcolor: T.surface, border: `1px solid ${T.line}`, fontFamily: T.text, fontSize: 12.5, fontWeight: 600, color: T.accentDark }}>#{t}</Box>)}
          </Box>
        )}

        <Box component="button" type="button" onClick={share} sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, height: 46, borderRadius: '999px', border: `1px solid ${T.lineSolid}`, bgcolor: 'var(--gx-card)', color: T.ink, fontFamily: T.text, fontWeight: 600, fontSize: 14.5, transition: 'all .25s', '&:hover': { borderColor: T.accent, color: T.accentDark } }}>
          {copied ? <><CheckRoundedIcon sx={{ fontSize: 18, color: T.accent }} />{tx.linkCopied}</> : <><tx.iosShareIcon sx={{ fontSize: 18 }} />{tx.shareThisStory}</>}
        </Box>
      </Box>
    </Box>
  );
}
