// Shared server helpers for /sustainability-stories, /:category and /:category/:storyId.
import { notFound } from 'next/navigation';
import StoriesPage from '../../components/Stories/StoriesPage';
import { loadStories } from '../../services/storiesService';
import page from '../../content/stories';
import { contentFor, loadSite, seoMeta } from '../../site/server';
import { SITE_URL } from '../../lib/site';

export const revalidate = 60;

const SLUG = { blog: 'Blog', blogs: 'Blog', articles: 'Blog', video: 'Video', videos: 'Video', resources: 'Resources', resource: 'Resources' };

export function categoryFrom(slug) {
  if (!slug) return 'All';
  const c = SLUG[String(slug).toLowerCase()];
  if (!c) notFound();
  return c;
}

export async function metaFor(category) {
  const { seo, cat } = contentFor(await loadSite(), page);
  return seoMeta({ ...seo, title: category === 'All' ? seo.title : `${cat[category].label} · ${seo.title}` }, '/sustainability-stories', SITE_URL);
}

function jsonLd(stories, description) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'GreOn Xpert Sustainability Stories',
    description,
    url: `${SITE_URL}/sustainability-stories`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: stories.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': s.category === 'Video' ? 'VideoObject' : s.category === 'Resources' ? 'DigitalDocument' : 'BlogPosting',
          name: s.title,
          headline: s.title,
          description: s.description || undefined,
          datePublished: s.date || s.publishedAt || s.createdAt,
          author: { '@type': 'Organization', name: s.author || 'GreOn Xpert' },
          url: `${SITE_URL}/sustainability-stories/${String(s.category || 'blog').toLowerCase()}/${s._id}`,
        },
      })),
    },
  }).replace(/</g, '\\u003c');
}

export async function renderStories(category, storyId) {
  const [initial, site] = await Promise.all([loadStories(category === 'All' ? undefined : category, { next: { revalidate: 60 } }), loadSite()]);
  return (
    <>
      {initial.stories.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(initial.stories, contentFor(site, page).seo.description) }} />}
      <StoriesPage initial={initial} initialCategory={category} storyId={storyId} />
    </>
  );
}
