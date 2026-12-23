// /sustainability-stories/:category — blog | video | resources (unknown → 404).
import { categoryFrom, metaFor, renderStories } from '../shared';

export const revalidate = 60;

export async function generateMetadata({ params }) {
  return metaFor(categoryFrom((await params).category));
}

export default async function Page({ params }) {
  return renderStories(categoryFrom((await params).category));
}
