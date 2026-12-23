'use client';
// /faq — premium FAQ: search with highlighted matches, a sticky topic rail
// that follows the scroll, animated accordions with shareable links per
// question, expand/collapse all, and a closing "still have questions" panel.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import LinkRoundedIcon from '@mui/icons-material/LinkRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import UnfoldMoreRoundedIcon from '@mui/icons-material/UnfoldMoreRounded';
import UnfoldLessRoundedIcon from '@mui/icons-material/UnfoldLessRounded';
import BusinessRoundedIcon from '@mui/icons-material/BusinessRounded';
import EnergySavingsLeafOutlinedIcon from '@mui/icons-material/EnergySavingsLeafOutlined';
import MemoryRoundedIcon from '@mui/icons-material/MemoryRounded';
import IntegrationInstructionsOutlinedIcon from '@mui/icons-material/IntegrationInstructionsOutlined';
import RequestQuoteOutlinedIcon from '@mui/icons-material/RequestQuoteOutlined';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import MailRoundedIcon from '@mui/icons-material/MailRounded';
import { T, Eyebrow, Reveal } from '../Home/common';
import { gradBorder } from '../Solutions/shared';
import { FAQ, FAQ_UPDATED } from '../../data/faqContent';

const ICONS = { business: BusinessRoundedIcon, eco: EnergySavingsLeafOutlinedIcon, tech: MemoryRoundedIcon, integration: IntegrationInstructionsOutlinedIcon, pricing: RequestQuoteOutlinedIcon, support: SupportAgentRoundedIcon };
const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
const darkPanel = `radial-gradient(480px 300px at 100% 0%, rgba(26,201,159,.32), transparent 60%), radial-gradient(360px 260px at 0% 100%, rgba(46,139,139,.25), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, #0A3D34 100%)`;
const dots = { position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(rgba(255,255,255,.6) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)', pointerEvents: 'none' };
const pad = (n) => String(n).padStart(2, '0');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60);
const EMAIL = 'info@greonxpert.com';
const ALL = FAQ.flatMap((c) => c.items.map((it, i) => ({ ...it, cat: c.key, id: `${c.key}-${slug(it.q)}`, n: i + 1 })));
const TOTAL = ALL.length;

function Highlight({ text, q }) {
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return text;
  return <>{text.slice(0, i)}<Box component="mark" sx={{ bgcolor: 'rgba(26,201,159,.25)', color: 'inherit', borderRadius: '4px', px: '2px' }}>{text.slice(i, i + q.length)}</Box><Highlight text={text.slice(i + q.length)} q={q} /></>;
}

