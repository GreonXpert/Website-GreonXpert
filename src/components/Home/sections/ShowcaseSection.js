'use client';
// 5. Product showcase — 4–6 highlights, one screen + one line each.
// Desktop: tab list + a 3D-tilted browser "device" that follows the cursor,
// with animated screen transitions and floating badges. Phone: expandable list.
// Items come from admin → Website → Product highlights; until those are
// uploaded, bundled product images stand in. No auto-advance (brief rule).
import React, { useRef, useState } from 'react';
import { Box, Typography, useMediaQuery } from '@mui/material';
import { keyframes } from '@emotion/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';
import { T, Section, SectionHeader, Note } from '../common';
import { imageUrl } from '../../../utils/imageUrl';
import zc1 from '../../../assests/Solutions/ZeroCarbon/1.png';
import zc2 from '../../../assests/Solutions/ZeroCarbon/2.png';
import zc4 from '../../../assests/Solutions/ZeroCarbon/4.png';
import esg2 from '../../../assests/Solutions/ESGLink/2.jpg';

// Stand-ins until real product highlights are uploaded in admin. trimTop hides
// the browser bar captured in the original screenshots (as % of image width).
const FALLBACK = [
  { title: 'Scope 1–3 breakdown', description: 'Total emissions split by scope and source, with each figure traceable.', src: zc2, trimTop: 6.8 },
  { title: 'Emission sources & trends', description: 'Month-by-month trends for every emission source.', src: zc1, trimTop: 6.8 },
  { title: 'Monitoring dashboard', description: 'Activity data from connected sources in one management view.', src: zc4, trimTop: 6.8 },
  { title: 'BRSR reporting', description: 'Section-by-section BRSR progress on one governed data foundation.', src: esg2, trimTop: 0 },
];

const bob = keyframes`0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}`;
const sweep = keyframes`0%{transform:translateX(-120%)}100%{transform:translateX(120%)}`;

function ScreenImage({ item }) {
  return (
    <Box sx={{ aspectRatio: '16 / 10', overflow: 'hidden', bgcolor: '#F6FAF9' }}>
      <Box component="img" src={item.src} alt={`${item.title} screen`} loading="lazy"
        // box is 16:10, so trimTop% of width = trimTop / 0.625 % of height
        sx={{ display: 'block', width: '100%', height: `${100 + (item.trimTop || 0) / 0.625}%`, mt: item.trimTop ? `-${item.trimTop}%` : 0, objectFit: 'cover', objectPosition: 'top' }} />
    </Box>
  );
}

