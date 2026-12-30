'use client';
// Calm, diagram-style motion visuals (CSS 3D + SVG, crisp text, no toy shapes):
//  - PlatformStack: isometric architecture — operational data → GreOn governed
//    foundation → the three applications, with data rising between layers.
//  - GovernanceFlow: scattered sources flow into a governance gate and out as
//    governed outputs.
import React from 'react';
import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { useReducedMotion } from 'framer-motion';
import { T } from '../common';
import { tint, useContent } from '../../../site/runtime';
import { followTheme } from '../../../site/tokens';
import pageCopy from '../../../content/home';

const floatY = keyframes`0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}`;
const rise = keyframes`0%{top:-12%;opacity:0}15%{opacity:1}85%{opacity:1}100%{top:100%;opacity:0}`;
const sweep = keyframes`0%{transform:translateX(-120%)}100%{transform:translateX(260%)}`;
const flow = keyframes`to{stroke-dashoffset:-40}`;
const light = keyframes`0%,12%{background-color:rgb(var(--gx-accent-rgb) / .14);color:var(--gx-accentDark);transform:scale(1)}20%,45%{background-color:var(--gx-accent);color:var(--gx-card);transform:scale(1.08)}60%,100%{background-color:rgb(var(--gx-accent-rgb) / .14);color:var(--gx-accentDark);transform:scale(1)}`;

const W = 330;
const H = 210;
const GAP = 96;
const ISO = 'rotateX(58deg) rotateZ(-40deg)';
const SRC = ['var(--gx-amber)', 'var(--gx-blue)', 'var(--gx-violet)', 'var(--gx-pink)', 'var(--gx-slate)'];

/** A thin standing beam between two layers with a data pulse travelling up. */
function Beam({ x, y, z, color, delay, reduce }) {
  return (
    <Box aria-hidden sx={{
      position: 'absolute', left: x - 1.5, top: y, width: 3, height: GAP, transformOrigin: 'top center', transform: `translateZ(${z}px) rotateX(90deg)`,
      background: `linear-gradient(180deg, ${tint(color, '10')}, ${tint(color, '66')})`, borderRadius: 2, overflow: 'hidden',
    }}>
      {!reduce && <Box sx={{ position: 'absolute', left: 0, width: '100%', height: '22%', borderRadius: 2, background: `linear-gradient(180deg, transparent, ${color})`, animation: `${rise} 2.4s ease-in ${delay}s infinite` }} />}
    </Box>
  );
}

function PlateLabel({ title, sub, color = T.ink }) {
  return (
    <Box sx={{ position: 'absolute', left: 20, right: 20, bottom: 14 }}>
      <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 14.5, color, lineHeight: 1.2 }}>{title}</Typography>
      {sub && <Typography sx={{ fontFamily: T.text, fontSize: 11.5, color: T.muted, mt: 0.25 }}>{sub}</Typography>}
    </Box>
  );
}