function Item({ it, open, onToggle, q, reduce }) {
  const [copied, setCopied] = useState(false);
  const copy = async (e) => {
    e.stopPropagation();
    try { await navigator.clipboard.writeText(`${window.location.origin}/faq#${it.id}`); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* ignore */ }
  };
  return (
    <Box id={it.id} sx={{ scrollMarginTop: 110, borderRadius: '20px', overflow: 'hidden', transition: 'box-shadow .3s, background-color .3s',
      ...(open ? { ...gradBorder('#fff', 0.5), boxShadow: '0 30px 60px -44px rgba(6,46,40,.65)' } : { bgcolor: '#fff', border: `1px solid ${T.lineSolid}`, '&:hover': { borderColor: 'rgba(26,201,159,.45)' } }) }}>
      <Box component="h3" sx={{ m: 0 }}>
        <Box component="button" type="button" onClick={onToggle} aria-expanded={open} aria-controls={`${it.id}-a`}
          sx={{ cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', gap: 2, p: { xs: 2.25, md: 2.75 }, border: 0, bgcolor: 'transparent', textAlign: 'left', '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: -3, borderRadius: '20px' } }}>
          <Box component="span" sx={{ flexShrink: 0, fontFamily: T.head, fontWeight: 700, fontSize: 13, color: open ? T.accentDark : T.muted, width: 26 }}>{pad(it.n)}</Box>
          <Box component="span" sx={{ flex: 1, fontFamily: T.head, fontWeight: 600, fontSize: { xs: 16, md: 17.5 }, lineHeight: 1.4, color: T.ink }}><Highlight text={it.q} q={q} /></Box>
          <Box component="span" sx={{ flexShrink: 0, width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center', transition: 'all .3s', transform: open ? 'rotate(45deg)' : 'none', ...(open ? { background: T.gradient, color: '#fff', boxShadow: '0 10px 20px -10px rgba(26,201,159,.9)' } : { bgcolor: 'rgba(26,201,159,.1)', color: T.accentDark }) }}><AddRoundedIcon sx={{ fontSize: 22 }} /></Box>
        </Box>
      </Box>
      <AnimatePresence initial={false}>
        {open && (
          <Box component={motion.div} id={`${it.id}-a`} role="region" key="a" initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} sx={{ overflow: 'hidden' }}>
            <Box sx={{ px: { xs: 2.25, md: 2.75 }, pb: { xs: 2.25, md: 2.75 }, pl: { xs: 2.25, md: 'calc(22px + 26px + 16px)' } }}>
              <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.8, color: T.body, mb: 1.5 }}><Highlight text={it.a} q={q} /></Typography>
              <Box component="button" type="button" onClick={copy} sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.6, px: 1.25, py: 0.6, borderRadius: '999px', border: `1px solid ${T.lineSolid}`, bgcolor: '#F7FBFA', color: copied ? T.accentDark : T.muted, fontFamily: T.text, fontSize: 12.5, fontWeight: 600, '&:hover': { color: T.accentDark, borderColor: 'rgba(26,201,159,.45)' } }}>
                {copied ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : <LinkRoundedIcon sx={{ fontSize: 15 }} />}{copied ? 'Link copied' : 'Copy link'}
              </Box>
            </Box>
          </Box>
        )}
      </AnimatePresence>
    </Box>
  );
}

