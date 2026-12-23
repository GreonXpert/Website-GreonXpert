'use client';
// Shared building blocks for the Home sections — the greonxpert.com look:
// mint gradients, glass cards, gradient headline accents, pill buttons and
// scroll-reveal motion. Also exports lazily-loaded 3D scenes.
import React from 'react';
import dynamic from 'next/dynamic';
import NextLink from 'next/link';
import { Box, Container, Typography } from '@mui/material';
import { motion, useReducedMotion } from 'framer-motion';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

export const T = {
  ink: '#0F2A24',
  body: '#3E5550',
  muted: '#6B7F7A',
  line: 'rgba(26,201,159,0.16)',
  lineSolid: '#E1EEEA',
  surface: '#F3FBF8',
  white: '#FFFFFF',
  dark: '#062E28',
  dark2: '#0B4A40',
  darkLine: 'rgba(255,255,255,0.12)',
  accent: '#1AC99F',
  accentDark: '#0E9A78',
  teal: '#2E8B8B',
  gradient: 'linear-gradient(135deg, #1AC99F 0%, #2E8B8B 100%)',
  head: '"Poppins", "Inter", sans-serif',
  text: '"Inter", "Poppins", sans-serif',
  glass: 'rgba(255,255,255,0.72)',
  shadow: '0 24px 60px -32px rgba(14,90,74,0.45)',
  shadowHover: '0 32px 70px -30px rgba(14,90,74,0.55)',
};

/* 3D scenes — client-only, loaded on demand */
const lazy3d = (name) => dynamic(() => import('../../three/scenes').then((m) => m[name]), { ssr: false, loading: () => null });
export const FloatingShapes = lazy3d('FloatingShapes');
export const ConvergeScene = lazy3d('ConvergeScene');
export const EcosystemScene = lazy3d('EcosystemScene');
export const ConnectScene = lazy3d('ConnectScene');
export const LatticeScene = lazy3d('LatticeScene');
export const WaveScene = lazy3d('WaveScene');
export const ProductEmblem = lazy3d('ProductEmblem');
export const ConnectFlowScene = lazy3d('ConnectFlowScene');
export const AdvisoryScene = lazy3d('AdvisoryScene');
export const CompassScene = lazy3d('CompassScene');
export const WorkGlobeScene = lazy3d('WorkGlobeScene');
export const StandardsScene = lazy3d('StandardsScene');
export const PagesScene = lazy3d('PagesScene');
export const WorldMapScene = lazy3d('WorldMapScene');
export const DotMapScene = lazy3d('DotMapScene');
export const HoneycombScene = lazy3d('HoneycombScene');
export const ClosingScene = lazy3d('ClosingScene');
const lazyI = (name) => dynamic(() => import('../../three/interactive').then((m) => m[name]), { ssr: false, loading: () => null });
export const ReasonCubeScene = lazyI('ReasonCubeScene');
export const WordSphereScene = lazyI('WordSphereScene');
export const ProductSculptureScene = lazyI('ProductSculptureScene');

const BG = {
  white: T.white,
  surface: `linear-gradient(180deg, ${T.surface} 0%, #FFFFFF 100%)`,
  mint: 'linear-gradient(135deg, rgba(26,201,159,0.07) 0%, rgba(46,139,139,0.10) 100%), #FFFFFF',
  dark: `radial-gradient(900px 420px at 85% 0%, rgba(26,201,159,0.22), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, ${T.dark2} 100%)`,
};

/** Fade/slide content in as it scrolls into view. */
export function Reveal({ children, delay = 0, y = 28, sx, as = 'div' }) {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;
  return (
    <Box
      component={M}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      sx={sx}
    >
      {children}
    </Box>
  );
}

/** Decorative blurred colour orbs (pure CSS). */
export function Orbs({ dark }) {
  const o = (top, left, size, color, blur = 60) => (
    <Box aria-hidden sx={{ position: 'absolute', top, left, width: size, height: size, borderRadius: '50%', background: color, filter: `blur(${blur}px)`, pointerEvents: 'none' }} />
  );
  return (
    <Box aria-hidden sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {o('-8%', '-6%', { xs: 220, md: 380 }, dark ? 'rgba(26,201,159,0.18)' : 'rgba(26,201,159,0.16)')}
      {o('55%', '78%', { xs: 200, md: 340 }, dark ? 'rgba(78,205,196,0.14)' : 'rgba(46,139,139,0.12)')}
    </Box>
  );
}

