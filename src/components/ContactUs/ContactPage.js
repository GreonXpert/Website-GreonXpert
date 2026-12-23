'use client';
// /contact-us — premium contact page. Posts to the existing /api/contact-forms
// endpoint (same fields and limits as the backend model). A ?topic= query
// (demo, scope, support, partnership, careers) preselects the enquiry type.
import React, { useEffect, useRef, useState } from 'react';
import NextLink from 'next/link';
import { Box, Typography, CircularProgress } from '@mui/material';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import CallRoundedIcon from '@mui/icons-material/CallRounded';
import MailRoundedIcon from '@mui/icons-material/MailRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import ArchitectureOutlinedIcon from '@mui/icons-material/ArchitectureOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import WorkOutlineRoundedIcon from '@mui/icons-material/WorkOutlineRounded';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { T, Section, SectionHeader, Eyebrow, Reveal } from '../Home/common';
import { gradBorder } from '../Solutions/shared';
import { API_BASE } from '../../services/homeService';

const ease = [0.22, 1, 0.36, 1];
const label = { fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' };
const darkPanel = `radial-gradient(480px 300px at 100% 0%, rgba(26,201,159,.32), transparent 60%), radial-gradient(360px 260px at 0% 100%, rgba(46,139,139,.25), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, #0A3D34 100%)`;
const dots = { position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(rgba(255,255,255,.6) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(200deg, #000, transparent 60%)', WebkitMaskImage: 'linear-gradient(200deg, #000, transparent 60%)', pointerEvents: 'none' };

const OFFICE = {
  name: 'Greon Xpert Pvt Ltd',
  address: 'Door No. 230/A6, Pallath Heights, Fact Road, Kalamassery, Kanayannur, Ernakulam 683104',
  phone: '+91 98460 70403',
  email: 'info@greonxpert.com',
  hours: [['Mon – Fri', '9:00 AM – 6:00 PM'], ['Saturday', '9:00 AM – 2:00 PM']],
};
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${OFFICE.name}, ${OFFICE.address}`)}`;

// enquiry topics → backend inquiryType enum
const TOPICS = [
  { key: 'demo', label: 'Book a demo', type: 'sales', Icon: EventAvailableOutlinedIcon, subject: 'Product demo request' },
  { key: 'scope', label: 'Discuss a scope', type: 'sales', Icon: ArchitectureOutlinedIcon, subject: 'Advisory scope discussion' },
  { key: 'support', label: 'Support', type: 'support', Icon: SupportAgentOutlinedIcon, subject: 'Support request' },
  { key: 'partnership', label: 'Partnership', type: 'partnership', Icon: HandshakeOutlinedIcon, subject: 'Partnership enquiry' },
  { key: 'careers', label: 'Careers', type: 'career', Icon: WorkOutlineRoundedIcon, subject: 'Careers enquiry' },
  { key: 'general', label: 'Something else', type: 'general', Icon: ChatBubbleOutlineRoundedIcon, subject: '' },
];
const LIMITS = { name: 100, email: 254, phone: 20, company: 200, designation: 100, subject: 200, message: 2000 };
const EMPTY = { name: '', email: '', phone: '', company: '', designation: '', subject: '', message: '', website: '' };

function validate(f) {
  const e = {};
  if (!f.name.trim()) e.name = 'Please tell us your name.';
  if (!f.email.trim()) e.email = 'We need an email to reply to.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'That email doesn’t look right.';
  if (f.phone && !/^[+()\d\s-]{6,20}$/.test(f.phone.trim())) e.phone = 'Use digits, spaces, + or -.';
  if (!f.subject.trim()) e.subject = 'Add a short subject.';
  if (!f.message.trim()) e.message = 'Tell us a little about what you need.';
  else if (f.message.trim().length < 10) e.message = 'A few more words, please.';
  return e;
}

/* ── floating-label field ────────────────────────────────────────────────── */
function Field({ name, label: text, value, onChange, error, required, type = 'text', multiline, rows = 5, autoComplete, span }) {
  const id = `cf-${name}`;
  const filled = value.length > 0;
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <Box sx={{ gridColumn: span ? '1 / -1' : 'auto', position: 'relative' }}>
      <Box sx={{ position: 'relative', borderRadius: '16px', bgcolor: error ? '#FFF8F7' : '#F7FBFA', border: `1.5px solid ${error ? '#E5484D' : T.lineSolid}`, transition: 'all .25s',
        '&:hover': { borderColor: error ? '#E5484D' : 'rgba(26,201,159,.45)' },
        '&:focus-within': { bgcolor: '#fff', borderColor: error ? '#E5484D' : T.accent, boxShadow: `0 0 0 4px ${error ? 'rgba(229,72,77,.12)' : 'rgba(26,201,159,.14)'}` },
        '&:focus-within label, & label.up': { top: 10, fontSize: 11.5, color: error ? '#C9363B' : T.accentDark, letterSpacing: '.04em' } }}>
        <Box component="label" htmlFor={id} className={filled ? 'up' : ''} sx={{ position: 'absolute', left: 16, top: multiline ? 18 : '50%', transform: multiline ? 'none' : (filled ? 'none' : 'translateY(-50%)'), fontFamily: T.text, fontSize: 15, fontWeight: 500, color: T.muted, pointerEvents: 'none', transition: 'all .2s',
          '.MuiBox-root:focus-within > &': { transform: 'none' } }}>
          {text}{required && <Box component="span" sx={{ color: T.accent }}> *</Box>}
        </Box>
        <Box component={Tag} id={id} name={name} type={multiline ? undefined : type} rows={multiline ? rows : undefined} value={value} onChange={onChange}
          maxLength={LIMITS[name]} autoComplete={autoComplete} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} required={required}
          sx={{ display: 'block', width: '100%', boxSizing: 'border-box', border: 0, outline: 0, bgcolor: 'transparent', resize: 'vertical', fontFamily: T.text, fontSize: 15.5, color: T.ink, px: 2, pt: multiline ? 4.25 : 3.25, pb: multiline ? 1.5 : 1.25, minHeight: multiline ? 150 : 60, lineHeight: 1.6 }} />
        {multiline && <Typography aria-hidden sx={{ position: 'absolute', right: 14, bottom: 8, fontFamily: T.text, fontSize: 11.5, color: value.length > LIMITS[name] * 0.9 ? '#C9363B' : T.muted }}>{value.length} / {LIMITS[name]}</Typography>}
      </Box>
      <AnimatePresence>
        {error && (
          <Box component={motion.div} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} id={`${id}-err`} role="alert"
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.75, ml: 0.5, fontFamily: T.text, fontSize: 12.5, color: '#C9363B' }}>
            <ErrorOutlineRoundedIcon sx={{ fontSize: 15 }} />{error}
          </Box>
        )}
      </AnimatePresence>
    </Box>
  );
}

