'use client';
// Shared interaction pieces for the Company page: a 3D tilt card with a
// cursor spotlight, a magnetic hover wrapper, a scroll progress bar and a
// sticky section navigator. All respect prefers-reduced-motion and only
// react to fine pointers (mouse / trackpad), so touch scrolling is untouched.
import React, { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { T } from '../../Home/common';
import { getContent, useContent } from '../../../site/runtime';
import pageCopy from '../../../content/site';

const finePointer = () => typeof window !== 'undefined' && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;

/**
 * Card that tilts toward the cursor and shows a soft spotlight under it.
 * Writes CSS variables straight to the element (no React re-render per move).
 */
export function TiltCard({ children, max = 8, glow = 'rgb(var(--gx-accent-rgb) / .20)', sx, radius = '24px', ...rest }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const onMove = (e) => {
    if (reduce || !finePointer()) return;
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - py) * max}deg`);
    el.style.setProperty('--ry', `${(px - 0.5) * max}deg`);
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.setProperty('--glow', '1');
  };
  const onLeave = () => {
    const el = ref.current; if (!el) return;
    el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); el.style.setProperty('--glow', '0');
  };
  return (
    <Box ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}
      sx={{
        position: 'relative', height: '100%', borderRadius: radius, transformStyle: 'preserve-3d',
        transform: 'perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))',
        transition: 'transform .25s ease-out',
        '&::after': {
          content: '""', position: 'absolute', inset: 0, borderRadius: 'inherit', pointerEvents: 'none', zIndex: 3,
          background: `radial-gradient(380px circle at var(--mx,50%) var(--my,50%), ${glow}, transparent 45%)`,
          opacity: 'var(--glow,0)', transition: 'opacity .3s',
        },
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}

/** Element that drifts a little toward the cursor while hovered. */
export function Magnetic({ children, strength = 0.25, sx }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const onMove = (e) => {
    if (reduce || !finePointer()) return;
    const el = ref.current; const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = 'translate(0,0)'; };
  return (
    <Box ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} sx={{ display: 'inline-block', transition: 'transform .35s cubic-bezier(.22,1,.36,1)', ...sx }}>
      {children}
    </Box>
  );
}

/** Thin gradient bar at the top of the window that fills as you scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return (
    <Box component={motion.div} aria-hidden style={{ scaleX: x }}
      sx={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, zIndex: 1400, transformOrigin: '0 50%', background: 'linear-gradient(90deg,var(--gx-accent),var(--gx-teal),var(--gx-mint))', boxShadow: '0 0 12px rgb(var(--gx-accent-rgb) / .6)' }} />
  );
}

// Friendly names for common section ids; anything else is humanised.

const humanise = (id) => {
  const LABELS = getContent(pageCopy, 'labels');
  return LABELS[id] || id.replace(/[-_]+/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
};
const labelFor = (el) => el.dataset.navLabel || el.getAttribute('aria-label') || humanise(el.id);

/** Every top-level section with an id on the current page, in order. */
function discover() {
  const all = Array.from(document.querySelectorAll('section[id]'));
  // skip sections nested inside another listed section
  return all.filter((el) => !all.some((o) => o !== el && o.contains(el)))
    .filter((el) => el.offsetHeight > 120)
    .map((el) => ({ id: el.id, label: labelFor(el) }));
}

/**
 * Sticky dot navigator on the right edge (desktop). Pass `items`, or leave it
 * out to discover the page's sections (re-scanned on navigation and when
 * client-rendered content arrives). Hidden when a page has fewer than three.
 */
export function SectionNav({ items: given, pathKey }) {
  const tx = useContent(pageCopy, 'sectionNav');
  const [found, setFound] = useState([]);
  const items = given || found;
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (given) return undefined;
    let t;
    const scan = () => { clearTimeout(t); t = setTimeout(() => setFound((prev) => { const next = discover(); return JSON.stringify(next) === JSON.stringify(prev) ? prev : next; }), 250); };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { clearTimeout(t); mo.disconnect(); };
  }, [given, pathKey]);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return undefined;
    setActive((a) => a || items[0]?.id);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  if (items.length < 3) return null;
  return (
    <Box component="nav" aria-label={tx.pageSectionsAria}
      sx={{ position: 'fixed', right: 22, top: '50%', transform: 'translateY(-50%)', zIndex: 1200, display: { xs: 'none', lg: 'flex' }, flexDirection: 'column', gap: 1.25,
        p: 1, borderRadius: '999px', bgcolor: 'rgb(var(--gx-card-rgb) / .55)', backdropFilter: 'blur(10px)', border: `1px solid ${T.line}`, boxShadow: '0 10px 30px -18px rgb(var(--gx-dark-rgb) / .5)' }}>
      {items.map((it) => {
        const on = it.id === active;
        return (
          <Box component="a" key={it.id} href={`#${it.id}`} aria-label={it.label} aria-current={on ? 'true' : undefined}
            onClick={(e) => { e.preventDefault(); document.getElementById(it.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
            sx={{
              position: 'relative', display: 'grid', placeItems: 'center', width: 18, height: 18,
              '&::before': { content: '""', width: on ? 10 : 6, height: on ? 10 : 6, borderRadius: '50%', background: on ? T.gradient : 'rgb(var(--gx-shade-rgb) / .35)', boxShadow: on ? '0 0 0 4px rgb(var(--gx-accent-rgb) / .2)' : 'none', transition: 'all .3s' },
              '& .lbl': { position: 'absolute', right: 30, whiteSpace: 'nowrap', px: 1.25, py: 0.5, borderRadius: '8px', bgcolor: T.dark, color: 'var(--gx-onDark)', fontFamily: T.text, fontSize: 12, fontWeight: 600, opacity: 0, transform: 'translateX(6px)', transition: 'all .25s', pointerEvents: 'none' },
              '&:hover .lbl, &:focus-visible .lbl': { opacity: 1, transform: 'translateX(0)' },
              '&:focus-visible': { outline: `2px solid ${T.accent}`, borderRadius: '50%' },
            }}>
            <span className="lbl">{it.label}</span>
          </Box>
        );
      })}
    </Box>
  );
}
