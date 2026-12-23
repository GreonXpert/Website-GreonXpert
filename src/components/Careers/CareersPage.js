'use client';
// /careers — premium careers page: hero, open roles (filter + search), role
// dialog, the existing step-by-step application form (restyled), how hiring
// works, and an elegant empty state that routes to the contact form.
import React, { useEffect, useMemo, useState } from 'react';
import NextLink from 'next/link';
import { Box, Typography, Dialog, IconButton, Slide } from '@mui/material';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import DOMPurify from 'dompurify';
import WorkOutlineRoundedIcon from '@mui/icons-material/WorkOutlineRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import HourglassBottomRoundedIcon from '@mui/icons-material/HourglassBottomRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined';
import QueryStatsRoundedIcon from '@mui/icons-material/QueryStatsRounded';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import SensorsRoundedIcon from '@mui/icons-material/SensorsRounded';
import ForestOutlinedIcon from '@mui/icons-material/ForestOutlined';
import MailRoundedIcon from '@mui/icons-material/MailRounded';
import ShareRoundedIcon from '@mui/icons-material/ShareRounded';
import { T, Section, SectionHeader, Eyebrow, Reveal } from '../Home/common';
import { gradBorder } from '../Solutions/shared';
import { API_BASE } from '../../services/homeService';
import ApplicationForm from '../Career/ApplicationForm';

const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
const darkPanel = `radial-gradient(480px 300px at 100% 0%, rgba(26,201,159,.32), transparent 60%), radial-gradient(360px 260px at 0% 100%, rgba(46,139,139,.25), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, #0A3D34 100%)`;
const dots = { position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(rgba(255,255,255,.6) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)', pointerEvents: 'none' };
const pad = (n) => String(n).padStart(2, '0');
const EMAIL = 'info@greonxpert.com';

const money = (s) => {
  if (!s) return '';
  const f = (v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: s.currency || 'INR', maximumFractionDigits: 0 }).format(v);
  return s.min && s.max ? `${f(s.min)} – ${f(s.max)}` : f(s.max || s.min);
};
const metaFor = (j) => [
  [PlaceRoundedIcon, j.location],
  [ScheduleRoundedIcon, j.jobType],
  [TrendingUpRoundedIcon, j.experienceRequired],
  [HourglassBottomRoundedIcon, j.duration],
].filter(([, v]) => v);

// development-only sample so the role cards can be previewed when the
// database has no active openings (?sample=1); stripped from production
const SAMPLE = process.env.NODE_ENV !== 'production' ? [{
  _id: 'sample-1', jobRole: 'Sample role — Carbon Accounting Analyst', department: 'Advisory', featured: true,
  shortDescription: 'Preview only: this card shows how a real opening will look once one is published from the admin panel.',
  jobDescription: 'Preview only. The text, responsibilities and skills below are placeholders to show the layout.',
  location: 'Kochi, Kerala', jobType: 'Full-time', experienceRequired: '1–3 years', joiningTime: 'Within 30 days', duration: '', salary: null,
  responsibilities: ['Placeholder responsibility one', 'Placeholder responsibility two'], requirements: ['Placeholder requirement'],
  skills: ['GHG Protocol', 'Excel', 'Reporting'], benefits: [], customQuestions: [], image: '',
}, {
  _id: 'sample-2', jobRole: 'Sample role — Frontend Engineering Intern', department: 'Software', featured: false,
  shortDescription: 'Preview only: a second sample card in another department to show the filter.',
  jobDescription: 'Preview only.', location: 'Remote', jobType: 'Internship', experienceRequired: '', joiningTime: '', duration: '6 Months', salary: null,
  responsibilities: [], requirements: [], skills: ['React', 'Next.js'], benefits: [], customQuestions: [], image: '',
}] : [];

/* ── small parts ─────────────────────────────────────────────────────────── */
function Chip({ Icon, children, dark }) {
  return (
    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.6, px: 1.25, py: 0.55, borderRadius: '999px', fontFamily: T.text, fontSize: 12.5, fontWeight: 600, whiteSpace: 'nowrap',
      bgcolor: dark ? 'rgba(255,255,255,.07)' : '#F3FBF8', color: dark ? 'rgba(255,255,255,.88)' : T.body, border: `1px solid ${dark ? 'rgba(255,255,255,.12)' : T.lineSolid}` }}>
      {Icon && <Icon sx={{ fontSize: 15, color: dark ? '#3EE0B5' : T.accent }} />}{children}
    </Box>
  );
}

