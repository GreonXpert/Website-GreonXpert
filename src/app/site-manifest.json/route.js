// /site-manifest.json — what the admin panel can edit (see src/site/manifest.js).
import { buildManifest } from '../../site/manifest';

export const dynamic = 'force-static';

export const GET = () => Response.json(buildManifest());
