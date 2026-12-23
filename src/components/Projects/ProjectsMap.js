'use client';
// World map of projects (Mapbox), kept from the original Projects page and
// restyled: brand markers, a glass project list that flies the map to each
// project, and a popup card linking to the project page.
import React, { useMemo, useRef, useState } from 'react';
import NextLink from 'next/link';
import Map, { Marker, Popup, NavigationControl } from 'react-map-gl/mapbox';
import { Box, Typography } from '@mui/material';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { T } from '../Home/common';
import { applyIndiaWorldview } from '../../utils/mapWorldview';
import { MAPBOX_TOKEN } from '../../utils/mapboxToken';
import 'mapbox-gl/dist/mapbox-gl.css';


// projects that share a point are fanned out a little so every marker shows
function spread(projects) {
  const seen = {};
  return projects.map((p) => {
    if (!p.coordinates) return { ...p, pos: null };
    const key = p.coordinates.map((c) => c.toFixed(3)).join(',');
    const k = (seen[key] = (seen[key] ?? -1) + 1);
    const a = (k * 2 * Math.PI) / 6;
    return { ...p, pos: k ? [p.coordinates[0] + 0.9 * Math.cos(a), p.coordinates[1] + 0.9 * Math.sin(a)] : p.coordinates };
  });
}