function Btn({ onClick, href, children, variant = 'solid', dark, icon = 'arrow', sx }) {
  const solid = variant === 'solid';
  const Ico = icon === 'down' ? ArrowDownwardRoundedIcon : ArrowForwardRoundedIcon;
  const props = href ? (href.startsWith('/') ? { component: NextLink, href } : { component: 'a', href }) : { component: 'button', type: 'button', onClick };
  return (
    <Box {...props} sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 1.25, height: 52, pl: 2.75, pr: 0.75, border: 0, borderRadius: '999px', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 15, transition: 'all .3s', whiteSpace: 'nowrap',
      ...(solid ? { background: T.gradient, color: '#fff', boxShadow: '0 16px 30px -14px rgba(26,201,159,.85)' } : { border: `1.5px solid ${dark ? 'rgba(255,255,255,.3)' : T.accent}`, color: dark ? '#fff' : T.accentDark, bgcolor: dark ? 'rgba(255,255,255,.04)' : '#fff' }),
      '&:hover': { transform: 'translateY(-2px)' }, '&:hover .ar': { transform: icon === 'down' ? 'translateY(2px)' : 'translateX(3px)' }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 3 }, ...sx }}>
      {children}
      <Box className="ar" component="span" sx={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: solid ? 'rgba(255,255,255,.2)' : (dark ? 'rgba(255,255,255,.12)' : 'rgba(26,201,159,.12)'), transition: 'transform .25s' }}><Ico sx={{ fontSize: 19 }} /></Box>
    </Box>
  );
}

/* ── role card ───────────────────────────────────────────────────────────── */
function RoleCard({ j, n, onOpen, onApply }) {
  return (
    <Box component="article" onClick={() => onOpen(j)} sx={{ cursor: 'pointer', position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'auto 1fr auto' }, gap: { xs: 2, md: 3 }, alignItems: 'center', p: { xs: 2.75, md: 3.25 }, borderRadius: '24px', overflow: 'hidden',
      ...gradBorder('#fff', 0.35), boxShadow: '0 24px 48px -40px rgba(6,46,40,.6)', transition: 'transform .35s, box-shadow .35s',
      '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 40px 70px -40px rgba(6,46,40,.65)' }, '&:hover .num': { color: 'rgba(26,201,159,.18)' }, '&:hover .ic': { background: T.gradient, color: '#fff' } }}>
      <Typography className="num" aria-hidden sx={{ position: 'absolute', right: 22, top: 6, fontFamily: T.head, fontWeight: 800, fontSize: 72, lineHeight: 1, color: 'rgba(26,201,159,.08)', transition: 'color .3s', display: { xs: 'none', sm: 'block' } }}>{pad(n)}</Typography>
      <Box className="ic" sx={{ width: 56, height: 56, borderRadius: '18px', display: 'grid', placeItems: 'center', bgcolor: 'rgba(26,201,159,.1)', color: T.accentDark, transition: 'all .3s' }}><WorkOutlineRoundedIcon sx={{ fontSize: 26 }} /></Box>
      <Box sx={{ minWidth: 0, position: 'relative' }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 1 }}>
          {j.department && <Box component="span" sx={{ ...label, fontSize: 10.5, color: T.accentDark }}>{j.department}</Box>}
          {j.featured && <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1, py: 0.3, borderRadius: '999px', background: T.gradient, color: '#fff', fontFamily: T.text, fontSize: 11, fontWeight: 700 }}><AutoAwesomeRoundedIcon sx={{ fontSize: 13 }} />Featured</Box>}
        </Box>
        <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 600, fontSize: { xs: 19, md: 21 }, lineHeight: 1.3, color: T.ink, mb: 0.75 }}>{j.jobRole}</Typography>
        {j.shortDescription && <Typography sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.6, color: T.body, mb: 1.5, maxWidth: 680, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{j.shortDescription}</Typography>}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
          {metaFor(j).map(([I, v]) => <Chip key={v} Icon={I}>{v}</Chip>)}
          {j.salary && <Chip Icon={PaymentsOutlinedIcon}>{money(j.salary)}</Chip>}
        </Box>
      </Box>
      <Box sx={{ position: 'relative', display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: { md: 'flex-end' }, pt: { md: 3 } }}>
        <Box component="button" type="button" onClick={(e) => { e.stopPropagation(); onOpen(j); }} sx={{ cursor: 'pointer', height: 44, px: 2.25, borderRadius: '999px', border: `1.5px solid ${T.lineSolid}`, bgcolor: '#fff', color: T.ink, fontFamily: T.text, fontWeight: 600, fontSize: 14, transition: 'border-color .2s', '&:hover': { borderColor: T.accent } }}>View role</Box>
        <Box component="button" type="button" onClick={(e) => { e.stopPropagation(); onApply(j); }} sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.75, height: 44, px: 2.25, border: 0, borderRadius: '999px', background: T.gradient, color: '#fff', fontFamily: T.text, fontWeight: 600, fontSize: 14, boxShadow: '0 12px 24px -12px rgba(26,201,159,.85)' }}>Apply <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} /></Box>
      </Box>
    </Box>
  );
}

