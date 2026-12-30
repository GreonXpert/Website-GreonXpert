// src/services/careersService.js
//
// Loads active job openings on the server (the route revalidates) and
// normalises each record for the Careers page.
import { API_BASE } from './homeService';
import { liveFetch } from '../lib/liveFetch';

const baseFor = () => (typeof window === 'undefined' && process.env.API_INTERNAL_BASE) || API_BASE;

const resolve = (u) => (!u ? '' : /^https?:\/\//i.test(u) ? u : `${API_BASE}${u.startsWith('/') ? u : `/${u}`}`);
const list = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string' && x.trim()) : []);

export function normalizeJob(j) {
  const sal = j.salaryRange || {};
  const dur = j.internshipDuration || {};
  return {
    ...j,
    _id: j._id || j.id,
    jobRole: j.jobRole || 'Open role',
    department: j.department || '',
    shortDescription: j.shortDescription || '',
    jobDescription: j.jobDescription || '',
    location: j.location || '',
    jobType: j.jobType || '',
    experienceRequired: j.experienceRequired || '',
    joiningTime: j.joiningTime || '',
    image: resolve(j.image),
    responsibilities: list(j.responsibilities),
    requirements: list(j.requirements),
    skills: list(j.skills),
    benefits: list(j.benefits),
    salary: sal.min > 0 || sal.max > 0 ? { min: sal.min || 0, max: sal.max || 0, currency: sal.currency || 'INR' } : null,
    duration: dur.value > 0 ? `${dur.value} ${dur.unit || 'Months'}` : '',
    featured: !!j.featured,
    customQuestions: Array.isArray(j.customQuestions) ? [...j.customQuestions].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) : [],
    publishedAt: j.publishedAt || j.createdAt || null,
    expiresAt: j.expiresAt || null,
  };
}

export async function loadJobs(init) {
  try {
    const q = new URLSearchParams({ status: 'active', limit: '50', sort: '-featured,-createdAt' });
    const res = await liveFetch(`${baseFor()}/api/careers?${q}`, { headers: { Accept: 'application/json' }, ...init });
    if (!res.ok) throw new Error(`careers → ${res.status}`);
    const body = await res.json();
    const d = body?.data;
    const jobs = Array.isArray(d?.jobs) ? d.jobs : Array.isArray(d) ? d : [];
    return { ok: true, jobs: jobs.map(normalizeJob) };
  } catch (e) {
    console.warn('[careers]', e.message);
    return { ok: false, jobs: [] };
  }
}
