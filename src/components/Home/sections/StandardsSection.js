'use client';
// 10. Standards — a 3D layered stack (one glass layer per framework area; each
// framework is a tile coloured by how we work with it). Pick a layer and the
// layers above lift open like a drawer; hover a tile (or a list row) and it
// rises, with its name shown in the readout. Beside it, a clean explorer list.
import React, { useMemo, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { T, Section, SectionHeader, ArrowLink, Note, Reveal } from '../common';
import { fill, tint, useContent } from '../../../site/runtime';
import pageCopy from '../../../content/home';

const REL_COLOR = { Software: 'var(--gx-relSoftware)', Advisory: 'var(--gx-teal)', Methodology: 'var(--gx-relMethod)', Readiness: 'var(--gx-relReady)' };

const TINTS = ['var(--gx-accent)', 'var(--gx-sea)', 'var(--gx-teal)', 'var(--gx-aqua)', 'var(--gx-sky)', 'var(--gx-mint)'];
const NEUTRAL = 'var(--gx-relNone)';

const float = keyframes`0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}`;
const sweep = keyframes`0%{transform:translateX(-120%)}100%{transform:translateX(220%)}`;

/** One glass layer of the stack. */
function Layer({ g, i, n, tint, on, anyOn, lifted, rel, hot, setHot, onPick }) {
  const tx = useContent(pageCopy, 'ui.layer');
  const level = n - 1 - i; // first area sits on top
  const z = level * 82 + (lifted ? 70 : 0) + (on ? 16 : 0);
  return (
    <Box component="button" type="button" onClick={onPick} aria-pressed={on} aria-label={fill(tx.nameCountFrameworks, { name: g.name, count: g.items.length })}
      sx={{
        all: 'unset', boxSizing: 'border-box', cursor: 'pointer', position: 'absolute', inset: 0, borderRadius: '30px', overflow: 'hidden',
        transformStyle: 'preserve-3d', transform: `translateZ(${z}px)`,
        transition: 'transform .75s cubic-bezier(.22,1,.36,1), opacity .4s, box-shadow .4s, border-color .3s',
        background: on ? `linear-gradient(135deg, var(--gx-card) 10%, ${tint(tint, '2E')})` : 'linear-gradient(135deg, rgb(var(--gx-card-rgb) / .9), rgb(var(--gx-mintBand-rgb) / .78))',
        border: `1.5px solid ${on ? tint : 'rgb(var(--gx-accent-rgb) / .3)'}`,
        boxShadow: on ? `0 0 0 7px ${tint(tint, '24')}, 0 50px 70px -30px rgb(var(--gx-dark-rgb) / .45)` : '0 34px 50px -30px rgb(var(--gx-dark-rgb) / .4)',
        opacity: anyOn && !on ? 0.6 : 1,
        '&:hover': { borderColor: tint, opacity: 1 },
        '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 4 },
      }}>
      {/* light sweep across the active layer */}
      {on && <Box aria-hidden sx={{ position: 'absolute', top: 0, bottom: 0, width: '45%', background: 'linear-gradient(90deg, transparent, rgb(var(--gx-card-rgb) / .75), transparent)', animation: `${sweep} 2.8s ease-in-out infinite`, pointerEvents: 'none' }} />}
      {/* framework tiles */}
      <Box sx={{ position: 'absolute', top: 24, left: 24, right: 24, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px' }}>
        {g.items.map((f) => {
          const c = REL_COLOR[f.relationship] || NEUTRAL;
          const isHot = hot === f.name;
          const lit = !rel || f.relationship === rel;
          return (
            <Box key={f._id} title={f.name} onMouseEnter={() => setHot(f.name)} onMouseLeave={() => setHot('')}
              sx={{
                aspectRatio: '1', borderRadius: '11px', bgcolor: c, opacity: lit ? 1 : 0.16,
                boxShadow: isHot ? `0 0 0 4px var(--gx-card), 0 0 0 7px ${c}` : `inset 0 -6px 0 rgba(0,0,0,.12)`,
                transform: isHot ? 'scale(1.18)' : 'scale(1)', transition: 'transform .35s cubic-bezier(.22,1,.36,1), opacity .3s, box-shadow .3s',
              }} />
          );
        })}
      </Box>
      {/* area label on the front edge */}
      <Box sx={{ position: 'absolute', left: 24, right: 24, bottom: 18, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 1 }}>
        <Typography component="span" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 15, lineHeight: 1.2, color: T.ink }}>{g.name}</Typography>
        <Typography component="span" sx={{ fontFamily: T.head, fontWeight: 800, fontSize: 22, lineHeight: 1, color: tint }}>{g.items.length}</Typography>
      </Box>
    </Box>
  );
}

function Stack({ groups, tab, setTab, rel, hot, setHot, hotInfo }) {
  const REL_HINT = useContent(pageCopy, 'ui.relHint');
  const tx = useContent(pageCopy, 'ui.stack');
  const reduce = useReducedMotion();
  const n = groups.length;
  const activeIdx = groups.findIndex((g) => String(g._id) === tab);
  const ISO = 'rotateX(58deg) rotateZ(-38deg)';
  return (
    <Box sx={{ position: 'relative', height: { xs: 330, sm: 440, lg: 580 } }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: '14% 8% 10%', borderRadius: '50%', background: 'radial-gradient(circle, rgb(var(--gx-accent-rgb) / .2), transparent 65%)', filter: 'blur(20px)' }} />
      <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', perspective: '1800px', pt: { xs: 7, sm: 10, lg: 16 } }}>
        <Box sx={{ animation: reduce ? 'none' : `${float} 6s ease-in-out infinite` }}>
          <Box sx={{ position: 'relative', width: 300, height: 300, transformStyle: 'preserve-3d', transform: { xs: `scale(.66) ${ISO}`, sm: `scale(.82) ${ISO}`, lg: ISO } }}>
            {/* floor shadow */}
            <Box aria-hidden sx={{ position: 'absolute', inset: -30, borderRadius: '40px', background: 'radial-gradient(closest-side, rgb(var(--gx-dark-rgb) / .18), transparent)', transform: 'translateZ(-30px)' }} />
            {groups.map((g, i) => {
              const on = i === activeIdx;
              const lifted = activeIdx >= 0 && i < activeIdx; // layers above the picked one open up
              return (
                <Layer key={g._id} g={g} i={i} n={n} tint={TINTS[i % TINTS.length]} on={on} anyOn={activeIdx >= 0} lifted={lifted}
                  rel={rel} hot={hot} setHot={setHot} onPick={() => setTab(on ? 'all' : String(g._id))} />
              );
            })}
          </Box>
        </Box>
      </Box>
      {/* readout */}
      <Box aria-live="polite" sx={{ position: 'absolute', left: '50%', bottom: 4, transform: 'translateX(-50%)', maxWidth: '94%', display: 'inline-flex', alignItems: 'center', gap: 1, px: 1.75, py: 0.85, borderRadius: '999px', bgcolor: 'rgb(var(--gx-card-rgb) / .92)', border: `1px solid ${T.line}`, boxShadow: '0 12px 30px -18px rgb(var(--gx-dark-rgb) / .5)', whiteSpace: 'nowrap', overflow: 'hidden' }}>
        {hotInfo ? (
          <>
            <Box sx={{ width: 10, height: 10, borderRadius: '3px', flexShrink: 0, bgcolor: REL_COLOR[hotInfo.relationship] || NEUTRAL }} />
            <Typography noWrap sx={{ fontFamily: T.text, fontSize: 13.5, fontWeight: 600, color: T.ink }}>{hotInfo.name}</Typography>
            {hotInfo.relationship && <Typography noWrap sx={{ fontFamily: T.text, fontSize: 12.5, color: T.muted }}>· {REL_HINT[hotInfo.relationship] || hotInfo.relationship}</Typography>}
          </>
        ) : (
          <Typography sx={{ fontFamily: T.text, fontSize: 12.5, fontWeight: 600, color: T.muted }}>{tx.tapALayerTo}</Typography>
        )}
      </Box>
    </Box>
  );
}

