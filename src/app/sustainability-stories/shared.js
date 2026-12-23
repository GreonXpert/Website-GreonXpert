// Shared server helpers for /sustainability-stories, /:category and /:category/:storyId.
import { notFound } from 'next/navigation';
import StoriesPage from '../../components/Stories/StoriesPage';
import { loadStories } from '../../services/storiesService';
import { SITE_URL } from '../../lib/site';

export const revalidate = 60;

const SLUG = { blog: 'Blog', blogs: 'Blog', articles: 'Blog', video: 'Video', videos: 'Video', resources: 'Resources', resource: 'Resources' };
const LABEL = { All: 'Sustainability Stories', Blog: 'Articles', Video: 'Videos', Resources: 'Resources' };
const DESC = 'Articles, videos and resources from the GreOn Xpert team on carbon data, ESG governance and climate projects.';

export function categoryFrom(slug) {
  if (!slug) return 'All';
  const c = SLUG[String(slug).toLowerCase()];
  if (!c) notFound();
  return c;
}

export function metaFor(category) {
  const title = category === 'All' ? 'Sustainability Stories' : `${LABEL[category]} · Sustainability Stories`;
  return {
    title,
    description: DESC,
    alternates: { canonical: '/sustainability-stories' },
    openGraph: { title: `${title} | GreOn Xpert`, description: DESC, url: `${SITE_URL}/sustainability-stories` },
  };
}

function jsonLd(stories) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'GreOn Xpert Sustainability Stories',
    description: DESC,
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
  const initial = await loadStories(category === 'All' ? undefined : category, { next: { revalidate: 60 } });
  return (
    <>
      {initial.stories.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(initial.stories) }} />}
      <StoriesPage initial={initial} initialCategory={category} storyId={storyId} />
    </>
  );
}
