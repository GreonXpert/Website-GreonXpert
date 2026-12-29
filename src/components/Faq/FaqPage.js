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
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { contactInfo } from '../../site/runtime';
import { Sec } from '../../site/SiteProvider';
import { T, Eyebrow, Reveal } from '../Home/common';
import { gradBorder } from '../Solutions/shared';
import { fill, useContent } from '../../site/runtime';
import pageCopy from '../../content/faq';


const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
const darkPanel = `radial-gradient(480px 300px at 100% 0%, rgb(var(--gx-accent-rgb) / .32), transparent 60%), radial-gradient(360px 260px at 0% 100%, rgb(var(--gx-teal-rgb) / .25), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, var(--gx-dark3) 100%)`;
const dots = { position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(rgb(var(--gx-card-rgb) / .6) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)', pointerEvents: 'none' };
const pad = (n) => String(n).padStart(2, '0');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60);
const itemsOf = (FAQ) => FAQ.flatMap((c) => c.items.map((it, i) => ({ ...it, cat: c.key, id: `${c.key}-${slug(it.q)}`, n: i + 1 })));

function Highlight({ text, q }) {
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return text;
  return <>{text.slice(0, i)}<Box component="mark" sx={{ bgcolor: 'rgb(var(--gx-accent-rgb) / .25)', color: 'inherit', borderRadius: '4px', px: '2px' }}>{text.slice(i, i + q.length)}</Box><Highlight text={text.slice(i + q.length)} q={q} /></>;
}

function Item({ it, open, onToggle, q, reduce }) {
  const tx = useContent(pageCopy, 'ui.item');
  const [copied, setCopied] = useState(false);
  const copy = async (e) => {
    e.stopPropagation();
    try { await navigator.clipboard.writeText(`${window.location.origin}/faq#${it.id}`); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* ignore */ }
  };
  return (
    <Box id={it.id} sx={{ scrollMarginTop: 110, borderRadius: '20px', overflow: 'hidden', transition: 'box-shadow .3s, background-color .3s',
      ...(open ? { ...gradBorder('var(--gx-card)', 0.5), boxShadow: '0 30px 60px -44px rgb(var(--gx-dark-rgb) / .65)' } : { bgcolor: 'var(--gx-card)', border: `1px solid ${T.lineSolid}`, '&:hover': { borderColor: 'rgb(var(--gx-accent-rgb) / .45)' } }) }}>
      <Box component="h3" sx={{ m: 0 }}>
        <Box component="button" type="button" onClick={onToggle} aria-expanded={open} aria-controls={`${it.id}-a`}
          sx={{ cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', gap: 2, p: { xs: 2.25, md: 2.75 }, border: 0, bgcolor: 'transparent', textAlign: 'left', '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: -3, borderRadius: '20px' } }}>
          <Box component="span" sx={{ flexShrink: 0, fontFamily: T.head, fontWeight: 700, fontSize: 13, color: open ? T.accentDark : T.muted, width: 26 }}>{pad(it.n)}</Box>
          <Box component="span" sx={{ flex: 1, fontFamily: T.head, fontWeight: 600, fontSize: { xs: 16, md: 17.5 }, lineHeight: 1.4, color: T.ink }}><Highlight text={it.q} q={q} /></Box>
          <Box component="span" sx={{ flexShrink: 0, width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center', transition: 'all .3s', transform: open ? 'rotate(45deg)' : 'none', ...(open ? { background: T.gradient, color: 'var(--gx-onDark)', boxShadow: '0 10px 20px -10px rgb(var(--gx-accent-rgb) / .9)' } : { bgcolor: 'rgb(var(--gx-accent-rgb) / .1)', color: T.accentDark }) }}><AddRoundedIcon sx={{ fontSize: 22 }} /></Box>
        </Box>
      </Box>
      <AnimatePresence initial={false}>
        {open && (
          <Box component={motion.div} id={`${it.id}-a`} role="region" key="a" initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} sx={{ overflow: 'hidden' }}>
            <Box sx={{ px: { xs: 2.25, md: 2.75 }, pb: { xs: 2.25, md: 2.75 }, pl: { xs: 2.25, md: 'calc(22px + 26px + 16px)' } }}>
              <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.8, color: T.body, mb: 1.5 }}><Highlight text={it.a} q={q} /></Typography>
              <Box component="button" type="button" onClick={copy} sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.6, px: 1.25, py: 0.6, borderRadius: '999px', border: `1px solid ${T.lineSolid}`, bgcolor: 'var(--gx-field)', color: copied ? T.accentDark : T.muted, fontFamily: T.text, fontSize: 12.5, fontWeight: 600, '&:hover': { color: T.accentDark, borderColor: 'rgb(var(--gx-accent-rgb) / .45)' } }}>
                {copied ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : <tx.linkIcon sx={{ fontSize: 15 }} />}{copied ? tx.linkCopied : tx.copyLink}
              </Box>
            </Box>
          </Box>
        )}
      </AnimatePresence>
    </Box>
  );
}

