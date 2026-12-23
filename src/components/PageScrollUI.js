'use client';
// Site-wide scroll helpers: the top scroll-progress bar and the right-edge
// section navigator (sections are discovered per page, re-scanned on route
// change). Mounted once in the root layout.
import { usePathname } from 'next/navigation';
import { ScrollProgress, SectionNav } from './Company/sections/interactive';

export default function PageScrollUI() {
  const pathname = usePathname();
  return (
    <>
      <ScrollProgress />
      <SectionNav key={pathname} pathKey={pathname} />
    </>
  );
}
