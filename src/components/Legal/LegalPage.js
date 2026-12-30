'use client';
// Shared premium layout for /privacy-policy, /terms and /cookie-policy.
// The full text is always open (nothing hidden behind accordions), with a
// sticky contents rail that follows the scroll, a link per section and print.
import React, { useEffect, useRef, useState } from 'react';
import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { T, Eyebrow, Reveal } from '../Home/common';
import { fill, useContent } from '../../site/runtime';
import { Sec } from '../../site/SiteProvider';
import pageCopy from '../../content/legal';



const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
const darkPanel = `radial-gradient(480px 300px at 100% 0%, rgb(var(--gx-accent-rgb) / .32), transparent 60%), radial-gradient(360px 260px at 0% 100%, rgb(var(--gx-teal-rgb) / .25), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, var(--gx-dark3) 100%)`;
const dots = { position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(rgb(var(--gx-card-rgb) / .6) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)', pointerEvents: 'none' };
const body = { fontFamily: T.text, fontSize: { xs: 15.5, md: 16 }, lineHeight: 1.8, color: T.body };
const pad = (n) => String(n).padStart(2, '0');
const focus = { '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } };
const noPrint = { '@media print': { display: 'none !important' } };

function Block({ b }) {
  const tx = useContent(pageCopy, 'ui.block');
  if (typeof b === 'string') return <Typography sx={body}>{b}</Typography>;
  if (b.p) {
    const [phrase, href] = b.link;
    const i = b.p.indexOf(phrase);
    return <Typography sx={body}>{b.p.slice(0, i)}<Box component={NextLink} href={href} sx={{ color: T.accentDark, fontWeight: 600, textUnderlineOffset: '3px' }}>{phrase}</Box>{b.p.slice(i + phrase.length)}</Typography>;
  }
  if (b.h) return <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 600, fontSize: { xs: 17, md: 18.5 }, color: T.ink, pt: 1 }}>{b.h}</Typography>;
  if (b.list) return (
    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.25 }}>
      {b.list.map((t) => (
        <Box component="li" key={t} sx={{ ...body, display: 'flex', gap: 1.5, lineHeight: 1.65 }}>
          <Box aria-hidden sx={{ flexShrink: 0, mt: '2px', width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-accent-rgb) / .14)', color: T.accentDark }}><CheckRoundedIcon sx={{ fontSize: 15 }} /></Box>
          <span>{t}</span>
        </Box>
      ))}
    </Box>
  );
  if (b.defs) return (
    <Box component="dl" sx={{ m: 0, borderRadius: '18px', border: `1px solid ${T.lineSolid}`, overflow: 'hidden' }}>
      {b.defs.map(([t, d], i) => (
        <Box key={t} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '180px 1fr' }, gap: { xs: 0.5, sm: 2.5 }, px: { xs: 2, md: 2.5 }, py: 2, bgcolor: i % 2 ? 'var(--gx-card)' : 'var(--gx-field)', borderTop: i ? `1px solid ${T.lineSolid}` : 0 }}>
          <Box component="dt" sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 15, lineHeight: 1.6, color: T.accentDark }}>{t}</Box>
          <Box component="dd" sx={{ ...body, m: 0, fontSize: 15, lineHeight: 1.7 }}>{d}</Box>
        </Box>
      ))}
    </Box>
  );
  if (b.items) return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
      {b.items.map(([t, d], i) => (
        <Box key={t} sx={{ p: 2.5, borderRadius: '18px', bgcolor: 'var(--gx-field)', border: `1px solid ${T.lineSolid}`, ...(b.items.length % 2 && i === b.items.length - 1 ? { gridColumn: { sm: '1 / -1' } } : {}) }}>
          <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 16, color: T.ink, mb: 0.75 }}>{t}</Typography>
          <Typography sx={{ ...body, fontSize: 15, lineHeight: 1.7 }}>{d}</Typography>
        </Box>
      ))}
    </Box>
  );
  if (b.note) {
    const warn = b.tone === 'warn';
    const I = warn ? tx.warningAmberIcon : tx.infoIcon;
    return (
      <Box role="note" sx={{ display: 'flex', gap: 1.5, p: 2.25, borderRadius: '16px', bgcolor: warn ? 'var(--gx-warnBg)' : 'rgb(var(--gx-accent-rgb) / .09)', border: `1px solid ${warn ? 'var(--gx-warnLine)' : 'rgb(var(--gx-accent-rgb) / .28)'}` }}>
        <I sx={{ flexShrink: 0, fontSize: 21, mt: '2px', color: warn ? 'var(--gx-warnText)' : T.accentDark }} />
        <Typography sx={{ ...body, fontSize: 15, lineHeight: 1.65 }}><Box component="strong" sx={{ color: T.ink }}>{b.label}</Box> {b.note}</Typography>
      </Box>
    );
  }
  if (b.cookies) return (
    <Box sx={{ display: 'grid', gap: 2 }}>
      {b.cookies.map((c) => (
        <Box key={c.title} sx={{ borderRadius: '20px', border: `1px solid ${T.lineSolid}`, overflow: 'hidden' }}>
          <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 17, color: T.ink, px: 2.5, pt: 2.5, pb: 2 }}>{c.title}</Typography>
          <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, bgcolor: 'var(--gx-field)', borderBlock: `1px solid ${T.lineSolid}` }}>
            {[[tx.type, c.type], [tx.administeredBy, c.admin], [tx.duration, c.duration]].map(([k, v]) => (
              <Box key={k} sx={{ px: 2.5, py: 1.5 }}>
                <Box component="dt" sx={{ ...label, fontSize: 10.5, color: T.accentDark, mb: 0.25 }}>{k}</Box>
                <Box component="dd" sx={{ m: 0, fontFamily: T.text, fontWeight: 600, fontSize: 14.5, color: T.ink }}>{v}</Box>
              </Box>
            ))}
          </Box>
          <Box sx={{ p: 2.5 }}>
            <Typography sx={{ ...label, fontSize: 10.5, color: T.accentDark, mb: 0.5 }}>{tx.purpose}</Typography>
            <Typography sx={{ ...body, fontSize: 15, lineHeight: 1.7 }}>{c.purpose}</Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
  if (b.links) return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
      {b.links.map(([t, href]) => (
        <Box key={href} component="a" href={href} {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 2, borderRadius: '16px', border: `1px solid ${T.lineSolid}`, bgcolor: 'var(--gx-card)', textDecoration: 'none', transition: 'border-color .25s, transform .25s', '&:hover': { borderColor: T.accent, transform: 'translateY(-2px)' }, ...focus }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 15.5, color: T.ink }}>{t}</Box>
            <Box sx={{ fontFamily: T.text, fontSize: 13.5, color: T.accentDark }}>{b.cta}</Box>
          </Box>
          <ArrowOutwardRoundedIcon sx={{ fontSize: 19, color: T.accentDark }} />
        </Box>
      ))}
    </Box>
  );
  return null;
}

