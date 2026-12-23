'use client';
// 2. Recognition — centred header, the product logos as white glass tiles
// joined by a flowing line, then Strategic partners | Recognised by in one
// glass panel with equal white logo tiles. Logos show only when the record has
// the written-permission tick (brief rule). Same data + images as before.
import React from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import NextLink from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { T, Section, SectionHeader, Reveal, ArrowLink } from '../common';
import { imageUrl } from '../../../utils/imageUrl';
import startupIndiaLogo from '../../../assests/Recoginsed/StartupIndia.jpg';
import ksumLogo from '../../../assests/Recoginsed/Kerala_StartUp_Mission.png';
import ecoDefendersLogo from '../../../assests/Leaders/EcoDefenders360.png';
import klimateShieldLogo from '../../../assests/Leaders/KlimateShield.png';

const flow = keyframes`to{stroke-dashoffset:-24}`;
const travel = keyframes`0%{left:0%;opacity:0}10%{opacity:1}90%{opacity:1}100%{left:100%;opacity:0}`;

// bundled logos, used when a record has no upload yet
const src = (m) => (typeof m === 'string' ? m : m?.src);
const LOCAL_LOGOS = [
  [/startup\s*india|dpiit/i, startupIndiaLogo],
  [/kerala\s*start\s*up\s*mission|ksum/i, ksumLogo],
  [/eco[\s-]*defenders/i, ecoDefendersLogo],
  [/klimate\s*sh(ie|ei)ld/i, klimateShieldLogo],
];
const localLogo = (name = '') => src((LOCAL_LOGOS.find(([re]) => re.test(name)) || [])[1]);
const logoFor = (item, showLogos) => (showLogos && item.permission !== false ? (item.imageUrl ? imageUrl(item.imageUrl) : localLogo(item.name)) : '');

const FALLBACK_RECOGNITIONS = [{ name: 'DPIIT — Startup India', permission: true }, { name: 'Kerala Startup Mission', permission: true }];
const FALLBACK_PARTNERS = [{ name: 'Eco Defenders', permission: true }, { name: 'Klimate Shield', permission: true }, { name: 'Symmetrical Power Systems', permission: true }];
const nameOf = (s) => (Array.isArray(s.title) && s.title.filter(Boolean).join(' ')) || s.tag || s.key;

/* ── product logo tile with hover lift + tooltip ──────────────────────── */
function ProductTile({ item }) {
  const img = item.imageUrl ? imageUrl(item.imageUrl) : '';
  const desc = (item.description || '').trim();
  return (
    <Box component={item.href ? NextLink : 'div'} href={item.href} tabIndex={item.href ? undefined : 0}
      sx={{
        position: 'relative', display: 'grid', placeItems: 'center', textDecoration: 'none',
        width: { xs: 132, sm: 168, md: 184 }, height: { xs: 70, sm: 82, md: 88 }, borderRadius: '20px',
        bgcolor: '#fff', border: `1px solid ${T.line}`, boxShadow: '0 16px 36px -26px rgba(6,46,40,.55)',
        transition: 'transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s, border-color .4s',
        '&:hover, &:focus-visible': { transform: 'translateY(-4px)', borderColor: 'rgba(26,201,159,.5)', boxShadow: '0 26px 44px -26px rgba(14,154,120,.7)', '& .tip': { opacity: 1, transform: 'translate(-50%, 0)' } },
        '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 3 },
      }}>
      {img ? (
        <Box component="img" src={img} alt={item.name} loading="lazy" sx={{ position: 'absolute', inset: '7%', width: '86%', height: '86%', objectFit: 'cover', borderRadius: '13px' }} />
      ) : (
        <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 15, md: 17 }, color: T.ink, textAlign: 'center', px: 1 }}>{item.name}</Typography>
      )}
      {desc && (
        <Box className="tip" role="tooltip" sx={{ position: 'absolute', top: 'calc(100% + 12px)', left: '50%', transform: 'translate(-50%, 6px)', opacity: 0, transition: 'all .25s ease', pointerEvents: 'none', zIndex: 5, width: 230, p: 1.5, borderRadius: '14px', bgcolor: T.dark, color: 'rgba(255,255,255,.85)', fontFamily: T.text, fontSize: 12.5, lineHeight: 1.5, textAlign: 'left', boxShadow: '0 18px 36px -14px rgba(6,46,40,.7)',
          '&::before': { content: '""', position: 'absolute', top: -5, left: '50%', width: 10, height: 10, bgcolor: T.dark, transform: 'translateX(-50%) rotate(45deg)' } }}>
          <Box component="b" sx={{ display: 'block', color: '#fff', fontFamily: T.head, mb: 0.25 }}>{item.name}</Box>{desc}
        </Box>
      )}
    </Box>
  );
}

