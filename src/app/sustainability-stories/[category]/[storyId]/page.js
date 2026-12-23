// /sustainability-stories/:category/:storyId — the listing with that story open
// in the reader (deep links from the home page and shares).
import { categoryFrom, metaFor, renderStories } from '../../shared';

export const revalidate = 60;

export function generateMetadata({ params }) {
  return metaFor(categoryFrom(params.category));
}

export default function Page({ params }) {
  return renderStories(categoryFrom(params.category), params.storyId);
}
