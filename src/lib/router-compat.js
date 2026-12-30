'use client';
// react-router-dom compatibility layer on top of the Next.js App Router.
// Legacy page components import { Link, useNavigate, useParams, useLocation }
// from 'react-router-dom'; next.config.mjs aliases that import to this file so
// they keep working unchanged while pages are redesigned one by one.
import React, { forwardRef, useEffect, useState } from 'react';
import NextLink from 'next/link';
import { useParams as useNextParams, usePathname, useRouter, useSearchParams } from 'next/navigation';

export const Link = forwardRef(function Link({ to, href, replace, state, ...rest }, ref) {
  return <NextLink ref={ref} href={to ?? href ?? '/'} replace={replace} {...rest} />;
});
export const NavLink = Link;

export function useNavigate() {
  const router = useRouter();
  return (to, opts = {}) => {
    if (typeof to === 'number') { if (to < 0) router.back(); else router.forward(); return; }
    if (opts.replace) router.replace(to); else router.push(to);
  };
}

export function useParams() {
  return useNextParams() || {};
}

export function useLocation() {
  const pathname = (usePathname() || '/').replace(/(.)\/+$/, '$1'); // same page with or without a final slash
  const search = useSearchParams();
  const [hash, setHash] = useState('');
  useEffect(() => {
    const read = () => setHash(window.location.hash || '');
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [pathname]);
  const qs = search ? search.toString() : '';
  return { pathname, search: qs ? `?${qs}` : '', hash, state: null, key: pathname };
}

// Routing is handled by the app/ directory; these exist only so stray imports don't crash.
export const BrowserRouter = ({ children }) => <>{children}</>;
export const Routes = ({ children }) => <>{children}</>;
export const Route = () => null;
