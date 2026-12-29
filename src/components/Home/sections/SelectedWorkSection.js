'use client';
// 9. Selected work — 3–4 featured + approved projects as editorial cards: a
// calm topographic band with a location pin and the project's real
// coordinates, then a Role / Stage / Client ledger. Copy describes role and
// stage reached only (brief rule) — no outcome claims. No WebGL.
import React from 'react';
import { Box, Typography } from '@mui/material';
import NextLink from 'next/link';
import { keyframes } from '@emotion/react';
import { motion, useReducedMotion } from 'framer-motion';
import NorthEastRoundedIcon from '@mui/icons-material/NorthEastRounded';
import { T, Section, SectionHeader, ArrowLink, Note, Pill } from '../common';
import { tint, useContent } from '../../../site/runtime';
import pageCopy from '../../../content/home';

const ping = keyframes`0%{transform:translate(-50%,-50%) scale(.6);opacity:.7}100%{transform:translate(-50%,-50%) scale(2.6);opacity:0}`;
const drift = keyframes`from{transform:translateY(0)}to{transform:translateY(-6px)}`;
const TINTS = ['var(--gx-accent)', 'var(--gx-teal)', 'var(--gx-aqua)', 'var(--gx-accentDark)'];

const coordsOf = (p) => (Array.isArray(p.coordinates) && p.coordinates.length === 2 ? { lng: +p.coordinates[0], lat: +p.coordinates[1] } : null);
const fmt = (c) => c && Number.isFinite(c.lat) && Number.isFinite(c.lng)
  ? `${Math.abs(c.lat).toFixed(2)}° ${c.lat >= 0 ? 'N' : 'S'} · ${Math.abs(c.lng).toFixed(2)}° ${c.lng >= 0 ? 'E' : 'W'}`
  : null;

/** Topographic band — rings vary per card so the four read as different sites. */
function Topo({ i, c }) {
  const cx = 150 + ((i * 37) % 60) - 30;
  const cy = 70 + ((i * 23) % 24) - 12;
  return (
    <Box component="svg" viewBox="0 0 300 140" preserveAspectRatio="xMidYMid slice" aria-hidden className="topo"
      sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', transition: 'transform .8s cubic-bezier(.22,1,.36,1)' }}>
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <ellipse key={k} cx={cx + k * 3} cy={cy - k * 1.5} rx={150 - k * 20} ry={78 - k * 10.5}
          transform={`rotate(${-12 + i * 9 + k * 2} ${cx} ${cy})`} fill="none" stroke={c} strokeOpacity={0.12 + k * 0.06} strokeWidth="1" />
      ))}
    </Box>
  );
}