/* ── flowing connector between product tiles ───────────────────────────── */
function Connector() {
  const reduce = useReducedMotion();
  return (
    <Box aria-hidden sx={{ position: 'relative', width: { xs: 28, sm: 64, md: 96 }, height: 12, flexShrink: 0 }}>
      <Box component="svg" viewBox="0 0 100 12" preserveAspectRatio="none" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <Box component="line" x1="0" x2="100" y1="6" y2="6" stroke={T.accent} strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" sx={{ animation: reduce ? 'none' : `${flow} 1.2s linear infinite` }} />
      </Box>
      {!reduce && <Box sx={{ position: 'absolute', top: '50%', width: 7, height: 7, mt: '-3.5px', ml: '-3.5px', borderRadius: '50%', background: T.gradient, boxShadow: '0 0 0 3px rgba(26,201,159,.18)', animation: `${travel} 2.4s ease-in-out infinite` }} />}
    </Box>
  );
}

/* ── one partner / recognition logo tile ───────────────────────────────── */
function LogoTile({ item, showLogos, delay }) {
  const img = logoFor(item, showLogos);
  return (
    <Reveal delay={delay} as="li" sx={{ listStyle: 'none', minWidth: 0 }}>
      <Box title={item.name} sx={{
        height: { xs: 96, md: 124 }, px: 2, borderRadius: '18px', display: 'grid', placeItems: 'center', textAlign: 'center',
        bgcolor: '#fff', border: `1px solid ${T.lineSolid}`, transition: 'transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s, border-color .4s',
        '@media (hover: hover)': { '&:hover': { transform: 'translateY(-4px)', borderColor: 'rgba(26,201,159,.45)', boxShadow: '0 22px 40px -28px rgba(14,154,120,.7)' } },
      }}>
        {img ? (
          <Box component="img" src={img} alt={item.name} loading="lazy" sx={{ maxWidth: '92%', height: { xs: 70, md: 100 }, width: 'auto', objectFit: 'contain' }} />
        ) : (
          <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 14.5, md: 16.5 }, color: T.ink, lineHeight: 1.3 }}>{item.name}</Typography>
        )}
      </Box>
    </Reveal>
  );
}

function Group({ title, items, showLogos }) {
  if (!items.length) return null;
  return (
    <Box sx={{ flex: items.length, minWidth: 0 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: T.gradient, boxShadow: '0 0 0 4px rgba(26,201,159,.15)' }} />
        <Typography component="h3" sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: T.accentDark }}>{title}</Typography>
        <Box sx={{ flex: 1, height: '1px', bgcolor: T.lineSolid }} />
      </Box>
      <Box component="ul" sx={{ m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: items.length > 1 ? '1fr 1fr' : '1fr', sm: `repeat(${Math.min(items.length, 3)}, minmax(0, 1fr))` }, gap: { xs: 1.25, md: 1.5 } }}>
        {items.map((it, i) => <LogoTile key={it._id || it.name} item={it} showLogos={showLogos} delay={0.08 + i * 0.07} />)}
      </Box>
    </Box>
  );
}

