'use client';
// Interactive hub sections: GreOn Connect live data flow, standards explorer
// and the moving industries showcase. Brand palette (mint / teal / deep green).
import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import SensorsRoundedIcon from '@mui/icons-material/SensorsRounded';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import LocalHospitalOutlinedIcon from '@mui/icons-material/LocalHospitalOutlined';
import LiveTvOutlinedIcon from '@mui/icons-material/LiveTvOutlined';
import RecyclingRoundedIcon from '@mui/icons-material/RecyclingRounded';
import AgricultureOutlinedIcon from '@mui/icons-material/AgricultureOutlined';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import ApartmentOutlinedIcon from '@mui/icons-material/ApartmentOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import ShowChartRoundedIcon from '@mui/icons-material/ShowChartRounded';
import FactoryOutlinedIcon from '@mui/icons-material/FactoryOutlined';
import CalculateOutlinedIcon from '@mui/icons-material/CalculateOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined';
import GavelRoundedIcon from '@mui/icons-material/GavelRounded';
import { T, Reveal, ArrowLink } from '../Home/common';
import { StatusPill, gradBorder } from './shared';
import { hub } from '../../data/solutionsContent';

const ease = [0.22, 1, 0.36, 1];
const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
const gradText = { background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' };
const dashFlow = keyframes`to{stroke-dashoffset:-40}`;
const ring = keyframes`0%{transform:scale(.85);opacity:.7}100%{transform:scale(1.6);opacity:0}`;

/* ══ 1. GreOn Connect — live data flow ═══════════════════════════════════ */
const SOURCES = [
  { t: 'Smart meters & IoT', I: SensorsRoundedIcon },
  { t: 'ERP & finance exports', I: AccountBalanceOutlinedIcon },
  { t: 'Energy & BMS', I: BoltRoundedIcon },
  { t: 'Fleet, fuel & travel', I: LocalShippingOutlinedIcon },
  { t: 'Supplier inputs', I: Inventory2OutlinedIcon },
  { t: 'Manual records & CSV', I: DescriptionOutlinedIcon },
];
const STEPS = ['Capture', 'Validate', 'Evidence', 'Approve'];
// diagram coordinates (viewBox 640 × 380)
const W = 640, H = 380, HUB = { x: 330, y: 190 };
const srcY = (i) => 38 + i * 60.8;
const stepY = (j) => 78 + j * 75;
const srcPath = (i) => `M 200 ${srcY(i)} C 262 ${srcY(i)}, 262 ${HUB.y}, ${HUB.x - 46} ${HUB.y}`;
const stepPath = (j) => `M ${HUB.x + 46} ${HUB.y} C 400 ${HUB.y}, 400 ${stepY(j)}, 452 ${stepY(j)}`;
const pct = (v, of) => `${(v / of) * 100}%`;

function FlowDiagram() {
  const reduce = useReducedMotion();
  const [src, setSrc] = useState(0);
  const [step, setStep] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (reduce || hover) return undefined;
    const t = setInterval(() => setStep((s) => {
      if (s === STEPS.length - 1) { setSrc((x) => (x + 1) % SOURCES.length); return 0; }
      return s + 1;
    }), 900);
    return () => clearInterval(t);
  }, [reduce, hover]);

  return (
    <Box sx={{ position: 'relative', borderRadius: '26px', p: { xs: 2, md: 3 }, overflow: 'hidden',
      background: `radial-gradient(420px 280px at 50% 50%, rgba(26,201,159,.22), transparent 65%), linear-gradient(160deg, ${T.dark} 0%, #0A3D34 100%)`, boxShadow: '0 40px 80px -44px rgba(6,46,40,.75)' }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.14, backgroundImage: 'radial-gradient(rgba(255,255,255,.6) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
      <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'space-between', mb: 1.5, px: 0.5 }}>
        <Typography sx={{ ...label, fontSize: 10, color: 'rgba(255,255,255,.55)' }}>Sources</Typography>
        <Typography sx={{ ...label, fontSize: 10, color: 'rgba(255,255,255,.55)' }}>Governed workflow</Typography>
      </Box>
      {/* desktop: SVG flow */}
      <Box onMouseLeave={() => setHover(false)} sx={{ display: { xs: 'none', sm: 'block' }, position: 'relative', width: '100%', aspectRatio: `${W} / ${H}` }}>
        <Box component="svg" viewBox={`0 0 ${W} ${H}`} aria-hidden sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
          <defs>
            <linearGradient id="gx-flow" x1="0" x2="1"><stop offset="0" stopColor="#1AC99F" /><stop offset="1" stopColor="#3EE0B5" /></linearGradient>
          </defs>
          {SOURCES.map((_, i) => (
            <g key={i}>
              <path d={srcPath(i)} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1.5" />
              {i === src && (
                <>
                  <path d={srcPath(i)} fill="none" stroke="url(#gx-flow)" strokeWidth="2.5" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px rgba(62,224,181,.7))' }} />
                  {!reduce && <Box component="path" d={srcPath(i)} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 36" sx={{ animation: `${dashFlow} .8s linear infinite` }} />}
                </>
              )}
            </g>
          ))}
          {STEPS.map((_, j) => (
            <g key={j}>
              <path d={stepPath(j)} fill="none" stroke={j <= step ? 'url(#gx-flow)' : 'rgba(255,255,255,.12)'} strokeWidth={j === step ? 2.5 : 1.5} style={{ transition: 'stroke .3s' }} />
              {j === step && !reduce && <Box component="path" d={stepPath(j)} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 36" sx={{ animation: `${dashFlow} .8s linear infinite` }} />}
            </g>
          ))}
        </Box>
        {/* sources */}
        {SOURCES.map(({ t, I }, i) => {
          const on = i === src;
          return (
            <Box key={t} component="button" type="button" onMouseEnter={() => { setHover(true); setSrc(i); setStep(STEPS.length - 1); }} onFocus={() => { setHover(true); setSrc(i); setStep(STEPS.length - 1); }}
              sx={{ position: 'absolute', left: 0, width: pct(200, W), top: pct(srcY(i), H), transform: 'translateY(-50%)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, px: 1.25, py: 0.9, borderRadius: '12px',
                border: `1px solid ${on ? 'rgba(62,224,181,.6)' : 'rgba(255,255,255,.12)'}`, bgcolor: on ? 'rgba(62,224,181,.14)' : 'rgba(255,255,255,.05)', color: '#fff', transition: 'all .3s', textAlign: 'left',
                boxShadow: on ? '0 0 24px -6px rgba(62,224,181,.6)' : 'none', '&:focus-visible': { outline: `2px solid ${T.accent}` } }}>
              <I sx={{ fontSize: 16, color: on ? '#3EE0B5' : 'rgba(255,255,255,.6)' }} />
              <Typography component="span" sx={{ fontFamily: T.text, fontSize: { sm: 11, md: 12.5 }, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t}</Typography>
            </Box>
          );
        })}
        {/* hub */}
        <Box sx={{ position: 'absolute', left: pct(HUB.x, W), top: pct(HUB.y, H), transform: 'translate(-50%,-50%)', width: pct(92, W), aspectRatio: '1' }}>
          {!reduce && [0, 1].map((k) => <Box key={k} aria-hidden sx={{ position: 'absolute', inset: 0, borderRadius: '28%', border: '1.5px solid rgba(62,224,181,.5)', animation: `${ring} 2.4s ease-out ${k * 1.2}s infinite` }} />)}
          <Box sx={{ position: 'absolute', inset: 0, borderRadius: '28%', display: 'grid', placeItems: 'center', textAlign: 'center', background: T.gradient, boxShadow: '0 0 0 8px rgba(26,201,159,.14), 0 20px 40px -10px rgba(26,201,159,.6)' }}>
            <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { sm: 10, md: 12.5 }, lineHeight: 1.15, color: '#fff' }}>GreOn<br />Connect</Typography>
          </Box>
        </Box>
        {/* steps */}
        {STEPS.map((st, j) => {
          const done = j <= step;
          return (
            <Box key={st} sx={{ position: 'absolute', right: 0, width: pct(W - 452, W), top: pct(stepY(j), H), transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', gap: 1, px: 1.25, py: 1, borderRadius: '12px',
              border: `1px solid ${done ? 'rgba(62,224,181,.55)' : 'rgba(255,255,255,.12)'}`, bgcolor: done ? 'rgba(62,224,181,.12)' : 'rgba(255,255,255,.04)', transition: 'all .35s' }}>
              <Box sx={{ width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', flexShrink: 0, fontFamily: T.head, fontWeight: 700, fontSize: 11, transition: 'all .35s',
                background: done ? T.gradient : 'rgba(255,255,255,.08)', color: '#fff' }}>{j + 1}</Box>
              <Typography sx={{ fontFamily: T.text, fontSize: { sm: 11.5, md: 13 }, fontWeight: 600, color: done ? '#fff' : 'rgba(255,255,255,.6)' }}>{st}</Typography>
            </Box>
          );
        })}
      </Box>
      {/* mobile: stacked */}
      <Box sx={{ display: { xs: 'grid', sm: 'none' }, gap: 1.5, position: 'relative' }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
          {SOURCES.map(({ t, I }) => (
            <Box key={t} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1, py: 0.6, borderRadius: '10px', bgcolor: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.12)', color: '#fff', fontFamily: T.text, fontSize: 12 }}>
              <I sx={{ fontSize: 14, color: '#3EE0B5' }} />{t}
            </Box>
          ))}
        </Box>
        <Box sx={{ mx: 'auto', px: 2.5, py: 1.25, borderRadius: '14px', background: T.gradient, color: '#fff', fontFamily: T.head, fontWeight: 700, fontSize: 13 }}>GreOn Connect</Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0.75 }}>
          {STEPS.map((st, j) => <Box key={st} sx={{ px: 1.25, py: 0.8, borderRadius: '10px', bgcolor: 'rgba(62,224,181,.12)', border: '1px solid rgba(62,224,181,.4)', color: '#fff', fontFamily: T.text, fontSize: 12.5, fontWeight: 600 }}>{j + 1}. {st}</Box>)}
        </Box>
      </Box>
      <Typography sx={{ position: 'relative', mt: 2, fontFamily: T.text, fontSize: 12, color: 'rgba(255,255,255,.55)', display: 'flex', alignItems: 'center', gap: 0.75 }}>
        <Box component="span" sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: T.accent }} />Illustrative · sources configured per client; not every source connects automatically or in real time
      </Typography>
    </Box>
  );
}