/** Full-width band with the brief's background rhythm. */
export function Section({ id, tone = 'white', children, py, sx, maxWidth = 'lg', background, orbs = false, ...rest }) {
  const dark = tone === 'dark';
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      sx={{
        background: BG[tone] || T.white,
        color: dark ? T.white : T.ink,
        py: py || { xs: 8, sm: 10, md: 13 },
        position: 'relative',
        overflow: 'hidden',
        scrollMarginTop: 90,
        ...sx,
      }}
      {...rest}
    >
      {orbs && <Orbs dark={dark} />}
      {background}
      <Container maxWidth={maxWidth} sx={{ position: 'relative', zIndex: 1, px: { xs: 2.5, sm: 3, md: 4 } }}>{children}</Container>
    </Box>
  );
}

export function Eyebrow({ children, dark, sx }) {
  if (!children) return null;
  return (
    <Box
      component="p"
      sx={{
        display: 'inline-flex', alignItems: 'center', gap: 1, m: 0, mb: 2,
        px: 1.5, py: 0.6, borderRadius: '999px',
        bgcolor: dark ? 'rgba(26,201,159,0.14)' : 'rgba(26,201,159,0.10)',
        border: `1px solid ${dark ? 'rgba(26,201,159,0.35)' : 'rgba(26,201,159,0.25)'}`,
        fontFamily: T.text, fontSize: { xs: 11, md: 12 }, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase',
        color: dark ? '#7BE7C9' : T.accentDark,
        '&::before': { content: '""', width: 6, height: 6, borderRadius: '50%', bgcolor: T.accent, boxShadow: `0 0 0 4px rgba(26,201,159,0.18)` },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

/** Headline where the second sentence (if any) gets the brand gradient. */
export function GradientHeadline({ text = '', as = 'h2', id, dark, sx }) {
  // two sentences → second one in gradient; one sentence in a hero → last two words
  let m = text.match(/^(.+?[.!?])\s+(.+)$/);
  if (!m && as === 'h1') m = text.match(/^(.+)\s+(\S+\s+\S+)$/);
  const first = m ? m[1] : text;
  const second = m ? m[2] : '';
  return (
    <Typography
      id={id}
      component={as}
      sx={{
        fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.1,
        fontSize: as === 'h1' ? { xs: 34, sm: 44, md: 52, lg: 62 } : { xs: 28, sm: 34, md: 42, lg: 46 },
        color: dark ? T.white : T.ink,
        ...sx,
      }}
    >
      {first}
      {second && (
        <>
          {' '}
          <Box component="span" sx={{ background: dark ? 'linear-gradient(135deg,#3EE0B5,#9AF0DA)' : T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
            {second}
          </Box>
        </>
      )}
    </Typography>
  );
}

/** Eyebrow + headline + teaser. */
export function SectionHeader({ id, eyebrow, headline, teaser, dark, align = 'left', as = 'h2', maxWidth = 780, sx }) {
  return (
    <Reveal sx={{ maxWidth, mx: align === 'center' ? 'auto' : 0, textAlign: align, mb: { xs: 4.5, md: 7 }, ...sx }}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      {headline && <GradientHeadline id={id ? `${id}-title` : undefined} as={as} text={headline} dark={dark} sx={{ mb: teaser ? 2.25 : 0 }} />}
      {teaser && (
        <Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 18.5 }, lineHeight: 1.65, color: dark ? 'rgba(255,255,255,0.78)' : T.body, mx: align === 'center' ? 'auto' : 0, maxWidth: 680 }}>
          {teaser}
        </Typography>
      )}
    </Reveal>
  );
}

const isExternal = (href = '') => /^https?:\/\//.test(href);

function SmartLink({ href, sx, children, ...rest }) {
  if (isExternal(href)) return <Box component="a" href={href} target="_blank" rel="noopener noreferrer" sx={sx} {...rest}>{children}</Box>;
  return <Box component={NextLink} href={href} sx={sx} {...rest}>{children}</Box>;
}

/** Text link with an arrow. */
export function ArrowLink({ href, children, dark, sx }) {
  if (!href || !children) return null;
  return (
    <SmartLink
      href={href}
      sx={{
        display: 'inline-flex', alignItems: 'center', gap: 0.75,
        fontFamily: T.text, fontWeight: 600, fontSize: 15.5,
        color: dark ? '#7BE7C9' : T.accentDark, textDecoration: 'none',
        '& svg': { fontSize: 18, transition: 'transform .25s ease' },
        '&:hover svg, &:focus-visible svg': { transform: 'translateX(4px)' },
        '&:hover': { textDecoration: 'underline', textUnderlineOffset: 5 },
        '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 3, borderRadius: 1 },
        ...sx,
      }}
    >
      {children}<ArrowForwardRoundedIcon aria-hidden />
    </SmartLink>
  );
}

/** Pill call-to-action button. */
export function CtaButton({ href, children, variant = 'primary', dark, sx }) {
  if (!href || !children) return null;
  const primary = variant === 'primary';
  return (
    <SmartLink
      href={href}
      sx={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1,
        px: { xs: 3, md: 3.5 }, minHeight: 52, borderRadius: '999px',
        fontFamily: T.text, fontWeight: 600, fontSize: 15.5, textDecoration: 'none',
        transition: 'transform .25s ease, box-shadow .25s ease, background-color .25s ease, color .25s ease, border-color .25s ease',
        ...(primary
          ? { background: T.gradient, color: T.white, boxShadow: '0 14px 30px -12px rgba(26,201,159,0.65)', '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 18px 36px -12px rgba(26,201,159,0.8)' } }
          : {
              border: `1.5px solid ${dark ? 'rgba(255,255,255,0.45)' : T.accent}`,
              color: dark ? T.white : T.accentDark,
              bgcolor: dark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.6)',
              backdropFilter: 'blur(8px)',
              '&:hover': { transform: 'translateY(-2px)', bgcolor: dark ? 'rgba(255,255,255,0.1)' : 'rgba(26,201,159,0.08)' },
            }),
        '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 3 },
        ...sx,
      }}
    >
      {children}
    </SmartLink>
  );
}

