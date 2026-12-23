// src/components/Career/ApplicationForm.js - Backend Integration

import React, { useMemo, useState } from 'react';
import {
  Dialog, DialogContent, TextField, Button, Grid, Typography, Box,
  IconButton, FormControl, InputLabel, Select, MenuItem,
  CircularProgress, Stack,
  RadioGroup, Radio, FormControlLabel, FormGroup, Checkbox, OutlinedInput,
  Chip, Alert
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import axios from 'axios';
import { API_BASE } from '../../utils/api';
import { T } from '../Home/common';

// API Configuration
const API_URL = `${API_BASE}/api/careers`;

// Premium look, shared with the Careers / Contact pages
const darkPanel = `radial-gradient(480px 300px at 100% 0%, rgba(26,201,159,.32), transparent 60%), linear-gradient(160deg, ${T.dark} 0%, #0A3D34 100%)`;
const stepTitle = { fontFamily: T.head, fontWeight: 700, fontSize: 22, color: T.ink };
const pillBtn = { textTransform: 'none', borderRadius: '999px', height: 50, px: 3, fontFamily: T.text, fontWeight: 600, fontSize: 15 };

// Reusable Styles for Inputs
const commonInputStyles = () => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '14px',
    backgroundColor: '#F7FBFA',
    fontFamily: T.text,
    transition: 'background-color .25s, box-shadow .25s',
    '& .MuiOutlinedInput-notchedOutline': { borderColor: T.lineSolid, borderWidth: '1.5px' },
    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(26,201,159,.5)' },
    '&.Mui-focused': { backgroundColor: '#fff', boxShadow: '0 0 0 4px rgba(26,201,159,.14)' },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: T.accent, borderWidth: '1.5px' },
    '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: '#E5484D' },
  },
  '& .MuiInputLabel-root': { fontFamily: T.text, color: T.muted },
  '& .MuiInputLabel-root.Mui-focused': { color: T.accentDark },
  '& .MuiFormHelperText-root': { fontFamily: T.text, ml: 0.5 },
  '& .MuiInputLabel-asterisk': { color: T.accent },
});
const choiceSx = { '& .MuiRadio-root.Mui-checked, & .MuiCheckbox-root.Mui-checked': { color: T.accent }, '& .MuiFormControlLabel-label': { fontFamily: T.text, fontSize: 15, color: T.body } };
const qLabel = { fontFamily: T.head, fontWeight: 600, fontSize: 15, color: T.ink, mb: 0.75 };

// Groups a job's custom questions by their section, in first-seen order
const groupQuestionsBySection = (questions) => {
  const map = new Map();
  (questions || []).forEach(q => {
    const section = q.section || 'General';
    if (!map.has(section)) map.set(section, []);
    map.get(section).push(q);
  });
  return Array.from(map.entries()).map(([section, sectionQuestions]) => ({ section, questions: sectionQuestions }));
};

// Splits a free-text full name into first/last, falling back sensibly for single-word names
const splitFullName = (fullName) => {
  const trimmed = (fullName || '').trim();
  if (!trimmed) return { firstName: '', lastName: '' };
  const parts = trimmed.split(/\s+/);
  return {
    firstName: parts[0],
    lastName: parts.length > 1 ? parts.slice(1).join(' ') : parts[0]
  };
};

// The backend requires firstName/lastName/email/phone/resumeUrl on every application.
// Rather than asking for them again when the admin already drafted equivalent custom
// questions (e.g. "Full name", "Email", "Link to your CV"), find the best-matching
// question for each and reuse its answer — so applicants aren't asked twice.
const buildContactQuestionMap = (questions) => {
  const map = {};
  (questions || []).forEach(q => {
    const text = q.questionText.toLowerCase();
    if (!map.resumeUrl && q.questionType === 'link' && /(cv|resume)/.test(text)) {
      map.resumeUrl = q._id;
    } else if (!map.email && /email/.test(text)) {
      map.email = q._id;
    } else if (!map.phone && /(phone|whatsapp|mobile)/.test(text)) {
      map.phone = q._id;
    } else if (!map.fullName && /\bname\b/.test(text) && !/(college|university|institution|company)/.test(text)) {
      map.fullName = q._id;
    }
  });
  return map;
};