export function InfraShowcase({ s }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.78fr 1.22fr' }, gap: { xs: 4, md: 6 }, alignItems: 'center' }}>
      <Reveal>
        <Typography sx={{ ...label, color: T.accentDark, mb: 1.25 }}>Connected data layer</Typography>
        <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 30, md: 38 }, letterSpacing: '-0.02em', lineHeight: 1.1, color: T.ink, mb: 1 }}>{s.name}</Typography>
        <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 19, mb: 1.5, ...gradText }}>{s.hook}</Typography>
        <Typography sx={{ fontFamily: T.text, fontSize: 16, lineHeight: 1.7, color: T.body, mb: 2.5 }}>{s.summary}</Typography>
        <Box sx={{ display: 'grid', gap: 1, mb: 3 }}>
          {[['Sources', '6 input families, configured per client'], ['Hardware', 'Gateway and meter — specifications on request'], ['Output', 'Governed data for carbon and ESG workflows']].map(([k, v]) => (
            <Box key={k} sx={{ display: 'grid', gridTemplateColumns: '92px 1fr', alignItems: 'baseline', gap: 1.5, py: 1.1, borderBottom: `1px dashed ${T.lineSolid}` }}>
              <Typography sx={{ ...label, fontSize: 10, color: T.muted }}>{k}</Typography>
              <Typography sx={{ fontFamily: T.text, fontSize: 14, color: T.ink }}>{v}</Typography>
            </Box>
          ))}
        </Box>
        {(s.pills || []).map((p) => <StatusPill key={p.label} label={p.label} status={p.status} sx={{ mr: 0.75 }} />)}
        <Typography sx={{ mt: 2, mb: 3, fontFamily: T.text, fontSize: 13, lineHeight: 1.55, color: T.muted, display: 'flex', gap: 0.75 }}>
          <InfoOutlinedIcon sx={{ fontSize: 16, mt: '2px', color: T.accentDark }} />{hub.infrastructure.note}
        </Typography>
        <ArrowLink href={`/solutions/${s.key}`}>Explore {s.name}</ArrowLink>
      </Reveal>
      <Reveal delay={0.1}><FlowDiagram /></Reveal>
    </Box>
  );
}

