'use client';
// Why GreOn Xpert hub: the reasons as nodes on a hexagon, each joined to one
// core ("working as one"). The active reason lights its spoke, a soft pulse
// runs into the core, and the core shows that reason. Replaces the 3D cube.
import React from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { T } from '../common';
import { tint, useContent } from '../../../site/runtime';
import pageCopy from '../../../content/home';

const VB = 400;
const C = VB / 2;
const R = 150;
const CORE = 74;

const pt = (deg, r = R) => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
};
const draw = keyframes`from{stroke-dashoffset:100}to{stroke-dashoffset:0}`;
const pulse = keyframes`from{stroke-dashoffset:100}to{stroke-dashoffset:-20}`;
const spin = keyframes`to{transform:rotate(360deg)}`;

export function ReasonHub({ items, active, icons, colors, onPick }) {
  const tx = useContent(pageCopy, 'ui.reasonHub');
  const reduce = useReducedMotion();
  const n = items.length;
  if (!n) return null;
  const ang = (i) => -90 + (360 / n) * i;
  const nodes = items.map((_, i) => pt(ang(i)));
  const c = colors[active % colors.length];
  const Icon = icons[active % icons.length];
  const ring = nodes.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ') + ' Z';
  const spoke = (i) => {
    const [x, y] = nodes[i];
    const [ex, ey] = pt(ang(i), CORE + 6);
    return `M${x.toFixed(1)},${y.toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)}`;
  };

  return (
    <Box sx={{ position: 'relative', width: '100%', maxWidth: 440, mx: 'auto', aspectRatio: '1 / 1' }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: '18%', borderRadius: '50%', background: `radial-gradient(circle, ${tint(c, '33')}, transparent 68%)`, filter: 'blur(12px)', transition: 'background .6s' }} />

      <Box component="svg" viewBox={`0 0 ${VB} ${VB}`} aria-hidden sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        {/* the connected frame */}
        <path d={ring} fill="rgb(var(--gx-onDark-rgb) / .35)" stroke="rgb(var(--gx-accentDark-rgb) / .22)" strokeWidth="1.5" strokeLinejoin="round" />
        <Box component="g" sx={{ transformOrigin: '200px 200px', animation: reduce ? 'none' : `${spin} 80s linear infinite` }}>
          <circle cx={C} cy={C} r={CORE + 22} fill="none" stroke="rgb(var(--gx-accentDark-rgb) / .28)" strokeWidth="1" strokeDasharray="2 6" />
        </Box>
        {/* spokes */}
        {items.map((p, i) => (
          <path key={p.title} d={spoke(i)} fill="none" stroke="rgb(var(--gx-accentDark-rgb) / .18)" strokeWidth="1.5" />
        ))}
        <g key={active}>
          <Box component="path" d={spoke(active)} pathLength="100" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round"
            sx={{ strokeDasharray: 100, animation: reduce ? 'none' : `${draw} .7s cubic-bezier(.22,1,.36,1) both` }} />
          {!reduce && (
            <Box component="path" d={spoke(active)} pathLength="100" fill="none" stroke="var(--gx-card)" strokeWidth="3" strokeLinecap="round"
              sx={{ strokeDasharray: '14 106', animation: `${pulse} 1.8s ease-in .7s infinite` }} />
          )}
        </g>
      </Box>

      {/* nodes */}
      {items.map((p, i) => {
        const on = i === active;
        const col = colors[i % colors.length];
        const NIcon = icons[i % icons.length];
        const [x, y] = nodes[i];
        return (
          <Box key={p.title} component="button" type="button" tabIndex={-1} aria-hidden onClick={() => onPick(i)} onMouseEnter={() => onPick(i)}
            sx={{
              all: 'unset', boxSizing: 'border-box', cursor: 'pointer', position: 'absolute', left: `${(x / VB) * 100}%`, top: `${(y / VB) * 100}%`,
              width: { xs: 44, sm: 52 }, height: { xs: 44, sm: 52 }, transform: `translate(-50%,-50%) scale(${on ? 1.1 : 1})`, borderRadius: '16px',
              display: 'grid', placeItems: 'center', bgcolor: on ? col : 'var(--gx-card)', color: on ? 'var(--gx-onDark)' : T.accentDark,
              border: `1px solid ${on ? col : T.line}`, boxShadow: on ? `0 0 0 6px ${tint(col, '22')}, 0 14px 26px -12px ${col}` : '0 8px 20px -14px rgb(var(--gx-shade-rgb) / .55)',
              transition: 'all .45s cubic-bezier(.22,1,.36,1)',
            }}>
            <NIcon sx={{ fontSize: { xs: 20, sm: 23 } }} />
            <Box sx={{ position: 'absolute', top: -7, right: -7, minWidth: 20, height: 20, px: 0.4, borderRadius: '10px', display: 'grid', placeItems: 'center', bgcolor: on ? T.ink : 'var(--gx-card)', color: on ? 'var(--gx-onDark)' : T.muted, border: `1px solid ${on ? T.ink : T.line}`, fontFamily: T.head, fontSize: 10, fontWeight: 700, transition: 'all .35s' }}>
              {String(i + 1).padStart(2, '0')}
            </Box>
          </Box>
        );
      })}

      {/* core */}
      <Box sx={{ position: 'absolute', left: '50%', top: '50%', width: `${((CORE * 2) / VB) * 100}%`, aspectRatio: '1 / 1', transform: 'translate(-50%,-50%)', borderRadius: '50%', bgcolor: 'var(--gx-card)', border: `1px solid ${T.line}`, boxShadow: `0 0 0 8px rgb(var(--gx-card-rgb) / .5), 0 22px 44px -22px rgb(var(--gx-shade-rgb) / .6)`, overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', inset: '13%', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} initial={reduce ? false : { opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
            <Box sx={{ width: { xs: 30, sm: 36 }, height: { xs: 30, sm: 36 }, mx: 'auto', borderRadius: '11px', display: 'grid', placeItems: 'center', bgcolor: `${tint(c, '1F')}`, color: c }}><Icon sx={{ fontSize: { xs: 18, sm: 21 } }} /></Box>
            <Typography sx={{ fontFamily: T.text, fontSize: { xs: 9, sm: 10 }, fontWeight: 700, letterSpacing: '.16em', color: T.muted, mt: 0.75 }}>{tx.greonXpert}</Typography>
            <Typography sx={{ fontFamily: T.head, fontSize: { xs: 11, sm: 12.5 }, fontWeight: 700, lineHeight: 1.3, color: T.ink, mt: 0.25, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{items[active].title}</Typography>
          </motion.div>
        </AnimatePresence>
        </Box>
      </Box>
    </Box>
  );
}
