'use client';
// Company · 7. Leadership and team, 8. Advisory board.
// Brief rules: team cards show photo · name · role · 40–60 word bio · LinkedIn
// only (never email, years of experience, hobbies, achievements or
// certifications). Advisor cards show photo · name · title · organisation ·
// three expertise tags — no years-of-experience numbers.
import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { T, Section, SectionHeader, Reveal, Eyebrow, GradientHeadline, Pill } from '../../Home/common';
import { imageUrl } from '../../../utils/imageUrl';
import { TiltCard } from './interactive';
import { fill, useContent } from '../../../site/runtime';
import pageCopy from '../../../content/company';

const words = (s = '') => s.trim().split(/\s+/).filter(Boolean);
const meaningful = (s = '') => words(s.replace(/[^\p{L}\p{N}\s]/gu, ' ')).length >= 3;

/** First paragraph of the longer meaningful text, clipped to 60 words. */
export function shortBio(m) {
  const pick = [m.bio, m.description].filter(meaningful).sort((a, b) => words(b).length - words(a).length)[0] || '';
  const first = pick.split(/\r?\n\s*\r?\n/)[0].replace(/\s+/g, ' ').trim();
  const w = words(first);
  return w.length > 60 ? `${w.slice(0, 60).join(' ').replace(/[,;:]$/, '')}…` : first;
}

const initials = (n = '') => words(n).slice(0, 2).map((p) => p[0]).join('').toUpperCase();
const grid = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const card = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } } };

// Advisor photos are uploaded as ready-made circles with a white ring; this zoom crops the ring away.
const ROUND_ZOOM = 1.27;

function Photo({ src, name, round }) {
  const tx = useContent(pageCopy, 'ui.photo');
  return (
    <Box sx={{
      position: 'relative', overflow: 'hidden', flexShrink: 0,
      ...(round ? { width: 184, height: 184, borderRadius: '50%', boxShadow: '0 0 0 7px var(--gx-card)' } : { position: 'absolute', inset: 0 }),
      background: 'radial-gradient(120% 90% at 50% 10%, var(--gx-photoA) 0%, var(--gx-photoB) 55%, var(--gx-photoC) 100%)',
    }}>
      {src ? (
        <Box component="img" src={src} alt={fill(tx.photoOfName, { name })} loading="lazy"
          sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%', transition: 'transform .6s cubic-bezier(.22,1,.36,1)', ...(round && { transform: `scale(${ROUND_ZOOM})`, transformOrigin: '45% 42%' }) }} />
      ) : (
        <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontFamily: T.head, fontWeight: 700, fontSize: round ? 52 : 72, color: T.accentDark }}>{initials(name)}</Box>
      )}
    </Box>
  );
}

function LinkedIn({ href, name, onPhoto }) {
  const tx = useContent(pageCopy, 'ui.linkedIn');
  if (!href || !/^https?:\/\/([a-z]+\.)?linkedin\.com\//i.test(href)) return null;
  return (
    <Box component="a" href={href} target="_blank" rel="noopener noreferrer" aria-label={fill(tx.nameOnLinkedin, { name })}
      sx={{ display: 'inline-grid', placeItems: 'center', flexShrink: 0, transition: 'background-color .25s, color .25s, border-color .25s',
        ...(onPhoto
          ? { width: 44, height: 44, borderRadius: '50%', color: 'var(--gx-onDark)', bgcolor: 'rgb(var(--gx-onDark-rgb) / .14)', border: '1px solid rgb(var(--gx-onDark-rgb) / .38)', backdropFilter: 'blur(8px)' }
          : { width: 44, height: 44, borderRadius: '50%', color: T.accentDark, bgcolor: 'var(--gx-mintBand)' }),
        '&:hover': { bgcolor: '#0A66C2', color: 'var(--gx-onDark)', borderColor: '#0A66C2' }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } }}>
      <tx.linkedInIcon sx={{ fontSize: 21 }} />
    </Box>
  );
}

// How far every second column drops, so the portraits read as a composed wall.
const DROP = { sm: 40, md: 56 };

/** Full portrait with the name set on it; a real bio, when there is one, sits below. */
function TeamMember({ m }) {
  const bio = shortBio(m);
  return (
    <Box component="article">
      <TiltCard max={4} radius="22px" sx={{ height: 'auto' }}>
        <Box sx={{
          position: 'relative', overflow: 'hidden', aspectRatio: '4 / 5', borderRadius: '22px', isolation: 'isolate', bgcolor: T.dark,
          boxShadow: '0 30px 60px -38px rgb(var(--gx-dark-rgb) / .7)', transition: 'box-shadow .4s',
          '@media (hover: hover) and (prefers-reduced-motion: no-preference)': { '&:hover img': { transform: 'scale(1.035)' } },
        }}>
          <Photo src={imageUrl(m.imageUrl)} name={m.name} />
          {/* one green shade over every photo: keeps the name readable and ties mixed backdrops together */}
          <Box aria-hidden sx={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'linear-gradient(to top, rgb(var(--gx-dark-rgb) / .94) 0%, rgb(var(--gx-dark-rgb) / .8) 16%, rgb(var(--gx-dark-rgb) / .42) 30%, rgb(var(--gx-dark-rgb) / .12) 43%, rgb(var(--gx-dark-rgb) / 0) 56%)',
          }} />
          <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, p: { xs: 2.5, md: 3 }, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2 }}>
            <Box sx={{ minWidth: 0 }}>
              <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 600, fontSize: { xs: 22, sm: 20, md: 23 }, letterSpacing: '-0.015em', lineHeight: 1.2, color: T.white, textWrap: 'balance', overflowWrap: 'anywhere' }}>{m.name}</Typography>
              <Typography sx={{ mt: 0.75, fontFamily: T.text, fontWeight: 500, fontSize: 14.5, lineHeight: 1.4, color: 'var(--gx-mintSoft)' }}>{m.role}</Typography>
            </Box>
            <LinkedIn href={m.linkedin} name={m.name} onPhoto />
          </Box>
        </Box>
      </TiltCard>
      {bio && <Typography sx={{ mt: 2.25, px: 0.5, fontFamily: T.text, fontSize: 15, lineHeight: 1.65, color: T.body }}>{bio}</Typography>}
    </Box>
  );
}

