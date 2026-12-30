'use client';
// 6. GreOn Connect — dark band. A product-style flow diagram: live operational
// sources → the GreOn validation core (checks tick through) → an "analyse &
// act" panel, with data flowing between them. The five steps below light up in
// turn and highlight the matching part of the stage (hover / focus holds one).
// The connectivity note stays visible.
import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { motion, useReducedMotion } from 'framer-motion';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { T, Section, SectionHeader, ArrowLink, Note, Reveal } from '../common';
import { tint, useContent } from '../../../site/runtime';
import pageCopy from '../../../content/home';




const BARS = [0.42, 0.58, 0.5, 0.72, 0.64, 0.86, 0.78];
const MINT = 'var(--gx-mint)';

const spin = keyframes`to{transform:rotate(360deg)}`;
const signal = keyframes`to{stroke-dashoffset:-60}`;
const breathe = keyframes`0%,100%{transform:scaleY(1)}50%{transform:scaleY(.82)}`;
const draw = keyframes`0%{stroke-dashoffset:300}55%,100%{stroke-dashoffset:0}`;
// checks fill in one after another, hold, then reset together
const OFF = 'background:rgb(var(--gx-onDark-rgb) / .08);color:rgb(var(--gx-onDark-rgb) / .45)';
const ON = 'background:var(--gx-accent);color:var(--gx-card)';
const tickFrames = {};
const framesFor = (n) => { tickFrames[n] = tickFrames[n] || { ticks: ticksOf(n), texts: textsOf(n) }; return tickFrames[n]; };
const ticksOf = (n) => Array.from({ length: n }, (_, k) => { const p = 6 + (k * 75) / n; return keyframes`0%,${p}%{${OFF}}${p + 4}%,90%{${ON}}95%,100%{${OFF}}`; });
const textsOf = (n) => Array.from({ length: n }, (_, k) => { const p = 6 + (k * 75) / n; return keyframes`0%,${p}%{color:rgb(var(--gx-onDark-rgb) / .5)}${p + 4}%,90%{color:var(--gx-onDark)}95%,100%{color:rgb(var(--gx-onDark-rgb) / .5)}`; });
const ping = keyframes`0%{transform:scale(1);opacity:.8}100%{transform:scale(2.2);opacity:0}`;

// stage zone for each step: Capture → sources, Validate/Govern → core, Analyse/Act → panel
const zoneOf = (i) => (i <= 0 ? 0 : i <= 2 ? 1 : 2);

const glass = (on) => ({
  bgcolor: on ? 'rgb(var(--gx-accent-rgb) / .12)' : 'rgb(var(--gx-onDark-rgb) / .05)',
  border: `1px solid ${on ? 'rgb(var(--gx-mint-rgb) / .55)' : T.darkLine}`,
  boxShadow: on ? '0 0 0 4px rgb(var(--gx-mint-rgb) / .08), 0 24px 50px -28px rgb(var(--gx-accent-rgb) / .8)' : 'none',
  backdropFilter: 'blur(10px)',
  transition: 'background-color .5s, border-color .5s, box-shadow .5s',
});

function ZoneLabel({ children, on }) {
  return (
    <Typography sx={{ fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: on ? 'var(--gx-mintText)' : 'rgb(var(--gx-onDark-rgb) / .55)', mb: 1.25, transition: 'color .5s' }}>
      {children}
    </Typography>
  );
}

/** A small live "signal" trace inside a source card. */
function Signal({ color, i, reduce }) {
  const d = 'M0,10 C8,10 10,3 16,3 S24,16 32,14 S42,4 50,6 S60,15 70,11';
  return (
    <Box component="svg" viewBox="0 0 70 18" aria-hidden sx={{ width: 64, height: 18, flexShrink: 0, display: { xs: 'none', sm: 'block' } }}>
      <path d={d} fill="none" stroke={color} strokeOpacity=".25" strokeWidth="1.5" />
      <Box component="path" d={d} fill="none" stroke={color} strokeWidth="1.8" strokeDasharray="14 46" strokeLinecap="round"
        sx={{ animation: reduce ? 'none' : `${signal} ${1.6 + i * 0.25}s linear infinite` }} />
    </Box>
  );
}