// Renders a single custom question using the answer type it was drafted with
const QuestionField = ({ q, answers, handleAnswerChange, errors, theme }) => {
  const errorKey = `q_${q._id}`;

  if (q.questionType === 'text' || q.questionType === 'link') {
    return (
      <TextField
        fullWidth label={q.questionText} required={q.required}
        placeholder={q.questionType === 'link' ? 'https://...' : undefined}
        value={answers[q._id] || ''}
        onChange={(e) => handleAnswerChange(q._id, e.target.value)}
        sx={commonInputStyles(theme)}
        error={!!errors[errorKey]} helperText={errors[errorKey]}
      />
    );
  }

  if (q.questionType === 'textarea') {
    return (
      <TextField
        fullWidth multiline rows={4} label={q.questionText} required={q.required}
        value={answers[q._id] || ''}
        onChange={(e) => handleAnswerChange(q._id, e.target.value)}
        sx={commonInputStyles(theme)}
        error={!!errors[errorKey]} helperText={errors[errorKey]}
      />
    );
  }

  if (q.questionType === 'number') {
    return (
      <TextField
        fullWidth type="number" label={q.questionText} required={q.required}
        value={answers[q._id] ?? ''}
        onChange={(e) => handleAnswerChange(q._id, e.target.value)}
        sx={commonInputStyles(theme)}
        error={!!errors[errorKey]} helperText={errors[errorKey]}
      />
    );
  }

  if (q.questionType === 'yesno') {
    return (
      <Box>
        <Typography sx={qLabel}>{q.questionText}{q.required && <Box component="span" sx={{ color: T.accent }}> *</Box>}</Typography>
        <RadioGroup
          row sx={choiceSx}
          value={answers[q._id] === undefined ? '' : String(answers[q._id])}
          onChange={(e) => handleAnswerChange(q._id, e.target.value === 'true')}
        >
          <FormControlLabel value="true" control={<Radio />} label="Yes" />
          <FormControlLabel value="false" control={<Radio />} label="No" />
        </RadioGroup>
        {errors[errorKey] && <Typography variant="caption" color="error">{errors[errorKey]}</Typography>}
      </Box>
    );
  }

  if (q.questionType === 'radio') {
    return (
      <Box>
        <Typography sx={qLabel}>{q.questionText}{q.required && <Box component="span" sx={{ color: T.accent }}> *</Box>}</Typography>
        <RadioGroup sx={choiceSx} value={answers[q._id] ?? ''} onChange={(e) => handleAnswerChange(q._id, e.target.value)}>
          {(q.options || []).map((opt, oi) => (
            <FormControlLabel key={oi} value={opt} control={<Radio />} label={opt} />
          ))}
        </RadioGroup>
        {errors[errorKey] && <Typography variant="caption" color="error">{errors[errorKey]}</Typography>}
      </Box>
    );
  }

  if (q.questionType === 'checkbox') {
    const selected = Array.isArray(answers[q._id]) ? answers[q._id] : [];
    return (
      <Box>
        <Typography sx={qLabel}>{q.questionText}{q.required && <Box component="span" sx={{ color: T.accent }}> *</Box>}</Typography>
        <FormGroup sx={choiceSx}>
          {(q.options || []).map((opt, oi) => (
            <FormControlLabel
              key={oi}
              control={
                <Checkbox
                  checked={selected.includes(opt)}
                  onChange={(e) => {
                    const next = e.target.checked ? [...selected, opt] : selected.filter(s => s !== opt);
                    handleAnswerChange(q._id, next);
                  }}
                />
              }
              label={opt}
            />
          ))}
        </FormGroup>
        {errors[errorKey] && <Typography variant="caption" color="error">{errors[errorKey]}</Typography>}
      </Box>
    );
  }

  if (q.questionType === 'dropdown') {
    return (
      <FormControl fullWidth required={q.required} error={!!errors[errorKey]} sx={commonInputStyles()}>
        <InputLabel>{q.questionText}</InputLabel>
        <Select value={answers[q._id] ?? ''} label={q.questionText} onChange={(e) => handleAnswerChange(q._id, e.target.value)}>
          {(q.options || []).map((opt, oi) => <MenuItem key={oi} value={opt}>{opt}</MenuItem>)}
        </Select>
        {errors[errorKey] && <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>{errors[errorKey]}</Typography>}
      </FormControl>
    );
  }

  if (q.questionType === 'multiselect') {
    const selected = Array.isArray(answers[q._id]) ? answers[q._id] : [];
    return (
      <FormControl fullWidth required={q.required} error={!!errors[errorKey]} sx={commonInputStyles()}>
        <InputLabel>{q.questionText}</InputLabel>
        <Select
          multiple
          value={selected}
          onChange={(e) => {
            const { value } = e.target;
            handleAnswerChange(q._id, typeof value === 'string' ? value.split(',') : value);
          }}
          input={<OutlinedInput label={q.questionText} />}
          renderValue={(sel) => (
            <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
              {sel.map((val) => <Chip key={val} label={val} size="small" />)}
            </Stack>
          )}
        >
          {(q.options || []).map((opt, oi) => (
            <MenuItem key={oi} value={opt}>
              <Checkbox checked={selected.includes(opt)} />
              {opt}
            </MenuItem>
          ))}
        </Select>
        {errors[errorKey] && <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>{errors[errorKey]}</Typography>}
      </FormControl>
    );
  }

  return null;
};

