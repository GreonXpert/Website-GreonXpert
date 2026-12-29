'use client';
// Shared pieces for the Solutions hub and detail pages: status pills (brief
// colours — never green for Mapping-ready), a browser frame with a caption
// below, and the code-drawn product visuals (illustrative, no stock photos).
import React from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { T } from '../Home/common';
import { AppVisual } from '../Home/sections/appVisuals';
import { PILL } from '../../data/solutionsContent';
import { getContent, useContent } from '../../site/runtime';
import pageCopy from '../../content/solutions';

export function StatusPill({ status, label, sx }) {
  const c = PILL[status] || PILL.Configurable;
  return (
    <Box component="span" sx={{
      display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1, py: 0.35, borderRadius: '6px',
      bgcolor: c.bg, color: c.fg, border: `1px solid ${c.bd}`,
      fontFamily: T.text, fontSize: 10.5, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', whiteSpace: 'nowrap', ...sx,
    }}>
      <Box component="span" aria-hidden sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: c.fg }} />
      {label ? `${label} · ${status}` : status}
    </Box>
  );
}

/** Hairline gradient border (brand teal fading to the neutral line). */
export const gradBorder = (bg = 'var(--gx-card)', strength = 0.55) => ({
  border: '1px solid transparent',
  background: `linear-gradient(${bg}, ${bg}) padding-box, linear-gradient(135deg, rgb(var(--gx-accent-rgb) / ${strength}) 0%, rgb(var(--gx-teal-rgb) / ${strength * 0.35}) 45%, ${T.lineSolid} 100%) border-box`,
});

/** Product screen inside a browser frame; the caption sits below, never cropped. */
export function BrowserFrame({ children, caption, accent = T.accent, height = 260, dark = false, sx }) {
  return (
    <Box component="figure" sx={{ m: 0, ...sx }}>
      <Box sx={{ borderRadius: '14px', overflow: 'hidden', bgcolor: 'var(--gx-card)', border: `1px solid ${dark ? 'rgb(var(--gx-onDark-rgb) / .18)' : T.lineSolid}`, boxShadow: dark ? '0 40px 80px -30px rgba(0,0,0,.6), 0 0 0 6px rgb(var(--gx-onDark-rgb) / .04)' : '0 30px 60px -40px rgb(var(--gx-dark-rgb) / .55)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, height: 30, bgcolor: 'var(--gx-tintI)', borderBottom: `1px solid ${T.lineSolid}` }}>
          {['var(--gx-up)', 'var(--gx-mid)', 'var(--gx-ok)'].map((c) => <Box key={c} aria-hidden sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: c, opacity: 0.8 }} />)}
          <Box aria-hidden sx={{ ml: 1.5, flex: 1, maxWidth: 260, height: 14, borderRadius: '4px', bgcolor: 'var(--gx-card)', border: `1px solid ${T.lineSolid}` }} />
        </Box>
        <Box sx={{ position: 'relative', height, p: 2, background: 'linear-gradient(180deg, rgb(var(--gx-accent-rgb) / .06), var(--gx-card) 70%)' }}>{children}</Box>
      </Box>
      {caption && (
        <Typography component="figcaption" sx={{ mt: 1.25, fontFamily: T.text, fontSize: 12, color: dark ? 'rgb(var(--gx-onDark-rgb) / .6)' : T.muted, display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Box component="span" aria-hidden sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: accent }} />{caption}
        </Typography>
      )}
    </Box>
  );
}

const slideIn = keyframes`from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}`;


function ConnectVisual({ accent }) {
  const CONNECT_SOURCES = useContent(pageCopy, 'ui.connectSources');
  const tx = useContent(pageCopy, 'ui.connectVisual');
  return (
    <Box sx={{ height: '100%', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 1.5 }}>
      <Box sx={{ display: 'grid', gap: 0.75 }}>
        {CONNECT_SOURCES.map((s, i) => (
          <Box key={s} sx={{ px: 1.25, py: 0.6, borderRadius: '8px', bgcolor: 'var(--gx-card)', border: `1px solid ${T.lineSolid}`, fontFamily: T.text, fontSize: 11.5, fontWeight: 600, color: T.body,
            display: 'flex', alignItems: 'center', gap: 0.75, animation: `${slideIn} .6s ease ${i * 0.08}s both` }}>
            <Box component="span" sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: accent }} />{s}
          </Box>
        ))}
      </Box>
      <Box sx={{ width: 74, height: 74, borderRadius: '18px', display: 'grid', placeItems: 'center', textAlign: 'center', background: T.gradient, color: 'var(--gx-onDark)', fontFamily: T.head, fontWeight: 700, fontSize: 11, lineHeight: 1.2, boxShadow: '0 0 0 8px rgb(var(--gx-accent-rgb) / .12)' }}>
        {tx.greon}<br />{tx.connect}
      </Box>
      <Box sx={{ display: 'grid', gap: 0.75 }}>
        {[tx.capture, tx.validate, tx.evidence, tx.approve].map((s, i) => (
          <Box key={s} sx={{ px: 1.25, py: 0.75, borderRadius: '8px', bgcolor: i === 3 ? 'rgb(var(--gx-accent-rgb) / .12)' : 'var(--gx-card)', border: `1px solid ${i === 3 ? 'rgb(var(--gx-accent-rgb) / .4)' : T.lineSolid}`, fontFamily: T.text, fontSize: 11.5, fontWeight: 600, color: T.ink }}>
            {i + 1}. {s}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

/** The code-drawn visual for a solution, or null when it has none. */
export function ProductVisual({ s, play = true }) {
  if (s.heroImage) return <Box component="img" src={s.heroImage} alt={s.name} sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />;
  // visuals stay in brand teal; the product accent appears only as a dot
  if (s.visual === 'connect') return <ConnectVisual accent={T.accent} />;
  if (s.visual) return <AppVisual variant={s.visual} color={T.accentDark} tags={s.tags} play={play} />;
  return null;
}

export const visualCaption = (s) => {
  if (s.heroImage) return s.name;
  const tx = getContent(pageCopy, 'ui.visualCaption');
  return (s.visual === 'project' ? tx.interfaceConceptIllustrative : tx.illustrativeDemonstrationData);
};