function Sources({ on, reduce }) {
  const SOURCES = useContent(pageCopy, 'ui.sources');
  const tx = useContent(pageCopy, 'ui.sourcesLabel');
  return (
    <Box>
      <ZoneLabel on={on}>{tx.operationalSources}</ZoneLabel>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr' }, gap: 1 }}>
        {SOURCES.map((s, i) => (
          <Box key={s.label} sx={{ ...glass(on), display: 'flex', alignItems: 'center', gap: 1.25, px: 1.4, py: 1.1, borderRadius: '14px', minWidth: 0 }}>
            <Box sx={{ width: 34, height: 34, flexShrink: 0, borderRadius: '10px', display: 'grid', placeItems: 'center', bgcolor: `${tint(s.color, '22')}`, color: s.color }}>
              <s.Icon sx={{ fontSize: 19 }} />
            </Box>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography noWrap sx={{ fontFamily: T.text, fontSize: 13.5, fontWeight: 600, color: 'var(--gx-onDark)' }}>{s.label}</Typography>
              <Typography noWrap sx={{ fontFamily: T.text, fontSize: 11.5, color: 'rgb(var(--gx-onDark-rgb) / .55)' }}>{s.sub}</Typography>
            </Box>
            <Signal color={s.color} i={i} reduce={reduce} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function Core({ on, reduce }) {
  const CHECKS = useContent(pageCopy, 'ui.checks');
  const tx = useContent(pageCopy, 'ui.core');
  const CYCLE = 7;
  return (
    <Box sx={{ ...glass(on), position: 'relative', borderRadius: '22px', p: { xs: 2, md: 2.5 }, overflow: 'hidden' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
        {/* spinning governance ring */}
        <Box sx={{ position: 'relative', width: 52, height: 52, flexShrink: 0 }}>
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `conic-gradient(${MINT}, transparent 40%, ${MINT} 70%, transparent)`, animation: reduce ? 'none' : `${spin} 4s linear infinite`, WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))', mask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))' }} />
          <Box sx={{ position: 'absolute', inset: 7, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)' }}>
            <tx.verifiedUserIcon sx={{ fontSize: 20 }} />
          </Box>
        </Box>
        <Box>
          <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 16, color: 'var(--gx-onDark)', lineHeight: 1.25 }}>{tx.greonValidatesAndGoverns}</Typography>
          <Typography sx={{ fontFamily: T.text, fontSize: 12, color: 'rgb(var(--gx-onDark-rgb) / .6)' }}>{tx.everyRecordCheckedBefore}</Typography>
        </Box>
      </Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 0.9 }}>
        {CHECKS.map((c, k) => {
                    return (
            <Box component="li" key={c} sx={{ display: 'flex', alignItems: 'center', gap: 1.1 }}>
              <Box sx={{ width: 20, height: 20, borderRadius: '6px', flexShrink: 0, display: 'grid', placeItems: 'center', bgcolor: reduce ? 'var(--gx-accent)' : 'rgb(var(--gx-onDark-rgb) / .08)', color: 'var(--gx-onDark)', animation: reduce ? 'none' : `${framesFor(CHECKS.length).ticks[k]} ${CYCLE}s ease infinite` }}>
                <CheckRoundedIcon sx={{ fontSize: 14 }} />
              </Box>
              <Typography sx={{ fontFamily: T.text, fontSize: 13.5, fontWeight: 500, color: reduce ? 'var(--gx-onDark)' : 'rgb(var(--gx-onDark-rgb) / .5)', animation: reduce ? 'none' : `${framesFor(CHECKS.length).texts[k]} ${CYCLE}s ease infinite` }}>{c}</Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

function Panel({ on, reduce }) {
  const tx = useContent(pageCopy, 'ui.panel');
  return (
    <Box>
      <ZoneLabel on={on}>{tx.analyseAndAct}</ZoneLabel>
      <Box sx={{ ...glass(on), borderRadius: '18px', p: 1.75 }}>
        <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', mb: 1.25 }}>
          <Typography sx={{ fontFamily: T.text, fontSize: 13, fontWeight: 600, color: 'var(--gx-onDark)' }}>{tx.validatedActivityRecords}</Typography>
          <Typography sx={{ fontFamily: T.text, fontSize: 10.5, color: 'rgb(var(--gx-onDark-rgb) / .45)' }}>{tx.illustrative}</Typography>
        </Box>
        {/* chart */}
        <Box sx={{ position: 'relative', height: 92, display: 'flex', alignItems: 'flex-end', gap: '7px', px: 0.5, borderBottom: '1px solid rgb(var(--gx-onDark-rgb) / .12)' }}>
          {BARS.map((h, i) => (
            <Box key={i} sx={{ flex: 1, height: `${h * 100}%`, borderRadius: '5px 5px 2px 2px', transformOrigin: 'bottom', background: i === BARS.length - 1 ? `linear-gradient(180deg, ${MINT}, var(--gx-accent))` : 'linear-gradient(180deg, rgb(var(--gx-mint-rgb) / .55), rgb(var(--gx-accent-rgb) / .25))', animation: reduce ? 'none' : `${breathe} ${3 + (i % 3) * 0.6}s ease-in-out ${i * 0.2}s infinite` }} />
          ))}
          <Box component="svg" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden sx={{ position: 'absolute', inset: '0 4px 6px', width: 'calc(100% - 8px)', height: 'calc(100% - 6px)', overflow: 'visible' }}>
            <Box component="path" d="M2,30 C14,26 20,20 30,22 S48,14 58,16 S80,6 98,4" fill="none" stroke="var(--gx-card)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" strokeDasharray="300"
              sx={{ animation: reduce ? 'none' : `${draw} 5s ease-out infinite` }} />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 1.5 }}>
          {[tx.report, tx.alert, tx.reductionPlan].map((a) => (
            <Box key={a} sx={{ px: 1, py: 0.35, borderRadius: '7px', bgcolor: 'rgb(var(--gx-mint-rgb) / .12)', border: '1px solid rgb(var(--gx-mint-rgb) / .3)', fontFamily: T.text, fontSize: 11.5, fontWeight: 600, color: 'var(--gx-mintSoft)' }}>{a}</Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

/** Flow lines with travelling packets (desktop only). Coordinates are in a 1000×100 box spanning the stage. */
function Flows({ reduce }) {
  const SOURCES = useContent(pageCopy, 'ui.sources');
  const ins = [18, 39, 61, 82].map((y, i) => ({ d: `M300,${y} C340,${y} 340,50 372,50`, c: SOURCES[i]?.color || T.accent }));
  const out = 'M628,50 C660,50 660,50 700,50';
  return (
    <Box component="svg" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
      {ins.map((p, i) => (
        <g key={i}>
          <path d={p.d} fill="none" stroke={p.c} strokeOpacity=".35" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          {!reduce && <circle r="0.9" fill={p.c}><animateMotion dur="2.2s" begin={`${i * 0.5}s`} repeatCount="indefinite" path={p.d} /></circle>}
        </g>
      ))}
      <path d={out} fill="none" stroke={MINT} strokeOpacity=".5" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="5 6" />
      {!reduce && [0, 0.7, 1.4].map((b) => <circle key={b} r="1" fill={MINT}><animateMotion dur="2.1s" begin={`${b}s`} repeatCount="indefinite" path={out} /></circle>)}
    </Box>
  );
}

export default function ConnectSection({ connect }) {
  const ICONS = useContent(pageCopy, 'ui.icons');
  const tx = useContent(pageCopy, 'ui.connectSection');
  const flow = connect.flow || [];
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  // decorative pass through the steps (all steps stay readable; pauses on hover)
  useEffect(() => {
    if (reduce || held || flow.length < 2) return undefined;
    const t = setInterval(() => setActive((a) => (a + 1) % flow.length), 2200);
    return () => clearInterval(t);
  }, [reduce, held, flow.length]);

  const zone = zoneOf(active);
  const progress = flow.length > 1 ? active / (flow.length - 1) : 0;

  return (
    <Section id="connect" tone="dark" orbs>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr auto' }, gap: { xs: 1, md: 6 }, alignItems: 'end' }}>
        <SectionHeader id="connect" eyebrow={connect.eyebrow} headline={connect.headline} teaser={connect.teaser} dark sx={{ mb: { xs: 2, md: 4 } }} />
        <Box sx={{ mb: { xs: 3, md: 5 } }}><ArrowLink href={connect.link?.href} dark>{connect.link?.label}</ArrowLink></Box>
      </Box>

      {/* flow stage */}
      <Reveal>
        <Box role="img" aria-label={tx.diagramOperationalSourcesFlowAria}
          sx={{
            position: 'relative', borderRadius: '28px', overflow: 'hidden', p: { xs: 2, sm: 2.5, md: 3.5 },
            background: 'radial-gradient(55% 80% at 50% 50%, rgb(var(--gx-accent-rgb) / .16), transparent 70%), linear-gradient(180deg, rgb(var(--gx-onDark-rgb) / .045), rgb(var(--gx-onDark-rgb) / .01))',
            border: `1px solid ${T.darkLine}`,
            '&::before': { content: '""', position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'linear-gradient(rgb(var(--gx-mintText-rgb) / .07) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--gx-mintText-rgb) / .07) 1px, transparent 1px)', backgroundSize: '32px 32px', maskImage: 'radial-gradient(85% 85% at 50% 50%, #000, transparent)', WebkitMaskImage: 'radial-gradient(85% 85% at 50% 50%, #000, transparent)' },
          }}>
          <Box sx={{ position: 'relative' }}>
            <Flows reduce={reduce} />
            <Box sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '30fr 7fr 26fr 7fr 30fr' }, gap: { xs: 2.5, md: 0 }, alignItems: 'center' }}>
              <Sources on={zone === 0} reduce={reduce} />
              <Box sx={{ display: { xs: 'none', md: 'block' } }} />
              <Core on={zone === 1} reduce={reduce} />
              <Box sx={{ display: { xs: 'none', md: 'block' } }} />
              <Panel on={zone === 2} reduce={reduce} />
            </Box>
          </Box>
        </Box>
      </Reveal>

      {/* step pipeline */}
      <Box sx={{ position: 'relative', mt: { xs: 3, md: 4 } }}>
        {/* progress track that fills up to the active step */}
        <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', top: 47, left: '10%', right: '10%', height: 2, borderRadius: 2, bgcolor: 'rgb(var(--gx-onDark-rgb) / .1)' }}>
          <Box sx={{ height: '100%', width: `${progress * 100}%`, borderRadius: 2, background: `linear-gradient(90deg, var(--gx-accent), ${MINT})`, boxShadow: `0 0 12px ${MINT}`, transition: 'width .8s cubic-bezier(.22,1,.36,1)' }} />
        </Box>
        <Box component="ol" aria-label={tx.greonConnectDataFlowAria} onMouseLeave={() => setHeld(false)}
          sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)', md: `repeat(${flow.length || 1}, 1fr)` }, gap: { xs: 1.25, md: 2 } }}>
          {flow.map((step, i) => {
            const Icon = ICONS[i % ICONS.length];
            const on = i === active;
            const done = i < active;
            return (
              <Box component={motion.li} key={step} tabIndex={0}
                initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => { setHeld(true); setActive(i); }} onFocus={() => { setHeld(true); setActive(i); }} onBlur={() => setHeld(false)}
                sx={{
                  listStyle: 'none', position: 'relative', cursor: 'default', outline: 'none',
                  display: 'flex', flexDirection: { xs: 'row', md: 'column' }, alignItems: 'center', gap: { xs: 1.5, md: 1.25 },
                  p: { xs: 1.75, md: 2.25 }, borderRadius: '20px', textAlign: { md: 'center' },
                  bgcolor: on ? 'rgb(var(--gx-accent-rgb) / .14)' : 'rgb(var(--gx-onDark-rgb) / .04)',
                  border: `1px solid ${on ? 'rgb(var(--gx-mint-rgb) / .6)' : T.darkLine}`,
                  boxShadow: on ? '0 18px 40px -20px rgb(var(--gx-accent-rgb) / .75)' : 'none',
                  transform: on ? 'translateY(-4px)' : 'none',
                  transition: 'all .45s cubic-bezier(.22,1,.36,1)',
                  '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2 },
                }}>
                <Box sx={{ position: 'relative', flexShrink: 0 }}>
                  {on && !reduce && <Box aria-hidden sx={{ position: 'absolute', inset: 0, borderRadius: '14px', border: `2px solid ${MINT}`, animation: `${ping} 1.6s ease-out infinite` }} />}
                  <Box sx={{ position: 'relative', width: { xs: 42, md: 50 }, height: { xs: 42, md: 50 }, borderRadius: '14px', display: 'grid', placeItems: 'center', background: on || done ? T.gradient : 'rgb(var(--gx-onDark-rgb) / .08)', color: 'var(--gx-onDark)', transition: 'background .45s' }}>
                    {done ? <CheckRoundedIcon sx={{ fontSize: { xs: 22, md: 24 } }} /> : <Icon sx={{ fontSize: { xs: 22, md: 24 } }} />}
                  </Box>
                </Box>
                <Box>
                  <Typography sx={{ fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: on ? 'var(--gx-mintText)' : 'rgb(var(--gx-onDark-rgb) / .5)', transition: 'color .45s' }}>{tx.step}{' '}{String(i + 1).padStart(2, '0')}</Typography>
                  <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 16, md: 17 }, color: T.white }}>{step}</Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>

      <Note dark sx={{ mt: 3.5, maxWidth: 860 }}>{connect.note}</Note>
    </Section>
  );
}