// One step per drafted question section
const SectionStep = ({ section, questions, answers, handleAnswerChange, errors }) => {
  const theme = useTheme();
  return (
    <Box>
      <Typography component="h3" sx={{ ...stepTitle, mb: 3 }}>
        {section}
      </Typography>
      <Stack spacing={3}>
        {questions.map((q) => (
          <QuestionField key={q._id} q={q} answers={answers} handleAnswerChange={handleAnswerChange} errors={errors} theme={theme} />
        ))}
      </Stack>
    </Box>
  );
};

// Fallback step shown only for whichever backend-required contact fields (name/email/
// phone/resume link) could NOT be matched to one of the admin's drafted questions
const ContactFallbackStep = ({ missingFields, contactOverrides, handleContactOverride, errors }) => {
  const theme = useTheme();
  return (
    <Box>
      <Typography component="h3" sx={{ ...stepTitle, mb: 1 }}>
        A Few More Details
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        We need these to process your application.
      </Typography>
      <Grid container spacing={3}>
        {missingFields.includes('firstName') && (
          <>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth label="First Name" required
                value={contactOverrides.firstName}
                onChange={(e) => handleContactOverride('firstName', e.target.value)}
                sx={commonInputStyles(theme)}
                error={!!errors.firstName} helperText={errors.firstName}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth label="Last Name" required
                value={contactOverrides.lastName}
                onChange={(e) => handleContactOverride('lastName', e.target.value)}
                sx={commonInputStyles(theme)}
                error={!!errors.lastName} helperText={errors.lastName}
              />
            </Grid>
          </>
        )}
        {missingFields.includes('email') && (
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth label="Email Address" type="email" required
              value={contactOverrides.email}
              onChange={(e) => handleContactOverride('email', e.target.value)}
              sx={commonInputStyles(theme)}
              error={!!errors.email} helperText={errors.email}
            />
          </Grid>
        )}
        {missingFields.includes('phone') && (
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth label="Phone Number" required
              placeholder="+91XXXXXXXXXX"
              value={contactOverrides.phone}
              onChange={(e) => handleContactOverride('phone', e.target.value)}
              sx={commonInputStyles(theme)}
              error={!!errors.phone} helperText={errors.phone}
            />
          </Grid>
        )}
        {missingFields.includes('resumeUrl') && (
          <Grid item xs={12}>
            <TextField
              fullWidth label="Resume / CV Link" required
              placeholder="https://drive.google.com/..."
              value={contactOverrides.resumeUrl}
              onChange={(e) => handleContactOverride('resumeUrl', e.target.value)}
              sx={commonInputStyles(theme)}
              error={!!errors.resumeUrl}
              helperText={errors.resumeUrl || 'Upload to Google Drive/Dropbox, set sharing to "Anyone with the link", and paste it here.'}
            />
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

const ReviewStep = ({ contact, consent, setConsent, errors }) => (
  <Box>
    <Typography component="h3" sx={{ ...stepTitle, mb: 3 }}>Review &amp; consent</Typography>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5, mb: 3 }}>
      {[['Name', `${contact.firstName} ${contact.lastName}`.trim(), errors.name], ['Email', contact.email, errors.email], ['Phone', contact.phone, errors.phone], ['Resume / CV', contact.resumeUrl, errors.resumeUrl]].map(([k, v, err]) => (
        <Box key={k} sx={{ p: 2, borderRadius: '16px', bgcolor: err ? '#FFF6F5' : '#F7FBFA', border: `1px solid ${err ? 'rgba(229,72,77,.35)' : T.lineSolid}`, minWidth: 0 }}>
          <Typography sx={{ fontFamily: T.text, fontSize: 10.5, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: T.muted, mb: 0.5 }}>{k}</Typography>
          <Typography sx={{ fontFamily: T.head, fontWeight: 600, fontSize: 15, color: v ? T.ink : T.muted, wordBreak: 'break-all' }}>{v || '—'}</Typography>
          {err && <Typography sx={{ fontFamily: T.text, fontSize: 12.5, color: '#C9363B', mt: 0.5 }}>{err}</Typography>}
        </Box>
      ))}
    </Box>
    <Box sx={{ p: 2.5, borderRadius: '18px', bgcolor: '#F3FBF8', border: `1px solid ${errors.consentToDataProcessing ? 'rgba(229,72,77,.45)' : T.lineSolid}` }}>
      <Typography sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontFamily: T.head, fontWeight: 600, fontSize: 15, color: T.ink, mb: 1 }}>
        <LockOutlinedIcon sx={{ fontSize: 18, color: T.accentDark }} />Data processing consent
      </Typography>
      <Typography sx={{ fontFamily: T.text, fontSize: 14, lineHeight: 1.65, color: T.body, mb: 1.5 }}>
        By submitting this application, you consent to Greon Xpert processing your personal data
        for recruitment purposes in accordance with applicable data protection laws. Your data will
        be stored securely and used only for recruitment-related activities. Our{' '}
        <Box component="a" href="/dpdp-notice" target="_blank" rel="noopener" sx={{ color: T.accentDark, fontWeight: 600 }}>DPDP notice</Box>{' '}
        explains your rights and how to withdraw your consent.
      </Typography>
      <FormControlLabel
        sx={choiceSx}
        control={<Checkbox checked={consent} onChange={(e) => setConsent(e.target.checked)} />}
        label="I consent to Greon Xpert processing my personal data for recruitment purposes. *"
      />
      {errors.consentToDataProcessing && (
        <Typography sx={{ fontFamily: T.text, fontSize: 12.5, color: '#C9363B', display: 'block' }}>{errors.consentToDataProcessing}</Typography>
      )}
    </Box>
  </Box>
);

