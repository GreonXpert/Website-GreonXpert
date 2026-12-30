'use client';
// 8. Solution finder — pick a statement; a route map draws the path from that
// need through GreOn, and the route panel animates in the recommended application + specialist service +
// one call to action. Phone: expandable cards with the same result inside.
import React, { useState } from 'react';
import { Box, Typography, useMediaQuery } from '@mui/material';
import NextLink from 'next/link';
import { keyframes } from '@emotion/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import NorthEastRoundedIcon from '@mui/icons-material/NorthEastRounded';
import { T, Section, SectionHeader, CtaButton, Pill } from '../common';
import { RouteMap } from './route';
import { useContent } from '../../../site/runtime';
import pageCopy from '../../../content/home';

const nameOf = (s) => (s && ((Array.isArray(s.title) && s.title.filter(Boolean).join(' ')) || s.tag || s.key)) || '';
const linksOf = (it) => (it?.links || []).map((l) => l.label).filter(Boolean).join(' · ');
const glow = keyframes`0%,100%{opacity:.55}50%{opacity:1}`;

const list = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };
const rise = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } };

function RecCard({ label, s, Icon }) {
  return (
    <Box component={motion.div} variants={rise}>
      <Box component={NextLink} href={`/solutions/${s.key}`}
        sx={{
          position: 'relative', display: 'flex', gap: 1.5, alignItems: 'flex-start', height: '100%', textDecoration: 'none',
          p: 2.25, borderRadius: '18px', bgcolor: 'rgb(var(--gx-card-rgb) / .9)', border: `1px solid ${T.line}`,
          transition: 'transform .3s ease, box-shadow .3s ease, border-color .3s',
          '&:hover': { transform: 'translateY(-3px)', boxShadow: T.shadow, borderColor: 'rgb(var(--gx-accent-rgb) / .45)' },
          '&:hover .go': { transform: 'translate(2px,-2px)', color: T.accentDark },
          '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 },
        }}>
        <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: '12px', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)' }}><Icon sx={{ fontSize: 21 }} /></Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: T.muted, mb: 0.4 }}>{label}</Typography>
          <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 16.5, color: T.ink, lineHeight: 1.3 }}>{nameOf(s)}</Typography>
          {s.hook && <Typography sx={{ fontFamily: T.text, fontSize: 13.5, color: T.body, mt: 0.5, lineHeight: 1.5 }}>{s.hook}</Typography>}
        </Box>
        <NorthEastRoundedIcon className="go" sx={{ fontSize: 18, color: T.muted, transition: 'all .3s' }} />
      </Box>
    </Box>
  );
}

function Result({ item, byKey }) {
  const tx = useContent(pageCopy, 'ui.result');
  const product = byKey[item.productKey];
  const service = byKey[item.serviceKey];
  return (
    <Box component={motion.div} variants={list} initial="hidden" animate="show" sx={{ display: 'grid', gap: 1.5 }}>
      {(product || service) && (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: product && service ? '1fr 1fr' : '1fr' }, gap: 1.5 }}>
          {product && <RecCard label={tx.recommendedApplication} s={product} Icon={tx.appsIcon} />}
          {service && <RecCard label={tx.specialistService} s={service} Icon={tx.supportAgentIcon} />}
        </Box>
      )}
      {item.links?.length > 0 && (
        <Box component={motion.div} variants={rise} sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {item.links.map((l) => (
            <Box key={l.label} component={NextLink} href={l.href || tx.solutionsStandardsLink} sx={{ textDecoration: 'none', '&:hover span': { bgcolor: 'rgb(var(--gx-accent-rgb) / .22)' } }}>
              <Pill tone="accent" sx={{ fontSize: 13.5, py: 0.7, px: 1.6, transition: 'background-color .25s' }}>{l.label} →</Pill>
            </Box>
          ))}
        </Box>
      )}
      <Box component={motion.div} variants={rise} sx={{ mt: 0.5 }}><CtaButton href={item.ctaHref}>{item.ctaLabel}</CtaButton></Box>
    </Box>
  );
}