/* ── left info panel ─────────────────────────────────────────────────────── */
function InfoPanel() {
  const [copied, setCopied] = useState('');
  const copy = async (v) => { try { await navigator.clipboard.writeText(v); setCopied(v); setTimeout(() => setCopied(''), 1800); } catch { /* ignore */ } };
  const Row = ({ Icon, k, children, action }) => (
    <Box sx={{ display: 'flex', gap: 1.75, alignItems: 'flex-start', py: 2.25, borderTop: '1px solid rgba(255,255,255,.1)', '&:first-of-type': { borderTop: 0, pt: 0 } }}>
      <Box sx={{ width: 44, height: 44, flexShrink: 0, borderRadius: '14px', display: 'grid', placeItems: 'center', background: T.gradient, boxShadow: '0 12px 24px -12px rgba(26,201,159,.8)' }}><Icon sx={{ fontSize: 21 }} /></Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ ...label, fontSize: 10, color: '#3EE0B5', mb: 0.5 }}>{k}</Typography>
        {children}
      </Box>
      {action}
    </Box>
  );
  const copyBtn = (v) => (
    <Box component="button" type="button" onClick={() => copy(v)} aria-label={`Copy ${v}`} sx={{ cursor: 'pointer', flexShrink: 0, width: 34, height: 34, borderRadius: '10px', display: 'grid', placeItems: 'center', border: '1px solid rgba(255,255,255,.16)', bgcolor: 'rgba(255,255,255,.06)', color: copied === v ? '#3EE0B5' : 'rgba(255,255,255,.7)', transition: 'all .2s', '&:hover': { bgcolor: 'rgba(255,255,255,.12)', color: '#fff' } }}>
      {copied === v ? <CheckRoundedIcon sx={{ fontSize: 17 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 15 }} />}
    </Box>
  );
  const link = { color: '#fff', textDecoration: 'none', fontFamily: T.head, fontWeight: 600, fontSize: 17, '&:hover': { color: '#3EE0B5' } };
  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', boxSizing: 'border-box', p: { xs: 3, md: 4 }, borderRadius: '28px', color: '#fff', background: darkPanel, boxShadow: '0 50px 100px -60px rgba(6,46,40,.85)', display: 'flex', flexDirection: 'column' }}>
      <Box aria-hidden sx={dots} />
      <Box aria-hidden sx={{ position: 'absolute', right: -80, bottom: -80, width: 260, height: 260, borderRadius: '50%', border: '1px solid rgba(62,224,181,.18)', boxShadow: 'inset 0 0 0 40px rgba(62,224,181,.03), 0 0 0 40px rgba(62,224,181,.03)' }} />
      <Box sx={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography sx={{ ...label, color: '#3EE0B5', mb: 1 }}>Reach us directly</Typography>
        <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 24, md: 28 }, lineHeight: 1.2, mb: 3.5 }}>Prefer to talk? We’re a call or an email away.</Typography>
        <Box>
          <Row Icon={MailRoundedIcon} k="Email" action={copyBtn(OFFICE.email)}><Box component="a" href={`mailto:${OFFICE.email}`} sx={link}>{OFFICE.email}</Box></Row>
          <Row Icon={CallRoundedIcon} k="Phone" action={copyBtn(OFFICE.phone)}><Box component="a" href={`tel:${OFFICE.phone.replace(/\s/g, '')}`} sx={link}>{OFFICE.phone}</Box></Row>
          <Row Icon={ScheduleRoundedIcon} k="Office hours">
            {OFFICE.hours.map(([d, h]) => (
              <Box key={d} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, fontFamily: T.text, fontSize: 14.5, color: 'rgba(255,255,255,.85)', py: 0.2 }}><span>{d}</span><Box component="span" sx={{ color: '#fff', fontWeight: 600 }}>{h}</Box></Box>
            ))}
          </Row>
          <Row Icon={PlaceRoundedIcon} k="Office">
            <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 15.5, mb: 0.25 }}>{OFFICE.name}</Typography>
            <Typography sx={{ fontFamily: T.text, fontSize: 14, lineHeight: 1.6, color: 'rgba(255,255,255,.75)', mb: 1 }}>{OFFICE.address}</Typography>
            <Box component="a" href={MAPS_URL} target="_blank" rel="noopener noreferrer" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontFamily: T.text, fontSize: 14, fontWeight: 600, color: '#3EE0B5', textDecoration: 'none', '&:hover .ar': { transform: 'translate(2px,-2px)' } }}>
              Open in Google Maps <ArrowOutwardRoundedIcon className="ar" sx={{ fontSize: 16, transition: 'transform .2s' }} />
            </Box>
          </Row>
        </Box>
      </Box>
    </Box>
  );
}