export default function FaqPage() {
  const { groups: FAQ, updated } = useContent(pageCopy);
  const ALL = useMemo(() => itemsOf(FAQ), [FAQ]);
  const TOTAL = ALL.length;
  const tx = useContent(pageCopy, 'ui.faqPage');
  const reduce = useReducedMotion();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(() => new Set(ALL.slice(0, 1).map((it) => it.id)));
  const [active, setActive] = useState(FAQ[0]?.key);
  const groupRefs = useRef({});

  const query = q.trim();
  const groups = useMemo(() => {
    const s = query.toLowerCase();
    return FAQ.map((c) => ({ ...c, list: ALL.filter((it) => it.cat === c.key && (!s || `${it.q} ${it.a}`.toLowerCase().includes(s))) })).filter((c) => c.list.length);
  }, [query, FAQ, ALL]);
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
    <Box component="main" sx={{ bgcolor: 'var(--gx-page)' }}>
      {/* ── hero ── */}
      <Sec id="faq.hero"><Box component="section" aria-labelledby="faq-title" sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 14, md: 16 }, pb: { xs: 7, md: 9 }, background: 'radial-gradient(900px 520px at 50% -10%, rgb(var(--gx-accent-rgb) / .18), transparent 60%), linear-gradient(180deg, var(--gx-surface) 0%, var(--gx-card) 100%)' }}>
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.55, backgroundImage: `linear-gradient(${T.lineSolid} 1px, transparent 1px), linear-gradient(90deg, ${T.lineSolid} 1px, transparent 1px)`, backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 50% 10%, #000 10%, transparent 65%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 10%, #000 10%, transparent 65%)' }} />
        <Box sx={{ position: 'relative', maxWidth: 860, mx: 'auto', px: { xs: 2.5, sm: 3 }, textAlign: 'center' }}>
          <Reveal><Box sx={{ display: 'flex', justifyContent: 'center' }}><Eyebrow>{tx.faq}</Eyebrow></Box></Reveal>
          <Reveal delay={0.06}>
            <Typography component="h1" id="faq-title" sx={{ fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.06, fontSize: { xs: 38, sm: 50, md: 62 }, color: T.ink, mt: 1.5, mb: 2 }}>
              {tx.questions}{' '}<Box component="span" sx={{ background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{tx.answered}</Box>
            </Typography>
          </Reveal>
          <Reveal delay={0.1}><Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 18.5 }, lineHeight: 1.7, color: T.body, maxWidth: 620, mx: 'auto', mb: 4 }}>{tx.everythingYouNeedTo}{' '}{TOTAL}{' '}{tx.answersAcross}{' '}{FAQ.length}{' '}{tx.topics}</Typography></Reveal>
          <Reveal delay={0.14}>
            <Box sx={{ position: 'relative', maxWidth: 640, mx: 'auto', borderRadius: '22px', ...gradBorder('var(--gx-card)', 0.5), boxShadow: '0 30px 60px -40px rgb(var(--gx-dark-rgb) / .6)', '&:focus-within': { boxShadow: '0 0 0 5px rgb(var(--gx-accent-rgb) / .16), 0 30px 60px -40px rgb(var(--gx-dark-rgb) / .6)' } }}>
              <SearchRoundedIcon sx={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', fontSize: 24, color: T.accentDark }} />
              <Box component="input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx.searchQuestionsEG} aria-label={tx.searchTheFaqAria}
                sx={{ width: '100%', boxSizing: 'border-box', height: 64, pl: 7, pr: q ? 7 : 2.5, border: 0, outline: 0, bgcolor: 'transparent', borderRadius: '22px', fontFamily: T.text, fontSize: 16.5, color: T.ink, '&::-webkit-search-cancel-button': { display: 'none' } }} />
              {q && <Box component="button" type="button" onClick={() => setQ('')} aria-label={tx.clearSearchAria} sx={{ cursor: 'pointer', position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', width: 36, height: 36, borderRadius: '50%', border: 0, display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-accent-rgb) / .1)', color: T.accentDark }}><CloseRoundedIcon sx={{ fontSize: 19 }} /></Box>}
            </Box>
            <Typography aria-live="polite" sx={{ mt: 1.5, fontFamily: T.text, fontSize: 13.5, color: T.muted, minHeight: 20 }}>{query ? (hits ? fill(tx.hitsAnswervalueMatchQuery, { hits, value: hits > 1 ? 's' : '', query }) : fill(tx.noAnswersMatchQuery, { query })) : ''}</Typography>
          </Reveal>
          <Reveal delay={0.18}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1, mt: 2 }}>
              {FAQ.map((c) => { const I = c.icon; return (
                <Box key={c.key} component="button" type="button" onClick={() => { setQ(''); setTimeout(() => go(c.key), 30); }} sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1.5, height: 38, borderRadius: '999px', border: `1px solid ${T.lineSolid}`, bgcolor: 'rgb(var(--gx-card-rgb) / .85)', color: T.ink, fontFamily: T.head, fontWeight: 600, fontSize: 13.5, transition: 'all .25s', '&:hover': { borderColor: T.accent, transform: 'translateY(-1px)' } }}>
                  <I sx={{ fontSize: 17, color: T.accentDark }} />{c.title}
                </Box>
              ); })}
            </Box>
          </Reveal>
        </Box>
      </Box></Sec>

      {/* ── questions ── */}
      <Sec id="faq.questions"><Box component="section" aria-label={tx.questionsAria} sx={{ bgcolor: T.surface, py: { xs: 6, md: 9 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '300px 1fr' }, gap: { xs: 3, md: 5 }, alignItems: 'start' }}>
          {/* topic rail */}
          <Box component="nav" aria-label={tx.faqTopicsAria} sx={{ display: { xs: 'none', md: 'block' }, position: 'sticky', top: 104 }}>
            <Box sx={{ position: 'relative', overflow: 'hidden', p: 2, borderRadius: '24px', background: darkPanel, color: 'var(--gx-onDark)', boxShadow: '0 40px 80px -50px rgb(var(--gx-dark-rgb) / .85)' }}>
              <Box aria-hidden sx={dots} />
              <Typography sx={{ ...label, position: 'relative', color: 'var(--gx-mint)', px: 1.25, pt: 0.75, mb: 1.25 }}>{tx.topics2}</Typography>
              <Box sx={{ position: 'relative', display: 'grid', gap: 0.5 }}>
                {FAQ.map((c, i) => {
                  const I = c.icon; const g = groups.find((x) => x.key === c.key); const on = active === c.key && !!g;
                  return (
                    <Box key={c.key} component="button" type="button" onClick={() => go(c.key)} disabled={!g} aria-current={on ? 'true' : undefined}
                      sx={{ position: 'relative', cursor: g ? 'pointer' : 'default', display: 'flex', alignItems: 'center', gap: 1.25, p: 1.25, border: 0, borderRadius: '14px', bgcolor: 'transparent', color: g ? 'var(--gx-onDark)' : 'rgb(var(--gx-onDark-rgb) / .35)', textAlign: 'left', fontFamily: T.head, fontWeight: 600, fontSize: 14, '&:hover': { bgcolor: g && !on ? 'rgb(var(--gx-onDark-rgb) / .06)' : undefined } }}>
                      {on && <Box component={motion.span} layoutId="faq-rail" transition={{ type: 'spring', stiffness: 400, damping: 36 }} sx={{ position: 'absolute', inset: 0, borderRadius: '14px', bgcolor: 'rgb(var(--gx-mint-rgb) / .14)', border: '1px solid rgb(var(--gx-mint-rgb) / .3)' }} />}
                      <Box sx={{ position: 'relative', width: 34, height: 34, flexShrink: 0, borderRadius: '11px', display: 'grid', placeItems: 'center', background: on ? T.gradient : 'rgb(var(--gx-onDark-rgb) / .08)', transition: 'background .3s' }}><I sx={{ fontSize: 18 }} /></Box>
                      <Box component="span" sx={{ position: 'relative', flex: 1, lineHeight: 1.3 }}>{c.title}</Box>
                      <Box component="span" sx={{ position: 'relative', fontFamily: T.text, fontSize: 12, fontWeight: 700, color: on ? 'var(--gx-mint)' : 'rgb(var(--gx-onDark-rgb) / .5)' }}>{g ? g.list.length : 0}</Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
            <Box component="button" type="button" onClick={() => setOpen(allOpen ? new Set() : new Set(visibleIds))} disabled={!visibleIds.length}
              sx={{ cursor: 'pointer', mt: 1.5, width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 0.75, height: 46, borderRadius: '999px', border: `1.5px solid ${T.lineSolid}`, bgcolor: 'var(--gx-card)', color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 14, '&:hover': { borderColor: T.accent } }}>
              {allOpen ? <tx.unfoldLessIcon sx={{ fontSize: 19 }} /> : <tx.unfoldMoreIcon sx={{ fontSize: 19 }} />}{allOpen ? tx.collapseAll : tx.expandAll}
            </Box>
          </Box>

          {/* groups */}
          <Box sx={{ minWidth: 0 }}>
            {groups.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 8, px: 3, borderRadius: '24px', border: `1.5px dashed ${T.lineSolid}`, bgcolor: 'var(--gx-card)' }}>
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 20, color: T.ink, mb: 1 }}>{tx.noAnswersMatch}{query}”.</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 15, color: T.body, mb: 2.5 }}>{tx.tryADifferentWord}</Typography>
                <Box sx={{ display: 'flex', gap: 1.25, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Box component="button" type="button" onClick={() => setQ('')} sx={{ cursor: 'pointer', height: 46, px: 2.5, borderRadius: '999px', border: `1.5px solid ${T.accent}`, bgcolor: 'var(--gx-card)', color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 14.5 }}>{tx.clearSearch}</Box>
                  <Box component={NextLink} href={tx.contactUsLink} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, height: 46, px: 2.5, borderRadius: '999px', background: T.gradient, color: 'var(--gx-onDark)', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 14.5 }}>{tx.askAQuestion}{' '}<ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
                </Box>
              </Box>
            )}
            {groups.map((g, gi) => {
              const I = g.icon;
              return (
                <Box key={g.key} ref={(el) => { groupRefs.current[g.key] = el; }} data-key={g.key} component="section" aria-labelledby={`faq-${g.key}`} sx={{ scrollMarginTop: 100, mb: gi === groups.length - 1 ? 0 : { xs: 5, md: 6 } }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75, mb: 2.25 }}>
                    <Box sx={{ width: 48, height: 48, borderRadius: '15px', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', boxShadow: '0 12px 24px -12px rgb(var(--gx-accent-rgb) / .8)' }}><I sx={{ fontSize: 23 }} /></Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ ...label, fontSize: 10.5, color: T.accentDark, mb: 0.25 }}>{tx.topic}{' '}{pad(FAQ.findIndex((c) => c.key === g.key) + 1)} · {g.list.length}{' '}{tx.question}{g.list.length > 1 ? 's' : ''}</Typography>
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
      </Box></Sec>

      {/* ── still have questions ── */}
      <Sec id="faq.more"><Box component="section" aria-labelledby="faq-more" sx={{ bgcolor: 'var(--gx-mintBand)', py: { xs: 7, md: 9 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 } }}>
          <Reveal>
            <Box sx={{ position: 'relative', overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.3fr .7fr' }, gap: 4, alignItems: 'center', px: { xs: 3, md: 7 }, py: { xs: 5, md: 7 }, borderRadius: '32px', background: darkPanel, color: 'var(--gx-onDark)', boxShadow: '0 50px 100px -60px rgb(var(--gx-dark-rgb) / .9)' }}>
              <Box aria-hidden sx={dots} />
              <Box sx={{ position: 'relative' }}>
                <Typography sx={{ ...label, color: 'var(--gx-mint)', mb: 1.5 }}>{tx.stillHaveQuestions}</Typography>
                <Typography component="h2" id="faq-more" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 28, md: 38 }, lineHeight: 1.15, mb: 1.5 }}>{tx.cantFindWhatYoure}</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 16.5, lineHeight: 1.7, color: 'rgb(var(--gx-onDark-rgb) / .78)', maxWidth: 560 }}>{tx.ourTeamCanWalk}</Typography>
              </Box>
              <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 1.25, alignItems: { xs: 'stretch', md: 'flex-end' } }}>
                <Box component={NextLink} href={tx.contactUsLink} sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.25, height: 54, pl: 3, pr: 0.75, borderRadius: '999px', background: T.gradient, color: 'var(--gx-onDark)', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 15.5, boxShadow: '0 18px 34px -14px rgb(var(--gx-accent-rgb) / .85)', transition: 'transform .25s', '&:hover': { transform: 'translateY(-2px)' } }}>
                  {tx.askOurTeam}<Box component="span" sx={{ width: 42, height: 42, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-onDark-rgb) / .2)' }}><ArrowForwardRoundedIcon sx={{ fontSize: 19 }} /></Box>
                </Box>
                <Box component="a" href={`mailto:${contactInfo().email}`} sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1, height: 50, px: 3, borderRadius: '999px', border: '1.5px solid rgb(var(--gx-onDark-rgb) / .3)', bgcolor: 'rgb(var(--gx-onDark-rgb) / .04)', color: 'var(--gx-onDark)', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 15 }}>
                  <tx.mailIcon sx={{ fontSize: 18, color: 'var(--gx-mint)' }} />{contactInfo().email}
                </Box>
              </Box>
            </Box>
          </Reveal>
          <Typography sx={{ mt: 3, textAlign: 'center', fontFamily: T.text, fontSize: 13, color: T.muted }}>{tx.lastUpdated}{' '}{updated}{tx.ourSolutionsAndServices}</Typography>
        </Box>
      </Box></Sec>
    </Box>
  );
}
