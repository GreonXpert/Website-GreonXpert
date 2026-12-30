// src/site/manifest.js — tells the admin panel everything that can be changed:
// each page's default content, its sections, the theme and the icons. Built from
// the content files, so a new key or page gets an editor by itself.
import careers from '../content/careers';
import company from '../content/company';
import contact from '../content/contact';
import faq from '../content/faq';
import home from '../content/home';
import items from '../content/items';
import legal from '../content/legal';
import projects from '../content/projects';
import scenes from '../content/scenes';
import site from '../content/site';
import solutions from '../content/solutions';
import stories from '../content/stories';
import { COLOR_TOKENS, DEFAULT_THEME, FONTS } from './tokens';
import iconPaths from './icon-paths.json';

const PAGES = [
  [site, '/'], [home, '/'], [company, '/company'], [solutions, '/solutions'], [projects, '/projects'], [stories, '/sustainability-stories'],
  [careers, '/careers'], [contact, '/contact-us'], [faq, '/faq'], [legal, '/privacy-policy'], [scenes, '/'],
];
// Structure the code relies on: kept, but not offered as a field.
const LOCKED = ['id', 'key', 'path', 'trimTop'];
// Values the code compares with: offered as a choice. A key is the end of the
// field's place in the page; '@solutions' means any solution's key.
const OPTIONS = {
  contact: { 'topics.type': ['general', 'sales', 'support', 'partnership', 'career', 'other'] },
  legal: { 'blocks.tone': ['info', 'warn'] },
  solutions: { 'rows.products': '@solutions', 'rows.services': '@solutions', 'groups.rel': ['Software', 'Advisory', 'Methodology', 'Readiness'] },
};
const sectionList = (list) => list.map(([id, label]) => ({ id, label }));

export function buildManifest() {
  return {
    format: 1,
    pages: Object.fromEntries(PAGES.map(([p, path]) => [p.id, { title: p.title, path, data: p.data, options: OPTIONS[p.id] || {} }])),
    items: Object.fromEntries(Object.entries(items).map(([k, { title, template, defaults, options, labels }]) => [k, { title, template, defaults, options, labels }])),
    sections: Object.fromEntries([...PAGES.map(([p, path]) => [p, path]), [items.solution, '/solutions'], [items.project, '/projects']]
      .filter(([p]) => p.sections).map(([p, path]) => [p.id, { title: p.id === 'solution' ? 'Every solution page' : p.id === 'project' ? 'Every project page' : p.title, path, list: sectionList(p.sections) }])),
    theme: { colors: COLOR_TOKENS.map(([name, value, group, label]) => ({ name, value, group, label })), fonts: Object.keys(FONTS), fontHead: DEFAULT_THEME.fontHead, fontText: DEFAULT_THEME.fontText },
    icons: Object.keys(iconPaths),
    iconPaths,
    locked: LOCKED,
  };
}