/* ── role dialog ─────────────────────────────────────────────────────────── */
const SlideUp = React.forwardRef(function SlideUp(props, ref) { return <Slide direction="up" ref={ref} {...props} />; });

function RichText({ text }) {
  if (!text) return null;
  const html = /<[a-z][\s\S]*>/i.test(text);
  const sx = { fontFamily: T.text, fontSize: 15.5, lineHeight: 1.8, color: T.body, '& p': { m: 0, mb: 1.5 }, '& ul': { pl: 2.5 }, '& a': { color: T.accentDark } };
  return html
    ? <Box sx={sx} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(text) }} />
    : <Typography sx={{ ...sx, whiteSpace: 'pre-line' }}>{text}</Typography>;
}

function ListBlock({ title, items }) {
  if (!items.length) return null;
  return (
    <Box sx={{ mb: 3.5 }}>
      <Typography sx={{ ...label, color: T.accentDark, mb: 1.5 }}>{title}</Typography>
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1.1 }}>
        {items.map((it, i) => (
          <Box component="li" key={i} sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start', fontFamily: T.text, fontSize: 15, lineHeight: 1.65, color: T.body }}>
            <Box component="span" sx={{ flexShrink: 0, mt: '3px', width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff' }}><CheckRoundedIcon sx={{ fontSize: 13 }} /></Box>{it}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function RoleDialog({ job, onClose, onApply }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = `${window.location.origin}/careers?role=${job._id}`;
    try { if (navigator.share) await navigator.share({ title: job.jobRole, url }); else { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } } catch { /* cancelled */ }
  };
  return (
    <Dialog open={!!job} onClose={onClose} TransitionComponent={SlideUp} maxWidth="md" fullWidth scroll="body" aria-labelledby="role-title"
      PaperProps={{ sx: { borderRadius: { xs: '22px', md: '28px' }, overflow: 'hidden', m: { xs: 1.5, md: 4 }, width: { xs: 'calc(100% - 24px)', md: '100%' } } }}
      slotProps={{ backdrop: { sx: { bgcolor: 'rgba(6,46,40,.55)', backdropFilter: 'blur(6px)' } } }}>
      {job && (
        <>
          <Box sx={{ position: 'relative', overflow: 'hidden', p: { xs: 3, md: 4.5 }, pr: { xs: 7, md: 9 }, background: darkPanel, color: '#fff' }}>
            <Box aria-hidden sx={dots} />
            <IconButton onClick={onClose} aria-label="Close" sx={{ position: 'absolute', right: 16, top: 16, color: '#fff', bgcolor: 'rgba(255,255,255,.1)', '&:hover': { bgcolor: 'rgba(255,255,255,.2)' } }}><CloseRoundedIcon /></IconButton>
            <Box sx={{ position: 'relative' }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center', mb: 1.5 }}>
                {job.department && <Box component="span" sx={{ ...label, color: '#3EE0B5' }}>{job.department}</Box>}
                {job.featured && <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1, py: 0.3, borderRadius: '999px', bgcolor: 'rgba(62,224,181,.16)', color: '#3EE0B5', fontFamily: T.text, fontSize: 11, fontWeight: 700 }}><AutoAwesomeRoundedIcon sx={{ fontSize: 13 }} />Featured</Box>}
              </Box>
              <Typography id="role-title" component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 26, md: 34 }, lineHeight: 1.15, mb: 2 }}>{job.jobRole}</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                {metaFor(job).map(([I, v]) => <Chip key={v} Icon={I} dark>{v}</Chip>)}
                {job.joiningTime && <Chip Icon={EventAvailableRoundedIcon} dark>Joining: {job.joiningTime}</Chip>}
                {job.salary && <Chip Icon={PaymentsOutlinedIcon} dark>{money(job.salary)}</Chip>}
              </Box>
            </Box>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 260px' }, gap: { xs: 1, md: 4 }, p: { xs: 3, md: 4.5 } }}>
            <Box sx={{ minWidth: 0 }}>
              {(job.jobDescription || job.shortDescription) && (
                <Box sx={{ mb: 3.5 }}>
                  <Typography sx={{ ...label, color: T.accentDark, mb: 1.5 }}>About the role</Typography>
                  <RichText text={job.jobDescription || job.shortDescription} />
                </Box>
              )}
              <ListBlock title="What you’ll do" items={job.responsibilities} />
              <ListBlock title="What you’ll bring" items={job.requirements} />
              <ListBlock title="Benefits" items={job.benefits} />
            </Box>
            <Box sx={{ position: { md: 'sticky' }, top: 24, alignSelf: 'start' }}>
              {job.skills.length > 0 && (
                <Box sx={{ p: 2.5, borderRadius: '20px', bgcolor: '#F3FBF8', border: `1px solid ${T.lineSolid}`, mb: 2 }}>
                  <Typography sx={{ ...label, fontSize: 10, color: T.muted, mb: 1.25 }}>Skills</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                    {job.skills.map((s) => <Box key={s} component="span" sx={{ px: 1.1, py: 0.45, borderRadius: '10px', bgcolor: '#fff', border: `1px solid ${T.lineSolid}`, fontFamily: T.text, fontSize: 12.5, fontWeight: 600, color: T.ink }}>{s}</Box>)}
                  </Box>
                </Box>
              )}
              <Box component="button" type="button" onClick={() => onApply(job)} sx={{ cursor: 'pointer', width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1, height: 54, border: 0, borderRadius: '999px', background: T.gradient, color: '#fff', fontFamily: T.text, fontWeight: 600, fontSize: 15.5, boxShadow: '0 16px 30px -14px rgba(26,201,159,.85)', mb: 1.25, transition: 'transform .25s', '&:hover': { transform: 'translateY(-2px)' } }}>Apply for this role <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
              <Box component="button" type="button" onClick={share} sx={{ cursor: 'pointer', width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1, height: 46, borderRadius: '999px', border: `1.5px solid ${T.lineSolid}`, bgcolor: '#fff', color: T.ink, fontFamily: T.text, fontWeight: 600, fontSize: 14 }}>
                {copied ? <CheckRoundedIcon sx={{ fontSize: 17, color: T.accent }} /> : <ShareRoundedIcon sx={{ fontSize: 17, color: T.accentDark }} />}{copied ? 'Link copied' : 'Share this role'}
              </Box>
            </Box>
          </Box>
        </>
      )}
    </Dialog>
  );
}

