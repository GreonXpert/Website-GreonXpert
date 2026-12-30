'use client';
// src/components/Footer/index.js — site-wide footer in the Home theme (dark
// green, mint accents). Same links and contact details as before.
import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import NextLink from 'next/link';
import { keyframes } from '@emotion/react';
import { LAST_UPDATED } from '../../data/siteMeta';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import NorthRoundedIcon from '@mui/icons-material/NorthRounded';
import { contactInfo, useContent } from '../../site/runtime';
import pageCopy from '../../content/site';

const C = {
  bg: 'var(--gx-footer)', bg2: 'var(--gx-dark)', ink: 'var(--gx-footerInk)', body: 'rgb(var(--gx-footerInk-rgb) / .68)', muted: 'rgb(var(--gx-footerInk-rgb) / .45)',
  line: 'rgb(var(--gx-mintSoft-rgb) / .12)', accent: 'var(--gx-mint)', mint: 'var(--gx-mintSoft)',
  head: 'var(--gx-font-head)', text: 'var(--gx-font-text)',
};
const sweep = keyframes`0%{transform:translateX(-100%)}100%{transform:translateX(100%)}`;





function ColTitle({ children }) {
  return <Typography component="h2" sx={{ fontFamily: C.text, fontSize: 11.5, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: C.mint, mb: 2 }}>{children}</Typography>;
}

function FLink({ to, children }) {
  return (
    <Box component="li" sx={{ listStyle: 'none' }}>
      <Box component={NextLink} href={to} sx={{
        position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 0.75, py: 0.6, fontFamily: C.text, fontSize: 14.5, color: C.body, textDecoration: 'none', transition: 'color .25s',
        '&::before': { content: '""', width: 0, height: '1.5px', bgcolor: C.accent, transition: 'width .3s cubic-bezier(.22,1,.36,1)' },
        '&:hover': { color: C.ink }, '&:hover::before': { width: 12 },
        '&:focus-visible': { outline: `2px solid ${C.accent}`, outlineOffset: 2, borderRadius: '4px' },
      }}>{children}</Box>
    </Box>
  );
}

function ContactRow({ Icon, children, href }) {
  const inner = (
    <>
      <Box sx={{ width: 30, height: 30, flexShrink: 0, borderRadius: '9px', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-mint-rgb) / .1)', color: C.accent, border: `1px solid ${C.line}` }}><Icon sx={{ fontSize: 16 }} /></Box>
      <Box component="span" sx={{ fontFamily: C.text, fontSize: 14, lineHeight: 1.55, color: C.body, pt: '4px' }}>{children}</Box>
    </>
  );
  const sx = { display: 'flex', gap: 1.25, alignItems: 'flex-start', textDecoration: 'none', mb: 1.5, '&:hover span:last-child': href ? { color: C.ink } : undefined };
  return href ? <Box component="a" href={href} sx={sx}>{inner}</Box> : <Box sx={sx}>{inner}</Box>;
}

