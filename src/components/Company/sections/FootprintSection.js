'use client';
// Company · 9. Footprint and recognition — dotted world map with a pin per
// region (Kochi HQ first), a legend that drives the map, then recognition and
// strategic partners as text only (logos wait for mark approval).
import React, { useEffect, useMemo, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useReducedMotion } from 'framer-motion';
import HomeWorkRoundedIcon from '@mui/icons-material/HomeWorkRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import HandshakeRoundedIcon from '@mui/icons-material/HandshakeRounded';
import { T, Section, SectionHeader, Reveal, DotMapScene } from '../../Home/common';

function TextGroup({ icon: Icon, label, items }) {
  if (!items?.length) return null;
  return (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.75 }}>
        <Box sx={{ width: 34, height: 34, borderRadius: '11px', display: 'grid', placeItems: 'center', bgcolor: 'rgba(26,201,159,.12)', color: T.accentDark }}><Icon sx={{ fontSize: 19 }} /></Box>
        <Typography component="h3" sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: T.accentDark }}>{label}</Typography>
      </Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {items.map((n) => (
          <Box component="li" key={n} sx={{ px: 2, py: 1.1, borderRadius: '14px', bgcolor: '#fff', border: `1px solid ${T.lineSolid}`, fontFamily: T.head, fontWeight: 600, fontSize: 14.5, color: T.ink }}>{n}</Box>
        ))}
      </Box>
    </Box>
  );
}

export default function FootprintSection({ footprint }) {
  const regions = footprint.regions || [];
  // stable references, so the map does not rebuild its arcs on each highlight
  const points = useMemo(() => regions.map((r) => ({ lat: r.lat, lng: r.lng })), [regions]);
  const labels = useMemo(() => regions.map((r) => ({ kicker: r.role, title: r.name })), [regions]);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (reduce || held || regions.length < 2) return undefined;
    const t = setInterval(() => setActive((a) => (a + 1) % regions.length), 3200);
    return () => clearInterval(t);
  }, [reduce, held, regions.length]);

  return (
    <Section id="footprint" tone="white" maxWidth="xl">
      <SectionHeader id="footprint" eyebrow={footprint.eyebrow} headline={footprint.headline} teaser={footprint.teaser} align="center" maxWidth={820} />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.55fr 1fr' }, gap: { xs: 3, md: 4 }, alignItems: 'center' }}>
        <Reveal>
          <Box sx={{ position: 'relative', height: { xs: 230, sm: 360, md: 440 }, borderRadius: '28px', overflow: 'hidden', background: 'radial-gradient(80% 70% at 60% 45%, rgba(26,201,159,.10), transparent 70%), linear-gradient(180deg,#F6FCFA,#FFFFFF)', border: `1px solid ${T.lineSolid}` }}>
            <DotMapScene points={points} active={active} labels={labels} />
          </Box>
        </Reveal>

        <Box component="ul" aria-label="Where we work" onMouseLeave={() => setHeld(false)} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.25 }}>
          {regions.map((r, i) => {
            const on = i === active;
            const Icon = r.hq ? HomeWorkRoundedIcon : PlaceRoundedIcon;
            return (
              <Reveal as="li" key={r.name} delay={0.06 * i}>
                <Box tabIndex={0} onMouseEnter={() => { setHeld(true); setActive(i); }} onFocus={() => { setHeld(true); setActive(i); }} onBlur={() => setHeld(false)}
                  sx={{
                    display: 'flex', gap: 1.75, alignItems: 'flex-start', p: 2, borderRadius: '18px', cursor: 'default', outline: 'none',
                    bgcolor: on ? '#fff' : 'transparent', border: `1px solid ${on ? 'rgba(26,201,159,.45)' : 'transparent'}`,
                    boxShadow: on ? '0 18px 40px -28px rgba(14,90,74,.6)' : 'none', transition: 'all .35s cubic-bezier(.22,1,.36,1)',
                    '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 },
                  }}>
                  <Box sx={{ width: 42, height: 42, flexShrink: 0, borderRadius: '13px', display: 'grid', placeItems: 'center', background: on || r.hq ? T.gradient : 'rgba(26,201,159,.12)', color: on || r.hq ? '#fff' : T.accentDark, transition: 'all .35s' }}>
                    <Icon sx={{ fontSize: 22 }} />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                      <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 16.5, color: T.ink }}>{r.name}</Typography>
                      {r.hq && <Box component="span" sx={{ px: 1, py: 0.2, borderRadius: '999px', bgcolor: 'rgba(26,201,159,.14)', color: T.accentDark, fontFamily: T.text, fontWeight: 700, fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase' }}>HQ</Box>}
                    </Box>
                    <Typography sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.55, color: T.body, mt: 0.25 }}>{r.text}</Typography>
                  </Box>
                </Box>
              </Reveal>
            );
          })}
        </Box>
      </Box>

      <Reveal delay={0.1}>
        <Box sx={{
          mt: { xs: 5, md: 7 }, p: { xs: 2.5, md: 3.5 }, borderRadius: '28px', bgcolor: T.surface, border: `1px solid ${T.line}`,
          display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 3, md: 5 },
        }}>
          <TextGroup icon={WorkspacePremiumRoundedIcon} label={footprint.recognitionLabel} items={footprint.recognitions} />
          <Box aria-hidden sx={{ alignSelf: 'stretch', width: { xs: '100%', md: '1px' }, height: { xs: '1px', md: 'auto' }, bgcolor: T.lineSolid }} />
          <TextGroup icon={HandshakeRoundedIcon} label={footprint.partnersLabel} items={footprint.partners} />
        </Box>
      </Reveal>
    </Section>
  );
}
