// /sustainability-stories/:category/:story — one story by slug (older links use the id).
import { notFound } from 'next/navigation';
import StoryPage from '../../../../components/Stories/StoryPage';
import StoryUnavailable from '../../../../components/Stories/StoryUnavailable';
import { brief, loadStories, loadStory, storyHref } from '../../../../services/storiesService';
import { prepareStory } from '../../../../lib/storyHtml';
import { SITE_URL } from '../../../../lib/site';
import { imageSrc } from '../../../../site/merge';
import { loadSite, seoMeta } from '../../../../site/server';
import { categoryFrom } from '../../shared';

async function find(params) {
  const { category, storyId } = await params;
  categoryFrom(category); // unknown category → 404
  let key = storyId;
  try { key = decodeURIComponent(storyId); } catch { notFound(); }
  const { ok, story } = await loadStory(key);
  if (ok && !story) notFound();
  return story;
}

const publishedAt = (s) => s.date || s.publishedAt || s.createdAt;

export async function generateMetadata({ params }) {
  const [story] = await Promise.all([find(params), loadSite()]);
  if (!story) return { title: 'Story', robots: { index: false } };
  const meta = seoMeta({ title: `${story.title} · GreOn Xpert`, description: story.description, image: imageSrc(story.image) }, storyHref(story), SITE_URL);
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: publishedAt(story), modifiedTime: story.updatedAt } };
}

function jsonLd(s) {
  const url = `${SITE_URL}${storyHref(s)}`;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': s.category === 'Resources' ? 'DigitalDocument' : 'Article',
    headline: s.title,
    description: s.description || undefined,
    image: s.image ? [imageSrc(s.image)] : undefined,
    datePublished: publishedAt(s),
    dateModified: s.updatedAt,
    author: s.author ? { '@type': 'Person', name: s.author } : { '@type': 'Organization', name: 'GreOn Xpert' },
    publisher: { '@type': 'Organization', name: 'GreOn Xpert', url: SITE_URL },
    mainEntityOfPage: url,
    url,
  }).replace(/</g, '\\u003c');
}

export default async function Page({ params }) {
  const story = await find(params);
  if (!story) return <StoryUnavailable />;
  const { stories } = await loadStories(undefined, { live: true });
  const others = stories.filter((s) => s._id !== story._id);
  const related = [...others.filter((s) => s.category === story.category), ...others.filter((s) => s.category !== story.category)].slice(0, 3).map(brief);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(story) }} />
      <StoryPage key={story._id} story={brief(story)} {...prepareStory(story.content)} related={related} />
    </>
  );
}
