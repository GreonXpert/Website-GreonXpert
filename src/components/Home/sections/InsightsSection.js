'use client';
// 11. Insights — editorial layout: one large cover story (title set over the
// image, gentle cursor parallax, slow image zoom) beside a numbered reading
// list with thumbnails. Hidden below the minimum count of stories with real
// authors (brief rule).
import React, { useRef } from 'react';
import { Box, Typography } from '@mui/material';
import NextLink from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { T, Section, Eyebrow, GradientHeadline, Reveal } from '../common';
import { imageUrl } from '../../../utils/imageUrl';
import { useContent } from '../../../site/runtime';
import pageCopy from '../../../content/home';

const words = (s = '', n = 20) => {
  const plain = s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().split(' ');
  return plain.length > n ? `${plain.slice(0, n).join(' ')}…` : plain.join(' ');
};
const fmt = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
const initials = (n = '') => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const hrefOf = (s) => `/sustainability-stories/${(s.category || 'blog').toLowerCase()}/${s._id}`;

function Meta({ s, light }) {
  const tx = useContent(pageCopy, 'ui.meta');
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1, fontFamily: T.text, fontSize: 12.5, color: light ? 'rgb(var(--gx-onDark-rgb) / .92)' : T.muted, textShadow: light ? '0 1px 8px rgba(0,0,0,.55)' : 'none' }}>
      <Box component="span" sx={{ fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: light ? 'var(--gx-mintSoft)' : T.accentDark }}>{s.category}</Box>
      <Box component="span" aria-hidden>·</Box>
      <Box component="span">{fmt(s.date || s.createdAt)}</Box>
      {s.readTime && (<><Box component="span" aria-hidden>·</Box><Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.4 }}><tx.scheduleIcon sx={{ fontSize: 14 }} />{s.readTime}</Box></>)}
    </Box>
  );
}

/** Cover story: image fills the card, text sits on a soft gradient; image follows the cursor slightly. */
function Cover({ s }) {
  const tx = useContent(pageCopy, 'ui.cover');
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const img = s.image ? imageUrl(s.image) : '';
  const onMove = (e) => {
    const el = ref.current;
    if (!el || reduce || !window.matchMedia('(hover: hover)').matches) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', `${(((e.clientX - r.left) / r.width) - 0.5) * -14}px`);
    el.style.setProperty('--py', `${(((e.clientY - r.top) / r.height) - 0.5) * -10}px`);
  };
  const onLeave = () => { const el = ref.current; if (el) { el.style.setProperty('--px', '0px'); el.style.setProperty('--py', '0px'); } };
  return (
    <Reveal sx={{ height: '100%' }}>
      <Box ref={ref} component={NextLink} href={hrefOf(s)} onMouseMove={onMove} onMouseLeave={onLeave}
        sx={{
          '--px': '0px', '--py': '0px',
          position: 'relative', display: 'block', height: { xs: 360, sm: 420, md: '100%' }, minHeight: { md: 500 }, borderRadius: '28px', overflow: 'hidden',
          textDecoration: 'none', color: 'var(--gx-onDark)', bgcolor: T.dark, boxShadow: '0 40px 80px -45px rgb(var(--gx-dark-rgb) / .8)',
          '&:hover .cv-img': { transform: 'scale(1.08) translate(var(--px), var(--py))' },
          '&:hover .cv-cta': { opacity: 1, transform: 'translateY(0)' },
          '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 3 },
        }}>
        {img
          ? <Box className="cv-img" component="img" src={img} alt="" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.02)', transition: 'transform 1.2s cubic-bezier(.22,1,.36,1)' }} />
          : <Box className="cv-img" sx={{ position: 'absolute', inset: 0, background: `radial-gradient(80% 80% at 30% 20%, rgb(var(--gx-accent-rgb) / .5), transparent), ${T.gradient}`, transition: 'transform 1.2s' }} />}
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgb(var(--gx-dark-rgb) / 0) 22%, rgb(var(--gx-dark-rgb) / .68) 52%, rgb(var(--gx-dark-rgb) / .95) 100%)' }} />
        <Box sx={{ position: 'absolute', top: 20, left: 20, px: 1.25, py: 0.5, borderRadius: '999px', bgcolor: 'rgb(var(--gx-onDark-rgb) / .14)', border: '1px solid rgb(var(--gx-onDark-rgb) / .3)', backdropFilter: 'blur(8px)', fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.14em' }}>
          {s.featured ? tx.featured : tx.latest}
        </Box>
        <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, p: { xs: 2.75, md: 4 } }}>
          <Meta s={s} light />
          <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 23, sm: 27, md: 32 }, lineHeight: 1.18, letterSpacing: '-0.015em', mt: 1.25, mb: 1.25, maxWidth: 620 }}>{s.title}</Typography>
          <Typography sx={{ fontFamily: T.text, fontSize: { xs: 14.5, md: 15.5 }, lineHeight: 1.6, color: 'rgb(var(--gx-onDark-rgb) / .82)', maxWidth: 560, mb: 2.5, display: { xs: 'none', sm: 'block' } }}>{words(s.excerpt || s.description, 26)}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Box sx={{ width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, fontFamily: T.head, fontWeight: 700, fontSize: 12.5 }}>{initials(s.author)}</Box>
              <Typography sx={{ fontFamily: T.text, fontSize: 13.5, fontWeight: 600, lineHeight: 1.3 }}>{s.author}</Typography>
            </Box>
            <Box className="cv-cta" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 2, py: 1, borderRadius: '999px', bgcolor: 'var(--gx-card)', color: T.ink, fontFamily: T.text, fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0, opacity: { xs: 1, md: 0 }, transform: { md: 'translateY(8px)' }, transition: 'all .4s cubic-bezier(.22,1,.36,1)' }}>
              {tx.readArticle}{' '}<tx.eastIcon sx={{ fontSize: 17 }} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Reveal>
  );
}

