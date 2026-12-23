'use client';
// Advisory engagement cycle: four phase arcs on a ring (Assess → Plan →
// Deliver → Enable → back to Assess), a soft dot travelling the ring, and the
// active phase's summary + deliverables in the centre. Driven by the step bar.
import React from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { T } from '../common';

const COLORS = ['#60A5FA', '#A78BFA', '#1AC99F', '#0E9A78'];
// short, factual phase summaries (fallback text for any renamed / new step)
const PHASES = {
  assess: { line: 'Baseline, data gaps and what matters most.', chips: ['Baseline', 'Data gaps', 'Materiality'] },
  plan: { line: 'Targets, roadmap and the right methodology.', chips: ['Targets', 'Roadmap', 'Methodology'] },
  deliver: { line: 'Implementation with documentation and evidence.', chips: ['Implementation', 'Documentation', 'Evidence'] },
  enable: { line: 'Your team runs it — and the next cycle builds on it.', chips: ['Training', 'Handover', 'Continuous review'] },
};
const phaseOf = (name) => PHASES[String(name || '').trim().toLowerCase()] || { line: '', chips: [] };

const VB = 400;
const C = VB / 2;
const R = 150;
const GAP = 7; // degrees between arcs

const pt = (deg, r = R) => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
};
const arc = (a0, a1, r = R) => {
  const [x0, y0] = pt(a0, r);
  const [x1, y1] = pt(a1, r);
  return `M${x0.toFixed(2)},${y0.toFixed(2)} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)},${y1.toFixed(2)}`;
};

const slowSpin = keyframes`to{transform:rotate(360deg)}`;
const drawIn = keyframes`from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}`;

