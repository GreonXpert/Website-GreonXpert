// Root layout — shared head metadata, fonts, theme, navbar and footer.
import { Suspense } from 'react';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import './globals.css';
import ThemeRegistry from './ThemeRegistry';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageScrollUI from '../components/PageScrollUI';
import page from '../content/site';
import { themeColors } from '../site/css';
import { contentFor, loadSite } from '../site/server';
import SiteProvider, { Sec } from '../site/SiteProvider';
import { SITE_URL } from '../lib/site';

// Every page is built from the newest admin content; next.config.mjs lets the CDN keep it 60 s.
export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const { seo, brand } = contentFor(await loadSite(), page);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo.title, template: `%s · ${brand.name}` },
    description: seo.description,
    icons: { icon: seo.tabIcon || '/favicon.ico', apple: '/apple-touch-icon.png' },
    manifest: '/manifest.json',
    verification: { other: { 'msvalidate.01': '87E7E2399CF003BA41A12C98899C28BF' } },
    openGraph: { type: 'website', url: SITE_URL, siteName: brand.name, title: seo.title, description: seo.description, images: [seo.shareImage] },
    twitter: { card: 'summary_large_image', title: seo.title, description: seo.description, images: [seo.shareImage] },
  };
}

export async function generateViewport() {
  return { themeColor: themeColors((await loadSite()).theme).accent, width: 'device-width', initialScale: 1 };
}

export default async function RootLayout({ children }) {
  const site = await loadSite();
  return (
    <html lang="en">
      <body>
        <SiteProvider site={site}><ThemeRegistry colors={themeColors(site.theme)}>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Suspense fallback={<div style={{ height: 90 }} />}>
              <Sec id="site.menu"><Navbar /></Sec>
            </Suspense>
            <div style={{ flexGrow: 0 }}>{children}</div>
            <Sec id="site.footer"><Footer /></Sec>
          </div>
          <PageScrollUI />
        </ThemeRegistry></SiteProvider>
      </body>
    </html>
  );
}
