'use client';
// src/components/Footer/index.js — site-wide footer in the Home theme (dark
// green, mint accents). Same links and contact details as before.
import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import NextLink from 'next/link';
import { keyframes } from '@emotion/react';
import { LAST_UPDATED } from '../../data/siteMeta';
import logo from '../../assests/logo/logo.png';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import MailRoundedIcon from '@mui/icons-material/MailRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import NorthRoundedIcon from '@mui/icons-material/NorthRounded';

const C = {
  bg: '#041F1B', bg2: '#062E28', ink: '#E9F7F2', body: 'rgba(233,247,242,.68)', muted: 'rgba(233,247,242,.45)',
  line: 'rgba(154,240,218,.12)', accent: '#3EE0B5', mint: '#9AF0DA',
  head: '"Poppins", "Inter", sans-serif', text: '"Inter", "Poppins", sans-serif',
};
const sweep = keyframes`0%{transform:translateX(-100%)}100%{transform:translateX(100%)}`;

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/company' },
  { label: 'Services', to: '/solutions' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact-us' },
  { label: 'FAQ', to: '/faq' },
];
const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Service', to: '/terms' },
  { label: 'Cookie Policy', to: '/cookie-policy' },
  { label: 'DPDP Notice', to: '/dpdp-notice' },
];
const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/greonxpert/posts/', Icon: LinkedInIcon },
  { label: 'X (Twitter)', href: 'https://twitter.com', Icon: XIcon },
  { label: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
  { label: 'Facebook', href: 'https://facebook.com', Icon: FacebookIcon },
];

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
      <Box sx={{ width: 30, height: 30, flexShrink: 0, borderRadius: '9px', display: 'grid', placeItems: 'center', bgcolor: 'rgba(62,224,181,.1)', color: C.accent, border: `1px solid ${C.line}` }}><Icon sx={{ fontSize: 16 }} /></Box>
      <Box component="span" sx={{ fontFamily: C.text, fontSize: 14, lineHeight: 1.55, color: C.body, pt: '4px' }}>{children}</Box>
    </>
  );
  const sx = { display: 'flex', gap: 1.25, alignItems: 'flex-start', textDecoration: 'none', mb: 1.5, '&:hover span:last-child': href ? { color: C.ink } : undefined };
  return href ? <Box component="a" href={href} sx={sx}>{inner}</Box> : <Box sx={sx}>{inner}</Box>;
}