export function TeamSection({ team, members = [] }) {
  if (!members.length) return null;
  return (
    <Section id="team" tone="white" orbs>
      <Reveal sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.35fr 1fr' }, columnGap: 8, rowGap: 2.25, alignItems: 'end', mb: { xs: 4.5, md: 7 } }}>
        <Box>
          <Eyebrow>{team.eyebrow}</Eyebrow>
          <GradientHeadline id="team-title" text={team.headline} sx={{ fontSize: { xs: 32, sm: 40, md: 50, lg: 58 }, lineHeight: 1.06, textWrap: 'balance' }} />
        </Box>
        {team.teaser && <Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 18 }, lineHeight: 1.65, color: T.body, maxWidth: 460, pb: { md: 0.75 }, justifySelf: { md: 'end' } }}>{team.teaser}</Typography>}
      </Reveal>
      <Box component={motion.ul} variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
        sx={{
          listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
          columnGap: { xs: 2.5, md: 3.5 }, rowGap: { xs: 2.5, md: 3.5 },
          pb: { sm: members.length > 1 ? `${DROP.sm}px` : 0, md: members.length > 1 ? `${DROP.md}px` : 0 },
          '& > li': { position: 'relative', minWidth: 0 },
          '& > li:nth-of-type(2n)': { top: { sm: DROP.sm, md: 0 } },
          '& > li:nth-of-type(3n + 2)': { top: { md: DROP.md } },
        }}>
        {members.map((m) => (
          <Box component={motion.li} variants={card} key={m._id || m.name}><TeamMember m={m} /></Box>
        ))}
      </Box>
    </Section>
  );
}

export function AdvisorsSection({ advisors, members = [] }) {
  if (!members.length) return null;
  return (
    <Section id="advisors" tone="surface" orbs>
      <SectionHeader id="advisors" eyebrow={advisors.eyebrow} headline={advisors.headline} align="center" />
      <Box component={motion.ul} variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
        sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' }, gap: { xs: 2.5, md: 3 } }}>
        {members.map((a) => (
          <Box component={motion.li} variants={card} key={a._id || a.name}>
            <TiltCard max={4} radius="28px">
              <Box component="article" sx={{
                height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', pb: 3.5,
                borderRadius: '28px', bgcolor: 'var(--gx-card)', boxShadow: '0 30px 60px -40px rgb(var(--gx-shade-rgb) / .55)',
                '@media (hover: hover) and (prefers-reduced-motion: no-preference)': { '&:hover img': { transform: `scale(${ROUND_ZOOM * 1.035})` } },
              }}>
                <Box aria-hidden sx={{ alignSelf: 'stretch', flexShrink: 0, height: 132, mb: '-98px', background: 'linear-gradient(135deg, var(--gx-tintA) 0%, var(--gx-photoC) 100%)' }} />
                <Photo src={imageUrl(a.imageUrl)} name={a.name} round />
                <Box sx={{ px: 3, pt: 3 }}>
                  <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 23, letterSpacing: '-0.015em', lineHeight: 1.25, color: T.ink }}>{a.name}</Typography>
                  <Typography sx={{ mt: 0.75, fontFamily: T.text, fontWeight: 500, fontSize: 15.5, lineHeight: 1.45, color: T.accentDark, textWrap: 'balance' }}>{a.title}</Typography>
                  {a.company && <Typography sx={{ mt: 0.25, fontFamily: T.text, fontWeight: 600, fontSize: 15, color: T.body }}>{a.company}</Typography>}
                  {(a.expertise || []).length > 0 && (
                    <Box sx={{ mt: 2.25, display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
                      {a.expertise.slice(0, 3).map((t) => <Pill key={t} sx={{ px: 1.6, py: 0.6, fontSize: 13.5, border: 0, bgcolor: 'var(--gx-mintBand)', color: 'var(--gx-tealDeep)' }}>{t}</Pill>)}
                    </Box>
                  )}
                </Box>
                <Box sx={{ mt: 'auto', pt: 3 }}><LinkedIn href={a.linkedinUrl} name={a.name} /></Box>
              </Box>
            </TiltCard>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