export default function FinderSection({ finder, solutions }) {
  const tx = useContent(pageCopy, 'ui.finderSection');
  const isMobile = useMediaQuery('(max-width:899px)');
  const reduce = useReducedMotion();
  const items = (finder.items || []).filter((i) => i.statement);
  const [active, setActive] = useState(0);
  const byKey = Object.fromEntries(solutions.map((s) => [s.key, s]));
  if (!items.length) return null;
  const idx = Math.min(Math.max(active, 0), items.length - 1);

  return (
    <Section id="finder" tone="surface" orbs>
      <SectionHeader id="finder" headline={finder.headline} teaser={finder.teaser} />

      {isMobile ? (
        <Box sx={{ display: 'grid', gap: 1.25 }}>
          <Box sx={{ position: 'relative', height: 200, borderRadius: '22px', overflow: 'hidden', background: 'radial-gradient(70% 90% at 50% 10%, rgb(var(--gx-accent-rgb) / .14), transparent 70%), rgb(var(--gx-card-rgb) / .6)', border: `1px solid ${T.line}`, mb: 0.5 }}>
            <RouteMap count={items.length} idx={Math.max(active, 0)} onPick={setActive} reduce={reduce} height={200}
              product={nameOf(byKey[items[Math.max(active, 0)].productKey])} service={nameOf(byKey[items[Math.max(active, 0)].serviceKey])} standards={linksOf(items[Math.max(active, 0)])} />
          </Box>
          {items.map((it, i) => {
            const open = active === i;
            return (
              <Box key={it.statement} sx={{ borderRadius: '18px', overflow: 'hidden', bgcolor: open ? 'rgb(var(--gx-card-rgb) / .92)' : 'rgb(var(--gx-card-rgb) / .6)', border: `1px solid ${open ? 'rgb(var(--gx-accent-rgb) / .45)' : T.line}`, boxShadow: open ? T.shadow : 'none', transition: 'all .3s' }}>
                <Box component="button" type="button" aria-expanded={open} onClick={() => setActive(open ? -1 : i)}
                  sx={{ all: 'unset', boxSizing: 'border-box', width: '100%', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1.5, px: 2, py: 1.75, '&:focus-visible': { outline: `2px solid ${T.accent}` } }}>
                  <Box sx={{ width: 28, height: 28, flexShrink: 0, borderRadius: '9px', display: 'grid', placeItems: 'center', background: open ? T.gradient : 'rgb(var(--gx-accent-rgb) / .12)', color: open ? 'var(--gx-onDark)' : T.accentDark, fontFamily: T.head, fontWeight: 700, fontSize: 12.5 }}>{i + 1}</Box>
                  <Typography sx={{ flex: 1, fontFamily: T.text, fontWeight: 600, fontSize: 15, color: T.ink, lineHeight: 1.4 }}>{it.statement}</Typography>
                  <ExpandMoreRoundedIcon sx={{ color: T.muted, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .3s' }} />
                </Box>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div key="r" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} style={{ overflow: 'hidden' }}>
                      <Box sx={{ px: 2, pb: 2.25 }}><Result item={it} byKey={byKey} /></Box>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Box>
            );
          })}
        </Box>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: { md: '1fr 1fr', lg: '0.95fr 1.05fr' }, gap: { md: 4, lg: 6 }, alignItems: 'start' }}>
          {/* statements */}
          <Box role="tablist" aria-label={finder.headline} aria-orientation="vertical" sx={{ display: 'grid', gap: 0.75 }}>
            {items.map((it, i) => {
              const on = i === idx;
              return (
                <Box key={it.statement} component={motion.button} type="button" role="tab" aria-selected={on} aria-controls="finder-panel" id={`finder-tab-${i}`}
                  onClick={() => setActive(i)}
                  initial={reduce ? false : { opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  sx={{ all: 'unset', boxSizing: 'border-box', position: 'relative', cursor: 'pointer', borderRadius: '16px', px: 2, py: 1.5, '&:focus-visible': { outline: `2px solid ${T.accent}` }, '&:hover .num': { bgcolor: 'rgb(var(--gx-accent-rgb) / .22)' } }}>
                  {on && (
                    <Box component={motion.div} layoutId="finder-active" transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      sx={{ position: 'absolute', inset: 0, borderRadius: '16px', bgcolor: 'var(--gx-card)', border: '1px solid rgb(var(--gx-accent-rgb) / .45)', boxShadow: T.shadow }} />
                  )}
                  <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box className="num" sx={{ width: 30, height: 30, flexShrink: 0, borderRadius: '10px', display: 'grid', placeItems: 'center', background: on ? T.gradient : 'rgb(var(--gx-accent-rgb) / .12)', color: on ? 'var(--gx-onDark)' : T.accentDark, fontFamily: T.head, fontWeight: 700, fontSize: 13, transition: 'all .3s' }}>{i + 1}</Box>
                    <Typography sx={{ flex: 1, fontFamily: T.text, fontWeight: on ? 600 : 500, fontSize: 15.5, color: on ? T.ink : T.body, lineHeight: 1.45, transition: 'color .3s' }}>{it.statement}</Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* route panel */}
          <Box role="tabpanel" id="finder-panel" aria-labelledby={`finder-tab-${idx}`} sx={{ position: 'sticky', top: 110 }}>
            <Box sx={{ position: 'relative', borderRadius: '28px', p: '1.5px', background: 'linear-gradient(135deg, rgb(var(--gx-accent-rgb) / .6), rgb(var(--gx-teal-rgb) / .15), rgb(var(--gx-accent-rgb) / .5))', boxShadow: T.shadow }}>
              <Box sx={{ borderRadius: '26.5px', overflow: 'hidden', bgcolor: 'rgb(var(--gx-field-rgb) / .96)', backdropFilter: 'blur(14px)' }}>
                {/* compass stage */}
                <Box sx={{ position: 'relative', height: 240, background: 'radial-gradient(60% 80% at 50% 70%, rgb(var(--gx-accent-rgb) / .12), transparent 70%)', borderBottom: `1px solid ${T.lineSolid}` }}>
                  <RouteMap count={items.length} idx={idx} onPick={setActive} reduce={reduce}
                    product={nameOf(byKey[items[idx].productKey])} service={nameOf(byKey[items[idx].serviceKey])} standards={linksOf(items[idx])} />
                  <Box sx={{ position: 'absolute', top: 14, left: 16, display: 'flex', alignItems: 'center', gap: 1, px: 1.25, py: 0.5, borderRadius: '999px', bgcolor: 'rgb(var(--gx-card-rgb) / .85)', border: `1px solid ${T.line}`, fontFamily: T.text, fontSize: 11.5, fontWeight: 700, letterSpacing: '.1em', color: T.accentDark }}>
                    <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: T.accent, animation: reduce ? 'none' : `${glow} 1.6s ease-in-out infinite` }} />
                    {tx.yourRoute}{' '}{String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                  </Box>
                </Box>
                {/* recommendation */}
                <Box sx={{ p: { md: 2.5, lg: 3 } }}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={idx}
                      initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                      <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 17, color: T.ink, mb: 2, lineHeight: 1.4 }}>“{items[idx].statement}”</Typography>
                      <Result item={items[idx]} byKey={byKey} />
                    </motion.div>
                  </AnimatePresence>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      )}
    </Section>
  );
}
