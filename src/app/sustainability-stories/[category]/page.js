// /sustainability-stories/:category — blog | video | resources (unknown → 404).
import { categoryFrom, metaFor, renderStories } from '../shared';

export const revalidate = 60;

export function generateMetadata({ params }) {
  return metaFor(categoryFrom(params.category));
}

export default function Page({ params }) {
  return renderStories(categoryFrom(params.category));
}