const Footer = () => {
  const logoSrc = typeof logo === 'string' ? logo : logo?.src;
  const year = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ position: 'relative', mt: 'auto', overflow: 'hidden', color: C.ink, background: `linear-gradient(180deg, ${C.bg2} 0%, ${C.bg} 100%)` }}>
      {/* top hairline with a slow light sweep */}
      <Box aria-hidden sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', bgcolor: C.line, overflow: 'hidden' }}>
        <Box sx={{ width: '40%', height: '100%', background: `linear-gradient(90deg, transparent, ${C.mint}, transparent)`, animation: `${sweep} 7s linear infinite`, '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 0 } }} />
      </Box>
      <Box aria-hidden sx={{ position: 'absolute', width: 620, height: 620, left: -220, top: -320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(26,201,159,.16), transparent 65%)' }} />
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.5, backgroundImage: 'radial-gradient(rgba(154,240,218,.10) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(180deg, transparent, #000 40%, transparent)', WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 40%, transparent)' }} />

      <Container maxWidth="lg" sx={{ position: 'relative', pt: { xs: 7, md: 9 }, pb: 3 }}>
        {/* brand + CTA row */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { md: 'center' }, justifyContent: 'space-between', gap: 3, pb: { xs: 4, md: 5 }, mb: { xs: 4, md: 5 }, borderBottom: `1px solid ${C.line}` }}>
          <Box sx={{ maxWidth: 520 }}>
            <Box component={NextLink} href="/" aria-label="GreOn Xpert home" sx={{ display: 'inline-flex', alignItems: 'center', px: 1.75, py: 1, borderRadius: '14px', bgcolor: '#fff', boxShadow: '0 10px 30px -14px rgba(0,0,0,.6)', mb: 2 }}>
              {logoSrc ? <Box component="img" src={logoSrc} alt="GreOn Xpert" sx={{ height: 34, width: 'auto', display: 'block' }} /> : <Typography sx={{ fontFamily: C.head, fontWeight: 700, color: '#0F2A24' }}>GreonXpert</Typography>}
            </Box>
            <Typography sx={{ fontFamily: C.head, fontWeight: 600, fontSize: { xs: 19, md: 22 }, lineHeight: 1.35, letterSpacing: '-0.01em', color: C.ink }}>
              We build AI + IoT climate software and consulting to help companies measure, report, and reduce carbon<Box component="span" sx={{ color: C.accent }}>—fast.</Box>
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
            <Box component={NextLink} href="/contact-us" sx={{
              display: 'inline-flex', alignItems: 'center', gap: 1, px: 2.75, py: 1.4, borderRadius: '999px', textDecoration: 'none', fontFamily: C.head, fontWeight: 600, fontSize: 15,
              color: '#062E28', background: 'linear-gradient(135deg, #3EE0B5, #1AC99F)', boxShadow: '0 14px 30px -14px rgba(62,224,181,.8)', transition: 'transform .25s',
              '&:hover': { transform: 'translateY(-2px)' }, '&:hover svg': { transform: 'translateX(3px)' }, '& svg': { transition: 'transform .25s' },
            }}>Talk to our team <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
          </Box>
        </Box>

        {/* columns */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1.6fr' }, gap: { xs: 4, md: 6 } }}>
          <Box component="nav" aria-label="Quick links">
            <ColTitle>Quick links</ColTitle>
            <Box component="ul" sx={{ m: 0, p: 0 }}>{QUICK_LINKS.map((l) => <FLink key={l.label} to={l.to}>{l.label}</FLink>)}</Box>
          </Box>
          <Box component="nav" aria-label="Legal">
            <ColTitle>Legal</ColTitle>
            <Box component="ul" sx={{ m: 0, p: 0 }}>{LEGAL_LINKS.map((l) => <FLink key={l.label} to={l.to}>{l.label}</FLink>)}</Box>
          </Box>
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <ColTitle>Contact</ColTitle>
            <Box component="address" sx={{ fontStyle: 'normal' }}>
              <ContactRow Icon={PlaceRoundedIcon}>Greon Xpert Pvt Ltd, Door No. 230/A6, Pallath Heights, Fact Road, Kalamassery, Kanayannur, Ernakulam 683104</ContactRow>
              <ContactRow Icon={MailRoundedIcon} href="mailto:info@greonxpert.com">info@greonxpert.com</ContactRow>
              <ContactRow Icon={PhoneRoundedIcon} href="tel:+919846070403">+91 98460 70403</ContactRow>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, mt: 2.5 }}>
              {SOCIAL.map(({ label, href, Icon }) => (
                <Box key={label} component="a" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} sx={{
                  width: 40, height: 40, borderRadius: '12px', display: 'grid', placeItems: 'center', color: C.body, border: `1px solid ${C.line}`, bgcolor: 'rgba(255,255,255,.03)',
                  transition: 'all .25s', '&:hover': { color: '#062E28', bgcolor: C.accent, borderColor: C.accent, transform: 'translateY(-2px)' },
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
          background: 'linear-gradient(180deg, rgba(154,240,218,.16), rgba(154,240,218,0) 85%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
        }}>GreOn Xpert</Typography>

        {/* bottom bar */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { sm: 'center' }, justifyContent: 'space-between', gap: 1.5, pt: 2.5, borderTop: `1px solid ${C.line}` }}>
          <Typography sx={{ fontFamily: C.text, fontSize: 13, color: C.muted }}>
            © {year}{' '}<Box component={NextLink} href="/" sx={{ color: C.body, textDecoration: 'none', '&:hover': { color: C.ink } }}>GreonXpert</Box>. All rights reserved.
            <Box component="span" sx={{ mx: 1, opacity: 0.5 }}>·</Box>
            Last updated <time dateTime={LAST_UPDATED}>{new Date(LAST_UPDATED).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
          </Typography>
          <Box component="button" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} sx={{
            all: 'unset', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.75, fontFamily: C.text, fontSize: 13, color: C.body, transition: 'color .25s',
            '&:hover': { color: C.ink }, '&:hover .up': { bgcolor: C.accent, color: '#062E28', borderColor: C.accent }, '&:focus-visible': { outline: `2px solid ${C.accent}`, outlineOffset: 2 },
          }}>
            Back to top
            <Box className="up" sx={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', border: `1px solid ${C.line}`, transition: 'all .25s' }}><NorthRoundedIcon sx={{ fontSize: 15 }} /></Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