export default function ProjectsMap({ projects }) {
  const mapRef = useRef(null);
  const pts = useMemo(() => spread(projects), [projects]);
  const [active, setActive] = useState(null);

  const focus = (p) => {
    setActive(p.id);
    if (p.pos) mapRef.current?.flyTo({ center: p.pos, zoom: 4.6, duration: 1400, essential: true });
  };
  const sel = pts.find((p) => p.id === active && p.pos);

  return (
    <Box sx={{ position: 'relative', borderRadius: '30px', p: '1px', background: 'linear-gradient(135deg, rgba(26,201,159,.7), rgba(46,139,139,.15) 40%, rgba(26,201,159,.5))', boxShadow: '0 50px 100px -60px rgba(6,46,40,.8)' }}>
      <Box sx={{ position: 'relative', height: { xs: 420, md: 600 }, borderRadius: { xs: '29px 29px 0 0', md: '29px' }, overflow: 'hidden', bgcolor: '#EEF4F2' }}>
        {MAPBOX_TOKEN && (
        <Map ref={mapRef} initialViewState={{ longitude: 70, latitude: 12, zoom: 2.3 }} mapboxAccessToken={MAPBOX_TOKEN} mapStyle="mapbox://styles/mapbox/light-v11" onStyleData={applyIndiaWorldview} style={{ width: '100%', height: '100%' }} cooperativeGestures attributionControl={false}>
          <NavigationControl position="bottom-right" showCompass={false} />
          {pts.filter((p) => p.pos).map((p) => {
            const n = projects.findIndex((x) => x.id === p.id) + 1;
            const on = p.id === active;
            return (
              <Marker key={p.id} longitude={p.pos[0]} latitude={p.pos[1]} anchor="center" onClick={(e) => { e.originalEvent.stopPropagation(); focus(p); }}>
                <Box sx={{ position: 'relative', cursor: 'pointer' }} aria-label={`Project ${n}: ${p.title}`}>
                  <Box sx={{ position: 'absolute', inset: -8, borderRadius: '50%', bgcolor: 'rgba(26,201,159,.25)', animation: 'pjPulse 2.4s ease-out infinite', '@keyframes pjPulse': { '0%': { transform: 'scale(.6)', opacity: 0.9 }, '100%': { transform: 'scale(1.8)', opacity: 0 } }, '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }} />
                  <Box sx={{ position: 'relative', width: on ? 44 : 36, height: on ? 44 : 36, borderRadius: '50%', display: 'grid', placeItems: 'center', background: on ? `linear-gradient(135deg, ${T.dark}, #0E4A3F)` : T.gradient, color: '#fff', border: '3px solid #fff', boxShadow: '0 8px 18px -6px rgba(6,46,40,.6)', fontFamily: T.head, fontWeight: 700, fontSize: 13, transition: 'all .25s' }}>{n}</Box>
                </Box>
              </Marker>
            );
          })}
          {sel && (
            <Popup longitude={sel.pos[0]} latitude={sel.pos[1]} anchor="bottom" offset={30} closeButton={false} onClose={() => setActive(null)} maxWidth="280px" className="pj-popup">
              <Box component={NextLink} href={`/projects/${sel.id}`} sx={{ display: 'block', textDecoration: 'none', p: 0.5 }}>
                <Typography sx={{ fontFamily: T.text, fontSize: 10, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: T.accentDark, mb: 0.5 }}>{sel.category}</Typography>
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 15, lineHeight: 1.3, color: T.ink, mb: 0.75 }}>{sel.title}</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 12.5, color: T.body, display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}><PlaceRoundedIcon sx={{ fontSize: 15, color: T.accent }} />{sel.location}</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 13, fontWeight: 600, color: T.accentDark, display: 'flex', alignItems: 'center', gap: 0.5 }}>View project <ArrowForwardRoundedIcon sx={{ fontSize: 15 }} /></Typography>
              </Box>
            </Popup>
          )}
        </Map>
        )}

        {/* glass project list (desktop) */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', position: 'absolute', left: 20, top: 20, bottom: 20, width: 330, borderRadius: '22px', bgcolor: 'rgba(255,255,255,.82)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,.7)', boxShadow: '0 30px 60px -40px rgba(6,46,40,.6)', overflow: 'hidden' }}>
          <Box sx={{ px: 2.5, pt: 2.25, pb: 1.5, borderBottom: `1px solid ${T.lineSolid}` }}>
            <Typography sx={{ fontFamily: T.text, fontSize: 10.5, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: T.accentDark }}>On the map</Typography>
            <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 17, color: T.ink }}>{projects.length} projects · select one to fly there</Typography>
          </Box>
          <Box sx={{ flex: 1, overflowY: 'auto', p: 1 }}>
            {projects.map((p, i) => {
              const on = p.id === active;
              return (
                <Box key={p.id} component="button" type="button" onClick={() => focus(pts[i])} disabled={!p.coordinates}
                  sx={{ width: '100%', textAlign: 'left', cursor: 'pointer', display: 'flex', gap: 1.5, alignItems: 'flex-start', p: 1.5, mb: 0.5, borderRadius: '14px', border: 0, bgcolor: on ? 'rgba(26,201,159,.12)' : 'transparent', boxShadow: on ? 'inset 0 0 0 1px rgba(26,201,159,.45)' : 'none', transition: 'all .2s', '&:hover': { bgcolor: on ? 'rgba(26,201,159,.12)' : 'rgba(26,201,159,.06)' }, '&:disabled': { cursor: 'default', opacity: 0.6 } }}>
                  <Box sx={{ width: 28, height: 28, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: on ? `linear-gradient(135deg, ${T.dark}, #0E4A3F)` : T.gradient, color: '#fff', fontFamily: T.head, fontWeight: 700, fontSize: 12 }}>{i + 1}</Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 14, lineHeight: 1.3, color: T.ink }}>{p.title}</Typography>
                    <Typography sx={{ fontFamily: T.text, fontSize: 12, color: T.muted, mt: 0.25 }}>{[p.location, p.standard].filter(Boolean).join(' · ')}</Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>

      {/* mobile: horizontal chips under the map */}
      <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1, overflowX: 'auto', p: 1.25, bgcolor: '#fff', borderRadius: '0 0 29px 29px', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
        {projects.map((p, i) => (
          <Box key={p.id} component="button" type="button" onClick={() => focus(pts[i])} sx={{ flexShrink: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, px: 1.5, py: 1, borderRadius: '999px', border: `1px solid ${p.id === active ? T.accent : T.lineSolid}`, bgcolor: p.id === active ? 'rgba(26,201,159,.1)' : '#fff', fontFamily: T.text, fontSize: 13, fontWeight: 600, color: T.ink }}>
            <Box component="span" sx={{ width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', fontSize: 11 }}>{i + 1}</Box>
            {p.location || p.title}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
