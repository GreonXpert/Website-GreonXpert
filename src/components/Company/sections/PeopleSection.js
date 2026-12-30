'use client';
// Company · 7. Leadership and team, 8. Advisory board.
// Brief rules: team cards show photo · name · role · 40–60 word bio · LinkedIn
// only (never email, years of experience, hobbies, achievements or
// certifications). Advisor cards show photo · name · title · organisation ·
// three expertise tags — no years-of-experience numbers.
import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { T, Section, SectionHeader, Pill } from '../../Home/common';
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

function Photo({ src, name, round }) {
  const tx = useContent(pageCopy, 'ui.photo');
  return (
    <Box sx={{
      position: 'relative', overflow: 'hidden', flexShrink: 0,
      ...(round ? { width: 96, height: 96, borderRadius: '50%', boxShadow: '0 0 0 5px var(--gx-card), 0 0 0 7px rgb(var(--gx-accent-rgb) / .35)' } : { width: '100%', aspectRatio: '1 / 1', borderRadius: '20px' }),
      background: 'radial-gradient(120% 90% at 50% 10%, var(--gx-photoA) 0%, var(--gx-photoB) 55%, var(--gx-photoC) 100%)',
    }}>
      {src ? (
        <Box component="img" src={src} alt={fill(tx.photoOfName, { name })} loading="lazy"
          sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%', transition: 'transform .6s cubic-bezier(.22,1,.36,1)' }} />
      ) : (
        <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontFamily: T.head, fontWeight: 700, fontSize: round ? 30 : 56, color: T.accentDark }}>{initials(name)}</Box>
      )}
    </Box>
  );
}

function LinkedIn({ href, name }) {
  const tx = useContent(pageCopy, 'ui.linkedIn');
  if (!href || !/^https?:\/\/([a-z]+\.)?linkedin\.com\//i.test(href)) return null;
  return (
    <Box component="a" href={href} target="_blank" rel="noopener noreferrer" aria-label={fill(tx.nameOnLinkedin, { name })}
      sx={{ display: 'inline-grid', placeItems: 'center', width: 38, height: 38, borderRadius: '12px', color: '#0A66C2', bgcolor: 'rgba(10,102,194,.08)', transition: 'all .25s', '&:hover': { bgcolor: '#0A66C2', color: 'var(--gx-onDark)' }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } }}>
      <tx.linkedInIcon sx={{ fontSize: 21 }} />
    </Box>
  );
}

export function TeamSection({ team, members = [] }) {
  if (!members.length) return null;
  return (
    <Section id="team" tone="white" orbs>
      <SectionHeader id="team" eyebrow={team.eyebrow} headline={team.headline} teaser={team.teaser} align="center" />
      <Box component={motion.ul} variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
        sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: { xs: 2.5, md: 3 } }}>
        {members.map((m) => {
          const bio = shortBio(m);
          return (
            <Box component={motion.li} variants={card} key={m._id || m.name}>
              <TiltCard max={6} radius="26px">
              <Box component="article" sx={{
                height: '100%', display: 'flex', flexDirection: 'column', p: 1.5, borderRadius: '26px', bgcolor: 'var(--gx-card)',
                border: `1px solid ${T.lineSolid}`, boxShadow: '0 20px 50px -36px rgb(var(--gx-dark-rgb) / .55)',
                transition: 'transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s, border-color .4s',
                '@media (hover: hover)': { '&:hover': { transform: 'translateY(-6px)', boxShadow: T.shadowHover, borderColor: 'rgb(var(--gx-accent-rgb) / .4)' }, '&:hover img': { transform: 'scale(1.04)' } },
              }}>
                <Photo src={imageUrl(m.imageUrl)} name={m.name} />
                <Box sx={{ p: { xs: 1.5, md: 2 }, pt: 2.25, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1.5 }}>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 19, color: T.ink, lineHeight: 1.3 }}>{m.name}</Typography>
                      <Typography sx={{ fontFamily: T.text, fontWeight: 600, fontSize: 14, color: T.accentDark, mt: 0.25 }}>{m.role}</Typography>
                    </Box>
                    <LinkedIn href={m.linkedin} name={m.name} />
                  </Box>
                  {bio && <Typography sx={{ mt: 1.5, fontFamily: T.text, fontSize: 14.5, lineHeight: 1.65, color: T.body }}>{bio}</Typography>}
                </Box>
              </Box>
              </TiltCard>
            </Box>
          );
        })}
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
            <TiltCard max={8} radius="26px">
            <Box component="article" sx={{
              height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: { xs: 3, md: 3.5 },
              borderRadius: '26px', bgcolor: 'rgb(var(--gx-card-rgb) / .85)', backdropFilter: 'blur(12px)', border: `1px solid ${T.line}`, boxShadow: T.shadow,
              transition: 'transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s',
              '@media (hover: hover)': { '&:hover': { transform: 'translateY(-6px)', boxShadow: T.shadowHover } },
            }}>
              <Photo src={imageUrl(a.imageUrl)} name={a.name} round />
              <Typography component="h3" sx={{ mt: 2.5, fontFamily: T.head, fontWeight: 700, fontSize: 19, color: T.ink }}>{a.name}</Typography>
              <Typography sx={{ mt: 0.5, fontFamily: T.text, fontSize: 14.5, lineHeight: 1.5, color: T.body }}>
                {a.title}{a.company ? <><br /><Box component="span" sx={{ color: T.accentDark, fontWeight: 600 }}>{a.company}</Box></> : null}
              </Typography>
              {(a.expertise || []).length > 0 && (
                <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 0.75, justifyContent: 'center' }}>
                  {a.expertise.slice(0, 3).map((t) => <Pill key={t} tone="accent">{t}</Pill>)}
                </Box>
              )}
              <Box sx={{ mt: 'auto', pt: 2.5 }}><LinkedIn href={a.linkedinUrl} name={a.name} /></Box>
            </Box>
            </TiltCard>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
