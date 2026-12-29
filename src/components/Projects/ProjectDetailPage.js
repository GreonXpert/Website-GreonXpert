'use client';
// /projects/[id] — premium project page, matching the Projects page: card
// stack, facts with gradient borders, a dark "where it stands" band with the
// site map, other projects and a closing call to action. Only facts from the
// project record are shown; nothing is inferred.
import React from 'react';
import NextLink from 'next/link';
import dynamic from 'next/dynamic';
import { Box, Typography } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { T, Section, SectionHeader, Reveal } from '../Home/common';
import { gradBorder } from '../Solutions/shared';
import { CardStack, StatusPill, projectIcon } from './ProjectsPage';
import { iconOf, useContent } from '../../site/runtime';
import { Sec, Tint } from '../../site/SiteProvider';
import pageCopy from '../../content/projects';

const ProjectSiteMap = dynamic(() => import('./ProjectSiteMap'), { ssr: false, loading: () => <Box sx={{ width: '100%', height: '100%', bgcolor: 'var(--gx-tintG)' }} /> });

const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
const darkPanel = `radial-gradient(520px 320px at 100% 0%, rgb(var(--gx-accent-rgb) / .3), transparent 60%), radial-gradient(420px 300px at 0% 100%, rgb(var(--gx-teal-rgb) / .22), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, var(--gx-dark3) 100%)`;
const dots = { position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(rgb(var(--gx-card-rgb) / .6) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)', pointerEvents: 'none' };
const pad = (n) => String(n).padStart(2, '0');

function PillLink({ href, children, variant = 'solid', dark, back }) {
  const solid = variant === 'solid';
  return (
    <Box component={NextLink} href={href} sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, height: 54, pl: back ? 0.75 : 3, pr: back ? 3 : 0.75, borderRadius: '999px', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 15.5, transition: 'all .3s',
      ...(solid ? { background: T.gradient, color: 'var(--gx-onDark)', boxShadow: '0 18px 34px -14px rgb(var(--gx-accent-rgb) / .85)' } : { border: `1.5px solid ${dark ? 'rgb(var(--gx-onDark-rgb) / .3)' : T.accent}`, color: dark ? 'var(--gx-onDark)' : T.accentDark, bgcolor: dark ? 'rgb(var(--gx-onDark-rgb) / .04)' : 'var(--gx-card)' }),
      '&:hover': { transform: 'translateY(-2px)' }, '&:hover .ar': { transform: back ? 'translateX(-3px)' : 'translateX(3px)' } }}>
      {back && <Box className="ar" component="span" sx={{ width: 42, height: 42, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: solid ? 'rgb(var(--gx-onDark-rgb) / .2)' : 'rgb(var(--gx-accent-rgb) / .12)', transition: 'transform .25s' }}><ArrowBackRoundedIcon sx={{ fontSize: 19 }} /></Box>}
      {children}
      {!back && <Box className="ar" component="span" sx={{ width: 42, height: 42, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: solid ? 'rgb(var(--gx-onDark-rgb) / .2)' : (dark ? 'rgb(var(--gx-onDark-rgb) / .12)' : 'rgb(var(--gx-accent-rgb) / .12)'), transition: 'transform .25s' }}><ArrowForwardRoundedIcon sx={{ fontSize: 19 }} /></Box>}
    </Box>
  );
}