function CopyLink({ path, id, title }) {
  const tx = useContent(pageCopy, 'ui.copyLink');
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(`${window.location.origin}${path}#${id}`); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* clipboard unavailable */ }
  };
  return (
    <Box component="button" type="button" onClick={copy} aria-label={copied ? tx.linkCopiedAria : fill(tx.copyLinkToTitle, { title })} title={copied ? tx.linkCopied : tx.copyLink}
      sx={{ cursor: 'pointer', flexShrink: 0, width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', border: `1px solid ${T.lineSolid}`, bgcolor: 'var(--gx-card)', color: copied ? T.accentDark : T.muted, '&:hover': { color: T.accentDark, borderColor: T.accent }, ...focus, ...noPrint }}>
      {copied ? <CheckRoundedIcon sx={{ fontSize: 18 }} /> : <tx.linkIcon sx={{ fontSize: 18 }} />}
    </Box>
  );
}

export default function LegalPage({ name }) {
  const docs = useContent(pageCopy, 'docs');
  const doc = docs[name];
  const tx = useContent(pageCopy, 'ui.legalPage');
  const reduce = useReducedMotion();
  const [active, setActive] = useState(doc.sections[0]?.id);
  const [menu, setMenu] = useState(false);
  const refs = useRef({});

  useEffect(() => {
    // remember everything in the reading band: a callback only reports changes
    const inBand = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? inBand.add(e.target.id) : inBand.delete(e.target.id)));
      const first = doc.sections.find((s) => inBand.has(s.id));
      if (first) setActive(first.id);
    }, { rootMargin: '-176px 0px -55% 0px' });
    Object.values(refs.current).filter(Boolean).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [doc]);

  const go = (e, id) => {
    e.preventDefault();
    setMenu(false);
    window.history.replaceState(window.history.state, '', `#${id}`);
    // wait a frame so the mobile menu has started closing
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' }));
  };
  const at = Math.max(0, doc.sections.findIndex((s) => s.id === active));
  const words = doc.title.split(' ');
  const last = words.pop();

  return (
    <Box component="main" sx={{ bgcolor: 'var(--gx-page)' }}>
      {/* ── hero ── */}
      <Sec id="legal.hero"><Box component="section" aria-labelledby="legal-title" sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 13, md: 15 }, pb: { xs: 4, md: 6 }, background: 'radial-gradient(900px 520px at 50% -10%, rgb(var(--gx-accent-rgb) / .18), transparent 60%), linear-gradient(180deg, var(--gx-surface) 0%, var(--gx-card) 100%)', '@media print': { pt: 2, pb: 2, background: 'none' } }}>
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.55, backgroundImage: `linear-gradient(${T.lineSolid} 1px, transparent 1px), linear-gradient(90deg, ${T.lineSolid} 1px, transparent 1px)`, backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 50% 10%, #000 10%, transparent 65%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 10%, #000 10%, transparent 65%)', ...noPrint }} />
        <Box sx={{ position: 'relative', maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 }, textAlign: 'center' }}>
          <Reveal><Box sx={{ display: 'flex', justifyContent: 'center' }}><Eyebrow>{tx.legal}</Eyebrow></Box></Reveal>
          <Reveal delay={0.06}>
            <Typography component="h1" id="legal-title" sx={{ fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.08, fontSize: { xs: 36, sm: 48, md: 58 }, color: T.ink, mt: 1.5, mb: 2 }}>
              {words.join(' ')}{' '}<Box component="span" sx={{ background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{last}</Box>
            </Typography>
          </Reveal>
          <Reveal delay={0.1}><Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 18.5 }, lineHeight: 1.7, color: T.body, maxWidth: 620, mx: 'auto', mb: 3 }}>{doc.teaser}</Typography></Reveal>
          <Reveal delay={0.14}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 1.25, fontFamily: T.text, fontSize: 14, color: T.body }}>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, height: 40, px: 1.75, borderRadius: '999px', bgcolor: 'rgb(var(--gx-accent-rgb) / .1)', color: T.ink, fontWeight: 600 }}><tx.updateIcon sx={{ fontSize: 18, color: T.accentDark }} />{tx.updated}{' '}{doc.updated}</Box>
              <Box component="button" type="button" onClick={() => window.print()} sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.75, height: 40, px: 1.75, borderRadius: '999px', border: `1px solid ${T.lineSolid}`, bgcolor: 'var(--gx-card)', color: T.ink, fontFamily: T.text, fontWeight: 600, fontSize: 14, '&:hover': { borderColor: T.accent }, ...focus, ...noPrint }}><PrintOutlinedIcon sx={{ fontSize: 18, color: T.accentDark }} />{tx.print}</Box>
            </Box>
          </Reveal>
          {/* switch between the three documents */}
          <Reveal delay={0.18}>
            <Box component="nav" aria-label={tx.legalDocumentsAria} sx={{ mt: 4, display: { xs: 'grid', md: 'inline-flex' }, gridTemplateColumns: '1fr 1fr', gap: 0.5, p: 0.75, maxWidth: { xs: 420, md: 'none' }, mx: 'auto', boxSizing: 'border-box', borderRadius: { xs: '26px', md: '999px' }, bgcolor: 'rgb(var(--gx-card-rgb) / .9)', border: `1px solid ${T.lineSolid}`, boxShadow: '0 24px 50px -36px rgb(var(--gx-dark-rgb) / .55)', ...noPrint }}>
              {Object.values(docs).map((d) => {
                const on = d.key === doc.key; const I = d.tabIcon;
                return (
                  <Box key={d.key} component={NextLink} href={d.path} aria-current={on ? 'page' : undefined} sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 0.75, minHeight: 44, px: { xs: 1, md: 2.25 }, borderRadius: { xs: '20px', md: '999px' }, textDecoration: 'none', lineHeight: 1.25, whiteSpace: { md: 'nowrap' }, fontFamily: T.head, fontWeight: 600, fontSize: { xs: 13, md: 14 }, color: on ? 'var(--gx-onDark)' : T.ink, background: on ? `linear-gradient(135deg, ${T.dark}, var(--gx-dark3))` : 'transparent', transition: 'background-color .25s', '&:hover': on ? {} : { backgroundColor: 'rgb(var(--gx-accent-rgb) / .1)' }, ...focus }}>
                    <I sx={{ fontSize: 18, color: on ? 'var(--gx-mint)' : T.accentDark }} />{d.tab || d.title}
                  </Box>
                );
              })}
            </Box>
          </Reveal>
          {/* at a glance */}
          <Reveal delay={0.22}>
            <Box component="ul" aria-label={tx.atAGlanceAria} sx={{ listStyle: 'none', m: 0, mt: { xs: 3, md: 5 }, p: 0, display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' }, gap: { xs: 1.25, md: 2 }, textAlign: 'left' }}>
              {doc.glance.map(([icon, t, d]) => {
                const I = icon;
                return (
                  <Box component="li" key={t} sx={{ display: 'flex', gap: 1.75, p: { xs: 2, md: 2.5 }, borderRadius: '20px', bgcolor: 'rgb(var(--gx-card-rgb) / .88)', border: `1px solid ${T.lineSolid}`, boxShadow: '0 24px 50px -44px rgb(var(--gx-dark-rgb) / .7)' }}>
                    <Box aria-hidden sx={{ flexShrink: 0, width: 42, height: 42, borderRadius: '13px', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-accent-rgb) / .13)', color: T.accentDark }}><I sx={{ fontSize: 21 }} /></Box>
                    <Box>
                      <Box sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 15.5, lineHeight: 1.35, color: T.ink, mb: 0.25 }}>{t}</Box>
                      <Box sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.6, color: T.body }}>{d}</Box>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Reveal>
        </Box>
      </Box></Sec>

      {/* ── document ── */}
      <Box sx={{ bgcolor: T.surface, py: { xs: 4, md: 9 }, '@media print': { bgcolor: 'var(--gx-card)', py: 0 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 }, display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '300px minmax(0, 1fr)' }, gap: { xs: 2.5, md: 5 }, alignItems: 'start', '@media print': { display: 'block' } }}>
          {/* contents: rail on desktop */}
          <Box component="nav" aria-label={tx.onThisPageAria} sx={{ display: { xs: 'none', md: 'block' }, position: 'sticky', top: 104, ...noPrint }}>
            <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: '24px', background: darkPanel, color: 'var(--gx-onDark)', boxShadow: '0 40px 80px -50px rgb(var(--gx-dark-rgb) / .85)' }}>
              <Box aria-hidden sx={dots} />
              <Box sx={{ position: 'relative', p: 2, maxHeight: 'calc(100vh - 128px)', boxSizing: 'border-box', overflowY: 'auto', scrollbarWidth: 'thin', scrollbarColor: 'rgb(var(--gx-onDark-rgb) / .25) transparent' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', px: 1.25, pt: 0.75, mb: 1 }}>
                  <Box sx={{ ...label, color: 'var(--gx-mint)' }}>{tx.onThisPage}</Box>
                  <Box sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 600, color: 'rgb(var(--gx-onDark-rgb) / .7)' }}>{at + 1} / {doc.sections.length}</Box>
                </Box>
                {doc.sections.map((s, i) => {
                  const on = i === at;
                  return (
                    <Box key={s.id} component="a" href={`#${s.id}`} onClick={(e) => go(e, s.id)} aria-current={on ? 'location' : undefined}
                      sx={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: 1.25, px: 1.25, py: 1, borderRadius: '12px', textDecoration: 'none', color: on ? 'var(--gx-onDark)' : 'rgb(var(--gx-onDark-rgb) / .75)', fontFamily: T.text, fontWeight: on ? 600 : 500, fontSize: 14, lineHeight: 1.4, '&:hover': { color: 'var(--gx-onDark)' }, '&:focus-visible': { outline: '2px solid var(--gx-mint)', outlineOffset: -2 } }}>
                      {on && <Box component={motion.span} layoutId={`legal-rail-${doc.key}`} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 36 }} sx={{ position: 'absolute', inset: 0, borderRadius: '12px', bgcolor: 'rgb(var(--gx-mint-rgb) / .14)', border: '1px solid rgb(var(--gx-mint-rgb) / .3)' }} />}
                      <Box component="span" sx={{ position: 'relative', fontFamily: T.head, fontWeight: 700, fontSize: 12, color: on ? 'var(--gx-mint)' : 'rgb(var(--gx-onDark-rgb) / .5)' }}>{pad(i + 1)}</Box>
                      <Box component="span" sx={{ position: 'relative' }}>{s.title}</Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </Box>

          {/* contents: drop-down on mobile */}
          <Box component="nav" aria-label={tx.onThisPageAria} sx={{ display: { xs: 'block', md: 'none' }, position: 'sticky', top: 92, zIndex: 5, ...noPrint }}>
            <Box component="button" type="button" onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-controls="legal-contents"
              sx={{ cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', gap: 1.25, minHeight: 52, px: 2, py: 1, borderRadius: '18px', border: 0, background: darkPanel, color: 'var(--gx-onDark)', textAlign: 'left', boxShadow: '0 20px 36px -22px rgb(var(--gx-dark-rgb) / .9)', ...focus }}>
              <Box component="span" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 13, color: 'var(--gx-mint)' }}>{at + 1}/{doc.sections.length}</Box>
              <Box component="span" sx={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: T.head, fontWeight: 600, fontSize: 14.5 }}>{doc.sections[at]?.title}</Box>
              <ExpandMoreRoundedIcon sx={{ transition: 'transform .25s', transform: menu ? 'rotate(180deg)' : 'none' }} />
            </Box>
            <AnimatePresence>
              {menu && (
                <Box id="legal-contents" component={motion.div} initial={reduce ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}
                  sx={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0, maxHeight: '58vh', overflowY: 'auto', p: 1, borderRadius: '18px', bgcolor: 'var(--gx-card)', border: `1px solid ${T.lineSolid}`, boxShadow: '0 40px 70px -30px rgb(var(--gx-dark-rgb) / .5)' }}>
                  {doc.sections.map((s, i) => (
                    <Box key={s.id} component="a" href={`#${s.id}`} onClick={(e) => go(e, s.id)} sx={{ display: 'flex', gap: 1.25, px: 1.5, py: 1.4, borderRadius: '12px', textDecoration: 'none', fontFamily: T.text, fontWeight: i === at ? 600 : 500, fontSize: 15, lineHeight: 1.4, color: T.ink, bgcolor: i === at ? 'rgb(var(--gx-accent-rgb) / .1)' : 'transparent' }}>
                      <Box component="span" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 12.5, color: T.accentDark, pt: '2px' }}>{pad(i + 1)}</Box>{s.title}
                    </Box>
                  ))}
                </Box>
              )}
            </AnimatePresence>
          </Box>

          {/* sections */}
          <Box sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: { xs: 2, md: 2.5 }, '@media print': { display: 'block' } }}>
            {doc.sections.map((s, i) => {
              const I = s.icon;
              return (
                <Box key={s.id} id={s.id} ref={(el) => { refs.current[s.id] = el; }} component="article" aria-labelledby={`${s.id}-title`}
                  sx={{ position: 'relative', overflow: 'hidden', scrollMarginTop: { xs: 184, md: 110 }, p: { xs: 2.5, sm: 3.5, md: 4.5 }, borderRadius: { xs: '22px', md: '28px' }, bgcolor: 'var(--gx-card)', border: `1px solid ${T.lineSolid}`, boxShadow: '0 30px 60px -52px rgb(var(--gx-dark-rgb) / .6)', '@media print': { border: 0, boxShadow: 'none', px: 0, py: 1.5 } }}>
                  <Box aria-hidden sx={{ position: 'absolute', top: { xs: -6, md: -14 }, right: { xs: 66, md: 92 }, fontFamily: T.head, fontWeight: 800, fontSize: { xs: 78, md: 124 }, lineHeight: 1, letterSpacing: '-.05em', color: 'rgb(var(--gx-accent-rgb) / .07)', pointerEvents: 'none', ...noPrint }}>{pad(i + 1)}</Box>
                  <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: { xs: 1.5, md: 2 }, mb: 2.5 }}>
                    <Box sx={{ flexShrink: 0, width: 48, height: 48, borderRadius: '15px', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', boxShadow: '0 12px 24px -12px rgb(var(--gx-accent-rgb) / .8)', ...noPrint }}><I sx={{ fontSize: 23 }} /></Box>
                    <Typography component="h2" id={`${s.id}-title`} sx={{ flex: 1, minWidth: 0, fontFamily: T.head, fontWeight: 700, fontSize: { xs: 20, md: 25 }, lineHeight: 1.25, color: T.ink }}>{s.title}</Typography>
                    <CopyLink path={doc.path} id={s.id} title={s.title} />
                  </Box>
                  <Box sx={{ position: 'relative', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 2 }}>
                    {s.blocks.map((b, k) => <Block key={k} b={b} />)}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>

      {/* ── contact ── */}
      <Sec id="legal.contact"><Box component="section" aria-labelledby="legal-contact" sx={{ bgcolor: 'var(--gx-mintBand)', py: { xs: 7, md: 9 }, '@media print': { bgcolor: 'var(--gx-card)', py: 2 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 } }}>
          <Reveal>
            <Box sx={{ position: 'relative', overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1.3fr .7fr' }, gap: 4, alignItems: 'center', px: { xs: 3, md: 7 }, py: { xs: 5, md: 6 }, borderRadius: '32px', background: darkPanel, color: 'var(--gx-onDark)', boxShadow: '0 50px 100px -60px rgb(var(--gx-dark-rgb) / .9)', '@media print': { background: 'none', color: '#000', p: 0, boxShadow: 'none' } }}>
              <Box aria-hidden sx={dots} />
              <Box sx={{ position: 'relative' }}>
                <Typography component="h2" id="legal-contact" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 27, md: 36 }, lineHeight: 1.15, mb: 1.5 }}>{doc.contact.title}</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 16.5, lineHeight: 1.7, opacity: 0.82, maxWidth: 580 }}>{doc.contact.text}</Typography>
                {doc.contact.address && <Box sx={{ mt: 2, display: 'flex', gap: 1, fontFamily: T.text, fontSize: 15, lineHeight: 1.6, opacity: 0.9 }}><tx.placeIcon sx={{ fontSize: 20, color: 'var(--gx-mint)', mt: '2px' }} />{doc.contact.address}</Box>}
              </Box>
              <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 1.25, alignItems: { xs: 'stretch', md: 'flex-end' } }}>
                <Box component="a" href={`mailto:${doc.contact.email}`} sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1, height: 54, px: 3, borderRadius: '999px', background: T.gradient, color: 'var(--gx-onDark)', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 15.5, boxShadow: '0 18px 34px -14px rgb(var(--gx-accent-rgb) / .85)', transition: 'transform .25s', '&:hover': { transform: 'translateY(-2px)' }, '@media print': { color: '#000' } }}>
                  <tx.mailIcon sx={{ fontSize: 19 }} />{doc.contact.email}
                </Box>
                {doc.contact.page && (
                  <Box component={NextLink} href={tx.contactUsLink} sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1, height: 50, px: 2.5, borderRadius: '999px', border: '1.5px solid rgb(var(--gx-onDark-rgb) / .3)', color: 'inherit', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 14.5, '&:hover': { borderColor: 'var(--gx-mint)' } }}>
                    {doc.contact.page}<ArrowForwardRoundedIcon sx={{ fontSize: 18, color: 'var(--gx-mint)' }} />
                  </Box>
                )}
              </Box>
            </Box>
          </Reveal>
          <Typography sx={{ mt: 3, mx: 'auto', maxWidth: 760, textAlign: 'center', fontFamily: T.text, fontSize: 13.5, lineHeight: 1.6, color: T.body }}>{doc.footnote}</Typography>
        </Box>
      </Box></Sec>
    </Box>
  );
}
