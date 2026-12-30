// src/site/server.js — admin settings for server components and metadata.
import sitePage from '../content/site';
import { liveFetch } from '../lib/liveFetch';
import { API_BASE, contactOf, imageSrc, mapStrings, merge, withContact } from './merge';

const base = () => process.env.API_INTERNAL_BASE || API_BASE;
const EMPTY = { version: 'default', pages: {}, styles: {}, theme: {} };
let last = EMPTY;

/** Everything the admin changed; the defaults (or the last good copy) on error. */
export async function loadSite() {
  try {
    const res = await liveFetch(`${base()}/api/website/site`, { headers: { Accept: 'application/json' }, live: true });
    if (!res.ok) throw new Error(`site → ${res.status}`);
    const { data } = await res.json();
    last = { ...EMPTY, ...data };
  } catch (e) {
    console.warn('[site]', e.message);
  }
  return last;
}

/** Merged text of a page for metadata and structured data (icons stay names). */
export function contentFor(site, page) {
  const contact = contactOf(site.pages);
  return mapStrings(merge(page.data, site.pages[page.id]), (s) => (s.startsWith('img:') ? imageSrc(s.slice(4)) : withContact(s, contact)));
}

/** <title>, description and sharing tags from a page's `seo` block. */
export function seoMeta(seo, path, siteUrl) {
  const { brand, seo: shared } = contentFor(last, sitePage);
  const images = [seo.image || shared.shareImage];
  const { title, description } = seo;
  return {
    title: { absolute: title }, description, alternates: { canonical: path },
    openGraph: { type: 'website', siteName: brand.name, title, description, url: `${siteUrl}${path === '/' ? '' : path}`, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