export function EngagementCycle({ steps = [], active = 0, onPick = () => {}, onLeave = () => {} }) {
  const reduce = useReducedMotion();
  const n = steps.length;
  if (!n) return null;
  const span = 360 / n;
  const start = (i) => -90 + i * span + GAP / 2;
  const end = (i) => -90 + (i + 1) * span - GAP / 2;
  const mid = (i) => -90 + (i + 0.5) * span;
  const arcLen = (2 * Math.PI * R * (span - GAP)) / 360;
  const cur = steps[active] || steps[0];
  const ph = phaseOf(cur);
  const c = COLORS[active % COLORS.length];

  return (
    <Box onMouseLeave={onLeave} sx={{ position: 'relative', width: '100%', maxWidth: 460, mx: 'auto', aspectRatio: '1 / 1' }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: '14%', borderRadius: '50%', background: `radial-gradient(circle, ${c}2E, transparent 68%)`, filter: 'blur(10px)', transition: 'background .6s' }} />

      <Box component="svg" viewBox={`0 0 ${VB} ${VB}`} aria-hidden sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        {/* faint guide rings */}
        <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(26,201,159,.12)" strokeWidth="14" />
        <Box component="g" sx={{ transformOrigin: '200px 200px', animation: reduce ? 'none' : `${slowSpin} 60s linear infinite` }}>
          <circle cx={C} cy={C} r={R - 34} fill="none" stroke="rgba(26,201,159,.28)" strokeWidth="1" strokeDasharray="2 7" />
        </Box>
        <circle cx={C} cy={C} r={R + 26} fill="none" stroke="rgba(26,201,159,.14)" strokeWidth="1" />

        {/* phase arcs */}
        {steps.map((s, i) => {
          const on = i === active;
          const col = COLORS[i % COLORS.length];
          return (
            <g key={s}>
              <path d={arc(start(i), end(i))} fill="none" stroke={col} strokeOpacity={on ? 0.18 : 0.28} strokeWidth="12" strokeLinecap="round" />
              {on && (
                <Box component="path" key={`on-${active}`} d={arc(start(i), end(i))} fill="none" stroke={col} strokeWidth="12" strokeLinecap="round"
                  strokeDasharray={arcLen} style={{ '--len': arcLen }}
                  sx={{ animation: reduce ? 'none' : `${drawIn} .9s cubic-bezier(.22,1,.36,1) both`, filter: `drop-shadow(0 4px 10px ${col}88)` }} />
              )}
              {/* direction chevron in the gap after each arc */}
              {(() => {
                const [x, y] = pt(end(i) + GAP / 2);
                const rot = end(i) + GAP / 2 + 90;
                return <path d="M-4,-5 L3,0 L-4,5" transform={`translate(${x},${y}) rotate(${rot})`} fill="none" stroke="rgba(14,154,120,.55)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />;
              })()}
            </g>
          );
        })}

        {/* a soft dot travelling the cycle */}
        {!reduce && (
          <circle r="5" fill="#fff" stroke={c} strokeWidth="2.5">
            <animateMotion dur="9s" repeatCount="indefinite" path={`M${C},${C - R} A${R},${R} 0 1 1 ${C - 0.01},${C - R}`} />
          </circle>
        )}
      </Box>

      {/* phase nodes + labels (buttons) */}
      {steps.map((s, i) => {
        const on = i === active;
        const col = COLORS[i % COLORS.length];
        const [x, y] = pt(mid(i));
        const [lx, ly] = pt(mid(i), R + 58);
        return (
          <React.Fragment key={s}>
            <Box component="button" type="button" onClick={() => onPick(i)} onMouseEnter={() => onPick(i)} onFocus={() => onPick(i)} aria-pressed={on} aria-label={`Phase ${i + 1}: ${s}`}
              sx={{
                all: 'unset', boxSizing: 'border-box', cursor: 'pointer', position: 'absolute', left: `${(x / VB) * 100}%`, top: `${(y / VB) * 100}%`,
                width: { xs: 36, sm: 42 }, height: { xs: 36, sm: 42 }, transform: `translate(-50%, -50%) scale(${on ? 1.12 : 1})`, borderRadius: '50%', display: 'grid', placeItems: 'center',
                bgcolor: on ? col : '#fff', color: on ? '#fff' : col, border: `2px solid ${col}`, fontFamily: T.head, fontWeight: 700, fontSize: 14,
                boxShadow: on ? `0 0 0 7px ${col}26, 0 12px 24px -10px ${col}` : '0 6px 16px -10px rgba(6,46,40,.4)',
                transition: 'all .45s cubic-bezier(.22,1,.36,1)', '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 3 },
              }}>
              {i + 1}
            </Box>
            <Typography aria-hidden sx={{
              position: 'absolute', left: `${(lx / VB) * 100}%`, top: `${(ly / VB) * 100}%`, transform: 'translate(-50%, -50%)',
              fontFamily: T.head, fontWeight: 700, fontSize: { xs: 12.5, sm: 14 }, color: on ? T.ink : T.muted, whiteSpace: 'nowrap', transition: 'color .4s', pointerEvents: 'none',
            }}>
              {s}
            </Typography>
          </React.Fragment>
        );
      })}

      {/* centre: active phase */}
      <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '52%', textAlign: 'center' }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={cur} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <Typography sx={{ fontFamily: T.text, fontSize: { xs: 10, sm: 11 }, fontWeight: 700, letterSpacing: '.16em', color: c }}>PHASE {String(active + 1).padStart(2, '0')}</Typography>
            <Typography sx={{ fontFamily: T.head, fontWeight: 800, fontSize: { xs: 24, sm: 30 }, lineHeight: 1.1, color: T.ink, mt: 0.5 }}>{cur}</Typography>
            {ph.line && <Typography sx={{ fontFamily: T.text, fontSize: { xs: 12, sm: 13.5 }, lineHeight: 1.5, color: T.body, mt: 0.75, display: { xs: 'none', sm: 'block' } }}>{ph.line}</Typography>}
            {ph.chips.length > 0 && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 0.5, mt: 1.25 }}>
                {ph.chips.map((ch) => (
                  <Box key={ch} sx={{ px: 0.9, py: 0.3, borderRadius: '7px', bgcolor: `${c}1A`, color: T.ink, border: `1px solid ${c}40`, fontFamily: T.text, fontSize: { xs: 10.5, sm: 11.5 }, fontWeight: 600 }}>{ch}</Box>
                ))}
              </Box>
            )}
          </motion.div>
        </AnimatePresence>
      </Box>
    </Box>
  );
}
