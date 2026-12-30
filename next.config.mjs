// next.config.mjs — GreOn Xpert public website (migrated from Create React App).
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// Safe for every page. The CSP limits only what the site never does (being framed by
// other sites, plugins, posting forms elsewhere), so maps, videos and images still load.
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' }, // this host only: other subdomains are separate apps
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" },
];

// Pages: the CDN keeps a copy for 60 s and visitors' browsers always check for a newer one.
// (Next's default lets both show an old copy for up to a year while they fetch the new one.)
const pageCache = [{ key: 'Cache-Control', value: 'public, max-age=0, s-maxage=60' }];
const pages = 'company|solutions|projects|sustainability-stories|careers|contact-us|faq|privacy-policy|terms|cookie-policy|dpdp-notice';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Some browsers remember /page -> /page/ from the old site; redirecting back would loop, so serve both.
  skipTrailingSlashRedirect: true,
  outputFileTracingRoot: dirname,
  headers: async () => [
    { source: '/:path*', headers: securityHeaders },
    { source: '/', headers: pageCache },
    { source: `/:page(${pages})/:rest*`, headers: pageCache },
  ],
  // The old CRA env names are still read by legacy components; map them from the
  // Next.js public names (NEXT_PUBLIC_*) so both work. Never map secrets here.
  env: {
    REACT_APP_API_BASE: process.env.NEXT_PUBLIC_API_BASE || process.env.REACT_APP_API_BASE || '',
    REACT_APP_API_URL: process.env.NEXT_PUBLIC_API_BASE || process.env.REACT_APP_API_URL || '',
    REACT_APP_MAPBOX_TOKEN: process.env.NEXT_PUBLIC_MAPBOX_TOKEN || process.env.REACT_APP_MAPBOX_TOKEN || '',
  },
  images: {
    // legacy components use `import logo from './x.png'` as a plain URL string (CRA behaviour)
    disableStaticImages: true,
  },
  transpilePackages: ['three', 'react-globe.gl', 'globe.gl', 'three-globe'],
  webpack(config) {
    config.resolve.alias = {
      ...config.resolve.alias,
      // legacy pages were written for react-router; route them through Next's router
      'react-router-dom$': path.join(dirname, 'src/lib/router-compat.js'),
    };
    config.module.rules.push({
      test: /\.(png|jpe?g|gif|webp|avif|ico|svg)$/i,
      type: 'asset/resource',
      generator: { filename: 'static/media/[name].[contenthash:8][ext]' },
    });
    // font files imported from JS with ?url (3D text in three.js scenes)
    config.module.rules.push({
      resourceQuery: /url/,
      test: /\.(woff|ttf|otf)$/i,
      type: 'asset/resource',
      generator: { filename: 'static/media/[name].[contenthash:8][ext]' },
    });
    return config;
  },
};

export default nextConfig;