/* ── form ────────────────────────────────────────────────────────────────── */
function ContactForm() {
  const reduce = useReducedMotion();
  const [topic, setTopic] = useState('general');
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | sent | failed
  const [serverMsg, setServerMsg] = useState('');
  const subjectTouched = useRef(false);

  // ?topic=demo etc. preselects the enquiry
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('topic');
    const hit = TOPICS.find((x) => x.key === t);
    if (hit) { setTopic(hit.key); setF((p) => ({ ...p, subject: hit.subject })); }
  }, []);

  const pick = (t) => {
    setTopic(t.key);
    if (!subjectTouched.current || !f.subject.trim()) {
      setF((p) => ({ ...p, subject: t.subject }));
      if (t.subject) setErrors((p) => ({ ...p, subject: '' }));
    }
  };
  const onChange = (e) => {
    const { name, value } = e.target;
    if (name === 'subject') subjectTouched.current = true;
    setF((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (f.website) { setState('sent'); return; } // bot trap: pretend success
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`cf-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState('sending'); setServerMsg('');
    try {
      const res = await fetch(`${API_BASE}/api/contact-forms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name.trim(), email: f.email.trim().toLowerCase(), phone: f.phone.trim(), company: f.company.trim(),
          designation: f.designation.trim(), subject: f.subject.trim(), message: f.message.trim(),
          inquiryType: (TOPICS.find((t) => t.key === topic) || TOPICS[5]).type, priority: 'medium',
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body?.success === false) throw new Error(body?.message || (Array.isArray(body?.errors) ? body.errors.join(', ') : 'Something went wrong.'));
      setState('sent');
    } catch (err) {
      setServerMsg(err.message || 'Something went wrong.');
      setState('failed');
    }
  };

  const reset = () => { setF(EMPTY); setErrors({}); setTopic('general'); subjectTouched.current = false; setState('idle'); };

  return (
    <Box sx={{ position: 'relative', height: '100%', boxSizing: 'border-box', p: { xs: 2.5, sm: 3.5, md: 4.5 }, borderRadius: '28px', ...gradBorder('#fff', 0.5), boxShadow: '0 50px 100px -60px rgba(6,46,40,.6)', overflow: 'hidden' }}>
      <AnimatePresence mode="wait" initial={false}>
        {state === 'sent' ? (
          <Box component={motion.div} key="sent" initial={reduce ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}
            sx={{ minHeight: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', px: 2 }} role="status" aria-live="polite">
            <Box sx={{ position: 'relative', width: 96, height: 96, mb: 3 }}>
              <Box component={motion.div} initial={reduce ? false : { scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, ease }} sx={{ position: 'absolute', inset: 0, borderRadius: '50%', background: T.gradient, boxShadow: '0 0 0 14px rgba(26,201,159,.12), 0 24px 48px -16px rgba(26,201,159,.8)' }} />
              <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: '#fff' }}>
                <Box component="svg" viewBox="0 0 24 24" sx={{ width: 46, height: 46 }}>
                  <motion.path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.25, ease }} />
                </Box>
              </Box>
            </Box>
            <Typography sx={{ ...label, color: T.accentDark, mb: 1 }}>Message received</Typography>
            <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 26, md: 32 }, color: T.ink, mb: 1.5 }}>Thank you{f.name ? `, ${f.name.trim().split(' ')[0]}` : ''}.</Typography>
            <Typography sx={{ fontFamily: T.text, fontSize: 16, lineHeight: 1.7, color: T.body, maxWidth: 420, mb: 4 }}>Your enquiry is with our team. We’ll reply to <Box component="b" sx={{ color: T.ink }}>{f.email || 'your email'}</Box> as soon as we can.</Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', justifyContent: 'center' }}>
              <Box component="button" type="button" onClick={reset} sx={{ cursor: 'pointer', px: 3, height: 48, borderRadius: '999px', border: `1.5px solid ${T.accent}`, bgcolor: '#fff', color: T.accentDark, fontFamily: T.text, fontWeight: 600, fontSize: 15 }}>Send another message</Box>
              <Box component={NextLink} href="/solutions" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 3, height: 48, borderRadius: '999px', background: T.gradient, color: '#fff', textDecoration: 'none', fontFamily: T.text, fontWeight: 600, fontSize: 15 }}>Explore solutions <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
            </Box>
          </Box>
        ) : (
          <Box component={motion.form} key="form" noValidate onSubmit={submit} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} aria-labelledby="form-title">
            <Typography sx={{ ...label, color: T.accentDark, mb: 0.75 }}>Send us a message</Typography>
            <Typography id="form-title" component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 24, md: 28 }, color: T.ink, mb: 3 }}>What can we help with?</Typography>

            <Box role="radiogroup" aria-label="Enquiry type" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)' }, gap: 1, mb: 3.5 }}>
              {TOPICS.map((t) => {
                const on = t.key === topic;
                return (
                  <Box key={t.key} component="button" type="button" role="radio" aria-checked={on} onClick={() => pick(t)}
                    sx={{ position: 'relative', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, px: 1.5, py: 1.35, borderRadius: '14px', textAlign: 'left', border: `1.5px solid ${on ? 'transparent' : T.lineSolid}`, bgcolor: on ? 'transparent' : '#fff', color: on ? '#fff' : T.ink, fontFamily: T.head, fontWeight: 600, fontSize: 14, transition: 'border-color .2s, transform .2s', '&:hover': { borderColor: on ? 'transparent' : 'rgba(26,201,159,.5)', transform: 'translateY(-1px)' }, '&:focus-visible': { outline: `3px solid ${T.accent}`, outlineOffset: 2 } }}>
                    {on && <Box component={motion.span} layoutId="topic-pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} sx={{ position: 'absolute', inset: -1.5, borderRadius: '14px', background: `linear-gradient(135deg, ${T.dark}, #0E4A3F)`, boxShadow: '0 12px 24px -14px rgba(6,46,40,.8)' }} />}
                    <t.Icon sx={{ position: 'relative', fontSize: 19, color: on ? '#3EE0B5' : T.accentDark }} />
                    <Box component="span" sx={{ position: 'relative', lineHeight: 1.2 }}>{t.label}</Box>
                  </Box>
                );
              })}
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.75 }}>
              <Field name="name" label="Full name" value={f.name} onChange={onChange} error={errors.name} required autoComplete="name" />
              <Field name="email" label="Work email" type="email" value={f.email} onChange={onChange} error={errors.email} required autoComplete="email" />
              <Field name="company" label="Company" value={f.company} onChange={onChange} autoComplete="organization" />
              <Field name="designation" label="Role / designation" value={f.designation} onChange={onChange} autoComplete="organization-title" />
              <Field name="phone" label="Phone" type="tel" value={f.phone} onChange={onChange} error={errors.phone} autoComplete="tel" span />
              <Field name="subject" label="Subject" value={f.subject} onChange={onChange} error={errors.subject} required span />
              <Field name="message" label="How can we help?" value={f.message} onChange={onChange} error={errors.message} required multiline span />
            </Box>
            {/* bot trap: hidden from people and screen readers */}
            <Box aria-hidden="true" sx={{ position: 'absolute', left: -9999, width: '1px', height: '1px', overflow: 'hidden' }}>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={onChange} />
            </Box>

            <AnimatePresence>
              {state === 'failed' && (
                <Box component={motion.div} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} role="alert"
                  sx={{ mt: 2, display: 'flex', gap: 1, alignItems: 'flex-start', p: 1.75, borderRadius: '14px', bgcolor: '#FFF4F3', border: '1px solid rgba(229,72,77,.3)', fontFamily: T.text, fontSize: 14, color: '#9F2A2E' }}>
                  <ErrorOutlineRoundedIcon sx={{ fontSize: 19, mt: '1px' }} />
                  <span>{serverMsg} You can also email us at <Box component="a" href={`mailto:${OFFICE.email}`} sx={{ color: 'inherit', fontWeight: 700 }}>{OFFICE.email}</Box>.</span>
                </Box>
              )}
            </AnimatePresence>

            <Box sx={{ mt: 3, display: 'flex', flexDirection: { xs: 'column-reverse', sm: 'row' }, alignItems: { sm: 'center' }, justifyContent: 'space-between', gap: 2 }}>
              <Typography sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.75, fontFamily: T.text, fontSize: 13, lineHeight: 1.5, color: T.muted, maxWidth: 330 }}>
                <LockOutlinedIcon sx={{ fontSize: 16, mt: '1px', color: T.accentDark }} />
                <span>We use these details only to reply to your enquiry. See our <Box component={NextLink} href="/privacy-policy" sx={{ color: T.accentDark }}>privacy policy</Box> and <Box component={NextLink} href="/dpdp-notice" sx={{ color: T.accentDark }}>DPDP notice</Box>.</span>
              </Typography>
              <Box component="button" type="submit" disabled={state === 'sending'}
                sx={{ cursor: 'pointer', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1.25, pl: 3.25, pr: 0.75, height: 56, border: 0, borderRadius: '999px', background: T.gradient, color: '#fff', fontFamily: T.text, fontWeight: 600, fontSize: 16, boxShadow: '0 18px 34px -14px rgba(26,201,159,.85)', transition: 'all .3s', '&:hover:not(:disabled)': { transform: 'translateY(-2px)', boxShadow: '0 22px 40px -14px rgba(26,201,159,.95)' }, '&:hover .ar': { transform: 'translateX(3px)' }, '&:disabled': { opacity: 0.75, cursor: 'wait' }, '&:focus-visible': { outline: `3px solid ${T.ink}`, outlineOffset: 3 } }}>
                {state === 'sending' ? 'Sending…' : 'Send message'}
                <Box className="ar" component="span" sx={{ width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgba(255,255,255,.2)', transition: 'transform .25s' }}>
                  {state === 'sending' ? <CircularProgress size={18} sx={{ color: '#fff' }} /> : <ArrowForwardRoundedIcon sx={{ fontSize: 20 }} />}
                </Box>
              </Box>
            </Box>
          </Box>
        )}
      </AnimatePresence>
    </Box>
  );
}

