'use client';
import React from 'react';
import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import { T, Eyebrow, CtaButton } from './Home/common';
import { useContent } from '../site/runtime';
import pageCopy from '../content/site';



export default function NotFoundPage() {
  const LINKS = useContent(pageCopy, 'links');
  const tx = useContent(pageCopy, 'notFoundPage');
  return (
    <Box component="main" sx={{ minHeight: '78vh', display: 'grid', placeItems: 'center', px: 3, pt: { xs: 14, md: 16 }, pb: 10, textAlign: 'center', background: `radial-gradient(620px 380px at 80% 10%, rgb(var(--gx-accent-rgb) / .16), transparent 65%), linear-gradient(180deg, ${T.surface}, var(--gx-page))` }}>
      <Box sx={{ maxWidth: 620 }}>
        <Typography aria-hidden="true" sx={{ fontFamily: T.head, fontWeight: 800, fontSize: { xs: 96, md: 150 }, lineHeight: 1, letterSpacing: '-0.05em', background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{tx.t404}</Typography>
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}><Eyebrow>{tx.pageNotFound}</Eyebrow></Box>
        <Typography component="h1" sx={{ mt: 1.5, fontFamily: T.head, fontWeight: 700, fontSize: { xs: 28, md: 38 }, lineHeight: 1.2, color: T.ink }}>{tx.weCouldntFindThat}</Typography>
        <Typography sx={{ mt: 2, fontFamily: T.text, fontSize: 16.5, lineHeight: 1.7, color: T.body }}>{tx.itMayHaveMoved}</Typography>
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}><CtaButton href="/">{tx.goToTheHome}</CtaButton></Box>
        <Box component="nav" aria-label={tx.mainSectionsAria} sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 1.25, justifyContent: 'center' }}>
          {LINKS.map(([name, href]) => (
            <Box key={href} component={NextLink} href={href} sx={{ px: 2, py: 1.1, borderRadius: 999, border: `1px solid ${T.lineSolid}`, bgcolor: 'var(--gx-card)', color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 14.5, textDecoration: 'none', transition: 'border-color .2s', '&:hover': { borderColor: T.accent }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } }}>{name}</Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