function OtherCard({ p, n }) {
  const tx = useContent(pageCopy, 'otherCard');
  const Icon = projectIcon(p);
  return (
    <Box component={NextLink} href={`/projects/${p.id}`} sx={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box', p: 3, borderRadius: '24px', textDecoration: 'none', overflow: 'hidden', ...gradBorder('var(--gx-card)', 0.35), boxShadow: '0 24px 48px -40px rgb(var(--gx-dark-rgb) / .6)', transition: 'transform .35s, box-shadow .35s',
      '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 40px 70px -40px rgb(var(--gx-dark-rgb) / .65)' }, '&:hover .ar': { transform: 'rotate(-45deg)', background: T.gradient, color: 'var(--gx-onDark)' } }}>
      <Typography aria-hidden sx={{ position: 'absolute', right: 18, top: 8, fontFamily: T.head, fontWeight: 800, fontSize: 64, lineHeight: 1, color: 'rgb(var(--gx-accent-rgb) / .09)' }}>{pad(n)}</Typography>
      <Box sx={{ width: 46, height: 46, borderRadius: '14px', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', mb: 2.5, boxShadow: '0 12px 24px -12px rgb(var(--gx-accent-rgb) / .8)' }}><Icon sx={{ fontSize: 22 }} /></Box>
      <Typography sx={{ ...label, fontSize: 10.5, color: T.accentDark, mb: 0.75 }}>{p.category}</Typography>
      <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 18.5, lineHeight: 1.3, color: T.ink, mb: 1 }}>{p.title}</Typography>
      <Typography sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontFamily: T.text, fontSize: 13.5, color: T.muted, mb: 2.5 }}><tx.placeIcon sx={{ fontSize: 16, color: T.accent }} />{p.location || '—'}{p.standard ? ` · ${p.standard}` : ''}</Typography>
      <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography sx={{ fontFamily: T.text, fontWeight: 600, fontSize: 14, color: T.accentDark }}>{tx.viewProject}</Typography>
        <Box className="ar" sx={{ width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-accent-rgb) / .1)', color: T.accentDark, transition: 'all .3s' }}><ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
      </Box>
    </Box>
  );
}

