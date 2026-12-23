'use client';
// Solution finder route map: the statements as stations on a rail; the chosen
// one draws a route through "GreOn" to the recommended application and
// specialist service. SVG draws lines only (stretched, non-scaling strokes);
// every node is HTML positioned in % so text and circles never distort.
import React from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import AppsRoundedIcon from '@mui/icons-material/AppsRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import GavelRoundedIcon from '@mui/icons-material/GavelRounded';
import { T } from '../common';

const W = 1000;
const draw = keyframes`from{stroke-dashoffset:100}to{stroke-dashoffset:0}`;
const comet = keyframes`from{stroke-dashoffset:100}to{stroke-dashoffset:0}`;
const halo = keyframes`0%{transform:translate(-50%,-50%) scale(1);opacity:.55}100%{transform:translate(-50%,-50%) scale(2.4);opacity:0}`;

export function RouteMap({ count, idx, onPick, product, service, standards, reduce, height = 240 }) {
  const H = height;
  const railY = H * 0.34;
  const hubY = H * 0.6;
  const endY = H * 0.85;
  const pad = 60;
  const sx = (i) => (count > 1 ? pad + (i * (W - pad * 2)) / (count - 1) : W / 2);
  const ends = [product && { key: 'p', x: service ? 255 : 500, label: 'Application', name: product, Icon: AppsRoundedIcon }, service && { key: 's', x: product ? 745 : 500, label: 'Service', name: service, Icon: SupportAgentRoundedIcon }].filter(Boolean);
  if (!ends.length && standards) ends.push({ key: 'g', x: 500, label: 'Standards', name: standards, Icon: GavelRoundedIcon });
  const x0 = sx(idx);
  const toHub = `M${x0},${railY} C${x0},${railY + (hubY - railY) * 0.75} 500,${hubY - (hubY - railY) * 0.75} 500,${hubY}`;
  const toEnd = (x) => `M500,${hubY} C500,${hubY + (endY - hubY) * 0.8} ${x},${endY - (endY - hubY) * 0.8} ${x},${endY}`;
  const pct = (x, y) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });
  const dur = '.8s cubic-bezier(.22,1,.36,1)';
  const live = (delay) => ({ strokeDasharray: 100, animation: reduce ? 'none' : `${draw} ${dur} ${delay}s both` });
  const run = (delay) => ({ strokeDasharray: '7 93', animation: reduce ? 'none' : `${comet} 2.6s linear ${delay}s infinite` });

  return (
    <Box sx={{ position: 'absolute', inset: 0 }}>
      <Box component="svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <linearGradient id="route-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1AC99F" /><stop offset="1" stopColor="#2E8B8B" /></linearGradient>
        </defs>
        <line x1={pad} x2={W - pad} y1={railY} y2={railY} stroke="rgba(14,154,120,.22)" strokeWidth="2" strokeDasharray="2 6" vectorEffect="non-scaling-stroke" />
        <g key={idx}>
          <Box component="path" d={toHub} pathLength="100" fill="none" stroke="url(#route-g)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" sx={live(0)} />
          {ends.map((e) => <Box component="path" key={e.key} d={toEnd(e.x)} pathLength="100" fill="none" stroke="url(#route-g)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" sx={live(0.45)} />)}
          {!reduce && (
            <>
              <Box component="path" d={toHub} pathLength="100" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" sx={run(1.1)} />
              {ends.map((e) => <Box component="path" key={`c${e.key}`} d={toEnd(e.x)} pathLength="100" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" sx={run(1.4)} />)}
            </>
          )}
        </g>
      </Box>

      {/* stations */}
      {Array.from({ length: count }, (_, i) => {
        const on = i === idx;
        return (
          <React.Fragment key={i}>
            <Typography aria-hidden sx={{ position: 'absolute', ...pct(sx(i), railY - 22), transform: 'translate(-50%,-50%)', fontFamily: T.head, fontSize: 11, fontWeight: 700, letterSpacing: '.04em', color: on ? T.accentDark : 'rgba(74,104,96,.6)', transition: 'color .3s', pointerEvents: 'none' }}>
              {String(i + 1).padStart(2, '0')}
            </Typography>
            <Box component="button" type="button" tabIndex={-1} aria-hidden onClick={() => onPick?.(i)}
              sx={{
                all: 'unset', cursor: 'pointer', position: 'absolute', ...pct(sx(i), railY), transform: 'translate(-50%,-50%)', width: 26, height: 26, display: 'grid', placeItems: 'center',
                '&:hover .st': { borderColor: T.accent },
              }}>
              <Box className="st" sx={{ width: on ? 16 : 10, height: on ? 16 : 10, borderRadius: '50%', background: on ? T.gradient : '#fff', border: on ? '0' : '2px solid rgba(14,154,120,.35)', boxShadow: on ? '0 0 0 5px rgba(26,201,159,.18), 0 6px 14px -6px rgba(14,154,120,.8)' : 'none', transition: 'all .35s cubic-bezier(.22,1,.36,1)' }} />
              {on && !reduce && <Box sx={{ position: 'absolute', left: '50%', top: '50%', width: 16, height: 16, borderRadius: '50%', border: '1.5px solid rgba(26,201,159,.6)', animation: `${halo} 2.2s ease-out infinite` }} />}
            </Box>
          </React.Fragment>
        );
      })}

      {/* GreOn hub */}
      <Box sx={{ position: 'absolute', ...pct(500, hubY), transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 0.75, px: 1.4, py: 0.55, borderRadius: '999px', bgcolor: '#0B3B33', color: '#fff', boxShadow: '0 10px 22px -12px rgba(6,46,40,.9)', fontFamily: T.head, fontWeight: 700, fontSize: 12, letterSpacing: '.04em', whiteSpace: 'nowrap' }}>
        <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#3EE0B5', boxShadow: '0 0 0 3px rgba(62,224,181,.25)' }} />
        GreOn
      </Box>

      {/* destinations */}
      {ends.map((e) => (
        <Box key={e.key} sx={{ position: 'absolute', ...pct(e.x, endY), transform: 'translate(-50%,-50%)', maxWidth: ends.length > 1 ? '46%' : '80%', display: 'flex', alignItems: 'center', gap: 0.9, pl: 0.6, pr: 1.4, py: 0.6, borderRadius: '999px', bgcolor: '#fff', border: `1px solid ${T.line}`, boxShadow: '0 10px 24px -16px rgba(14,90,74,.55)' }}>
          <Box sx={{ width: 26, height: 26, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff' }}><e.Icon sx={{ fontSize: 15 }} /></Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontFamily: T.text, fontSize: 9.5, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: T.muted, lineHeight: 1.2 }}>{e.label}</Typography>
            <Typography sx={{ fontFamily: T.head, fontSize: 12.5, fontWeight: 700, color: T.ink, lineHeight: 1.25, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.name}</Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
