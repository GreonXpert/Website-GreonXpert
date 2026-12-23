// /sustainability-stories/:category/:storyId — the listing with that story open
// in the reader (deep links from the home page and shares).
import { categoryFrom, metaFor, renderStories } from '../../shared';

export const revalidate = 60;

export async function generateMetadata({ params }) {
  return metaFor(categoryFrom((await params).category));
}

export default async function Page({ params }) {
  const { category, storyId } = await params;
  return renderStories(categoryFrom(category), storyId);
}
