// Sustainability stories — server-rendered first page (refreshed every 60 s).
import { metaFor, renderStories } from './shared';

export const revalidate = 60;
export const generateMetadata = () => metaFor('All');

export default function Page() {
  return renderStories('All');
}