export function Pill({ children, tone = 'default', dark, sx }) {
  if (!children) return null;
  const tones = {
    default: { bg: dark ? 'rgba(255,255,255,0.08)' : 'rgba(26,201,159,0.06)', fg: dark ? 'rgba(255,255,255,0.85)' : T.body, bd: dark ? T.darkLine : T.line },
    accent: { bg: 'rgba(26,201,159,0.14)', fg: T.accentDark, bd: 'rgba(26,201,159,0.4)' },
    muted: { bg: 'rgba(255,255,255,0.7)', fg: T.muted, bd: T.lineSolid },
  };
  const c = tones[tone] || tones.default;
  return (
    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1.25, py: 0.45, borderRadius: '999px', border: `1px solid ${c.bd}`, bgcolor: c.bg, color: c.fg, fontFamily: T.text, fontSize: 12.5, fontWeight: 500, lineHeight: 1.4, whiteSpace: 'nowrap', ...sx }}>
      {children}
    </Box>
  );
}

export function Note({ children, dark, sx }) {
  if (!children) return null;
  return (
    <Typography sx={{ fontFamily: T.text, fontSize: 13, lineHeight: 1.65, color: dark ? 'rgba(255,255,255,0.6)' : T.muted, ...sx }}>
      {children}
    </Typography>
  );
}

/** Glass card surface with hover lift. */
export const cardSx = {
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  bgcolor: T.glass,
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
  border: `1px solid ${T.line}`,
  borderRadius: '24px',
  p: { xs: 3, md: 3.5 },
  boxShadow: T.shadow,
  transition: 'transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s ease, border-color .35s ease',
  '@media (hover: hover)': { '&:hover': { transform: 'translateY(-6px)', boxShadow: T.shadowHover, borderColor: 'rgba(26,201,159,0.4)' } },
};
