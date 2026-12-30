// src/services/companyService.js
//
// Loads the Company page's live lists on the server (revalidated by the
// route). Each call fails soft: a broken list only hides its own section.
// The team list is reduced to the public fields the brief allows before it
// leaves the server, so email, experience and hobbies never reach the page.
import { API_BASE } from './homeService';
import { liveFetch } from '../lib/liveFetch';

const baseFor = () => (typeof window === 'undefined' && process.env.API_INTERNAL_BASE) || API_BASE;

const get = async (path, init) => {
  const res = await liveFetch(`${baseFor()}${path}`, { headers: { Accept: 'application/json' }, ...init });
  if (!res.ok) throw new Error(`${path} → ${res.status}`);
  const body = await res.json();
  return Array.isArray(body?.data) ? body.data : [];
};
const soft = (p) => p.catch((e) => { console.warn('[company]', e.message); return []; });

const pickTeam = (m) => ({
  _id: String(m._id || ''), name: m.name || '', role: m.role || '', bio: m.bio || '', description: m.description || '',
  imageUrl: m.imageUrl || '', linkedin: m.linkedin || '', displayOrder: m.displayOrder ?? 0,
});
const pickAdvisor = (a) => ({
  _id: String(a._id || ''), name: a.name || '', title: a.title || '', company: a.company || '',
  imageUrl: a.imageUrl || '', expertise: Array.isArray(a.expertise) ? a.expertise.slice(0, 3) : [], linkedinUrl: a.linkedinUrl || '',
});
const pickMilestone = (m) => ({
  year: m.year || '', title: m.title || '', subtitle: m.subtitle || '', summary: m.summary || '', bio: m.bio || '',
  status: m.status || '', displayOrder: m.displayOrder ?? 0,
});

export async function loadCompanyData(init) {
  const [team, advisors, journey] = await Promise.all([
    soft(get('/api/website/team?status=active&sort=displayOrder', init)),
    soft(get('/api/website/advisory-board', init)),
    soft(get('/api/website/journey?status=published', init)),
  ]);
  return {
    team: team.filter((m) => m.status === undefined || m.status === 'active').map(pickTeam).sort((a, b) => a.displayOrder - b.displayOrder),
    advisors: advisors.map(pickAdvisor),
    journey: journey.map(pickMilestone).sort((a, b) => a.displayOrder - b.displayOrder),
  };
}
