// Sustainability stories — server-rendered first page.
import { metaFor, renderStories } from './shared';

export const generateMetadata = () => metaFor('All');

export default function Page() {
  return renderStories('All');
}