function ProjectCard({ p, index }) {
  const tx = useContent(pageCopy, 'ui.projectCard');
  const reduce = useReducedMotion();
  const c = TINTS[index % TINTS.length];
  const region = p.region || p.location;
  const named = p.clientDisplay === 'name' && p.client;
  const coord = fmt(coordsOf(p));
  const rows = [[tx.role, p.role], [tx.stage, p.stage], [tx.client, named ? p.client : null]].filter(([, v]) => v);

  return (
    <Box component={motion.li}
      initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      sx={{ listStyle: 'none' }}>
      <Box component={NextLink} href={`/projects/${p._id}`}
        sx={{
          position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', textDecoration: 'none', color: 'inherit',
          borderRadius: '24px', overflow: 'hidden', bgcolor: 'var(--gx-card)', border: `1px solid ${T.line}`, boxShadow: '0 18px 40px -32px rgb(var(--gx-dark-rgb) / .5)',
          transition: 'transform .45s cubic-bezier(.22,1,.36,1), box-shadow .45s, border-color .45s',
          '@media (hover: hover)': {
            '&:hover': { transform: 'translateY(-6px)', boxShadow: `0 36px 60px -36px ${c}, 0 18px 36px -28px rgb(var(--gx-dark-rgb) / .4)`, borderColor: `${tint(c, '66')}` },
            '&:hover .topo': { transform: 'scale(1.08) rotate(-2deg)' },
            '&:hover .go': { bgcolor: 'var(--gx-inkSolid, var(--gx-ink))', color: 'var(--gx-onDark)', transform: 'rotate(45deg)' },
          },
          '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 },
        }}>
        {/* band */}
        <Box sx={{ position: 'relative', height: 148, overflow: 'hidden', background: `radial-gradient(80% 90% at 50% 60%, ${tint(c, '22')}, transparent 70%), linear-gradient(180deg, var(--gx-surface), var(--gx-card))`, borderBottom: `1px solid ${T.lineSolid}` }}>
          <Topo i={index} c={c} />
          <Typography aria-hidden sx={{ position: 'absolute', top: 14, left: 18, fontFamily: T.head, fontWeight: 800, fontSize: 30, lineHeight: 1, color: 'transparent', WebkitTextStroke: `1.2px ${tint(c, '88')}` }}>
            {String(index + 1).padStart(2, '0')}
          </Typography>
          <Box className="go" sx={{ position: 'absolute', top: 14, right: 14, width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'var(--gx-card)', color: T.ink, border: `1px solid ${T.line}`, transition: 'all .35s cubic-bezier(.22,1,.36,1)' }}>
            <NorthEastRoundedIcon sx={{ fontSize: 17 }} />
          </Box>
          {/* pin */}
          <Box sx={{ position: 'absolute', left: '50%', top: '54%', animation: reduce ? 'none' : `${drift} 3s ease-in-out ${index * 0.4}s infinite alternate` }}>
            {!reduce && <Box sx={{ position: 'absolute', left: '50%', top: '50%', width: 16, height: 16, borderRadius: '50%', border: `1.5px solid ${c}`, animation: `${ping} 2.4s ease-out ${index * 0.5}s infinite` }} />}
            <Box sx={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 12, height: 12, borderRadius: '50%', bgcolor: c, border: '2.5px solid var(--gx-card)', boxShadow: `0 4px 10px -2px ${c}` }} />
          </Box>
          {(region || coord) && (
            <Box sx={{ position: 'absolute', left: 16, right: 16, bottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
              {region && <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 12.5, color: T.ink, px: 1.1, py: 0.35, borderRadius: '999px', bgcolor: 'rgb(var(--gx-card-rgb) / .9)', border: `1px solid ${T.line}`, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{region}</Typography>}
              {coord && <Typography sx={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 10.5, color: T.muted, whiteSpace: 'nowrap' }}>{coord}</Typography>}
            </Box>
          )}
        </Box>

        {/* body */}
        <Box sx={{ p: { xs: 2.5, md: 2.75 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          {p.standard && <Box sx={{ mb: 1.25 }}><Pill tone="accent">{p.standard}</Pill></Box>}
          <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 17, md: 17.5 }, lineHeight: 1.35, color: T.ink, mb: 2 }}>{p.title}</Typography>
          <Box component="dl" sx={{ mt: 'auto', mb: 0, display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: 2, rowGap: 0.9, pt: 1.75, borderTop: `1px solid ${T.lineSolid}` }}>
            {rows.map(([k, v]) => (
              <React.Fragment key={k}>
                <Box component="dt" sx={{ fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: T.muted, pt: '2px' }}>{k}</Box>
                <Box component="dd" sx={{ m: 0, fontFamily: T.text, fontSize: 13.5, lineHeight: 1.45, color: T.body, fontWeight: 500 }}>{v}</Box>
              </React.Fragment>
            ))}
          </Box>
          {!named && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 1.5, fontFamily: T.text, fontSize: 12.5, color: T.muted }}>
              <tx.lockIcon sx={{ fontSize: 14 }} />{' '}{tx.clientDetailsWithheld}
            </Box>
          )}
          {p.statusNote && <Note sx={{ mt: 1.25 }}>{p.statusNote}</Note>}
        </Box>
      </Box>
    </Box>
  );
}

export default function SelectedWorkSection({ work, projects }) {
  const items = projects
    .filter((p) => p.featured && p.approved)
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .slice(0, 4);
  if (!items.length) return null;

  return (
    <Section id="work" tone="white" orbs>
      <Box sx={{ display: 'flex', alignItems: { md: 'flex-end' }, justifyContent: 'space-between', flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 0, md: 4 }, mb: { xs: 1, md: 1.5 } }}>
        <SectionHeader id="work" eyebrow={work.eyebrow} headline={work.headline} teaser={work.teaser} />
        <Box sx={{ display: { xs: 'none', md: 'block' }, pb: 5, flexShrink: 0 }}><ArrowLink href={work.link?.href}>{work.link?.label}</ArrowLink></Box>
      </Box>

      <Box component="ul" sx={{ m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: `repeat(${items.length}, minmax(0, 1fr))` }, gap: { xs: 2, md: 2.5 } }}>
        {items.map((p, i) => <ProjectCard key={p._id} p={p} index={i} />)}
      </Box>

      <Note sx={{ mt: 3.5, maxWidth: 860 }}>{work.note}</Note>
      <Box sx={{ mt: 3, display: { md: 'none' } }}><ArrowLink href={work.link?.href}>{work.link?.label}</ArrowLink></Box>
    </Section>
  );
}
