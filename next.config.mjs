// next.config.mjs — GreOn Xpert public website (migrated from Create React App).
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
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