export default function FaqPage() {
  const reduce = useReducedMotion();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(() => new Set([ALL[0].id]));
  const [active, setActive] = useState(FAQ[0].key);
  const groupRefs = useRef({});

  const query = q.trim();
  const groups = useMemo(() => {
    const s = query.toLowerCase();
    return FAQ.map((c) => ({ ...c, list: ALL.filter((it) => it.cat === c.key && (!s || `${it.q} ${it.a}`.toLowerCase().includes(s))) })).filter((c) => c.list.length);
  }, [query]);
  const hits = groups.reduce((n, g) => n + g.list.length, 0);

  // while searching, open every matching answer so the highlights show
  useEffect(() => {
    if (!query) return;
    const t = setTimeout(() => setOpen(new Set(groups.flatMap((g) => g.list.map((it) => it.id)))), 180);
    return () => clearTimeout(t);
  }, [query, groups]);

  // deep link #question-id opens and scrolls to it
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id && ALL.some((it) => it.id === id)) {
      setOpen((p) => new Set(p).add(id));
      // jump (not smooth) once the page has settled; re-check in case layout shifted
      const jump = () => { const el = document.getElementById(id); if (el && Math.abs(el.getBoundingClientRect().top - 110) > 40) el.scrollIntoView({ behavior: 'instant', block: 'start' }); };
      const t1 = setTimeout(jump, 450);
      const t2 = setTimeout(jump, 1200);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
    return undefined;
  }, []);

  // topic rail follows the scroll
  useEffect(() => {
    const els = Object.values(groupRefs.current).filter(Boolean);
    if (!els.length) return undefined;
    // remember everything in the reading band: a callback only reports changes
    const inBand = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? inBand.add(e.target.dataset.key) : inBand.delete(e.target.dataset.key)));
      const first = groups.find((g) => inBand.has(g.key));
      if (first) setActive(first.key);
    }, { rootMargin: '-120px 0px -55% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [groups]);

  const toggle = (id) => setOpen((p) => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const visibleIds = groups.flatMap((g) => g.list.map((it) => it.id));
  const allOpen = visibleIds.length > 0 && visibleIds.every((id) => open.has(id));
  const go = (key) => groupRefs.current[key]?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

  return (
    <Box component="main" sx={{ bgcolor: '#fff' }}>
      {/* ── hero ── */}
      <Box component="section" aria-labelledby="faq-title" sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 14, md: 16 }, pb: { xs: 7, md: 9 }, background: 'radial-gradient(900px 520px at 50% -10%, rgba(26,201,159,.18), transparent 60%), linear-gradient(180deg, #F3FBF8 0%, #FFFFFF 100%)' }}>
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.55, backgroundImage: `linear-gradient(${T.lineSolid} 1px, transparent 1px), linear-gradient(90deg, ${T.lineSolid} 1px, transparent 1px)`, backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 50% 10%, #000 10%, transparent 65%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 10%, #000 10%, transparent 65%)' }} />
        <Box sx={{ position: 'relative', maxWidth: 860, mx: 'auto', px: { xs: 2.5, sm: 3 }, textAlign: 'center' }}>
          <Reveal><Box sx={{ display: 'flex', justifyContent: 'center' }}><Eyebrow>FAQ</Eyebrow></Box></Reveal>
          <Reveal delay={0.06}>
            <Typography component="h1" id="faq-title" sx={{ fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.06, fontSize: { xs: 38, sm: 50, md: 62 }, color: T.ink, mt: 1.5, mb: 2 }}>
              Questions,{' '}<Box component="span" sx={{ background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>answered.</Box>
            </Typography>
          </Reveal>
          <Reveal delay={0.1}><Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 18.5 }, lineHeight: 1.7, color: T.body, maxWidth: 620, mx: 'auto', mb: 4 }}>Everything you need to know about GreOn Xpert’s environmental solutions and services — {TOTAL} answers across {FAQ.length} topics.</Typography></Reveal>
          <Reveal delay={0.14}>
            <Box sx={{ position: 'relative', maxWidth: 640, mx: 'auto', borderRadius: '22px', ...gradBorder('#fff', 0.5), boxShadow: '0 30px 60px -40px rgba(6,46,40,.6)', '&:focus-within': { boxShadow: '0 0 0 5px rgba(26,201,159,.16), 0 30px 60px -40px rgba(6,46,40,.6)' } }}>
              <SearchRoundedIcon sx={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', fontSize: 24, color: T.accentDark }} />
              <Box component="input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions, e.g. “integration” or “BRSR”" aria-label="Search the FAQ"
                sx={{ width: '100%', boxSizing: 'border-box', height: 64, pl: 7, pr: q ? 7 : 2.5, border: 0, outline: 0, bgcolor: 'transparent', borderRadius: '22px', fontFamily: T.text, fontSize: 16.5, color: T.ink, '&::-webkit-search-cancel-button': { display: 'none' } }} />
              {q && <Box component="button" type="button" onClick={() => setQ('')} aria-label="Clear search" sx={{ cursor: 'pointer', position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', width: 36, height: 36, borderRadius: '50%', border: 0, display: 'grid', placeItems: 'center', bgcolor: 'rgba(26,201,159,.1)', color: T.accentDark }}><CloseRoundedIcon sx={{ fontSize: 19 }} /></Box>}
            </Box>
            <Typography aria-live="polite" sx={{ mt: 1.5, fontFamily: T.text, fontSize: 13.5, color: T.muted, minHeight: 20 }}>{query ? (hits ? `${hits} answer${hits > 1 ? 's' : ''} match “${query}”` : `No answers match “${query}”`) : ''}</Typography>
          </Reveal>
          <Reveal delay={0.18}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1, mt: 2 }}>
              {FAQ.map((c) => { const I = ICONS[c.icon]; return (
                <Box key={c.key} component="button" type="button" onClick={() => { setQ(''); setTimeout(() => go(c.key), 30); }} sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1.5, height: 38, borderRadius: '999px', border: `1px solid ${T.lineSolid}`, bgcolor: 'rgba(255,255,255,.85)', color: T.ink, fontFamily: T.head, fontWeight: 600, fontSize: 13.5, transition: 'all .25s', '&:hover': { borderColor: T.accent, transform: 'translateY(-1px)' } }}>
                  <I sx={{ fontSize: 17, color: T.accentDark }} />{c.title}
                </Box>
              ); })}
            </Box>
          </Reveal>
        </Box>
      </Box>

      {/* ── questions ── */}
      <Box component="section" aria-label="Questions" sx={{ bgcolor: T.surface, py: { xs: 6, md: 9 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '300px 1fr' }, gap: { xs: 3, md: 5 }, alignItems: 'start' }}>
          {/* topic rail */}
          <Box component="nav" aria-label="FAQ topics" sx={{ display: { xs: 'none', md: 'block' }, position: 'sticky', top: 104 }}>
            <Box sx={{ position: 'relative', overflow: 'hidden', p: 2, borderRadius: '24px', background: darkPanel, color: '#fff', boxShadow: '0 40px 80px -50px rgba(6,46,40,.85)' }}>
              <Box aria-hidden sx={dots} />
              <Typography sx={{ ...label, position: 'relative', color: '#3EE0B5', px: 1.25, pt: 0.75, mb: 1.25 }}>Topics</Typography>
              <Box sx={{ position: 'relative', display: 'grid', gap: 0.5 }}>
                {FAQ.map((c, i) => {
                  const I = ICONS[c.icon]; const g = groups.find((x) => x.key === c.key); const on = active === c.key && !!g;
                  return (
                    <Box key={c.key} component="button" type="button" onClick={() => go(c.key)} disabled={!g} aria-current={on ? 'true' : undefined}
                      sx={{ position: 'relative', cursor: g ? 'pointer' : 'default', display: 'flex', alignItems: 'center', gap: 1.25, p: 1.25, border: 0, borderRadius: '14px', bgcolor: 'transparent', color: g ? '#fff' : 'rgba(255,255,255,.35)', textAlign: 'left', fontFamily: T.head, fontWeight: 600, fontSize: 14, '&:hover': { bgcolor: g && !on ? 'rgba(255,255,255,.06)' : undefined } }}>
                      {on && <Box component={motion.span} layoutId="faq-rail" transition={{ type: 'spring', stiffness: 400, damping: 36 }} sx={{ position: 'absolute', inset: 0, borderRadius: '14px', bgcolor: 'rgba(62,224,181,.14)', border: '1px solid rgba(62,224,181,.3)' }} />}
                      <Box sx={{ position: 'relative', width: 34, height: 34, flexShrink: 0, borderRadius: '11px', display: 'grid', placeItems: 'center', background: on ? T.gradient : 'rgba(255,255,255,.08)', transition: 'background .3s' }}><I sx={{ fontSize: 18 }} /></Box>
                      <Box component="span" sx={{ position: 'relative', flex: 1, lineHeight: 1.3 }}>{c.title}</Box>
                      <Box component="span" sx={{ position: 'relative', fontFamily: T.text, fontSize: 12, fontWeight: 700, color: on ? '#3EE0B5' : 'rgba(255,255,255,.5)' }}>{g ? g.list.length : 0}</Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
            <Box component="button" type="button" onClick={() => setOpen(allOpen ? new Set() : new Set(visibleIds))} disabled={!visibleIds.length}
              sx={{ cursor: 'pointer', mt: 1.5, width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 0.75, height: 46, borderRadius: '999px', border: `1.5px solid ${T.lineSolid}`, bgcolor: '#fff', color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 14, '&:hover': { borderColor: T.accent } }}>
              {allOpen ? <UnfoldLessRoundedIcon sx={{ fontSize: 19 }} /> : <UnfoldMoreRoundedIcon sx={{ fontSize: 19 }} />}{allOpen ? 'Collapse all' : 'Expand all'}
            </Box>
          </Box>

          {/* groups */}
          <Box sx={{ minWidth: 0 }}>
            {groups.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 8, px: 3, borderRadius: '24px', border: `1.5px dashed ${T.lineSolid}`, bgcolor: '#fff' }}>
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 20, color: T.ink, mb: 1 }}>No answers match “{query}”.</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 15, color: T.body, mb: 2.5 }}>Try a different word, or ask us directly.</Typography>
                <Box sx={{ display: 'flex', gap: 1.25, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Box component="button" type="button" onClick={() => setQ('')} sx={{ cursor: 'pointer', height: 46, px: 2.5, borderRadius: '999px', border: `1.5px solid ${T.accent}`, bgcolor: '#fff', color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 14.5 }}>Clear search</Box>
                  <Box component={NextLink} href="/contact-us" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, height: 46, px: 2.5, borderRadius: '999px', background: T.gradient, color: '#fff', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 14.5 }}>Ask a question <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
                </Box>
              </Box>
            )}
            {groups.map((g, gi) => {
              const I = ICONS[g.icon];
              return (
                <Box key={g.key} ref={(el) => { groupRefs.current[g.key] = el; }} data-key={g.key} component="section" aria-labelledby={`faq-${g.key}`} sx={{ scrollMarginTop: 100, mb: gi === groups.length - 1 ? 0 : { xs: 5, md: 6 } }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75, mb: 2.25 }}>
                    <Box sx={{ width: 48, height: 48, borderRadius: '15px', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', boxShadow: '0 12px 24px -12px rgba(26,201,159,.8)' }}><I sx={{ fontSize: 23 }} /></Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ ...label, fontSize: 10.5, color: T.accentDark, mb: 0.25 }}>Topic {pad(FAQ.findIndex((c) => c.key === g.key) + 1)} · {g.list.length} question{g.list.length > 1 ? 's' : ''}</Typography>
                      <Typography component="h2" id={`faq-${g.key}`} sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 22, md: 26 }, color: T.ink, lineHeight: 1.2 }}>{g.title}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'grid', gap: 1.25 }}>
                    {g.list.map((it) => <Item key={it.id} it={it} open={open.has(it.id)} onToggle={() => toggle(it.id)} q={query} reduce={reduce} />)}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>

      {/* ── still have questions ── */}
      <Box component="section" aria-labelledby="faq-more" sx={{ bgcolor: '#E8F8F2', py: { xs: 7, md: 9 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 } }}>
          <Reveal>
            <Box sx={{ position: 'relative', overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.3fr .7fr' }, gap: 4, alignItems: 'center', px: { xs: 3, md: 7 }, py: { xs: 5, md: 7 }, borderRadius: '32px', background: darkPanel, color: '#fff', boxShadow: '0 50px 100px -60px rgba(6,46,40,.9)' }}>
              <Box aria-hidden sx={dots} />
              <Box sx={{ position: 'relative' }}>
                <Typography sx={{ ...label, color: '#3EE0B5', mb: 1.5 }}>Still have questions?</Typography>
                <Typography component="h2" id="faq-more" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 28, md: 38 }, lineHeight: 1.15, mb: 1.5 }}>Can’t find what you’re looking for?</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 16.5, lineHeight: 1.7, color: 'rgba(255,255,255,.78)', maxWidth: 560 }}>Our team can walk you through how GreOn Xpert fits your organisation’s carbon, ESG and climate-project work.</Typography>
              </Box>
              <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 1.25, alignItems: { xs: 'stretch', md: 'flex-end' } }}>
                <Box component={NextLink} href="/contact-us" sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.25, height: 54, pl: 3, pr: 0.75, borderRadius: '999px', background: T.gradient, color: '#fff', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 15.5, boxShadow: '0 18px 34px -14px rgba(26,201,159,.85)', transition: 'transform .25s', '&:hover': { transform: 'translateY(-2px)' } }}>
                  Ask our team<Box component="span" sx={{ width: 42, height: 42, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgba(255,255,255,.2)' }}><ArrowForwardRoundedIcon sx={{ fontSize: 19 }} /></Box>
                </Box>
                <Box component="a" href={`mailto:${EMAIL}`} sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1, height: 50, px: 3, borderRadius: '999px', border: '1.5px solid rgba(255,255,255,.3)', bgcolor: 'rgba(255,255,255,.04)', color: '#fff', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 15 }}>
                  <MailRoundedIcon sx={{ fontSize: 18, color: '#3EE0B5' }} />{EMAIL}
                </Box>
              </Box>
            </Box>
          </Reveal>
          <Typography sx={{ mt: 3, textAlign: 'center', fontFamily: T.text, fontSize: 13, color: T.muted }}>Last updated {FAQ_UPDATED}. Our solutions and services continue to evolve.</Typography>
        </Box>
      </Box>
    </Box>
  );
}