export default function ProjectDetailPage({ project: p, n, total, prev, next, others }) {
  const tx = useContent(pageCopy, 'projectDetailPage');
  const Icon = projectIcon(p);
  const facts = [
    [tx.badgeIcon, tx.ourRole, p.role],
    [tx.timelineIcon, tx.stage, p.stage],
    [tx.verifiedIcon, 'Standard / method', p.standard],
    [tx.publicIcon, tx.location, p.location],
    [tx.apartmentIcon, tx.client, p.client || (p.clientWithheld ? tx.withheldAtClientsRequest : ''), !p.client && p.clientWithheld],
    [tx.eventIcon, tx.year, p.completedYear],
    [tx.squareFootIcon, tx.area, p.area],
    [tx.architectureIcon, tx.architect, p.architect],
    ...(p.facts || []).map((f) => [iconOf((f.icon || '').replace('icon:', '')), f.label, f.value]),
  ].filter(([, , v]) => v);
  const lead = p.intro || (p.description && p.description !== [p.role, p.standard].filter(Boolean).join(' · ') ? p.description : '');

  const st = p.style || {};
  const heroBg = p.heroBackground || st.bg;

  return (
    <Tint accent={st.accent} ink={st.ink} gradient={st.gradient}><Box component="main" sx={{ bgcolor: 'var(--gx-page)' }}>
      {/* ── hero ── */}
      <Sec id="project.hero"><Box component="section" aria-labelledby="pj-title" sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 13, md: 15 }, pb: { xs: 8, md: 10 }, background: 'radial-gradient(900px 520px at 85% 10%, rgb(var(--gx-accent-rgb) / .17), transparent 60%), radial-gradient(700px 420px at -10% 80%, rgb(var(--gx-teal-rgb) / .09), transparent 60%), linear-gradient(180deg, var(--gx-surface) 0%, var(--gx-card) 100%)', ...(heroBg && { background: heroBg }) }}>
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.55, backgroundImage: `linear-gradient(${T.lineSolid} 1px, transparent 1px), linear-gradient(90deg, ${T.lineSolid} 1px, transparent 1px)`, backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 30% 20%, #000 10%, transparent 65%)', WebkitMaskImage: 'radial-gradient(ellipse at 30% 20%, #000 10%, transparent 65%)' }} />
        <Typography aria-hidden sx={{ position: 'absolute', right: { xs: -10, md: 40 }, top: { xs: 70, md: 60 }, fontFamily: T.head, fontWeight: 800, fontSize: { xs: 140, md: 260 }, lineHeight: 1, color: 'rgb(var(--gx-accent-rgb) / .06)', pointerEvents: 'none' }}>{pad(n)}</Typography>
        <Box sx={{ position: 'relative', maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 } }}>
          <Reveal>
            <Box component="nav" aria-label={tx.breadcrumbAria} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1.5, py: 0.75, mb: 3, borderRadius: '999px', bgcolor: 'rgb(var(--gx-card-rgb) / .8)', border: `1px solid ${T.line}`, backdropFilter: 'blur(8px)', fontFamily: T.text, fontSize: 13, color: T.muted, maxWidth: '100%' }}>
              <Box component={NextLink} href={tx.projectsLink} sx={{ color: T.accentDark, fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>{tx.projects}</Box>
              <ChevronRightRoundedIcon sx={{ fontSize: 16 }} />
              <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tx.project}{' '}{pad(n)}{' '}{tx.of}{' '}{pad(total)}</Box>
            </Box>
          </Reveal>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr .9fr' }, gap: { xs: 6, md: 6 }, alignItems: 'center' }}>
            <Box>
              <Reveal delay={0.05}>
                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.25, mb: 2.5 }}>
                  <Box sx={{ width: 44, height: 44, borderRadius: '14px', display: 'grid', placeItems: 'center', background: T.gradient, color: 'var(--gx-onDark)', boxShadow: '0 12px 24px -12px rgb(var(--gx-accent-rgb) / .8)' }}><Icon sx={{ fontSize: 22 }} /></Box>
                  <Box component="span" sx={{ ...label, fontSize: 10.5, px: 1.25, py: 0.6, borderRadius: '999px', bgcolor: 'rgb(var(--gx-accent-rgb) / .12)', color: T.accentDark }}>{p.category}</Box>
                  <StatusPill status={p.status} />
                </Box>
              </Reveal>
              <Reveal delay={0.1}>
                <Typography component="h1" id="pj-title" sx={{ fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.08, fontSize: { xs: 34, sm: 44, md: 54 }, color: T.ink, mb: 2 }}>{p.title}</Typography>
              </Reveal>
              <Reveal delay={0.14}>
                <Typography sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontFamily: T.text, fontSize: 16.5, color: T.body, mb: lead ? 2 : 3.5 }}><tx.placeIcon sx={{ fontSize: 20, color: T.accent }} />{p.location || tx.locationNotDisclosed}</Typography>
                {lead && <Typography sx={{ fontFamily: T.text, fontSize: 17, lineHeight: 1.75, color: T.body, maxWidth: 580, mb: 3.5, whiteSpace: 'pre-line' }}>{lead}</Typography>}
              </Reveal>
              <Reveal delay={0.18}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                  <PillLink href={p.lead?.href || tx.contactUsLink}>{p.lead?.label || tx.discussASimilarProject}</PillLink>
                  <PillLink href={tx.projectsLink} variant="outline" back>{tx.allProjects}</PillLink>
                </Box>
              </Reveal>
            </Box>
            <Reveal delay={0.12} sx={{ display: 'flex', justifyContent: 'center', px: { xs: 3, md: 0 } }}>
              <CardStack p={p} n={n} />
            </Reveal>
          </Box>
        </Box>
      </Box></Sec>

      {/* ── facts ── */}
      <Sec id="project.facts"><Section id="facts" tone="white" py={{ xs: 7, md: 9 }}>
        <SectionHeader id="facts" eyebrow={tx.theEngagement} headline={tx.whatWeDoOn} />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: `repeat(${facts.length === 5 ? 5 : Math.min(facts.length, 4)}, 1fr)` }, gap: 2 }}>
          {facts.map(([FIcon, k, v, muted], i) => (
            <Reveal key={k} delay={0.05 * i} sx={{ height: '100%' }}>
              <Box sx={{ position: 'relative', height: '100%', boxSizing: 'border-box', p: 3, borderRadius: '22px', overflow: 'hidden', ...gradBorder('var(--gx-card)', 0.35), boxShadow: '0 24px 48px -42px rgb(var(--gx-dark-rgb) / .6)', transition: 'transform .3s', '&:hover': { transform: 'translateY(-4px)' }, '&:hover .ic': { background: T.gradient, color: 'var(--gx-onDark)' } }}>
                <Box className="ic" sx={{ width: 44, height: 44, borderRadius: '14px', display: 'grid', placeItems: 'center', bgcolor: 'rgb(var(--gx-accent-rgb) / .1)', color: T.accentDark, mb: 2, transition: 'all .3s' }}><FIcon sx={{ fontSize: 21 }} /></Box>
                <Typography sx={{ ...label, fontSize: 10, color: T.muted, mb: 0.75 }}>{k}</Typography>
                <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 18, lineHeight: 1.35, color: muted ? T.muted : T.ink, fontStyle: muted ? 'italic' : 'normal' }}>{v}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Section></Sec>

      {/* ── where it stands ── */}
      <Sec id="project.stands"><Section id="stands" tone="dark" py={{ xs: 7, md: 9 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: p.coordinates ? '1fr 1fr' : '1fr' }, gap: 3, alignItems: 'stretch' }}>
          <Reveal sx={{ height: '100%' }}>
            <Box sx={{ position: 'relative', height: '100%', boxSizing: 'border-box', p: { xs: 3, md: 4.5 }, borderRadius: '28px', overflow: 'hidden', background: darkPanel, border: '1px solid rgb(var(--gx-mint-rgb) / .18)', color: 'var(--gx-onDark)', display: 'flex', flexDirection: 'column' }}>
              <Box aria-hidden sx={dots} />
              <Box sx={{ position: 'relative' }}>
                <Typography sx={{ ...label, color: 'var(--gx-mint)', mb: 1.5 }}>{tx.whereItStands}</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 14, color: 'rgb(var(--gx-onDark-rgb) / .65)', mb: 0.5 }}>{tx.currentStage}</Typography>
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 34, md: 46 }, lineHeight: 1.1, mb: 2, background: 'linear-gradient(135deg, var(--gx-card), var(--gx-mint))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{p.stage || p.status || tx.inProgress}</Typography>
                <Box sx={{ mb: 3 }}><StatusPill status={p.status} dark /></Box>
                {p.statusNote && <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.7, color: 'rgb(var(--gx-onDark-rgb) / .82)', mb: 3 }}>{p.statusNote}</Typography>}
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, mb: 3 }}>
                  {[[tx.standardMethod, p.standard], [tx.region, p.region || p.location]].filter(([, v]) => v).map(([k, v]) => (
                    <Box key={k} sx={{ p: 2, borderRadius: '16px', bgcolor: 'rgb(var(--gx-onDark-rgb) / .05)', border: '1px solid rgb(var(--gx-onDark-rgb) / .1)' }}>
                      <Typography sx={{ ...label, fontSize: 9.5, color: 'rgb(var(--gx-onDark-rgb) / .55)', mb: 0.5 }}>{k}</Typography>
                      <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 15.5 }}>{v}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
              <Typography sx={{ position: 'relative', mt: 'auto', display: 'flex', gap: 1, alignItems: 'flex-start', fontFamily: T.text, fontSize: 13, lineHeight: 1.6, color: 'rgb(var(--gx-onDark-rgb) / .6)' }}>
                <tx.infoIcon sx={{ fontSize: 16, mt: '2px', color: 'var(--gx-mint)' }} />
                {tx.stagesDescribeOurScope}
              </Typography>
            </Box>
          </Reveal>
          {p.coordinates && (
            <Reveal delay={0.08} sx={{ height: '100%' }}>
              <Box sx={{ position: 'relative', height: '100%', minHeight: { xs: 320, md: 420 }, borderRadius: '28px', p: '1px', background: 'linear-gradient(135deg, rgb(var(--gx-mint-rgb) / .7), rgb(var(--gx-teal-rgb) / .15) 45%, rgb(var(--gx-mint-rgb) / .5))' }}>
                <Box sx={{ position: 'absolute', inset: '1px', borderRadius: '27px', overflow: 'hidden' }}>
                  <ProjectSiteMap coordinates={p.coordinates} n={pad(n)} />
                  <Box sx={{ position: 'absolute', left: 16, top: 16, display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 1, borderRadius: '14px', bgcolor: 'rgb(var(--gx-card-rgb) / .9)', backdropFilter: 'blur(8px)', boxShadow: '0 10px 24px -12px rgb(var(--gx-dark-rgb) / .5)', fontFamily: T.head, fontWeight: 600, fontSize: 14, color: T.ink }}>
                    <tx.placeIcon sx={{ fontSize: 18, color: T.accent }} />{p.location}
                  </Box>
                </Box>
              </Box>
            </Reveal>
          )}
        </Box>
      </Section></Sec>

      {/* ── more projects ── */}
      {others.length > 0 && (
        <Sec id="project.more"><Section id="more" tone="surface" py={{ xs: 7, md: 9 }}>
          <Box sx={{ display: 'flex', alignItems: { md: 'flex-end' }, justifyContent: 'space-between', flexDirection: { xs: 'column', md: 'row' }, gap: 2, mb: { xs: 4, md: 5 } }}>
            <SectionHeader id="more" eyebrow={tx.moreProjects} headline={tx.exploreTheRestOf} sx={{ mb: 0 }} />
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[[prev, tx.previousProject, ArrowBackRoundedIcon], [next, tx.nextProject, ArrowForwardRoundedIcon]].map(([to, aria, AIcon]) => to && (
                <Box key={aria} component={NextLink} href={`/projects/${to.id}`} aria-label={`${aria}: ${to.title}`} title={to.title} sx={{ width: 52, height: 52, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'var(--gx-card)', border: `1px solid ${T.line}`, color: T.accentDark, boxShadow: '0 12px 24px -16px rgb(var(--gx-dark-rgb) / .5)', transition: 'all .25s', '&:hover': { background: T.gradient, color: 'var(--gx-onDark)', transform: 'translateY(-2px)' } }}><AIcon sx={{ fontSize: 20 }} /></Box>
              ))}
            </Box>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: `repeat(${Math.min(others.length, 3)}, 1fr)` }, gap: 2.5 }}>
            {others.map((o, i) => <Reveal key={o.id} delay={0.06 * i} sx={{ height: '100%' }}><OtherCard p={o} n={o.n} /></Reveal>)}
          </Box>
        </Section></Sec>
      )}

      {/* ── closing ── */}
      <Sec id="project.closing"><Section id="closing" tone="mint" py={{ xs: 7, md: 9 }}>
        <Reveal>
          <Box sx={{ position: 'relative', overflow: 'hidden', textAlign: 'center', px: { xs: 3, md: 8 }, py: { xs: 6, md: 8 }, borderRadius: '32px', background: darkPanel, color: 'var(--gx-onDark)', boxShadow: '0 50px 100px -60px rgb(var(--gx-dark-rgb) / .9)' }}>
            <Box aria-hidden sx={dots} />
            <Box sx={{ position: 'relative' }}>
              <Typography sx={{ ...label, color: 'var(--gx-mint)', mb: 1.5 }}>{tx.startAProject}</Typography>
              <Typography component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 28, md: 40 }, lineHeight: 1.15, maxWidth: 680, mx: 'auto', mb: 1.5 }}>{tx.planningSomethingSimilar}</Typography>
              <Typography sx={{ fontFamily: T.text, fontSize: 16.5, lineHeight: 1.7, color: 'rgb(var(--gx-onDark-rgb) / .78)', maxWidth: 560, mx: 'auto', mb: 4 }}>{tx.weStartWithFeasibility}</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center' }}>
                <PillLink href={tx.contactUsLink}>{tx.discussAScope}</PillLink>
                <PillLink href={tx.projectsLink} variant="outline" dark back>{tx.allProjects}</PillLink>
              </Box>
            </Box>
          </Box>
        </Reveal>
      </Section></Sec>
    </Box></Tint>
  );
}
