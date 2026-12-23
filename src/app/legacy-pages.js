'use client';
// Pages carried over from the Create React App site. They read `window` while
// rendering, so they render in the browser only (ssr: false). Each is replaced
// by a server-rendered page when that page gets its redesign (Home is first).
import dynamic from 'next/dynamic';
import { Box, CircularProgress } from '@mui/material';

const Loading = () => (
  <Box sx={{ minHeight: '70vh', display: 'grid', placeItems: 'center' }}>
    <CircularProgress sx={{ color: '#1AC99F' }} aria-label="Loading page" />
  </Box>
);
const legacy = (loader) => dynamic(loader, { ssr: false, loading: Loading });

export const ContactPage = legacy(() => import('../views/ContactPage'));
export const ProjectPage = legacy(() => import('../views/ProjectPage'));
export const ProjectDetail = legacy(() => import('../components/Project/ProjectDetail'));
export const StoriesPage = legacy(() => import('../views/SustainabilityStoryPage'));
export const PrivacyPolicy = legacy(() => import('../views/PrivacyPolicy'));
export const TermsPage = legacy(() => import('../views/Terms&Service'));
export const CookiePolicy = legacy(() => import('../views/CookiePolicy'));
export const FaqPage = legacy(() => import('../views/Faq'));
export const CareerPage = legacy(() => import('../views/Career'));
