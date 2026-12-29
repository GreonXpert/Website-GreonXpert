// src/content/items.js — extra settings for each solution and each project.
//
// The records themselves (name, texts, photos, order…) are edited in the admin
// under Solutions and Projects. This describes what else their page can have, so
// a newly added one is just as configurable. Lists show one example item; an
// empty value means "use the normal text or theme".
import { ENGAGEMENT_STEPS, details } from '../data/solutionsContent';
import solutionsPage from './solutions';

const pick = (o, keys) => Object.fromEntries(keys.filter((k) => o[k] !== undefined).map((k) => [k, o[k]]));

export const solutionItem = {
  id: 'solution',
  title: 'Solution',
  template: {
    pageColor: 'color:',
    icon: 'icon:',
    heroImage: 'img:',
    visual: '',
    tagline: '',
    problem: '',
    summary: '',
    phase: '',
    n: '',
    product: '',
    modules: [{ code: '', title: '', line: '', status: '' }],
    plus: '',
    tags: [''],
    deliverables: [''],
    related: [''],
    steps: [''],
    faqs: [{ q: '', a: '' }],
    lead: { label: '', href: '' },
    seo: { title: '', description: '', image: 'img:' },
  },
  defaults: Object.fromEntries(Object.entries(details).map(([key, d]) => [key, {
    ...pick(d, ['icon', 'visual', 'tagline', 'problem', 'summary', 'phase', 'n', 'product', 'modules', 'plus', 'tags', 'deliverables', 'related', 'seo']),
    steps: ENGAGEMENT_STEPS,
    lead: { label: d.kind ? 'Book a demo' : 'Discuss a scope', href: '/contact-us' },
  }])),
  options: { visual: ['', 'carbon', 'esg', 'project', 'connect'], phase: solutionsPage.data.phases.map((p) => p.name), status: ['', 'Active', 'Mapping-ready', 'Illustrative', 'Configurable'], product: '@solutions', related: '@solutions' },
  labels: {
    pageColor: 'Page colour (buttons, icons, highlights)', icon: 'Icon', heroImage: 'Top picture (instead of the drawing)', visual: 'Drawing',
    tagline: 'Line under the headline', problem: 'The problem it solves', summary: 'Summary', phase: 'Lifecycle phase', n: 'Number', product: 'Works with',
    modules: 'Modules', plus: 'Also included', tags: 'Labels in the drawing', deliverables: 'What the client receives', related: 'Often paired with',
    steps: 'How it works steps', faqs: 'Questions and answers', lead: 'Main button', seo: 'Search engines and sharing', q: 'Question', a: 'Answer', line: 'Text', code: 'Code',
  },
  sections: [
    ['hero', 'Hero'], ['solves', 'What it solves'], ['covers', 'What it covers'], ['see-it', 'See it'], ['how', 'How it works'],
    ['standards', 'Standards'], ['faqs', 'Questions'], ['related', 'Often paired with'], ['closing', 'Closing band'],
  ],
};

export const projectItem = {
  id: 'project',
  title: 'Project',
  template: {
    icon: 'icon:',
    heroBackground: 'color:',
    intro: '',
    facts: [{ icon: 'icon:VerifiedOutlined', label: '', value: '' }],
    lead: { label: '', href: '' },
    seo: { title: '', description: '', image: 'img:' },
  },
  defaults: {},
  options: {},
  labels: {
    icon: 'Icon', heroBackground: 'Top section background', intro: 'Text at the top of the page', facts: 'Extra facts', label: 'Label', value: 'Value',
    lead: 'Main button', seo: 'Search engines and sharing',
  },
  sections: [['hero', 'Hero'], ['facts', 'The engagement'], ['stands', 'Where it stands'], ['more', 'More projects'], ['closing', 'Closing band']],
};

export default { solution: solutionItem, project: projectItem };
