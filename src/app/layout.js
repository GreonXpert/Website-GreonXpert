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

const SITE_URL = 'https://greonxpert.com';
const TITLE = 'GreOn Xpert — Carbon, ESG & Climate-Project Intelligence';
const DESCRIPTION =
  'Measure emissions, govern ESG disclosures and develop climate projects with connected software, operational data and specialist expertise.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s · GreOn Xpert' },
  description: DESCRIPTION,
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  manifest: '/manifest.json',
  verification: { other: { 'msvalidate.01': '87E7E2399CF003BA41A12C98899C28BF' } },
  openGraph: { type: 'website', url: SITE_URL, siteName: 'GreOn Xpert', title: TITLE, description: DESCRIPTION, images: ['/logo512.png'] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/logo512.png'] },
};

export const viewport = { themeColor: '#1AC99F', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Suspense fallback={<div style={{ height: 90 }} />}>
              <Navbar />
            </Suspense>
            <div style={{ flexGrow: 0 }}>{children}</div>
            <Footer />
          </div>
          <PageScrollUI />
        </ThemeRegistry>
      </body>
    </html>
  );
}
