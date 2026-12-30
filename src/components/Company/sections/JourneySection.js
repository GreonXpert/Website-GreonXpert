'use client';
// Company · 6. Journey — an interactive pipeline in the site's light mint tone.
// Desktop/tablet: milestones sit as stations on one flowing pipe; the pipe
// fills up to the selected station, particles travel along it, and a detail
// card below tells the chapter. Click / hover a station, use ← → keys or the
// buttons; it auto-advances (pauses on hover). Mobile: a vertical pipeline
// (max `maxVisible`, the rest behind "Show all").
// Published milestones come from Admin → Journey; while none is published the
// brief's milestone list is shown.
import React, { useCallback, useMemo, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { T, Section, SectionHeader, Reveal } from '../../Home/common';
import { fill as fillText, getContent, useContent } from '../../../site/runtime';
import pageCopy from '../../../content/company';

const DURATION = 6; // seconds per station while auto-playing
const VB_W = 1000;
const VB_H = 300;

const fill = keyframes`from{transform:scaleX(0)}to{transform:scaleX(1)}`;
const ping = keyframes`0%{transform:translate(-50%,-50%) scale(1);opacity:.55}100%{transform:translate(-50%,-50%) scale(2.1);opacity:0}`;

const fromApi = (m) => ({ when: m.year || '', title: m.title || '', text: m.summary || m.subtitle || m.bio || '' });

function iconFor(m) {
  const tx = getContent(pageCopy, 'ui.iconFor');
  const s = `${m.when} ${m.title}`.toLowerCase();
  if (/recogn|dpiit|startup mission|award/.test(s)) return tx.workspacePremiumIcon;
  if (/launch|live|release/.test(s)) return tx.rocketLaunchIcon;
  if (/incorporat|founded|company/.test(s)) return tx.businessIcon;
  if (/development|product|build/.test(s)) return tx.codeIcon;
  if (/research|consult/.test(s)) return tx.scienceIcon;
  return tx.flagIcon;
}

/* stations on a gentle wave, evenly spaced */
function layout(n) {
  const x0 = 70; const x1 = 900;
  const pts = Array.from({ length: n }, (_, i) => ({
    x: n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (n - 1),
    y: i % 2 === 0 ? 110 : 190,
  }));
  const seg = (a, b) => { const dx = (b.x - a.x) / 2; return `M${a.x},${a.y} C${a.x + dx},${a.y} ${b.x - dx},${b.y} ${b.x},${b.y}`; };
  const segments = pts.slice(1).map((p, i) => seg(pts[i], p));
  const last = pts[pts.length - 1];
  const lead = `M0,150 C${pts[0].x / 2},150 ${pts[0].x / 2},${pts[0].y} ${pts[0].x},${pts[0].y}`;
  const tail = `M${last.x},${last.y} C${last.x + 40},${last.y} ${VB_W - 50},150 ${VB_W},150`;
  const full = [lead, ...segments.map((s) => s.replace(/^M[^C]+/, '')), tail.replace(/^M[^C]+/, '')].join(' ');
  return { pts, segments, lead, tail, full };
}

/* ── desktop pipeline ────────────────────────────────────────────────────── */
function Pipeline({ items }) {
  const tx = useContent(pageCopy, 'ui.pipeline');
  const reduce = useReducedMotion();
  const n = items.length;
  const { pts, segments, lead, tail, full } = useMemo(() => layout(n), [n]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(!reduce);
  const [hover, setHover] = useState(false);
  const go = useCallback((d) => setActive((a) => (a + d + n) % n), [n]);
  const running = playing && !hover && !reduce;
  const m = items[active];
  const Icon = iconFor(m);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };

  return (
    <Box onKeyDown={onKey} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      sx={{ display: { xs: 'none', md: 'block' }, position: 'relative' }}>
      {/* the pipe */}
      <Box sx={{ position: 'relative', width: '100%', aspectRatio: `${VB_W} / ${VB_H}` }}>
        <Box component="svg" viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
          <defs>
            <linearGradient id="gx-pipe" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="var(--gx-accent)" /><stop offset="1" stopColor="var(--gx-teal)" />
            </linearGradient>
            <filter id="gx-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
          </defs>
          {/* track */}
          <path d={full} fill="none" stroke="rgb(var(--gx-accent-rgb) / .14)" strokeWidth="16" strokeLinecap="round" />
          <path d={full} fill="none" stroke="var(--gx-card)" strokeWidth="6" strokeLinecap="round" />
          <path d={tail} fill="none" stroke="rgb(var(--gx-accent-rgb) / .45)" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
          {/* filled progress: lead + every segment up to the active station */}
          <motion.path d={lead} fill="none" stroke="url(#gx-pipe)" strokeWidth="6" strokeLinecap="round" initial={false} animate={{ pathLength: 1 }} />
          {segments.map((d, i) => (
            <React.Fragment key={d}>
              <motion.path d={d} fill="none" stroke="var(--gx-accent)" strokeWidth="10" strokeLinecap="round" filter="url(#gx-glow)" opacity={0.35}
                initial={false} animate={{ pathLength: i < active ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : Math.max(0, (i - (active - 1))) * 0.05 }} />
              <motion.path d={d} fill="none" stroke="url(#gx-pipe)" strokeWidth="6" strokeLinecap="round"
                initial={false} animate={{ pathLength: i < active ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }} />
            </React.Fragment>
          ))}
          {/* particles flowing through the pipe */}
          {!reduce && [0, 1, 2, 3].map((k) => (
            <circle key={k} r="3.6" fill="var(--gx-accentDark)" opacity="0.85">
              <animateMotion dur="9s" begin={`${k * 2.25}s`} repeatCount="indefinite" path={full} />
            </circle>
          ))}
        </Box>

        {/* stations */}
        {pts.map((p, i) => {
          const on = i === active; const done = i < active; const up = p.y < 150;
          const SIcon = iconFor(items[i]);
          return (
            <Box key={`${items[i].when}-${items[i].title}`} sx={{ position: 'absolute', left: `${(p.x / VB_W) * 100}%`, top: `${(p.y / VB_H) * 100}%`, zIndex: on ? 3 : 2 }}>
              {on && !reduce && <Box aria-hidden sx={{ position: 'absolute', left: 0, top: 0, width: 64, height: 64, borderRadius: '50%', border: '2px solid var(--gx-accent)', animation: `${ping} 1.8s ease-out infinite` }} />}
              <Box component="button" type="button" onClick={() => setActive(i)} onFocus={() => setActive(i)}
                aria-label={`${items[i].when}: ${items[i].title}`} aria-current={on ? 'step' : undefined}
                sx={{
                  position: 'absolute', left: 0, top: 0, transform: `translate(-50%,-50%) scale(${on ? 1.12 : 1})`,
                  width: 60, height: 60, borderRadius: '50%', display: 'grid', placeItems: 'center', cursor: 'pointer', p: 0,
                  background: on || done ? T.gradient : 'var(--gx-card)', color: on || done ? 'var(--gx-onDark)' : T.accentDark,
                  border: `3px solid ${on || done ? 'var(--gx-card)' : 'rgb(var(--gx-accent-rgb) / .45)'}`,
                  boxShadow: on ? '0 0 0 8px rgb(var(--gx-accent-rgb) / .18), 0 18px 34px -12px rgb(var(--gx-accentDark-rgb) / .8)' : '0 10px 24px -14px rgb(var(--gx-dark-rgb) / .5)',
                  transition: 'all .45s cubic-bezier(.22,1,.36,1)',
                  '&:hover': { transform: 'translate(-50%,-50%) scale(1.12)' },
                  '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 4 },
                }}>
                <SIcon sx={{ fontSize: 26 }} />
              </Box>
              {/* label: above for high stations, below for low ones */}
              <Box onClick={() => setActive(i)} sx={{
                position: 'absolute', left: 0, transform: 'translateX(-50%)', width: { md: 150, lg: 176 }, textAlign: 'center', cursor: 'pointer',
                ...(up ? { bottom: 44 } : { top: 44 }),
              }}>
                <Typography sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: on ? T.accentDark : T.muted, transition: 'color .3s' }}>{items[i].when}</Typography>
                <Typography sx={{ mt: 0.25, fontFamily: T.head, fontWeight: on ? 700 : 600, fontSize: { md: 13.5, lg: 14.5 }, lineHeight: 1.35, color: on ? T.ink : T.body, transition: 'color .3s', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{items[i].title}</Typography>
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* detail card */}
      <Box sx={{ mt: { md: 3, lg: 4 }, maxWidth: 860, mx: 'auto', position: 'relative' }}>
        <Box sx={{
          position: 'relative', overflow: 'hidden', borderRadius: '28px', bgcolor: 'var(--gx-card)', border: `1px solid ${T.line}`,
          boxShadow: '0 40px 80px -50px rgb(var(--gx-dark-rgb) / .55)', display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: 4, p: { md: 3.5, lg: 4 },
        }}>
          <Box aria-hidden sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 5, background: T.gradient }} />
          <AnimatePresence mode="wait" initial={false}>
            <Box component={motion.div} key={active} aria-live="polite"
              initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              sx={{ display: 'flex', gap: 3, alignItems: 'flex-start', minWidth: 0 }}>
              <Box sx={{ width: 64, height: 64, flexShrink: 0, borderRadius: '20px', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', boxShadow: '0 16px 30px -14px rgb(var(--gx-accent-rgb) / .85)' }}>
                <Icon sx={{ fontSize: 30 }} />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap', mb: 0.75 }}>
                  <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 26, lineHeight: 1.1, background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{m.when}</Typography>
                  <Typography sx={{ fontFamily: T.text, fontSize: 11.5, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: T.muted }}>{tx.step}{' '}{active + 1}{' '}{tx.of}{' '}{n}</Typography>
                </Box>
                <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { md: 21, lg: 23 }, lineHeight: 1.3, color: T.ink }}>{m.title}</Typography>
                {m.text && <Typography sx={{ mt: 0.75, fontFamily: T.text, fontSize: 16, lineHeight: 1.65, color: T.body }}>{m.text}</Typography>}
              </Box>
            </Box>
          </AnimatePresence>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <CtrlBtn label={tx.previousMilestone} onClick={() => go(-1)}><ArrowBackRoundedIcon /></CtrlBtn>
            {!reduce && <CtrlBtn label={playing ? tx.pause : tx.play} onClick={() => setPlaying((p) => !p)}>{playing ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}</CtrlBtn>}
            <CtrlBtn label={tx.nextMilestone} primary onClick={() => go(1)}><ArrowForwardRoundedIcon /></CtrlBtn>
          </Box>
          {/* auto-advance timer */}
          {!reduce && (
            <Box aria-hidden sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 3, bgcolor: 'rgb(var(--gx-accent-rgb) / .12)' }}>
              <Box key={active} onAnimationEnd={() => go(1)} sx={{ height: '100%', transformOrigin: '0 50%', background: T.gradient, animation: `${fill} ${DURATION}s linear forwards`, animationPlayState: running ? 'running' : 'paused' }} />
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}

function CtrlBtn({ label, onClick, primary, children }) {
  return (
    <Box component="button" type="button" aria-label={label} onClick={onClick}
      sx={{ width: 48, height: 48, borderRadius: '50%', display: 'grid', placeItems: 'center', cursor: 'pointer', transition: 'all .3s cubic-bezier(.22,1,.36,1)',
        ...(primary ? { background: T.gradient, color: 'var(--gx-onDark)', border: 0, boxShadow: '0 12px 24px -12px rgb(var(--gx-accent-rgb) / .9)' } : { bgcolor: 'var(--gx-card)', color: T.accentDark, border: `1.5px solid ${T.line}` }),
        '&:hover': { transform: 'translateY(-2px)', borderColor: T.accent, boxShadow: '0 14px 26px -12px rgb(var(--gx-accent-rgb) / .8)' },
        '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 3 } }}>
      {children}
    </Box>
  );
}

/* ── mobile vertical pipeline ────────────────────────────────────────────── */
function MobilePipeline({ items, max }) {
  const tx = useContent(pageCopy, 'ui.mobilePipeline');
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, max);
  return (
    <Box sx={{ display: { xs: 'block', md: 'none' } }}>
      <Box component="ol" sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0 }}>
        <Box aria-hidden sx={{ position: 'absolute', top: 10, bottom: 10, left: 21, width: 6, borderRadius: 6, bgcolor: 'var(--gx-card)', boxShadow: '0 0 0 6px rgb(var(--gx-accent-rgb) / .12)' }}>
          <Box sx={{ position: 'absolute', inset: 0, borderRadius: 6, background: 'linear-gradient(180deg,var(--gx-accent),var(--gx-teal))' }} />
        </Box>
        {shown.map((m, i) => {
          const Icon = iconFor(m);
          return (
            <Reveal as="li" key={`${m.when}-${m.title}`} delay={0.04 * i} y={18} sx={{ position: 'relative', pl: 8, mb: 2.5 }}>
              <Box aria-hidden sx={{ position: 'absolute', top: 12, left: 0, width: 48, height: 48, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', border: '3px solid var(--gx-card)', boxShadow: '0 10px 22px -12px rgb(var(--gx-accentDark-rgb) / .8)' }}><Icon sx={{ fontSize: 22 }} /></Box>
              <Box sx={{ p: 2.5, borderRadius: '20px', bgcolor: 'var(--gx-card)', border: `1px solid ${T.line}`, boxShadow: '0 16px 36px -28px rgb(var(--gx-dark-rgb) / .55)' }}>
                <Typography sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: T.accentDark, mb: 0.5 }}>{m.when}</Typography>
                <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 17, color: T.ink, lineHeight: 1.35 }}>{m.title}</Typography>
                {m.text && <Typography sx={{ mt: 0.75, fontFamily: T.text, fontSize: 14.5, lineHeight: 1.6, color: T.body }}>{m.text}</Typography>}
              </Box>
            </Reveal>
          );
        })}
      </Box>
      {items.length > max && (
        <Box sx={{ textAlign: 'center', mt: 1 }}>
          <Box component="button" type="button" onClick={() => setAll((v) => !v)} aria-expanded={all}
            sx={{ px: 3, minHeight: 46, borderRadius: '999px', border: `1.5px solid ${T.accent}`, bgcolor: 'var(--gx-card)', color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 15, cursor: 'pointer' }}>
            {all ? tx.showFewer : fillText(tx.showAllCountMilestones, { count: items.length })}
          </Box>
        </Box>
      )}
    </Box>
  );
}

export default function JourneySection({ journey, milestones = [] }) {
  const published = milestones.filter((m) => m.status === 'published' && m.title).map(fromApi);
  const items = published.length ? published : journey.fallback || [];
  if (!items.length) return null;
  return (
    <Section id="journey" tone="surface" orbs maxWidth="lg">
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.6, backgroundImage: 'radial-gradient(rgb(var(--gx-accent-rgb) / .16) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'radial-gradient(60% 55% at 50% 50%, #000, transparent)', WebkitMaskImage: 'radial-gradient(60% 55% at 50% 50%, #000, transparent)' }} />
      <Box sx={{ position: 'relative' }}>
        <SectionHeader id="journey" eyebrow={journey.eyebrow} headline={journey.headline} align="center" sx={{ mb: { xs: 4.5, md: 3 } }} />
        <Reveal delay={0.1}><Pipeline items={items} /></Reveal>
        <MobilePipeline items={items} max={journey.maxVisible || 6} />
      </Box>
    </Section>
  );
}