/* ── page ────────────────────────────────────────────────────────────────── */
const WORK = [
  [QueryStatsRoundedIcon, 'Carbon accounting', 'Inventories and footprints built on recognised standards.'],
  [DescriptionOutlinedIcon, 'ESG reporting', 'Disclosure-ready data and reports for companies and their stakeholders.'],
  [SensorsRoundedIcon, 'AI + IoT software', 'Climate software that turns operational data into decisions.'],
  [ForestOutlinedIcon, 'Climate projects', 'Feasibility, design and documentation for reduction and carbon projects.'],
];
const HIRING = [
  ['Apply online', 'Answer a few questions for the role and share a link to your CV.'],
  ['We review every application', 'Your answers go to the team hiring for the role.'],
  ['We get in touch', 'If your profile matches what the role needs, we’ll contact you about next steps.'],
];

export default function CareersPage({ jobs: serverJobs, ok }) {
  const reduce = useReducedMotion();
  const [sample, setSample] = useState(false);
  const jobs = sample ? SAMPLE : serverJobs;
  const [dept, setDept] = useState('All');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(null);
  const [applyFor, setApplyFor] = useState(null);
  const [toast, setToast] = useState('');

  const depts = useMemo(() => ['All', ...Array.from(new Set(jobs.map((j) => j.department).filter(Boolean)))], [jobs]);
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return jobs.filter((j) => (dept === 'All' || j.department === dept) && (!s || [j.jobRole, j.department, j.location, j.jobType, ...j.skills].join(' ').toLowerCase().includes(s)));
  }, [jobs, dept, q]);

  // deep link ?role=<id>, dev sample ?sample=1
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    if (SAMPLE.length && sp.get('sample') === '1') setSample(true);
    const id = sp.get('role');
    const hit = id && serverJobs.find((j) => String(j._id) === id);
    if (hit) setOpen(hit);
  }, [serverJobs]);

  const openRole = (j) => {
    setOpen(j);
    if (!String(j._id).startsWith('sample')) fetch(`${API_BASE}/api/careers/${j._id}`).catch(() => {}); // view count
  };
  const apply = (j) => { setOpen(null); setApplyFor(j); };
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 5000); return () => clearTimeout(t); }, [toast]);

  const count = jobs.length;

  return (
    <Box component="main" sx={{ bgcolor: '#fff' }}>
      {/* ── hero ── */}
      <Box component="section" aria-labelledby="careers-title" sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 14, md: 16 }, pb: { xs: 8, md: 11 }, background: 'radial-gradient(900px 520px at 85% 0%, rgba(26,201,159,.17), transparent 60%), radial-gradient(700px 420px at -10% 70%, rgba(46,139,139,.09), transparent 60%), linear-gradient(180deg, #F3FBF8 0%, #FFFFFF 100%)' }}>
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.55, backgroundImage: `linear-gradient(${T.lineSolid} 1px, transparent 1px), linear-gradient(90deg, ${T.lineSolid} 1px, transparent 1px)`, backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 30% 15%, #000 10%, transparent 65%)', WebkitMaskImage: 'radial-gradient(ellipse at 30% 15%, #000 10%, transparent 65%)' }} />
        <Box sx={{ position: 'relative', maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.15fr .85fr' }, gap: { xs: 5, md: 6 }, alignItems: 'center' }}>
          <Box>
            <Reveal><Eyebrow>Careers</Eyebrow></Reveal>
            <Reveal delay={0.06}>
              <Typography component="h1" id="careers-title" sx={{ fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.06, fontSize: { xs: 38, sm: 48, md: 60 }, color: T.ink, mt: 1.5, mb: 2 }}>
                Do work that{' '}<Box component="span" sx={{ background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>cuts carbon.</Box>
              </Typography>
            </Reveal>
            <Reveal delay={0.12}><Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 18.5 }, lineHeight: 1.7, color: T.body, maxWidth: 580, mb: 4 }}>We build AI + IoT climate software and consulting that help companies measure, report and reduce their carbon. Join the team doing it.</Typography></Reveal>
            <Reveal delay={0.18}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                <Btn href="#roles" icon="down">{count ? `See ${count} open role${count > 1 ? 's' : ''}` : 'See openings'}</Btn>
                <Btn href="/company" variant="outline">About us</Btn>
              </Box>
            </Reveal>
          </Box>
          <Reveal delay={0.14}>
            <Box sx={{ position: 'relative', overflow: 'hidden', p: { xs: 3, md: 4 }, borderRadius: '28px', color: '#fff', background: darkPanel, boxShadow: '0 50px 100px -60px rgba(6,46,40,.85)' }}>
              <Box aria-hidden sx={dots} />
              <Box aria-hidden sx={{ position: 'absolute', right: -70, top: -70, width: 220, height: 220, borderRadius: '50%', border: '1px solid rgba(62,224,181,.2)', boxShadow: '0 0 0 36px rgba(62,224,181,.04), 0 0 0 72px rgba(62,224,181,.025)' }} />
              <Box sx={{ position: 'relative' }}>
                <Typography sx={{ ...label, color: '#3EE0B5', mb: 2.5 }}>At a glance</Typography>
                {count === 0 && (
                  <Box sx={{ p: 2.5, borderRadius: '18px', bgcolor: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.1)', mb: 3 }}>
                    <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 26, lineHeight: 1.2, mb: 0.75, background: 'linear-gradient(135deg, #FFFFFF, #3EE0B5)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Introductions welcome</Typography>
                    <Typography sx={{ fontFamily: T.text, fontSize: 14, lineHeight: 1.6, color: 'rgba(255,255,255,.72)' }}>No specific roles are open right now. Tell us what you’d bring and we’ll keep it on file.</Typography>
                  </Box>
                )}
                <Box sx={{ display: count ? 'grid' : 'none', gridTemplateColumns: '1fr 1fr', gap: 1.5, mb: 3 }}>
                  {[[pad(count), count === 1 ? 'Open role' : 'Open roles'], [pad(Math.max(depts.length - 1, 0)), depts.length === 2 ? 'Team hiring' : 'Teams hiring']].map(([v, k]) => (
                    <Box key={k} sx={{ p: 2.25, borderRadius: '18px', bgcolor: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.1)' }}>
                      <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 40, lineHeight: 1, mb: 0.75, background: 'linear-gradient(135deg, #FFFFFF, #3EE0B5)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{v}</Typography>
                      <Typography sx={{ fontFamily: T.text, fontSize: 13.5, color: 'rgba(255,255,255,.72)' }}>{k}</Typography>
                    </Box>
                  ))}
                </Box>
                <Box sx={{ display: 'grid', gap: 1.25 }}>
                  {[[PlaceRoundedIcon, 'Office in Kalamassery, Ernakulam, Kerala'], [MailRoundedIcon, EMAIL]].map(([I, v]) => (
                    <Box key={v} sx={{ display: 'flex', alignItems: 'center', gap: 1.25, fontFamily: T.text, fontSize: 14.5, color: 'rgba(255,255,255,.85)' }}>
                      <Box sx={{ width: 34, height: 34, flexShrink: 0, borderRadius: '11px', display: 'grid', placeItems: 'center', background: T.gradient }}><I sx={{ fontSize: 17 }} /></Box>{v}
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Reveal>
        </Box>
      </Box>

      {/* ── roles ── */}
      <Section id="roles" tone="surface" py={{ xs: 7, md: 9 }} sx={{ overflow: 'clip', scrollMarginTop: 80 }}>
        <SectionHeader id="roles" eyebrow="Open roles" headline={count ? 'Find your place on the team.' : 'No open roles right now.'} teaser={count ? 'Open a role to read the full description, then apply in a few steps.' : undefined} />
        {count > 0 ? (
          <>
            <Box sx={{ position: 'sticky', top: { xs: 72, md: 84 }, zIndex: 5, mb: 3, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 1.25, alignItems: { md: 'center' }, justifyContent: 'space-between', p: 1, borderRadius: '20px', bgcolor: 'rgba(255,255,255,.85)', backdropFilter: 'blur(12px)', border: `1px solid ${T.line}`, boxShadow: '0 16px 36px -28px rgba(6,46,40,.5)' }}>
              {depts.length > 2 ? (
                <Box role="tablist" aria-label="Teams" sx={{ display: 'flex', gap: 0.5, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
                  {depts.map((d) => {
                    const on = d === dept; const c = d === 'All' ? count : jobs.filter((j) => j.department === d).length;
                    return (
                      <Box key={d} component="button" type="button" role="tab" aria-selected={on} onClick={() => setDept(d)} sx={{ position: 'relative', cursor: 'pointer', flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1.75, height: 40, border: 0, borderRadius: '13px', bgcolor: 'transparent', color: on ? '#fff' : T.ink, fontFamily: T.head, fontWeight: 600, fontSize: 14 }}>
                        {on && <Box component={motion.span} layoutId="dept-pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} sx={{ position: 'absolute', inset: 0, borderRadius: '13px', background: `linear-gradient(135deg, ${T.dark}, #0E4A3F)` }} />}
                        <Box component="span" sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>{d === 'All' && <LayersOutlinedIcon sx={{ fontSize: 17 }} />}{d === 'All' ? 'All teams' : d}<Box component="span" sx={{ fontSize: 11.5, px: 0.75, borderRadius: '8px', bgcolor: on ? 'rgba(255,255,255,.18)' : 'rgba(26,201,159,.12)', color: on ? '#fff' : T.accentDark }}>{c}</Box></Box>
                      </Box>
                    );
                  })}
                </Box>
              ) : <Typography sx={{ px: 1.5, fontFamily: T.head, fontWeight: 600, fontSize: 14.5, color: T.ink }}>{count} open role{count > 1 ? 's' : ''}</Typography>}
              <Box sx={{ position: 'relative', width: { xs: '100%', md: 280 } }}>
                <SearchRoundedIcon sx={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 20, color: T.muted }} />
                <Box component="input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search roles or skills" aria-label="Search roles"
                  sx={{ width: '100%', boxSizing: 'border-box', height: 42, pl: 5.25, pr: 2, borderRadius: '13px', border: `1.5px solid ${T.lineSolid}`, bgcolor: '#fff', fontFamily: T.text, fontSize: 14.5, color: T.ink, outline: 0, '&:focus': { borderColor: T.accent, boxShadow: '0 0 0 4px rgba(26,201,159,.14)' } }} />
              </Box>
            </Box>
            <Box sx={{ display: 'grid', gap: 2 }}>
              <AnimatePresence initial={false} mode="popLayout">
                {shown.map((j, i) => (
                  <Box key={j._id} component={motion.div} layout={!reduce} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.3, delay: reduce ? 0 : i * 0.04 }}>
                    <RoleCard j={j} n={i + 1} onOpen={openRole} onApply={apply} />
                  </Box>
                ))}
              </AnimatePresence>
              {shown.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 6, borderRadius: '24px', border: `1.5px dashed ${T.lineSolid}`, bgcolor: '#fff' }}>
                  <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 18, color: T.ink, mb: 0.5 }}>No roles match “{q}”.</Typography>
                  <Box component="button" type="button" onClick={() => { setQ(''); setDept('All'); }} sx={{ cursor: 'pointer', border: 0, bgcolor: 'transparent', color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 14.5, textDecoration: 'underline' }}>Clear filters</Box>
                </Box>
              )}
            </Box>
          </>
        ) : (
          <Reveal>
            <Box sx={{ position: 'relative', overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr .8fr' }, gap: { xs: 3, md: 4 }, alignItems: 'center', p: { xs: 3, md: 5 }, borderRadius: '28px', ...gradBorder('#fff', 0.4), boxShadow: '0 40px 80px -60px rgba(6,46,40,.6)' }}>
              <Box>
                <Box sx={{ width: 60, height: 60, borderRadius: '20px', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', mb: 2.5, boxShadow: '0 16px 30px -14px rgba(26,201,159,.85)' }}><WorkOutlineRoundedIcon sx={{ fontSize: 28 }} /></Box>
                <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 22, md: 26 }, color: T.ink, mb: 1 }}>{ok ? 'We’re not hiring for a specific role today.' : 'We couldn’t load openings just now.'}</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 16, lineHeight: 1.7, color: T.body, maxWidth: 560 }}>
                  {ok ? 'We’re always glad to hear from people who care about environmental technology and sustainability. Introduce yourself and we’ll reach out when a suitable opportunity opens.' : 'Please try again in a moment, or introduce yourself and we’ll reach out when a suitable opportunity opens.'}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, alignItems: { xs: 'stretch', md: 'flex-end' } }}>
                <Btn href="/contact-us?topic=careers" sx={{ justifyContent: 'space-between' }}>Introduce yourself</Btn>
                <Btn href={`mailto:${EMAIL}?subject=${encodeURIComponent('Careers at GreOn Xpert')}`} variant="outline" sx={{ justifyContent: 'space-between' }}>Email {EMAIL}</Btn>
              </Box>
            </Box>
          </Reveal>
        )}
      </Section>

      {/* ── what you'd work on ── */}
      <Section id="work" tone="white" py={{ xs: 7, md: 9 }}>
        <SectionHeader id="work" eyebrow="What you’d work on" headline="Climate work, end to end." teaser="Across software and advisory, our teams work on the problems companies face as they measure, report and reduce emissions." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 2 }}>
          {WORK.map(([I, h, b], i) => (
            <Reveal key={h} delay={0.06 * i} sx={{ height: '100%' }}>
              <Box sx={{ position: 'relative', height: '100%', boxSizing: 'border-box', p: 3, borderRadius: '22px', overflow: 'hidden', ...gradBorder('#fff', 0.35), boxShadow: '0 24px 48px -42px rgba(6,46,40,.6)', transition: 'transform .3s', '&:hover': { transform: 'translateY(-4px)' }, '&:hover .ic': { background: T.gradient, color: '#fff' } }}>
                <Typography aria-hidden sx={{ position: 'absolute', right: 16, top: 6, fontFamily: T.head, fontWeight: 800, fontSize: 54, lineHeight: 1, color: 'rgba(26,201,159,.08)' }}>{pad(i + 1)}</Typography>
                <Box className="ic" sx={{ width: 48, height: 48, borderRadius: '15px', display: 'grid', placeItems: 'center', bgcolor: 'rgba(26,201,159,.1)', color: T.accentDark, mb: 2.25, transition: 'all .3s' }}><I sx={{ fontSize: 23 }} /></Box>
                <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 18, color: T.ink, mb: 0.75 }}>{h}</Typography>
                <Typography sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.65, color: T.body }}>{b}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Section>

      {/* ── how hiring works ── */}
      <Section id="hiring" tone="dark" py={{ xs: 7, md: 9 }}>
        <SectionHeader id="hiring" dark eyebrow="How hiring works" headline="Simple, and in the open." />
        <Box component="ol" sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2.5 }}>
          <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', left: '16%', right: '16%', top: 28, height: '2px', background: 'linear-gradient(90deg, #3EE0B5, rgba(62,224,181,.2))' }} />
          {HIRING.map(([h, b], i) => (
            <Reveal as="li" key={h} delay={0.08 * i} sx={{ height: '100%' }}>
              <Box sx={{ height: '100%', display: 'flex', flexDirection: { xs: 'row', md: 'column' }, alignItems: { xs: 'flex-start', md: 'center' }, textAlign: { md: 'center' }, gap: 2 }}>
                <Box sx={{ position: 'relative', zIndex: 1, width: 56, height: 56, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', fontFamily: T.head, fontWeight: 700, fontSize: 18, boxShadow: '0 0 0 8px rgba(62,224,181,.12)' }}>{pad(i + 1)}</Box>
                <Box sx={{ flex: 1, width: '100%', boxSizing: 'border-box', p: 2.75, borderRadius: '20px', bgcolor: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)' }}>
                  <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 18, color: '#fff', mb: 0.75 }}>{h}</Typography>
                  <Typography sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.65, color: 'rgba(255,255,255,.72)' }}>{b}</Typography>
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
        <Typography sx={{ mt: 4, textAlign: 'center', fontFamily: T.text, fontSize: 13.5, lineHeight: 1.7, color: 'rgba(255,255,255,.6)', maxWidth: 760, mx: 'auto' }}>
          Equal opportunity employer — GreOn Xpert is committed to an inclusive workplace for everyone, regardless of race, gender, age, religion, sexual orientation or disability.
        </Typography>
      </Section>

      {/* ── closing ── */}
      <Section id="closing" tone="mint" py={{ xs: 7, md: 9 }}>
        <Reveal>
          <Box sx={{ position: 'relative', overflow: 'hidden', textAlign: 'center', px: { xs: 3, md: 8 }, py: { xs: 6, md: 8 }, borderRadius: '32px', background: darkPanel, color: '#fff', boxShadow: '0 50px 100px -60px rgba(6,46,40,.9)' }}>
            <Box aria-hidden sx={dots} />
            <Box sx={{ position: 'relative' }}>
              <Typography sx={{ ...label, color: '#3EE0B5', mb: 1.5 }}>Don’t see your role?</Typography>
              <Typography component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 28, md: 40 }, lineHeight: 1.15, maxWidth: 680, mx: 'auto', mb: 1.5 }}>Tell us what you’d bring.</Typography>
              <Typography sx={{ fontFamily: T.text, fontSize: 16.5, lineHeight: 1.7, color: 'rgba(255,255,255,.78)', maxWidth: 560, mx: 'auto', mb: 4 }}>Send a short note about your experience and the work you’d like to do. We keep it on file for future openings.</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center' }}>
                <Btn href="/contact-us?topic=careers">Introduce yourself</Btn>
                <Btn href="/solutions" variant="outline" dark>Explore our work</Btn>
              </Box>
            </Box>
          </Box>
        </Reveal>
      </Section>

      <RoleDialog job={open} onClose={() => setOpen(null)} onApply={apply} />
      <ApplicationForm open={!!applyFor} selectedJob={applyFor} onClose={() => setApplyFor(null)} onSuccess={() => {}} onError={(m) => setToast(m)} />

      <AnimatePresence>
        {toast && (
          <Box component={motion.div} role="alert" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            sx={{ position: 'fixed', zIndex: 1500, left: 16, right: 16, mx: 'auto', width: 'fit-content', bottom: 24, maxWidth: 'calc(100% - 32px)', display: 'flex', alignItems: 'center', gap: 1.5, px: 2.5, py: 1.5, borderRadius: '16px', bgcolor: '#2A1416', color: '#fff', boxShadow: '0 20px 40px -16px rgba(0,0,0,.5)', fontFamily: T.text, fontSize: 14.5 }}>
            {toast}
            <IconButton size="small" onClick={() => setToast('')} aria-label="Dismiss" sx={{ color: '#fff' }}><CloseRoundedIcon sx={{ fontSize: 18 }} /></IconButton>
          </Box>
        )}
      </AnimatePresence>
    </Box>
  );
}