/* ══ 2. Standards explorer ════════════════════════════════════════════════ */
const GROUP_ICON = [CalculateOutlinedIcon, AssessmentOutlinedIcon, FlagOutlinedIcon, GavelRoundedIcon];

export function StandardsExplorer() {
  const st = hub.standards;
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const g = st.groups[i];
  const total = st.groups.reduce((n, x) => n + x.items.length, 0);
  return (
    <>
      <Box role="tablist" aria-label="Framework families" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 1, p: 0.75, mb: 2.5, borderRadius: '20px', bgcolor: '#fff', border: `1px solid ${T.lineSolid}`, boxShadow: '0 20px 40px -34px rgba(6,46,40,.5)' }}>
        {st.groups.map((x, k) => {
          const on = k === i; const Icon = GROUP_ICON[k] || CalculateOutlinedIcon;
          return (
            <Box key={x.name} component="button" type="button" role="tab" aria-selected={on} id={`std-tab-${k}`} aria-controls="std-panel" onClick={() => setI(k)} onMouseEnter={() => setI(k)}
              onKeyDown={(e) => { if (e.key === 'ArrowRight') setI((k + 1) % st.groups.length); if (e.key === 'ArrowLeft') setI((k - 1 + st.groups.length) % st.groups.length); }}
              sx={{ position: 'relative', cursor: 'pointer', border: 0, background: 'transparent', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 1.25, p: 1.5, borderRadius: '14px', '&:focus-visible': { outline: `3px solid ${T.accent}` } }}>
              {on && <Box component={motion.span} layoutId="std-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} sx={{ position: 'absolute', inset: 0, borderRadius: '14px', background: `linear-gradient(160deg, ${T.dark}, #0A3D34)` }} />}
              <Box sx={{ position: 'relative', width: 38, height: 38, borderRadius: '11px', display: 'grid', placeItems: 'center', flexShrink: 0, background: on ? 'rgba(62,224,181,.16)' : 'linear-gradient(135deg, rgba(26,201,159,.14), rgba(46,139,139,.06))', color: on ? '#3EE0B5' : T.accentDark, transition: 'all .3s' }}><Icon sx={{ fontSize: 19 }} /></Box>
              <Box sx={{ position: 'relative', minWidth: 0 }}>
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 13.5, md: 15 }, lineHeight: 1.2, color: on ? '#fff' : T.ink, transition: 'color .3s' }}>{x.name}</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 11.5, color: on ? 'rgba(255,255,255,.6)' : T.muted }}>{x.items.length} frameworks</Typography>
              </Box>
            </Box>
          );
        })}
      </Box>

      <Box id="std-panel" role="tabpanel" aria-labelledby={`std-tab-${i}`} sx={{ position: 'relative', overflow: 'hidden', borderRadius: '26px', p: { xs: 2.5, md: 4 }, ...gradBorder('#fff', 0.5), boxShadow: '0 40px 80px -56px rgba(6,46,40,.6)' }}>
        <Typography aria-hidden sx={{ position: 'absolute', right: { xs: 16, md: 32 }, top: { xs: 8, md: 12 }, fontFamily: T.head, fontWeight: 700, fontSize: { xs: 72, md: 120 }, lineHeight: 1, color: 'rgba(26,201,159,.07)' }}>0{i + 1}</Typography>
        <AnimatePresence mode="wait" initial={false}>
          <Box component={motion.div} key={i} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }}
            sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.7fr 1.3fr' }, gap: { xs: 3, md: 5 } }}>
            <Box>
              <Typography sx={{ ...label, color: T.accentDark, mb: 1 }}>Family 0{i + 1} / 0{st.groups.length}</Typography>
              <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 26, md: 32 }, letterSpacing: '-0.02em', color: T.ink, mb: 2 }}>{g.name}</Typography>
              <Typography sx={{ ...label, fontSize: 10, color: T.muted, mb: 1 }}>How we apply these</Typography>
              <Box sx={{ display: 'grid', gap: 1 }}>
                {g.rel.map((r) => (
                  <Box key={r} sx={{ display: 'flex', alignItems: 'center', gap: 1.25, p: 1.25, borderRadius: '12px', bgcolor: T.surface, border: `1px solid ${T.line}` }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: T.gradient, flexShrink: 0 }} />
                    <Typography sx={{ fontFamily: T.text, fontSize: 14, color: T.ink }}><b>{r}</b><Box component="span" sx={{ color: T.muted }}> · {st.relDefs[r]}</Box></Typography>
                  </Box>
                ))}
              </Box>
            </Box>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 1.25, alignContent: 'start' }}>
              {g.items.map((it, k) => (
                <Box component={motion.li} key={it} initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35, ease, delay: reduce ? 0 : 0.03 * k }}
                  sx={{ position: 'relative', p: 1.75, borderRadius: '14px', bgcolor: '#fff', border: `1px solid ${T.lineSolid}`, transition: 'all .3s cubic-bezier(.22,1,.36,1)', cursor: 'default',
                    '&:hover': { borderColor: 'rgba(26,201,159,.55)', transform: 'translateY(-3px)', boxShadow: '0 18px 30px -22px rgba(6,46,40,.55)' }, '&:hover .bar': { transform: 'scaleX(1)' } }}>
                  <Box className="bar" aria-hidden sx={{ position: 'absolute', left: 14, right: 14, top: 0, height: 2, background: T.gradient, transform: 'scaleX(0)', transition: 'transform .35s', borderRadius: 2 }} />
                  <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 11, color: 'rgba(26,201,159,.75)', mb: 0.5 }}>{String(k + 1).padStart(2, '0')}</Typography>
                  <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 14.5, lineHeight: 1.3, color: T.ink }}>{it}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </AnimatePresence>
      </Box>
      <Box sx={{ mt: 2.5, display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography sx={{ fontFamily: T.text, fontSize: 13, color: T.muted, display: 'flex', gap: 1, alignItems: 'flex-start', maxWidth: 760 }}>
          <InfoOutlinedIcon sx={{ fontSize: 16, mt: '2px' }} />{st.note}
        </Typography>
        <Typography sx={{ fontFamily: T.text, fontSize: 13, color: T.muted }}><Box component="b" sx={gradText}>{total}</Box> frameworks across {st.groups.length} families</Typography>
      </Box>
    </>
  );
}

