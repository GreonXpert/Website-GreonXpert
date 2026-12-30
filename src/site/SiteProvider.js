'use client';
// src/site/SiteProvider.js — gives the whole site the admin's text, theme and
// section styles, and reloads them when the admin saves something.
import React, { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { API_BASE } from './merge';
import { siteCss } from './css';
import { shadesOf, varStyle } from './tokens';
import { announce, real, sectionStyle, setSite, useSiteVersion } from './runtime';

function LiveRefresh() {
  const router = useRouter();
  useEffect(() => {
    let socket; let timer; let gone = false;
    import('socket.io-client').then(({ io }) => {
      if (gone) return;
      socket = io(`${API_BASE}/public`, { transports: ['websocket', 'polling'] });
      socket.on('site-changed', () => { clearTimeout(timer); timer = setTimeout(() => router.refresh(), 600); });
    }).catch(() => { /* the 60 s refresh still applies */ });
    return () => { gone = true; clearTimeout(timer); socket?.close(); };
  }, [router]);
  return null;
}

export default function SiteProvider({ site, children }) {
  setSite(site);
  const theme = JSON.stringify(site.theme || {});
  const firstTheme = useRef(theme);
  useEffect(() => { announce(); }, [site.version]);
  // 3D scenes read their colours once; load the page again for a new theme,
  // unless the visitor is filling in a form.
  useEffect(() => {
    if (theme !== firstTheme.current && document.querySelector('canvas') && !document.querySelector('form, [role="dialog"]')) window.location.reload();
  }, [theme]);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss(site) }} />
      <LiveRefresh />
      {children}
    </>
  );
}

/** A page section the admin can restyle or hide: <Sec id="company.hero">. */
export function Sec({ id, children }) {
  useSiteVersion();
  if (sectionStyle(id).hidden) return null;
  return <div data-sec={id} style={{ display: 'contents' }}>{children}</div>;
}

/** Everything inside uses `accent` (and its matching shades) as brand colour. */
export function Tint({ accent, ink, gradient, children }) {
  const style = varStyle({ ...shadesOf(real(accent)), ...(ink ? { ink } : {}) });
  if (gradient) style['--gx-gradient'] = `linear-gradient(135deg, ${gradient[0]} 0%, ${gradient[1]} 100%)`;
  if (!Object.keys(style).length) return children;
  return <div data-tint style={{ display: 'contents', ...style }}>{children}</div>;
}
