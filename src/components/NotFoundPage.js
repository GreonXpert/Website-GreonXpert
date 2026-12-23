'use client';
import React from 'react';
import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import { T, Eyebrow, CtaButton } from './Home/common';

const LINKS = [['Company', '/company'], ['Solutions', '/solutions'], ['Projects', '/projects'], ['Stories', '/sustainability-stories'], ['Contact', '/contact-us']];

export default function NotFoundPage() {
  return (
    <Box component="main" sx={{ minHeight: '78vh', display: 'grid', placeItems: 'center', px: 3, pt: { xs: 14, md: 16 }, pb: 10, textAlign: 'center', background: `radial-gradient(620px 380px at 80% 10%, rgba(26,201,159,.16), transparent 65%), linear-gradient(180deg, ${T.surface}, #fff)` }}>
      <Box sx={{ maxWidth: 620 }}>
        <Typography aria-hidden="true" sx={{ fontFamily: T.head, fontWeight: 800, fontSize: { xs: 96, md: 150 }, lineHeight: 1, letterSpacing: '-0.05em', background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>404</Typography>
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}><Eyebrow>Page not found</Eyebrow></Box>
        <Typography component="h1" sx={{ mt: 1.5, fontFamily: T.head, fontWeight: 700, fontSize: { xs: 28, md: 38 }, lineHeight: 1.2, color: T.ink }}>We couldn’t find that page.</Typography>
        <Typography sx={{ mt: 2, fontFamily: T.text, fontSize: 16.5, lineHeight: 1.7, color: T.body }}>It may have moved, or the link may be incomplete. You can go back to the home page or pick a section below.</Typography>
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}><CtaButton href="/">Go to the home page</CtaButton></Box>
        <Box component="nav" aria-label="Main sections" sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 1.25, justifyContent: 'center' }}>
          {LINKS.map(([name, href]) => (
            <Box key={href} component={NextLink} href={href} sx={{ px: 2, py: 1.1, borderRadius: 999, border: `1px solid ${T.lineSolid}`, bgcolor: '#fff', color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 14.5, textDecoration: 'none', transition: 'border-color .2s', '&:hover': { borderColor: T.accent }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } }}>{name}</Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