/** Numbered reading-list row with a thumbnail. */
function Row({ s, n, index }) {
  const tx = useContent(pageCopy, 'ui.insightsSectionRow');
  const reduce = useReducedMotion();
  const img = s.image ? imageUrl(s.image) : '';
  return (
    <Box component={motion.li}
      initial={reduce ? false : { opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.55, delay: 0.1 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      sx={{ listStyle: 'none', borderTop: index === 0 ? 'none' : `1px solid ${T.lineSolid}` }}>
      <Box component={NextLink} href={hrefOf(s)}
        sx={{
          display: 'grid', gridTemplateColumns: { xs: '84px 1fr', sm: '40px 108px 1fr auto' }, alignItems: 'center', gap: { xs: 1.75, sm: 2.25 },
          py: { xs: 2, md: 2.5 }, px: { xs: 0.5, md: 1 }, textDecoration: 'none', color: 'inherit', borderRadius: '18px',
          transition: 'background-color .3s',
          '@media (hover: hover)': {
            '&:hover': { bgcolor: 'rgb(var(--gx-card-rgb) / .7)' },
            '&:hover .rw-img': { transform: 'scale(1.08)' },
            '&:hover .rw-title': { backgroundSize: '100% 2px' },
            '&:hover .rw-go': { transform: 'translateX(4px)', bgcolor: T.accent, color: 'var(--gx-onDark)', borderColor: T.accent },
          },
          '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 },
        }}>
        <Typography aria-hidden sx={{ display: { xs: 'none', sm: 'block' }, fontFamily: T.head, fontWeight: 800, fontSize: 30, lineHeight: 1, color: 'transparent', WebkitTextStroke: `1.5px ${T.accent}` }}>{String(n).padStart(2, '0')}</Typography>
        <Box sx={{ width: { xs: 84, sm: 108 }, height: { xs: 84, sm: 96 }, borderRadius: '16px', overflow: 'hidden', bgcolor: T.surface }}>
          {img
            ? <Box className="rw-img" component="img" src={img} alt="" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .8s cubic-bezier(.22,1,.36,1)' }} />
            : <Box className="rw-img" sx={{ width: '100%', height: '100%', background: T.gradient, transition: 'transform .8s' }} />}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Meta s={s} />
          <Typography component="h3" sx={{ mt: 0.6, fontFamily: T.head, fontWeight: 700, fontSize: { xs: 15.5, md: 17 }, lineHeight: 1.35, color: T.ink }}>
            <Box component="span" className="rw-title" sx={{ backgroundImage: `linear-gradient(${T.accent}, ${T.accent})`, backgroundSize: '0% 2px', backgroundPosition: '0 100%', backgroundRepeat: 'no-repeat', transition: 'background-size .45s cubic-bezier(.22,1,.36,1)', pb: '2px' }}>
              {s.title}
            </Box>
          </Typography>
          <Typography sx={{ display: { xs: 'none', md: 'block' }, mt: 0.6, fontFamily: T.text, fontSize: 13.5, color: T.body, lineHeight: 1.55 }}>{words(s.excerpt || s.description, 14)}</Typography>
        </Box>
        <Box className="rw-go" sx={{ display: { xs: 'none', sm: 'grid' }, placeItems: 'center', width: 40, height: 40, borderRadius: '50%', border: `1px solid ${T.lineSolid}`, color: T.accentDark, transition: 'all .3s' }}>
          <tx.eastIcon sx={{ fontSize: 18 }} />
        </Box>
      </Box>
    </Box>
  );
}

export default function InsightsSection({ insights, stories }) {
  const tx = useContent(pageCopy, 'ui.insightsSection');
  // brief: only stories with a real author count towards the minimum
  const real = stories.filter((s) => s.author && !/^unknown$/i.test(s.author));
  if (real.length < (insights.minCount ?? 3)) return null;
  const [cover, ...rest] = real.slice(0, 4);

  return (
    <Section id="insights" tone="white" orbs>
      {/* editorial header */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { md: 'flex-end' }, justifyContent: 'space-between', gap: { xs: 2.5, md: 4 }, mb: { xs: 4, md: 6 }, pb: { md: 3 }, borderBottom: { md: `1px solid ${T.lineSolid}` } }}>
        <Reveal sx={{ maxWidth: 720 }}>
          <Eyebrow>{insights.eyebrow}</Eyebrow>
          <GradientHeadline id="insights-title" text={insights.headline} sx={{ mb: insights.teaser ? 1.5 : 0 }} />
          {insights.teaser && <Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 18 }, lineHeight: 1.6, color: T.body }}>{insights.teaser}</Typography>}
        </Reveal>
        {insights.link?.href && (
          <Box component={NextLink} href={insights.link.href}
            sx={{ flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 1.25, alignSelf: { xs: 'flex-start', md: 'auto' }, px: 2.25, py: 1.25, borderRadius: '999px', border: `1.5px solid ${T.ink}`, color: T.ink, textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 14.5, transition: 'all .3s',
              '&:hover': { bgcolor: 'var(--gx-inkSolid, var(--gx-ink))', color: 'var(--gx-onDark)' }, '&:hover svg': { transform: 'translateX(4px)' }, '& svg': { transition: 'transform .3s' }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } }}>
            {insights.link.label} <tx.eastIcon sx={{ fontSize: 18 }} />
          </Box>
        )}
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: rest.length ? '1.15fr 1fr' : '1fr' }, gap: { xs: 2.5, md: 5 }, alignItems: 'stretch' }}>
        <Cover s={cover} />
        {rest.length > 0 && (
          <Box>
            <Typography sx={{ fontFamily: T.text, fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: T.muted, mb: 1, pl: { md: 1 } }}>{tx.moreToRead}</Typography>
            <Box component="ul" sx={{ m: 0, p: 0 }}>
              {rest.map((s, i) => <Row key={s._id} s={s} n={i + 2} index={i} />)}
            </Box>
          </Box>
        )}
      </Box>
    </Section>
  );
}