const SuccessStep = ({ onClose, applicationId }) => (
  <Box sx={{ textAlign: 'center', py: { xs: 3, md: 5 } }} role="status" aria-live="polite">
    <Box sx={{ width: 92, height: 92, mx: 'auto', mb: 3, borderRadius: '50%', display: 'grid', placeItems: 'center', background: T.gradient, color: '#fff', boxShadow: '0 0 0 14px rgba(26,201,159,.12), 0 24px 48px -16px rgba(26,201,159,.8)', animation: 'apPop .5s cubic-bezier(.22,1,.36,1)', '@keyframes apPop': { from: { transform: 'scale(.5)', opacity: 0 }, to: { transform: 'scale(1)', opacity: 1 } } }}>
      <CheckCircleIcon sx={{ fontSize: 46 }} />
    </Box>
    <Typography sx={{ fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: T.accentDark, mb: 1 }}>Application received</Typography>
    <Typography sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 24, md: 30 }, color: T.ink, mb: 1.5 }}>Thank you for applying.</Typography>
    <Typography sx={{ fontFamily: T.text, fontSize: 15.5, lineHeight: 1.7, color: T.body, maxWidth: 460, mx: 'auto', mb: 3 }}>
      We have received your application and will review it carefully. If your profile matches what the role needs, we’ll contact you.
    </Typography>
    {applicationId && (
      <Typography sx={{ display: 'inline-block', fontFamily: T.text, fontSize: 13.5, color: T.body, px: 1.75, py: 0.75, borderRadius: '999px', bgcolor: '#F3FBF8', border: `1px solid ${T.lineSolid}`, mb: 3 }}>
        Application ID: <strong>{applicationId}</strong>
      </Typography>
    )}
    <Box>
      <Button onClick={onClose} variant="contained" disableElevation sx={{ ...pillBtn, background: T.gradient, color: '#fff', px: 4 }}>Done</Button>
    </Box>
  </Box>
);