export default function StandardsSection({ standards, pbs }) {
  const REL_HINT = useContent(pageCopy, 'ui.relHint');
  const tx = useContent(pageCopy, 'ui.standardsSection');
  const reduce = useReducedMotion();
  const [rel, setRel] = useState('');
  const [tab, setTab] = useState('all');
  const [hot, setHot] = useState('');

  const catId = (f) => (f.category && (f.category._id || f.category)) || '';
  const groups = useMemo(() => pbs.categories
    .map((c) => ({ ...c, items: pbs.frameworks.filter((f) => String(catId(f)) === String(c._id)).sort((a, b) => (a.order || 0) - (b.order || 0)) }))
    .filter((g) => g.items.length)
    .sort((a, b) => (a.items[0].order || 0) - (b.items[0].order || 0)), [pbs]);
  if (!groups.length) return null;

  const total = groups.reduce((s, g) => s + g.items.length, 0);
  const usedRel = Object.keys(REL_COLOR).filter((r) => pbs.frameworks.some((f) => f.relationship === r));
  const shownGroups = tab === 'all' ? groups : groups.filter((g) => String(g._id) === tab);
  const list = shownGroups.flatMap((g) => g.items.map((f) => ({ ...f, groupName: g.name })));
  const lit = (f) => !rel || f.relationship === rel;
  const litCount = list.filter(lit).length;
  const hotInfo = hot ? pbs.frameworks.find((f) => f.name === hot) : null;
  const tabs = [{ _id: 'all', name: 'All areas', count: total }, ...groups.map((g) => ({ _id: String(g._id), name: g.name, count: g.items.length }))];

  return (
    <Section id="standards" tone="surface" orbs>
      <SectionHeader id="standards" eyebrow={standards.eyebrow} headline={standards.headline} teaser={standards.teaser} />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) minmax(0, 1fr)' }, gap: { xs: 2, lg: 6 }, alignItems: 'center' }}>
        <Reveal><Stack groups={groups} tab={tab} setTab={setTab} rel={rel} hot={hot} setHot={setHot} hotInfo={hotInfo} /></Reveal>

        {/* explorer */}
        <Reveal delay={0.1}>
          <Box sx={{ borderRadius: '26px', bgcolor: 'rgb(var(--gx-card-rgb) / .85)', border: `1px solid ${T.line}`, boxShadow: T.shadow, overflow: 'hidden', backdropFilter: 'blur(10px)' }}>
            {/* area pills — one scrolling row */}
            <Box role="tablist" aria-label={tx.frameworkAreasAria} sx={{ display: 'flex', gap: 0.75, p: 1.25, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' }, borderBottom: `1px solid ${T.lineSolid}`, maskImage: 'linear-gradient(90deg, #000 88%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, #000 88%, transparent)' }}>
              {tabs.map((g) => {
                const on = tab === g._id;
                return (
                  <Box key={g._id} component="button" type="button" role="tab" aria-selected={on} onClick={() => setTab(g._id)}
                    sx={{ all: 'unset', boxSizing: 'border-box', position: 'relative', flexShrink: 0, cursor: 'pointer', px: 1.6, py: 0.85, borderRadius: '999px', fontFamily: T.text, fontSize: 13.5, fontWeight: 600, whiteSpace: 'nowrap', color: on ? 'var(--gx-onDark)' : T.body, transition: 'color .25s', '&:hover': { color: on ? 'var(--gx-onDark)' : T.ink }, '&:focus-visible': { outline: `2px solid ${T.accent}` } }}>
                    {on && <Box component={motion.span} layoutId="std-tab" transition={{ type: 'spring', stiffness: 420, damping: 34 }} sx={{ position: 'absolute', inset: 0, borderRadius: '999px', background: T.gradient, zIndex: 0 }} />}
                    <Box component="span" sx={{ position: 'relative', zIndex: 1 }}>{g.name} <Box component="span" sx={{ opacity: 0.7, fontWeight: 500 }}>{g.count}</Box></Box>
                  </Box>
                );
              })}
            </Box>

            {/* title + relationship filter */}
            <Box sx={{ px: { xs: 2, md: 2.75 }, pt: 2.25, pb: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 2, mb: 1.5 }}>
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 18, md: 20 }, color: T.ink }}>{tab === 'all' ? tx.allFrameworks : shownGroups[0]?.name}</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 13, color: T.muted, whiteSpace: 'nowrap' }}>{rel ? `${litCount} of ${list.length}` : fill(tx.countFrameworks, { count: list.length })}</Typography>
              </Box>
              {usedRel.length > 0 && (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                  {usedRel.map((r) => {
                    const on = rel === r;
                    return (
                      <Box key={r} component="button" type="button" aria-pressed={on} onClick={() => setRel(on ? '' : r)} title={REL_HINT[r]}
                        sx={{ all: 'unset', boxSizing: 'border-box', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1.2, py: 0.5, borderRadius: '999px',
                          bgcolor: on ? REL_COLOR[r] : 'transparent', color: on ? 'var(--gx-onDark)' : T.body, border: `1px solid ${on ? REL_COLOR[r] : T.lineSolid}`,
                          fontFamily: T.text, fontSize: 12.5, fontWeight: 600, transition: 'all .25s', '&:hover': { borderColor: REL_COLOR[r] }, '&:focus-visible': { outline: `2px solid ${T.accent}`, outlineOffset: 2 } }}>
                        <Box aria-hidden sx={{ width: 9, height: 9, borderRadius: '3px', bgcolor: on ? 'var(--gx-card)' : REL_COLOR[r] }} />{r}
                      </Box>
                    );
                  })}
                </Box>
              )}
            </Box>

            {/* list */}
            <AnimatePresence mode="wait" initial={false}>
              <Box key={tab} component={motion.ul}
                initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -6 }} transition={{ duration: 0.25 }}
                sx={{ listStyle: 'none', m: 0, px: { xs: 1, md: 1.5 }, pb: 1.5, pt: 0.5, maxHeight: { xs: 360, lg: 380 }, overflowY: 'auto', borderTop: `1px solid ${T.lineSolid}` }}>
                {list.map((f) => {
                  const c = REL_COLOR[f.relationship] || NEUTRAL;
                  const isHot = hot === f.name;
                  return (
                    <Box component="li" key={f._id} tabIndex={0} onMouseEnter={() => setHot(f.name)} onMouseLeave={() => setHot('')} onFocus={() => setHot(f.name)} onBlur={() => setHot('')}
                      sx={{
                        display: 'grid', gridTemplateColumns: '12px 1fr auto', alignItems: 'center', gap: 1.5, px: 1.25, py: 1.1, borderRadius: '12px', outline: 'none',
                        bgcolor: isHot ? `${tint(c, '14')}` : 'transparent', opacity: lit(f) ? 1 : 0.3, transition: 'background-color .2s, opacity .3s',
                        '& + &': { borderTop: isHot ? '1px solid transparent' : `1px solid ${T.lineSolid}` },
                        '&:focus-visible': { outline: `2px solid ${T.accent}` },
                      }}>
                      <Box aria-hidden sx={{ width: 12, height: 12, borderRadius: '4px', bgcolor: c, transform: isHot ? 'scale(1.25)' : 'none', transition: 'transform .2s' }} />
                      <Box sx={{ minWidth: 0 }}>
                        <Typography sx={{ fontFamily: T.text, fontSize: 14.5, fontWeight: isHot ? 600 : 500, color: T.ink, lineHeight: 1.35 }}>{f.name}</Typography>
                        {tab === 'all' && <Typography noWrap sx={{ fontFamily: T.text, fontSize: 12, color: T.muted }}>{f.groupName}</Typography>}
                      </Box>
                      {f.relationship && <Box sx={{ px: 1, py: 0.3, borderRadius: '6px', bgcolor: `${tint(c, '18')}`, color: c, fontFamily: T.text, fontSize: 11.5, fontWeight: 700, whiteSpace: 'nowrap' }}>{f.relationship}</Box>}
                    </Box>
                  );
                })}
              </Box>
            </AnimatePresence>
          </Box>
        </Reveal>
      </Box>

      <Note sx={{ mt: 3.5, maxWidth: 860 }}>{standards.note}</Note>
      <Box sx={{ mt: 3 }}><ArrowLink href={standards.link?.href}>{standards.link?.label}</ArrowLink></Box>
    </Section>
  );
}