export function PlatformStack({ apps = [], hrefOf = () => '#', nameOf = (a) => a.key }) {
  const tx = useContent(pageCopy, 'ui.platformStack');
  const reduce = useReducedMotion();
  const list = apps.slice(0, 3);
  const tileW = (W - 2 * 12) / Math.max(list.length, 1);
  const tileX = (i) => i * (tileW + 12);
  return (
    <Box sx={{ position: 'relative', height: { xs: 330, sm: 380, md: 420 } }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: '12% 6%', borderRadius: '50%', background: 'radial-gradient(circle, rgb(var(--gx-accent-rgb) / .16), transparent 65%)', filter: 'blur(18px)' }} />
      <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', perspective: '1800px', pt: { xs: 10, md: 18 } }}>
        <Box sx={{ animation: reduce ? 'none' : `${floatY} 7s ease-in-out infinite` }}>
          <Box role="img" aria-label={tx.diagramOperationalDataFeedsAria}
            sx={{ position: 'relative', width: W, height: H, transformStyle: 'preserve-3d', transform: { xs: `scale(.68) ${ISO}`, sm: `scale(.82) ${ISO}`, md: `scale(.9) ${ISO}`, lg: ISO } }}>
            {/* floor shadow */}
            <Box aria-hidden sx={{ position: 'absolute', inset: -26, borderRadius: '36px', background: 'radial-gradient(closest-side, rgb(var(--gx-dark-rgb) / .16), transparent)', transform: 'translateZ(-24px)' }} />

            {/* L0 — operational data */}
            <Box sx={{ position: 'absolute', inset: 0, borderRadius: '24px', bgcolor: 'rgb(var(--gx-card-rgb) / .78)', border: `1.5px dashed ${T.lineSolid}`, boxShadow: '0 30px 50px -30px rgb(var(--gx-dark-rgb) / .4)' }}>
              <Box sx={{ position: 'absolute', top: 22, left: 20, display: 'flex', gap: 1 }}>
                {SRC.map((c) => <Box key={c} sx={{ width: 30, height: 30, borderRadius: '9px', bgcolor: `${tint(c, '2A')}`, border: `1.5px solid ${c}`, display: 'grid', placeItems: 'center' }}><Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: c }} /></Box>)}
              </Box>
              <PlateLabel title={tx.operationalData} sub={tx.billsErpSuppliersField} />
            </Box>

            {[60, 165, 270].map((x, i) => <Beam key={`b0${x}`} x={x} y={95} z={0} color={SRC[i + 1]} delay={i * 0.5} reduce={reduce} />)}

            {/* L1 — governed foundation */}
            <Box sx={{ position: 'absolute', inset: 0, borderRadius: '24px', overflow: 'hidden', transform: `translateZ(${GAP}px)`, background: 'linear-gradient(135deg, var(--gx-tintE), var(--gx-tintF))', border: '1.5px solid rgb(var(--gx-accent-rgb) / .55)', boxShadow: '0 0 0 6px rgb(var(--gx-accent-rgb) / .12), 0 34px 54px -30px rgb(var(--gx-dark-rgb) / .45)' }}>
              <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.5, backgroundImage: 'linear-gradient(rgb(var(--gx-accentDark-rgb) / .18) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--gx-accentDark-rgb) / .18) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
              {!reduce && <Box aria-hidden sx={{ position: 'absolute', top: 0, bottom: 0, width: '40%', background: 'linear-gradient(90deg, transparent, rgb(var(--gx-card-rgb) / .7), transparent)', animation: `${sweep} 3.6s ease-in-out infinite` }} />}
              <Box sx={{ position: 'absolute', top: 20, left: 20, display: 'flex', gap: 0.75 }}>
                {[tx.capture, tx.validate, tx.evidence, tx.approve].map((s) => (
                  <Box key={s} sx={{ px: 1, py: 0.4, borderRadius: '7px', bgcolor: 'var(--gx-card)', border: '1px solid rgb(var(--gx-accent-rgb) / .4)', fontFamily: T.text, fontSize: 10.5, fontWeight: 700, color: T.accentDark }}>{s}</Box>
                ))}
              </Box>
              <PlateLabel title={tx.greonGovernedFoundation} sub={tx.oneSourceOfTruth} color="var(--gx-tealDeep)" />
            </Box>

            {list.map((a, i) => <Beam key={`b1${i}`} x={tileX(i) + tileW / 2} y={95} z={GAP} color={followTheme(a.primaryColor) || T.accent} delay={0.3 + i * 0.5} reduce={reduce} />)}

            {/* L2 — applications */}
            {list.map((a, i) => {
              const c = followTheme(a.primaryColor) || T.accent;
              return (
                <Box key={a._id || a.key} component={NextLink} href={hrefOf(a)} aria-label={nameOf(a)}
                  sx={{
                    position: 'absolute', top: 0, left: tileX(i), width: tileW, height: H, borderRadius: '20px', textDecoration: 'none',
                    transform: `translateZ(${GAP * 2}px)`, transition: 'transform .5s cubic-bezier(.22,1,.36,1), box-shadow .4s',
                    background: `linear-gradient(160deg, var(--gx-card) 25%, color-mix(in srgb, ${c} 24%, var(--gx-card)))`, border: `1.5px solid ${c}`, boxShadow: '0 30px 46px -28px rgb(var(--gx-dark-rgb) / .5)',
                    '&:hover': { transform: `translateZ(${GAP * 2 + 18}px)`, boxShadow: `0 0 0 5px ${tint(c, '26')}, 0 40px 56px -26px rgb(var(--gx-dark-rgb) / .55)` },
                    '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 3 },
                  }}>
                  <Typography sx={{ position: 'absolute', top: 14, left: 14, fontFamily: T.head, fontWeight: 800, fontSize: 22, color: 'transparent', WebkitTextStroke: `1.2px ${c}` }}>{String(i + 1).padStart(2, '0')}</Typography>
                  <Box sx={{ position: 'absolute', top: 18, right: 14, width: 10, height: 10, borderRadius: '50%', bgcolor: c, boxShadow: `0 0 0 4px ${tint(c, '33')}` }} />
                  <Typography sx={{ position: 'absolute', left: 14, right: 10, bottom: 14, fontFamily: T.head, fontWeight: 700, fontSize: 13.5, lineHeight: 1.2, color: T.ink }}>{nameOf(a)}</Typography>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

/* ── Problem: governance flow ─────────────────────────────────────────── */
const VB_W = 400;
const VB_H = 420;
const GATE_L = 124;
const GATE_R = 276;

export function GovernanceFlow({ sources = [], outputs = [], label: given }) {
  const tx = useContent(pageCopy, 'ui.governanceFlow');
  const label = given || tx.greonGovernsTheData;
  const reduce = useReducedMotion();
  const ns = Math.max(sources.length, 1);
  const no = Math.max(outputs.length, 1);
  const inY = (i) => 60 + (i * (VB_H - 120)) / Math.max(ns - 1, 1);
  const gateIn = (i) => 160 + (i * 100) / Math.max(ns - 1, 1);
  const outY = (j) => 90 + (j * (VB_H - 180)) / Math.max(no - 1, 1);
  const gateOut = (j) => 170 + (j * 80) / Math.max(no - 1, 1);
  const ins = sources.map((_, i) => `M0,${inY(i)} C70,${inY(i)} 60,${gateIn(i)} ${GATE_L},${gateIn(i)}`);
  const outs = outputs.map((_, j) => `M${GATE_R},${gateOut(j)} C340,${gateOut(j)} 330,${outY(j)} ${VB_W},${outY(j)}`);
  const steps = [tx.capture, tx.validate, tx.evidence, tx.approve];

  return (
    <Box sx={{ position: 'relative', height: { xs: 340, sm: 380, md: 420 } }}>
      <Box component="svg" viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="none" aria-hidden sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        {ins.map((d, i) => (
          <g key={`i${i}`}>
            <path d={d} fill="none" stroke={SRC[i % SRC.length]} strokeOpacity="0.28" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <Box component="path" d={d} fill="none" stroke={SRC[i % SRC.length]} strokeWidth="2" strokeDasharray="6 14" vectorEffect="non-scaling-stroke"
              sx={{ animation: reduce ? 'none' : `${flow} ${1.6 + i * 0.15}s linear infinite` }} />
            {!reduce && <circle r="4" fill={SRC[i % SRC.length]}><animateMotion dur={`${2.6 + i * 0.2}s`} begin={`${i * 0.45}s`} repeatCount="indefinite" path={d} /></circle>}
          </g>
        ))}
        {outs.map((d, j) => (
          <g key={`o${j}`}>
            <path d={d} fill="none" stroke="var(--gx-accent)" strokeOpacity="0.35" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            {!reduce && <circle r="4.5" fill="var(--gx-accent)"><animateMotion dur="2.4s" begin={`${1.2 + j * 0.4}s`} repeatCount="indefinite" path={d} /></circle>}
          </g>
        ))}
      </Box>

      {/* governance gate */}
      <Box sx={{ position: 'absolute', top: '50%', left: `${(GATE_L / VB_W) * 100}%`, right: `${100 - (GATE_R / VB_W) * 100}%`, transform: 'translateY(-50%)', borderRadius: '20px', bgcolor: 'var(--gx-card)', border: '1.5px solid rgb(var(--gx-accent-rgb) / .45)', boxShadow: '0 0 0 6px rgb(var(--gx-accent-rgb) / .10), 0 24px 44px -24px rgb(var(--gx-dark-rgb) / .45)', p: { xs: 1.25, md: 1.75 } }}>
        <Typography sx={{ fontFamily: T.text, fontSize: { xs: 9.5, md: 10.5 }, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: T.accentDark, mb: 1, textAlign: 'center' }}>{tx.governanceGate}</Typography>
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 0.75 }}>
          {steps.map((s, k) => (
            <Box component="li" key={s} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 22, height: 22, borderRadius: '7px', flexShrink: 0, display: 'grid', placeItems: 'center', fontFamily: T.head, fontWeight: 700, fontSize: 11, bgcolor: 'rgb(var(--gx-accent-rgb) / .14)', color: T.accentDark, animation: reduce ? 'none' : `${light} 4.8s ease-in-out ${k * 1.2}s infinite` }}>{k + 1}</Box>
              <Typography sx={{ fontFamily: T.text, fontSize: { xs: 12, md: 13.5 }, fontWeight: 600, color: T.ink }}>{s}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ position: 'absolute', left: '50%', bottom: 4, transform: 'translateX(-50%)', px: 2, py: 0.75, borderRadius: '999px', background: T.gradient, color: 'var(--gx-onDark)', fontFamily: T.text, fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', boxShadow: '0 10px 24px -10px rgb(var(--gx-accent-rgb) / 0.7)' }}>
        {label}
      </Box>
    </Box>
  );
}