/** Browser-style device frame with animated screen swap. */
function Device({ item, index, total, tilt = true }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const color = item.color || T.accent;
  const onMove = (e) => {
    const el = ref.current;
    if (!el || !tilt || reduce || !window.matchMedia('(hover: hover)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(6 - y * 8).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(-8 + x * 12).toFixed(2)}deg`);
  };
  const onLeave = () => { const el = ref.current; if (el) { el.style.setProperty('--rx', '6deg'); el.style.setProperty('--ry', '-8deg'); } };

  return (
    <Box sx={{ position: 'relative', perspective: tilt ? '1600px' : 'none', py: tilt ? 3 : 0 }} onMouseMove={onMove} onMouseLeave={onLeave}>
      {/* glow under the device */}
      <Box aria-hidden sx={{ position: 'absolute', left: '10%', right: '10%', bottom: tilt ? -6 : -12, height: 60, borderRadius: '50%', background: `radial-gradient(closest-side, ${color}55, transparent)`, filter: 'blur(12px)' }} />
      <Box
        ref={ref}
        sx={{
          '--rx': tilt ? '6deg' : '0deg', '--ry': tilt ? '-8deg' : '0deg',
          position: 'relative', borderRadius: '18px', overflow: 'hidden', bgcolor: '#fff',
          border: '1px solid rgba(14,90,74,.14)',
          boxShadow: '0 40px 80px -40px rgba(11,36,32,.55), 0 12px 30px -18px rgba(11,36,32,.35)',
          transform: 'rotateX(var(--rx)) rotateY(var(--ry))', transition: 'transform .35s ease-out',
        }}
      >
        {/* browser chrome */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.75, py: 1.1, bgcolor: '#F3F7F6', borderBottom: '1px solid #E3ECE9' }}>
          {['#FF6159', '#FFBD2E', '#28C941'].map((c) => <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c }} />)}
          <Box sx={{ ml: 1.5, flex: 1, maxWidth: 320, px: 1.5, py: 0.4, borderRadius: '8px', bgcolor: '#fff', border: '1px solid #E3ECE9', fontFamily: T.text, fontSize: 11.5, color: T.muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            app.greonxpert.com · {item.title}
          </Box>
          <Box sx={{ ml: 'auto', fontFamily: T.text, fontSize: 11, fontWeight: 700, color: T.muted, letterSpacing: '.08em' }}>
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </Box>
        </Box>
        {/* screen with animated swap */}
        <Box sx={{ position: 'relative', overflow: 'hidden' }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.985, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={reduce ? undefined : { opacity: 0, y: -18, scale: 0.99, filter: 'blur(6px)' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ScreenImage item={item} />
            </motion.div>
          </AnimatePresence>
          {/* light sweep */}
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(100deg, transparent 40%, rgba(255,255,255,.35) 50%, transparent 60%)', animation: reduce ? 'none' : `${sweep} 6s ease-in-out infinite` }} />
        </Box>
      </Box>

      {/* floating badges */}
      {tilt && (
        <>
          <Box sx={{ position: 'absolute', top: 2, right: { md: -10, lg: -24 }, display: 'flex', alignItems: 'center', gap: 1, px: 1.75, py: 1, borderRadius: '14px', bgcolor: 'rgba(255,255,255,.92)', backdropFilter: 'blur(10px)', border: `1px solid ${T.line}`, boxShadow: T.shadow, animation: reduce ? 'none' : `${bob} 5s ease-in-out infinite` }}>
            <Box sx={{ width: 30, height: 30, borderRadius: '10px', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff' }}><VerifiedRoundedIcon sx={{ fontSize: 18 }} /></Box>
            <Box>
              <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 13, color: T.ink, lineHeight: 1.2 }}>Traceable</Typography>
              <Typography sx={{ fontFamily: T.text, fontSize: 11, color: T.muted }}>source · factor · approver</Typography>
            </Box>
          </Box>
          <Box sx={{ position: 'absolute', bottom: 18, left: { md: -12, lg: -30 }, display: 'flex', alignItems: 'center', gap: 1, px: 1.75, py: 1, borderRadius: '14px', bgcolor: 'rgba(255,255,255,.92)', backdropFilter: 'blur(10px)', border: `1px solid ${T.line}`, boxShadow: T.shadow, animation: reduce ? 'none' : `${bob} 6s ease-in-out 1.2s infinite` }}>
            <Box sx={{ width: 30, height: 30, borderRadius: '10px', display: 'grid', placeItems: 'center', bgcolor: `${color}22`, color: T.accentDark }}><TimelineRoundedIcon sx={{ fontSize: 18 }} /></Box>
            <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 13, color: T.ink, maxWidth: 170 }}>{item.title}</Typography>
          </Box>
        </>
      )}
    </Box>
  );
}

export default function ShowcaseSection({ showcase, features }) {
  const isMobile = useMediaQuery('(max-width:899px)');
  const items = (features.length
    ? features.map((f) => ({ title: f.title, description: f.description, src: imageUrl(f.imageUrl), color: f.colorHex }))
    : FALLBACK).slice(0, 6);
  const [active, setActive] = useState(0);
  const idx = Math.min(Math.max(active, 0), items.length - 1);
  if (!items.length) return null;

  return (
    <Section id="showcase" tone="surface" orbs>
      <SectionHeader id="showcase" eyebrow={showcase.eyebrow} headline={showcase.headline} teaser={showcase.teaser} />

      {isMobile ? (
        <Box sx={{ display: 'grid', gap: 1.25 }}>
          {items.map((it, i) => {
            const open = active === i;
            return (
              <Box key={it.title} sx={{ borderRadius: '18px', bgcolor: open ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.6)', border: `1px solid ${open ? 'rgba(26,201,159,.45)' : T.line}`, boxShadow: open ? T.shadow : 'none', overflow: 'hidden', transition: 'all .3s ease' }}>
                <Box component="button" type="button" aria-expanded={open} onClick={() => setActive(open ? -1 : i)}
                  sx={{ all: 'unset', boxSizing: 'border-box', width: '100%', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1.5, px: 2, py: 1.75, '&:focus-visible': { outline: `2px solid ${T.accent}` } }}>
                  <Box sx={{ width: 30, height: 30, flexShrink: 0, borderRadius: '10px', display: 'grid', placeItems: 'center', background: open ? T.gradient : 'rgba(26,201,159,.12)', color: open ? '#fff' : T.accentDark, fontFamily: T.head, fontWeight: 700, fontSize: 13 }}>{i + 1}</Box>
                  <Typography sx={{ flex: 1, fontFamily: T.head, fontWeight: 600, fontSize: 16, color: T.ink }}>{it.title}</Typography>
                  <ExpandMoreRoundedIcon sx={{ color: T.muted, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .3s' }} />
                </Box>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div key="body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} style={{ overflow: 'hidden' }}>
                      <Box sx={{ px: 2, pb: 2.25 }}>
                        <Typography sx={{ fontFamily: T.text, fontSize: 14.5, color: T.body, mb: 2, lineHeight: 1.6 }}>{it.description}</Typography>
                        <Device item={it} index={i} total={items.length} tilt={false} />
                      </Box>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Box>
            );
          })}
        </Box>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: { md: '300px 1fr', lg: '340px 1fr' }, gap: { md: 4, lg: 6 }, alignItems: 'center' }}>
          <Box role="tablist" aria-label="Product highlights" aria-orientation="vertical" sx={{ position: 'relative', display: 'grid', gap: 1 }}>
            {/* progress rail */}
            <Box aria-hidden sx={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: 3, borderRadius: 2, bgcolor: 'rgba(26,201,159,.15)' }}>
              <Box sx={{ width: '100%', borderRadius: 2, background: T.gradient, height: `${((idx + 1) / items.length) * 100}%`, transition: 'height .5s cubic-bezier(.22,1,.36,1)' }} />
            </Box>
            {items.map((it, i) => {
              const on = i === idx;
              return (
                <Box key={it.title} component="button" type="button" role="tab" id={`showcase-tab-${i}`} aria-selected={on} aria-controls="showcase-panel"
                  onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
                  sx={{ all: 'unset', boxSizing: 'border-box', position: 'relative', ml: 2, cursor: 'pointer', borderRadius: '16px', px: 2.25, py: 1.75, '&:focus-visible': { outline: `2px solid ${T.accent}` } }}>
                  {on && (
                    <Box component={motion.div} layoutId="showcase-active" transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      sx={{ position: 'absolute', inset: 0, borderRadius: '16px', bgcolor: 'rgba(255,255,255,.95)', border: '1px solid rgba(26,201,159,.35)', boxShadow: T.shadow }} />
                  )}
                  <Box sx={{ position: 'relative', display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                    <Box sx={{ width: 28, height: 28, flexShrink: 0, borderRadius: '9px', display: 'grid', placeItems: 'center', background: on ? T.gradient : 'rgba(26,201,159,.12)', color: on ? '#fff' : T.accentDark, fontFamily: T.head, fontWeight: 700, fontSize: 12.5, transition: 'all .3s' }}>{i + 1}</Box>
                    <Box>
                      <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 16, color: on ? T.ink : T.body, transition: 'color .3s' }}>{it.title}</Typography>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} style={{ overflow: 'hidden' }}>
                            <Typography sx={{ fontFamily: T.text, fontSize: 14, color: T.body, mt: 0.5, lineHeight: 1.55 }}>{it.description}</Typography>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
          <Box role="tabpanel" id="showcase-panel" aria-labelledby={`showcase-tab-${idx}`}>
            <Device item={items[idx]} index={idx} total={items.length} />
          </Box>
        </Box>
      )}

      <Note sx={{ mt: 4 }}>{showcase.caption}</Note>
    </Section>
  );
}
