'use client';
// Live updates for the Home page: starts from the server-rendered data and
// refreshes when the admin saves (Socket.IO `/public` namespace).
import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { API_BASE, loadHomeData, mergeHome } from './homeService';

const RELOAD_EVENTS = [
  'solutions-updated', 'projects-updated', 'pbs-categories-updated', 'pbs-frameworks-updated',
  'story-created', 'story-updated', 'story-deleted', 'recognitions-updated', 'partnerships-updated',
  'ci-features-updated', 'product-icons-updated', 'testimonial-updated', 'testimonials-updated',
];

export function useHomeData(initial) {
  const [data, setData] = useState(initial);

  useEffect(() => {
    let alive = true;
    let timer;
    const refresh = () => loadHomeData({ cache: 'no-store' }).then((d) => alive && setData(d));
    refresh(); // the server copy can be up to 60 s old — fetch the latest once in the browser
    const socket = io(`${API_BASE}/public`, { transports: ['websocket', 'polling'] });
    socket.on('home-updated', (payload) => {
      if (alive && payload && payload.data) setData((s) => ({ ...s, home: mergeHome(payload.data) }));
    });
    RELOAD_EVENTS.forEach((ev) => socket.on(ev, () => { clearTimeout(timer); timer = setTimeout(refresh, 400); }));
    return () => { alive = false; clearTimeout(timer); socket.disconnect(); };
  }, []);

  return data;
}