/* ── page ────────────────────────────────────────────────────────────────── */
const NEXT = [
  ['We read every enquiry', 'Your message goes to the team, not an auto-responder queue.'],
  ['The right specialist replies', 'Software, advisory or project questions are routed to the people who do that work.'],
  ['We agree next steps', 'A short call to understand your boundary, data and timelines — then a clear scope.'],
];

export default function ContactPage() {
  return (
    <Box component="main" sx={{ bgcolor: '#fff' }}>
      <Box component="section" id="hero" aria-labelledby="contact-title" sx={{ position: 'relative', overflow: 'clip', pt: { xs: 14, md: 16 }, pb: { xs: 8, md: 10 }, background: 'radial-gradient(900px 520px at 85% 0%, rgba(26,201,159,.17), transparent 60%), radial-gradient(700px 420px at -10% 70%, rgba(46,139,139,.09), transparent 60%), linear-gradient(180deg, #F3FBF8 0%, #FFFFFF 100%)' }}>
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.55, backgroundImage: `linear-gradient(${T.lineSolid} 1px, transparent 1px), linear-gradient(90deg, ${T.lineSolid} 1px, transparent 1px)`, backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 30% 15%, #000 10%, transparent 65%)', WebkitMaskImage: 'radial-gradient(ellipse at 30% 15%, #000 10%, transparent 65%)' }} />
        <Box sx={{ position: 'relative', maxWidth: 1240, mx: 'auto', px: { xs: 2.5, sm: 3, md: 4 } }}>
          <Box sx={{ maxWidth: 760, mb: { xs: 5, md: 6 } }}>
            <Reveal><Eyebrow>Contact</Eyebrow></Reveal>
            <Reveal delay={0.06}>
              <Typography component="h1" id="contact-title" sx={{ fontFamily: T.head, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.06, fontSize: { xs: 38, sm: 48, md: 60 }, color: T.ink, mt: 1.5, mb: 2 }}>
                Let’s start the{' '}<Box component="span" sx={{ background: T.gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>conversation.</Box>
              </Typography>
            </Reveal>
            <Reveal delay={0.12}><Typography sx={{ fontFamily: T.text, fontSize: { xs: 16, md: 18.5 }, lineHeight: 1.7, color: T.body, maxWidth: 620 }}>Talk to the GreOn Xpert team about carbon management, ESG reporting or your next climate project. Tell us what you’re working on and we’ll route it to the right specialist.</Typography></Reveal>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.82fr 1.18fr' }, gap: { xs: 2.5, md: 3 }, alignItems: 'start' }}>
            <Reveal delay={0.16} sx={{ order: { xs: 2, md: 1 }, position: { md: 'sticky' }, top: { md: 104 } }}><InfoPanel /></Reveal>
            <Reveal delay={0.1} sx={{ order: { xs: 1, md: 2 } }}><ContactForm /></Reveal>
          </Box>
        </Box>
      </Box>

      <Section id="next" tone="mint" py={{ xs: 7, md: 9 }}>
        <SectionHeader id="next" eyebrow="What happens next" headline="From your message to a clear scope." />
        <Box component="ol" sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2.5 }}>
          <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', left: '16%', right: '16%', top: 28, height: '2px', background: `linear-gradient(90deg, ${T.accent}, rgba(46,139,139,.3))` }} />
          {NEXT.map(([h, b], i) => (
            <Reveal as="li" key={h} delay={0.08 * i} sx={{ height: '100%' }}>
              <Box sx={{ position: 'relative', height: '100%', textAlign: { md: 'center' }, display: 'flex', flexDirection: { xs: 'row', md: 'column' }, alignItems: { xs: 'flex-start', md: 'center' }, gap: 2 }}>
                <Box sx={{ position: 'relative', zIndex: 1, width: 56, height: 56, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', fontFamily: T.head, fontWeight: 700, fontSize: 18, boxShadow: '0 0 0 8px rgba(26,201,159,.12)' }}>{String(i + 1).padStart(2, '0')}</Box>
                <Box sx={{ flex: 1, width: '100%', boxSizing: 'border-box', p: 2.75, borderRadius: '20px', ...gradBorder('#fff', 0.35), boxShadow: '0 20px 40px -36px rgba(6,46,40,.5)' }}>
                  <Typography component="h3" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: 18, color: T.ink, mb: 0.75 }}>{h}</Typography>
                  <Typography sx={{ fontFamily: T.text, fontSize: 14.5, lineHeight: 1.65, color: T.body }}>{b}</Typography>
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Section>
    </Box>
  );
}