/* ══ 3. Industries — moving showcase ══════════════════════════════════════ */
const SECTOR_ICON = {
  Healthcare: LocalHospitalOutlinedIcon,
  'Media & broadcasting': LiveTvOutlinedIcon,
  'Waste & bioconversion': RecyclingRoundedIcon,
  'Energy & power': BoltRoundedIcon,
  'Agriculture, forestry & land use': AgricultureOutlinedIcon,
  'Security & professional services': SecurityOutlinedIcon,
  'Real estate & infrastructure': ApartmentOutlinedIcon,
  'Education & institutions': SchoolOutlinedIcon,
  Investment: ShowChartRoundedIcon,
  'Industrial operations': FactoryOutlinedIcon,
  'Logistics & transport': LocalShippingOutlinedIcon,
};
const marquee = keyframes`from{transform:translateX(0)}to{transform:translateX(-50%)}`;

function SectorCard({ t, cap }) {
  const Icon = SECTOR_ICON[t] || FactoryOutlinedIcon;
  return (
    <Box sx={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 1.5, pl: 1, pr: 2.25, py: 1, mr: 1.5, borderRadius: '999px', bgcolor: '#fff',
      border: cap ? '1px dashed rgba(26,201,159,.7)' : `1px solid ${T.lineSolid}`, boxShadow: '0 14px 30px -24px rgba(6,46,40,.55)', transition: 'all .3s',
      '&:hover': { borderColor: T.accent, transform: 'translateY(-3px)', boxShadow: '0 20px 36px -22px rgba(6,46,40,.6)' }, '&:hover .ic': { background: T.gradient, color: '#fff' } }}>
      <Box className="ic" sx={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg, rgba(26,201,159,.16), rgba(46,139,139,.06))', color: T.accentDark, transition: 'all .3s' }}><Icon sx={{ fontSize: 20 }} /></Box>
      <Box>
        <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 15, color: T.ink, whiteSpace: 'nowrap', lineHeight: 1.2 }}>{t}</Typography>
        <Typography sx={{ fontFamily: T.text, fontSize: 11, color: cap ? T.accentDark : T.muted }}>{cap ? 'Capability' : 'Engagement experience'}</Typography>
      </Box>
    </Box>
  );
}