const Footer = () => {
  const QUICK_LINKS = useContent(pageCopy, 'quickLinks');
  const LEGAL_LINKS = useContent(pageCopy, 'legalLinks');
  const SOCIAL = useContent(pageCopy, 'social');
  const tx = useContent(pageCopy, 'footer');
  const { logo: logoSrc } = useContent(pageCopy, 'brand');
  const year = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ position: 'relative', mt: 'auto', overflow: 'hidden', color: C.ink, background: `linear-gradient(180deg, ${C.bg2} 0%, ${C.bg} 100%)` }}>
      {/* top hairline with a slow light sweep */}
      <Box aria-hidden sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', bgcolor: C.line, overflow: 'hidden' }}>
        <Box sx={{ width: '40%', height: '100%', background: `linear-gradient(90deg, transparent, ${C.mint}, transparent)`, animation: `${sweep} 7s linear infinite`, '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 0 } }} />
      </Box>
      <Box aria-hidden sx={{ position: 'absolute', width: 620, height: 620, left: -220, top: -320, borderRadius: '50%', background: 'radial-gradient(circle, rgb(var(--gx-accent-rgb) / .16), transparent 65%)' }} />
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.5, backgroundImage: 'radial-gradient(rgb(var(--gx-mintSoft-rgb) / .10) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(180deg, transparent, #000 40%, transparent)', WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 40%, transparent)' }} />

      <Container maxWidth="lg" sx={{ position: 'relative', pt: { xs: 7, md: 9 }, pb: 3 }}>
        {/* brand + CTA row */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { md: 'center' }, justifyContent: 'space-between', gap: 3, pb: { xs: 4, md: 5 }, mb: { xs: 4, md: 5 }, borderBottom: `1px solid ${C.line}` }}>
          <Box sx={{ maxWidth: 520 }}>
            <Box component={NextLink} href="/" aria-label={tx.greonXpertHomeAria} sx={{ display: 'inline-flex', alignItems: 'center', px: 1.75, py: 1, borderRadius: '14px', bgcolor: 'var(--gx-card)', boxShadow: '0 10px 30px -14px rgba(0,0,0,.6)', mb: 2 }}>
              {logoSrc ? <Box component="img" src={logoSrc} alt={tx.greonXpert} sx={{ height: 34, width: 'auto', display: 'block' }} /> : <Typography sx={{ fontFamily: C.head, fontWeight: 700, color: 'var(--gx-ink)' }}>{tx.greonxpert}</Typography>}
            </Box>
            <Typography sx={{ fontFamily: C.head, fontWeight: 600, fontSize: { xs: 19, md: 22 }, lineHeight: 1.35, letterSpacing: '-0.01em', color: C.ink }}>
              {tx.weBuildAiIot}<Box component="span" sx={{ color: C.accent }}>{tx.fast}</Box>
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
            <Box component={NextLink} href={tx.contactUsLink} sx={{
              display: 'inline-flex', alignItems: 'center', gap: 1, px: 2.75, py: 1.4, borderRadius: '999px', textDecoration: 'none', fontFamily: C.head, fontWeight: 600, fontSize: 15,
              color: 'var(--gx-dark)', background: 'linear-gradient(135deg, var(--gx-mint), var(--gx-accent))', boxShadow: '0 14px 30px -14px rgb(var(--gx-mint-rgb) / .8)', transition: 'transform .25s',
              '&:hover': { transform: 'translateY(-2px)' }, '&:hover svg': { transform: 'translateX(3px)' }, '& svg': { transition: 'transform .25s' },
            }}>{tx.talkToOurTeam}{' '}<ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
          </Box>
        </Box>

        {/* columns */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1.6fr' }, gap: { xs: 4, md: 6 } }}>
          <Box component="nav" aria-label={tx.quickLinksAria}>
            <ColTitle>{tx.quickLinks}</ColTitle>
            <Box component="ul" sx={{ m: 0, p: 0 }}>{QUICK_LINKS.map((l) => <FLink key={l.label} to={l.to}>{l.label}</FLink>)}</Box>
          </Box>
          <Box component="nav" aria-label={tx.legalAria}>
            <ColTitle>{tx.legal}</ColTitle>
            <Box component="ul" sx={{ m: 0, p: 0 }}>{LEGAL_LINKS.map((l) => <FLink key={l.label} to={l.to}>{l.label}</FLink>)}</Box>
          </Box>
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <ColTitle>{tx.contact}</ColTitle>
            <Box component="address" sx={{ fontStyle: 'normal' }}>
              <ContactRow Icon={tx.placeIcon}>{tx.greonXpertPvtLtd}</ContactRow>
              <ContactRow Icon={tx.mailIcon} href={tx.mailtoInfoLink}>{tx.infoGreonxpertCom}</ContactRow>
              <ContactRow Icon={tx.phoneIcon} href={tx.phoneLink}>{contactInfo().phone}</ContactRow>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, mt: 2.5 }}>
              {SOCIAL.map(({ label, href, Icon }) => (
                <Box key={label} component="a" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} sx={{
                  width: 40, height: 40, borderRadius: '12px', display: 'grid', placeItems: 'center', color: C.body, border: `1px solid ${C.line}`, bgcolor: 'rgb(var(--gx-onDark-rgb) / .03)',
                  transition: 'all .25s', '&:hover': { color: 'var(--gx-dark)', bgcolor: C.accent, borderColor: C.accent, transform: 'translateY(-2px)' },
                  '&:focus-visible': { outline: `2px solid ${C.accent}`, outlineOffset: 2 },
                }}><Icon sx={{ fontSize: 19 }} /></Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* wordmark */}
        <Typography aria-hidden sx={{
          mt: { xs: 5, md: 7 }, fontFamily: C.head, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.85, textAlign: 'center', userSelect: 'none',
          fontSize: { xs: '18vw', md: 'min(15vw, 190px)' },
          background: 'linear-gradient(180deg, rgb(var(--gx-mintSoft-rgb) / .16), rgb(var(--gx-mintSoft-rgb) / 0) 85%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
        }}>{tx.greonXpert}</Typography>

        {/* bottom bar */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { sm: 'center' }, justifyContent: 'space-between', gap: 1.5, pt: 2.5, borderTop: `1px solid ${C.line}` }}>
          <Typography sx={{ fontFamily: C.text, fontSize: 13, color: C.muted }}>
            © {year}{' '}<Box component={NextLink} href="/" sx={{ color: C.body, textDecoration: 'none', '&:hover': { color: C.ink } }}>{tx.greonxpert}</Box>{tx.allRightsReserved}
            <Box component="span" sx={{ mx: 1, opacity: 0.5 }}>·</Box>
            {tx.lastUpdated}{' '}<time dateTime={LAST_UPDATED}>{new Date(LAST_UPDATED).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
          </Typography>
          <Box component="button" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} sx={{
            all: 'unset', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.75, fontFamily: C.text, fontSize: 13, color: C.body, transition: 'color .25s',
            '&:hover': { color: C.ink }, '&:hover .up': { bgcolor: C.accent, color: 'var(--gx-dark)', borderColor: C.accent }, '&:focus-visible': { outline: `2px solid ${C.accent}`, outlineOffset: 2 },
          }}>
            {tx.backToTop}
            <Box className="up" sx={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', border: `1px solid ${C.line}`, transition: 'all .25s' }}><NorthRoundedIcon sx={{ fontSize: 15 }} /></Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
