// src/lib/storyHtml.js — server only.
// Turns the HTML written in the admin editor into clean, safe article markup:
//   - unsafe tags, attributes and inline colours are removed (sanitize-html)
//   - editor leftovers go: empty paragraphs, marker spans, bullets saved as numbers
//   - "bold line, then its explanation" lists become one item per point
//   - headings get ids for the contents list; a closing "Sources" list is
//     returned as data, so the page can show it as a reference card
import sanitizeHtml from 'sanitize-html';
import { parseDocument, DomUtils } from 'htmlparser2';
import { API_BASE } from '../site/merge';

const { getElementsByTagName, getInnerHTML, innerText, isTag, removeElement } = DomUtils;

const HTTP = /^https?:\/\//i;
const SOURCES = /^(sources?|references?|further reading)\s*:?$/i;

const OPTIONS = {
  allowedTags: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'br', 'hr', 'strong', 'b', 'em', 'i', 'u', 's', 'sub', 'sup', 'mark', 'a', 'ul', 'ol', 'li', 'blockquote', 'pre', 'code', 'figure', 'figcaption', 'img', 'table', 'caption', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'div', 'span'],
  allowedAttributes: { a: ['href', 'target', 'rel'], img: ['src', 'alt', 'width', 'height', 'loading'], li: ['data-list'], th: ['colspan', 'rowspan', 'scope'], td: ['colspan', 'rowspan'], '*': ['style'] },
  allowedStyles: { '*': { 'text-align': [/^(left|right|center)$/] } },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowedSchemesByTag: { img: ['http', 'https', 'data'] },
  transformTags: {
    a: (tagName, attribs) => ({ tagName, attribs: HTTP.test(attribs.href || '') ? { ...attribs, target: '_blank', rel: 'noopener noreferrer' } : { href: attribs.href || '' } }),
    img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, src: /^\/uploads\//.test(attribs.src || '') ? `${API_BASE}${attribs.src}` : attribs.src || '', alt: attribs.alt || '', loading: 'lazy' } }),
  },
};

const text = (node) => innerText(node).replace(/\s+/g, ' ').trim();
const tags = (names, doc) => getElementsByTagName((n) => names.includes(n), doc, true);
const kids = (el) => el.children.filter((c) => isTag(c) || text(c));

function replaceWithHtml(el, html) {
  const { parent } = el;
  parent.children.splice(parent.children.indexOf(el), 1, ...parseDocument(html).children);
  parent.children.forEach((c, i, all) => { c.parent = parent; c.prev = all[i - 1] || null; c.next = all[i + 1] || null; });
}

/** Quill saves bullets as <ol><li data-list="bullet">; split and rename by type. */
function fixEditorLists(doc) {
  tags(['ol'], doc).reverse().forEach((ol) => {
    const items = ol.children.filter((c) => c.name === 'li');
    if (!items.some((li) => li.attribs['data-list'])) return;
    const runs = [];
    items.forEach((li) => {
      const name = li.attribs['data-list'] === 'ordered' ? 'ol' : 'ul';
      if (runs.at(-1)?.name !== name) runs.push({ name, items: [] });
      runs.at(-1).items.push(`<li>${getInnerHTML(li)}</li>`);
    });
    replaceWithHtml(ol, runs.map((r) => `<${r.name}>${r.items.join('')}</${r.name}>`).join(''));
  });
}

const isBoldOnly = (li) => { const k = kids(li); return k.length === 1 && ['strong', 'b'].includes(k[0].name); };

/** Bold item + plain item, repeated through the whole list → one item per pair. */
function joinPairs(doc) {
  tags(['ul', 'ol'], doc).reverse().forEach((list) => {
    const items = list.children.filter((c) => c.name === 'li');
    const paired = items.length >= 4 && items.length % 2 === 0 && items.every((li, i) => (i % 2 === 0 ? isBoldOnly(li) : text(li) && !isBoldOnly(li)));
    if (!paired) return;
    const html = items.reduce((out, li, i) => (i % 2 ? out : `${out}<li>${getInnerHTML(li).trim()}<span>${getInnerHTML(items[i + 1]).trim()}</span></li>`), '');
    replaceWithHtml(list, `<${list.name} class="points">${html}</${list.name}>`);
  });
}

/** "SteelOrbis: EU sets lower values" → { publisher, title, href, host } */
function sourceOf(li) {
  const links = tags(['a'], li).filter((a) => HTTP.test(a.attribs.href || ''));
  if (links.length !== 1 || text(li) !== text(links[0])) return null;
  const { href } = links[0].attribs;
  const label = text(li);
  const m = label.match(/^([^:]{2,48}):\s+(.+)$/);
  let host = '';
  try { host = new URL(href).hostname.replace(/^www\./, ''); } catch { return null; }
  return { href, host, publisher: m ? m[1] : host, title: m ? m[2] : label };
}

/** Only when the article ends with a heading "Sources" and one list of links. */
function takeSources(doc) {
  const blocks = kids(doc);
  const [head, list] = blocks.slice(-2);
  if (!head || !list || !/^h[2-4]$/.test(head.name || '') || !SOURCES.test(text(head)) || !['ul', 'ol'].includes(list.name)) return [];
  const found = list.children.filter((c) => c.name === 'li').map(sourceOf);
  if (!found.length || found.some((s) => !s)) return [];
  removeElement(head); removeElement(list);
  return found;
}

const slugOf = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'part';

/** @returns {{ html: string, toc: { id: string, label: string }[], sources: object[] }} */
export function prepareStory(raw) {
  if (!raw) return { html: '', toc: [], sources: [] };
  const doc = parseDocument(sanitizeHtml(String(raw), OPTIONS));

  // the page title is the only h1
  tags(['h1'], doc).forEach((h) => { h.name = 'h2'; });
  tags(['span'], doc).forEach((s) => { if (!text(s) && !tags(['img'], s).length) removeElement(s); });
  fixEditorLists(doc);
  tags(['p', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'blockquote', 'div'], doc).reverse().forEach((el) => {
    if (!text(el) && !tags(['img', 'table', 'hr'], el).length) removeElement(el);
  });
  joinPairs(doc);
  tags(['table'], doc).forEach((t) => replaceWithHtml(t, `<div class="table">${DomUtils.getOuterHTML(t)}</div>`));

  const sources = takeSources(doc);

  const used = new Set();
  const toc = tags(['h2'], doc).map((h) => {
    const label = text(h);
    const base = `s-${slugOf(label)}`;
    let id = base;
    for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
    used.add(id);
    h.attribs.id = id;
    return { id, label };
  });

  return { html: getInnerHTML(doc).trim(), toc, sources };
}