function Track({ items, reverse, seconds }) {
  const loop = [...items, ...items];
  return (
    <Box sx={{ overflow: 'hidden', py: 1.25, maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
      '&:hover .tr': { animationPlayState: 'paused' } }}>
      <Box className="tr" sx={{ display: 'flex', width: 'max-content', animation: `${marquee} ${seconds}s linear infinite`, animationDirection: reverse ? 'reverse' : 'normal', '@media (prefers-reduced-motion: reduce)': { animation: 'none', flexWrap: 'wrap', width: 'auto' } }}>
        {loop.map((x, k) => <SectorCard key={`${x.t}-${k}`} t={x.t} cap={x.cap} />)}
      </Box>
    </Box>
  );
}

export function IndustriesShowcase() {
  const ind = hub.industries;
  const all = [...ind.engagement.map((t) => ({ t })), ...ind.capability.map((t) => ({ t, cap: true }))];
  const half = Math.ceil(all.length / 2);
  return (
    <>
      <Box sx={{ mx: { xs: -2.5, md: -4 } }}>
        <Track items={all.slice(0, half)} seconds={38} />
        <Track items={all.slice(half)} seconds={44} reverse />
      </Box>
      <Box sx={{ mt: 3.5, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 1.5 }}>
        {[[ind.engagement.length, 'sectors with engagement experience'], [ind.capability.length, 'sector where capability is ready'], ['1', 'discipline across all of them: evidence']].map(([n, t]) => (
          <Box key={t} sx={{ display: 'flex', alignItems: 'baseline', gap: 1.25, p: 2, borderRadius: '16px', ...gradBorder('#fff', 0.35) }}>
            <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 30, lineHeight: 1, ...gradText }}>{n}</Typography>
            <Typography sx={{ fontFamily: T.text, fontSize: 13.5, color: T.body }}>{t}</Typography>
          </Box>
        ))}
      </Box>
    </>
  );
}