export default function RecognitionStrip({ recognition, recognitions, partnerships, productIcons = [], solutions = [] }) {
  // only records cleared for public use (brief: permission flag)
  const recs = (recognitions.length ? recognitions : FALLBACK_RECOGNITIONS).filter((r) => r.permission !== false);
  const partners = (partnerships.length ? partnerships : FALLBACK_PARTNERS).filter((p) => p.permission !== false);
  // product logos from admin "Product icons"; until uploaded, the home-featured apps as text
  // match an icon to its Solution (by name) for the link and, when the icon has
  // no real description, the Solution's hook line for the hover tooltip
  const norm = (v = '') => v.toLowerCase().replace(/[^a-z0-9]/g, '');
  const solutionFor = (name) => solutions.find((s) => norm(nameOf(s)) === norm(name) || norm(s.key) === norm(name));
  const products = productIcons.length
    ? productIcons.map((p) => {
      const sol = solutionFor(p.name);
      const own = (p.description || '').trim();
      return {
        name: p.name,
        imageUrl: p.imageUrl,
        description: own && norm(own) !== norm(p.name) ? own : (sol && sol.hook) || '',
        href: sol ? `/solutions/${sol.key}` : undefined,
        order: sol ? sol.order || 0 : 999,
      };
    }).sort((a, b) => a.order - b.order)
    : solutions.filter((s) => s.kind === 'Software' && s.homeFeatured).sort((a, b) => (a.order || 0) - (b.order || 0))
      .map((s) => ({ name: nameOf(s), description: s.hook, href: `/solutions/${s.key}` }));
  if (!recs.length && !partners.length && !recognition.headline) return null;

  return (
    <Section id="recognition" tone="surface" orbs py={{ xs: 8, md: 11 }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.55, backgroundImage: 'radial-gradient(rgba(26,201,159,.16) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'radial-gradient(60% 50% at 50% 30%, #000, transparent)', WebkitMaskImage: 'radial-gradient(60% 50% at 50% 30%, #000, transparent)' }} />
      <Box sx={{ position: 'relative' }}>
        {recognition.headline && <SectionHeader id="recognition" headline={recognition.headline} teaser={recognition.teaser} align="center" sx={{ mb: { xs: 4, md: 5 } }} />}

        {/* product logos joined by a flowing line */}
        {products.length > 0 && (
          <Reveal delay={0.12}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', rowGap: 2 }}>
              {products.map((p, i) => (
                <React.Fragment key={p.name}>
                  {i > 0 && <Connector />}
                  <ProductTile item={p} />
                </React.Fragment>
              ))}
            </Box>
          </Reveal>
        )}

        {/* partners | recognised by — one glass panel */}
        {(partners.length > 0 || recs.length > 0) && (
          <Reveal delay={0.1}>
            <Box sx={{
              mt: { xs: 6, md: 8 }, p: { xs: 2, sm: 3, md: 3.5 }, borderRadius: { xs: '24px', md: '30px' },
              bgcolor: 'rgba(255,255,255,.6)', backdropFilter: 'blur(14px)', border: `1px solid ${T.line}`, boxShadow: '0 30px 60px -44px rgba(6,46,40,.5)',
              display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 3.5, md: 4 },
            }}>
              <Group title={recognition.partnersLabel} items={partners} showLogos={recognition.showLogos} />
              {partners.length > 0 && recs.length > 0 && (
                <Box aria-hidden sx={{ flexShrink: 0, alignSelf: 'stretch', width: { xs: '100%', md: '1px' }, height: { xs: '1px', md: 'auto' }, background: { xs: `linear-gradient(90deg, transparent, ${T.lineSolid}, transparent)`, md: `linear-gradient(180deg, transparent, rgba(26,201,159,.35), transparent)` } }} />
              )}
              <Group title={recognition.label} items={recs} showLogos={recognition.showLogos} />
            </Box>
          </Reveal>
        )}

        {recognition.line && (
          <Reveal delay={0.2} sx={{ textAlign: 'center', mt: { xs: 4, md: 5 } }}>
            <ArrowLink href={recognition.linkHref} sx={{ fontSize: 15, fontWeight: 500 }}>{recognition.line}</ArrowLink>
          </Reveal>
        )}
      </Box>
    </Section>
  );
}