const emptyContactOverrides = { firstName: '', lastName: '', email: '', phone: '', resumeUrl: '' };

// Main Application Form Component
const ApplicationForm = ({ open, onClose, selectedJob, onSuccess, onError }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationId, setApplicationId] = useState('');

  const [answers, setAnswers] = useState({});
  const [contactOverrides, setContactOverrides] = useState(emptyContactOverrides);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});

  const sections = useMemo(() => groupQuestionsBySection(selectedJob?.customQuestions), [selectedJob]);
  const questionMap = useMemo(() => buildContactQuestionMap(selectedJob?.customQuestions), [selectedJob]);

  const missingContactFields = useMemo(() => {
    const missing = [];
    if (!questionMap.fullName) missing.push('firstName');
    if (!questionMap.email) missing.push('email');
    if (!questionMap.phone) missing.push('phone');
    if (!questionMap.resumeUrl) missing.push('resumeUrl');
    return missing;
  }, [questionMap]);

  const stepDefs = useMemo(() => {
    const steps = sections.map(s => ({ key: `section::${s.section}`, label: s.section, questions: s.questions }));
    if (missingContactFields.length > 0) {
      steps.push({ key: 'contact', label: 'Contact Details' });
    }
    steps.push({ key: 'review', label: 'Review & Consent' });
    steps.push({ key: 'submitted', label: 'Submitted' });
    return steps;
  }, [sections, missingContactFields]);

  // Resolves the final contact value for a field, preferring a matched custom question's
  // answer and falling back to whatever was typed in the fallback Contact Details step
  const getContact = () => {
    const name = questionMap.fullName ? splitFullName(answers[questionMap.fullName]) : null;
    return {
      firstName: name ? name.firstName : contactOverrides.firstName,
      lastName: name ? name.lastName : contactOverrides.lastName,
      email: questionMap.email ? (answers[questionMap.email] || '') : contactOverrides.email,
      phone: questionMap.phone ? (answers[questionMap.phone] || '') : contactOverrides.phone,
      resumeUrl: questionMap.resumeUrl ? (answers[questionMap.resumeUrl] || '') : contactOverrides.resumeUrl
    };
  };

  const resetForm = () => {
    setActiveStep(0);
    setAnswers({});
    setContactOverrides(emptyContactOverrides);
    setConsent(false);
    setErrors({});
    setApplicationId('');
  };

  const handleClose = () => {
    onClose();
    setTimeout(resetForm, 300);
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    const errorKey = `q_${questionId}`;
    if (errors[errorKey]) setErrors(prev => ({ ...prev, [errorKey]: null }));
  };

  const handleContactOverride = (field, value) => {
    setContactOverrides(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step.key.startsWith('section::')) {
      step.questions.forEach(q => {
        if (!q.required) return;
        const val = answers[q._id];
        const isEmpty = val === undefined || val === null || val === '' || (Array.isArray(val) && val.length === 0);
        if (isEmpty) newErrors[`q_${q._id}`] = 'This question is required.';
      });
    }

    if (step.key === 'contact') {
      if (missingContactFields.includes('firstName')) {
        if (!contactOverrides.firstName.trim()) newErrors.firstName = 'First name is required.';
        if (!contactOverrides.lastName.trim()) newErrors.lastName = 'Last name is required.';
      }
      if (missingContactFields.includes('email')) {
        if (!/\S+@\S+\.\S+/.test(contactOverrides.email)) newErrors.email = 'Enter a valid email address.';
      }
      if (missingContactFields.includes('phone')) {
        if (!/^[+]?[0-9]{10,15}$/.test(contactOverrides.phone)) newErrors.phone = 'Enter a valid phone number.';
      }
      if (missingContactFields.includes('resumeUrl')) {
        if (!/^https?:\/\/.+/.test(contactOverrides.resumeUrl.trim())) newErrors.resumeUrl = 'Provide a valid resume/CV link.';
      }
    }

    if (step.key === 'review') {
      const contact = getContact();
      if (!contact.firstName.trim() || !contact.lastName.trim()) newErrors.name = 'Name is missing.';
      if (!/\S+@\S+\.\S+/.test(contact.email)) newErrors.email = 'A valid email is missing.';
      if (!/^[+]?[0-9]{10,15}$/.test(contact.phone)) newErrors.phone = 'A valid phone number is missing.';
      if (!/^https?:\/\/.+/.test(contact.resumeUrl.trim())) newErrors.resumeUrl = 'A resume/CV link is missing.';
      if (!consent) newErrors.consentToDataProcessing = 'You must consent to data processing to apply.';
    }

    return newErrors;
  };

  const handleNext = () => {
    const newErrors = validateStep(stepDefs[activeStep]);
    if (Object.keys(newErrors).length > 0) {
      setErrors(prev => ({ ...prev, ...newErrors }));
      return;
    }
    if (activeStep < stepDefs.length - 2) setActiveStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (activeStep > 0) setActiveStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    const newErrors = validateStep(stepDefs[activeStep]);
    if (Object.keys(newErrors).length > 0) {
      setErrors(prev => ({ ...prev, ...newErrors }));
      return;
    }

    if (!selectedJob) {
      onError && onError('No job selected for application');
      return;
    }

    setIsSubmitting(true);

    try {
      const contact = getContact();
      const payload = {
        firstName: contact.firstName,
        lastName: contact.lastName,
        email: contact.email,
        phone: contact.phone,
        resumeUrl: contact.resumeUrl,
        consentToDataProcessing: true,
        answers: (selectedJob.customQuestions || []).map(q => ({
          questionId: q._id,
          answer: answers[q._id]
        }))
      };

      const response = await axios.post(`${API_URL}/${selectedJob._id}/apply`, payload);

      if (response.data?.success) {
        setApplicationId(response.data.data?.applicationId || '');
        setActiveStep(prev => prev + 1);
        onSuccess && onSuccess('Application submitted successfully! We will contact you soon.');
      } else {
        throw new Error(response.data?.message || 'Application submission failed');
      }
    } catch (error) {
      console.error('Application submission error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to submit application. Please try again.';
      onError && onError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentStep = stepDefs[activeStep];
  const currentKey = currentStep?.key;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      scroll="body"
      aria-labelledby="apply-title"
      PaperProps={{ sx: { borderRadius: { xs: '22px', md: '28px' }, overflow: 'hidden', m: { xs: 1.5, md: 4 }, width: { xs: 'calc(100% - 24px)', md: '100%' } } }}
      slotProps={{ backdrop: { sx: { bgcolor: 'rgba(6,46,40,.55)', backdropFilter: 'blur(6px)' } } }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden', p: { xs: 3, md: 4 }, pr: { xs: 7, md: 8 }, background: darkPanel, color: '#fff' }}>
        <IconButton onClick={handleClose} aria-label="Close" sx={{ position: 'absolute', right: 16, top: 16, color: '#fff', bgcolor: 'rgba(255,255,255,.1)', '&:hover': { bgcolor: 'rgba(255,255,255,.2)' } }}>
          <CloseIcon />
        </IconButton>
        <Typography sx={{ fontFamily: T.text, fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#3EE0B5', mb: 1 }}>Apply for</Typography>
        <Typography id="apply-title" component="h2" sx={{ fontFamily: T.head, fontWeight: 700, fontSize: { xs: 22, md: 28 }, lineHeight: 1.2, mb: selectedJob ? 1.5 : 0 }}>
          {selectedJob?.jobRole || 'Job application'}
        </Typography>
        {selectedJob && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {[[PlaceRoundedIcon, selectedJob.location], [TrendingUpRoundedIcon, selectedJob.experienceRequired && `Experience: ${selectedJob.experienceRequired}`]].filter(([, v]) => v).map(([I, v]) => (
              <Box key={v} component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.6, px: 1.25, py: 0.5, borderRadius: '999px', bgcolor: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.14)', fontFamily: T.text, fontSize: 12.5, fontWeight: 600 }}>
                <I sx={{ fontSize: 15, color: '#3EE0B5' }} />{v}
              </Box>
            ))}
          </Box>
        )}
      </Box>

      <Box sx={{ p: { xs: 3, md: 4 } }}>
        {!selectedJob && (
          <Alert severity="warning" sx={{ mb: 3, borderRadius: '14px' }}>
            No job selected. Please close this and pick a role to apply for.
          </Alert>
        )}

        {currentKey !== 'submitted' && (
          <Box sx={{ mb: 3.5 }} aria-label={`Step ${activeStep + 1} of ${stepDefs.length - 1}`}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 2, mb: 1.25 }}>
              <Typography sx={{ fontFamily: T.text, fontSize: 12.5, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: T.accentDark }}>
                Step {activeStep + 1} of {stepDefs.length - 1}
              </Typography>
              <Typography sx={{ fontFamily: T.text, fontSize: 13, color: T.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {stepDefs[activeStep + 1] && stepDefs[activeStep + 1].key !== 'submitted' ? `Next: ${stepDefs[activeStep + 1].label}` : 'Last step'}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 0.75 }}>
              {stepDefs.slice(0, -1).map((s, i) => (
                <Box key={s.key} title={s.label} sx={{ flex: 1, height: 6, borderRadius: '999px', bgcolor: T.lineSolid, overflow: 'hidden' }}>
                  <Box sx={{ height: '100%', width: i <= activeStep ? '100%' : '0%', background: T.gradient, transition: 'width .45s cubic-bezier(.22,1,.36,1)' }} />
                </Box>
              ))}
            </Box>
          </Box>
        )}

        <DialogContent sx={{ p: 0, overflow: 'visible' }}>
          {currentKey?.startsWith('section::') && (
            <SectionStep
              section={currentStep.label}
              questions={currentStep.questions}
              answers={answers}
              handleAnswerChange={handleAnswerChange}
              errors={errors}
            />
          )}
          {currentKey === 'contact' && (
            <ContactFallbackStep
              missingFields={missingContactFields}
              contactOverrides={contactOverrides}
              handleContactOverride={handleContactOverride}
              errors={errors}
            />
          )}
          {currentKey === 'review' && (
            <ReviewStep contact={getContact()} consent={consent} setConsent={setConsent} errors={errors} />
          )}
          {currentKey === 'submitted' && (
            <SuccessStep onClose={handleClose} applicationId={applicationId} />
          )}
        </DialogContent>

        {currentKey !== 'submitted' && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1.5, mt: 4, pt: 3, borderTop: `1px solid ${T.lineSolid}` }}>
            <Button onClick={handleBack} disabled={activeStep === 0} startIcon={<ArrowBackRoundedIcon />}
              sx={{ ...pillBtn, color: T.accentDark, border: `1.5px solid ${T.lineSolid}`, '&.Mui-disabled': { opacity: 0.4, color: T.muted } }}>
              Back
            </Button>

            {activeStep === stepDefs.length - 2 ? (
              <Button
                variant="contained"
                disableElevation
                onClick={handleSubmit}
                disabled={isSubmitting || !selectedJob}
                endIcon={isSubmitting ? <CircularProgress size={16} sx={{ color: '#fff' }} /> : <SendIcon />}
                sx={{ ...pillBtn, background: T.gradient, color: '#fff', boxShadow: '0 16px 30px -14px rgba(26,201,159,.85)', '&.Mui-disabled': { color: '#fff', opacity: 0.7 } }}
              >
                {isSubmitting ? 'Submitting…' : 'Submit application'}
              </Button>
            ) : (
              <Button
                variant="contained"
                disableElevation
                onClick={handleNext}
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{ ...pillBtn, background: T.gradient, color: '#fff', boxShadow: '0 16px 30px -14px rgba(26,201,159,.85)' }}
              >
                Continue
              </Button>
            )}
          </Box>
        )}
      </Box>
    </Dialog>
  );
};


export default ApplicationForm;
