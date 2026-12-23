'use client';
// Company · 2. Mission (dark band, one canonical statement) and
// 3. How GreOn delivers (three connected cards).
import React, { useRef } from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { TiltCard } from './interactive';
import AppsRoundedIcon from '@mui/icons-material/AppsRounded';
import SensorsRoundedIcon from '@mui/icons-material/SensorsRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import FormatQuoteRoundedIcon from '@mui/icons-material/FormatQuoteRounded';
import { T, Section, SectionHeader, Eyebrow, GradientHeadline, Reveal, ArrowLink, cardSx } from '../../Home/common';

const flow = keyframes`to{background-position:48px 0}`;

function ScrollWord({ word, i, total, progress }) {
  const start = i / total;
  const opacity = useTransform(progress, [start, Math.min(1, start + 1.5 / total)], [0.22, 1]);
  return <Box component={motion.span} style={{ opacity }} sx={{ display: 'inline' }}>{word} </Box>;
}

/** Statement whose words light up one by one as it scrolls through view. */
function ScrollLitText({ text, sx }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(/\s+/);
  return (
    <Typography ref={ref} sx={sx}>
      {reduce ? text : words.map((w, i) => <ScrollWord key={`${w}-${i}`} word={w} i={i} total={words.length} progress={scrollYProgress} />)}
    </Typography>
  );
}

export function MissionSection({ mission }) {
  return (
    <Section id="mission" tone="dark" orbs>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.9fr 1.1fr' }, gap: { xs: 4, md: 8 }, alignItems: 'center' }}>
        <Reveal>
          <Eyebrow dark>{mission.eyebrow}</Eyebrow>
          <GradientHeadline id="mission-title" text={mission.headline} dark />
        </Reveal>
        <Reveal delay={0.12}>
          <Box component="figure" sx={{
            position: 'relative', m: 0, p: { xs: 3.5, md: 5 }, borderRadius: '28px',
            bgcolor: 'rgba(255,255,255,.05)', border: `1px solid ${T.darkLine}`, backdropFilter: 'blur(10px)',
            '&::before': { content: '""', position: 'absolute', left: 0, top: 28, bottom: 28, width: 4, borderRadius: 4, background: 'linear-gradient(180deg,#3EE0B5,#2E8B8B)' },
          }}>
            <FormatQuoteRoundedIcon aria-hidden sx={{ fontSize: 54, color: 'rgba(62,224,181,.5)', mb: 1, transform: 'scaleX(-1)' }} />
            <Box component="blockquote" sx={{ m: 0 }}>
              <ScrollLitText text={mission.statement} sx={{ fontFamily: T.head, fontWeight: 500, fontSize: { xs: 20, md: 25 }, lineHeight: 1.5, color: '#fff' }} />
            </Box>
            <Typography component="figcaption" sx={{ mt: 3, fontFamily: T.text, fontSize: { xs: 14.5, md: 15.5 }, color: '#7BE7C9', fontWeight: 600 }}>
              {mission.supporting}
            </Typography>
          </Box>
        </Reveal>
      </Box>
    </Section>
  );
}

const ICONS = { software: AppsRoundedIcon, data: SensorsRoundedIcon, advisory: SupportAgentRoundedIcon };
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };

export function DeliverySection({ delivery }) {
  const reduce = useReducedMotion();
  return (
    <Section id="delivery" tone="white" orbs>
      <SectionHeader id="delivery" eyebrow={delivery.eyebrow} headline={delivery.headline} align="center" />
      <Box sx={{ position: 'relative' }}>
        {/* flowing connector behind the cards */}
        <Box aria-hidden sx={{
          display: { xs: 'none', md: 'block' }, position: 'absolute', top: 62, left: '16%', right: '16%', height: 2,
          backgroundImage: `linear-gradient(90deg, ${T.accent} 50%, transparent 50%)`, backgroundSize: '12px 2px', opacity: 0.5,
          animation: reduce ? 'none' : `${flow} 3s linear infinite`,
        }} />
        <Box component={motion.ul} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
          sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: { xs: 2, md: 3 } }}>
          {delivery.cards.map((c, i) => {
            const Icon = ICONS[c.key] || AppsRoundedIcon;
            return (
              <Box component={motion.li} variants={item} key={c.key}>
                <TiltCard>
                <Box sx={{ ...cardSx, position: 'relative', alignItems: 'center', textAlign: 'center', pt: { xs: 4, md: 4.5 }, overflow: 'hidden',
                  '@media (hover: hover)': { ...cardSx['@media (hover: hover)'], '&:hover .ic': { transform: 'rotate(-8deg) scale(1.08)' } } }}>
                  <Typography aria-hidden sx={{ position: 'absolute', top: 6, right: 18, fontFamily: T.head, fontWeight: 800, fontSize: 64, lineHeight: 1, color: 'rgba(26,201,159,.08)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </Typography>
                  <Box className="ic" sx={{ width: 64, height: 64, borderRadius: '20px', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', boxShadow: '0 16px 30px -14px rgba(26,201,159,.8)', mb: 2.5, transition: 'transform .35s' }}>
                    <Icon sx={{ fontSize: 30 }} />
                  </Box>
                  <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 20, md: 22 }, color: T.ink, mb: 1 }}>{c.title}</Typography>
                  <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.65, color: T.body, maxWidth: 300 }}>{c.text}</Typography>
                </Box>
                </TiltCard>
              </Box>
            );
          })}
        </Box>
      </Box>
      <Reveal sx={{ textAlign: 'center', mt: { xs: 4, md: 5 } }}>
        <ArrowLink href={delivery.link?.href}>{delivery.link?.label}</ArrowLink>
      </Reveal>
    </Section>
  );
}
