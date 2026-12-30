'use client';
// Hero globe — transparent "skeleton" earth (graticule grid + green country
// outlines, no texture) with a marker for every project location. Hover a
// marker (tap on touch screens) to see the place and the projects there.
// Locations come from Projects in the admin (Map → longitude/latitude); until
// any project has coordinates, the brief's engagement regions are shown.
import { useEffect, useMemo, useRef, useState } from 'react';
import Globe from 'react-globe.gl';
import * as THREE from 'three';
import { H, getContent, alpha, useSiteVersion } from '../../site/runtime';
import pageCopy from '../../content/scenes';

const FALLBACK = [
  { lat: 10.8505, lng: 76.2711, name: 'India', projects: [] },
  { lat: 52.4862, lng: -1.8904, name: 'United Kingdom', projects: [] },
  { lat: -1.2921, lng: 36.8219, name: 'East Africa', projects: [] },
  { lat: 19.8563, lng: 102.4955, name: 'Laos', projects: [] },
  { lat: 23.6345, lng: -102.5528, name: 'Mexico', projects: [] },
];

const CSS = `
.gx-marker{position:relative;width:0;height:0;pointer-events:auto;cursor:pointer}
.gx-dot{position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:var(--gx-danger);border:2px solid #fff;box-shadow:0 0 0 4px rgb(var(--gx-danger-rgb) / .25),0 4px 12px rgba(0,0,0,.25)}
.gx-dot::after{content:"";position:absolute;inset:-8px;border-radius:50%;border:2px solid rgb(var(--gx-danger-rgb) / .55);animation:gxPulse 2s ease-out infinite}
@keyframes gxPulse{from{transform:scale(.4);opacity:1}to{transform:scale(1.6);opacity:0}}
.gx-tip{position:absolute;left:14px;bottom:10px;min-width:170px;max-width:240px;padding:10px 12px;border-radius:14px;background:rgb(var(--gx-card-rgb) / .96);border:1px solid rgb(var(--gx-accent-rgb) / .35);box-shadow:0 18px 40px -18px rgb(var(--gx-shade-rgb) / .55);font-family:var(--gx-font-text);color:var(--gx-ink);opacity:0;transform:translateY(6px);transition:opacity .2s,transform .2s;pointer-events:none;z-index:5}
.gx-marker:hover .gx-tip,.gx-marker:focus-within .gx-tip,.gx-marker.open .gx-tip{opacity:1;transform:none}
.gx-marker:hover,.gx-marker.open{z-index:10}
.gx-marker.left .gx-tip{left:auto;right:14px}
.gx-tip b{display:block;font-family:var(--gx-font-head);font-size:13.5px;margin-bottom:2px}
.gx-tip small{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--gx-accentDark);font-weight:700;margin-bottom:4px}
.gx-tip ul{margin:4px 0 0;padding-left:16px;font-size:12.5px;line-height:1.45;color:var(--gx-body)}
.gx-btn{all:unset;position:absolute;left:-14px;top:-14px;width:28px;height:28px;border-radius:50%}
.gx-btn:focus-visible{outline:3px solid var(--gx-accent)}
@media (max-width: 600px){.gx-tip{min-width:150px;max-width:175px}}
@media (prefers-reduced-motion: reduce){.gx-dot::after{animation:none}}
`;

// Group projects that share a place into one marker.
function toMarkers(projects = []) {
  const tx = getContent(pageCopy, 'toMarkers');
  const map = new Map();
  projects.forEach((p) => {
    const c = Array.isArray(p.coordinates) ? p.coordinates : null; // stored as [lng, lat]
    if (!c || c.length !== 2 || !Number.isFinite(+c[0]) || !Number.isFinite(+c[1])) return;
    const lng = +c[0];
    const lat = +c[1];
    const key = `${lat.toFixed(1)},${lng.toFixed(1)}`;
    const name = p.location || p.region || tx.projectLocation;
    if (!map.has(key)) map.set(key, { lat, lng, name, projects: [] });
    map.get(key).projects.push(p.title);
  });
  return [...map.values()];
}

const esc = (s = '') => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

function markerElement(d) {
  const tx = getContent(pageCopy, 'markerElement');
  const el = document.createElement('div');
  el.className = 'gx-marker';
  const count = d.projects.length;
  el.innerHTML = `
    <span class="gx-dot"></span>
    <button class="gx-btn" type="button" aria-label="${esc(d.name)}${count ? `: ${count} project${count > 1 ? 's' : ''}` : ''}"></button>
    <span class="gx-tip" role="tooltip">
      <small>${count ? `${count} project${count > 1 ? 's' : ''}` : esc(tx.engagementRegion)}</small>
      <b>${esc(d.name)}</b>
      ${count ? `<ul>${d.projects.slice(0, 4).map((t) => `<li>${esc(t)}</li>`).join('')}${count > 4 ? `<li>+${count - 4} more</li>` : ''}</ul>` : ''}
    </span>`;
  // tap support for touch screens
  el.querySelector('.gx-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const open = el.classList.contains('open');
    document.querySelectorAll('.gx-marker.open').forEach((m) => m.classList.remove('open'));
    if (!open) el.classList.add('open');
  });
  return el;
}

export default function HeroGlobe({ projects = [], opacity = 1 }) {
  const wrap = useRef(null);
  const globe = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    if (!document.getElementById('gx-globe-css')) {
      const s = document.createElement('style');
      s.id = 'gx-globe-css';
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    const close = () => document.querySelectorAll('.gx-marker.open').forEach((m) => m.classList.remove('open'));
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([e]) => setSize({ w: Math.round(e.contentRect.width), h: Math.round(e.contentRect.height) }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let alive = true;
    fetch('/data/world.geojson')
      .then((r) => r.json())
      .then((d) => alive && setCountries(d.features || []))
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const markers = useMemo(() => {
    const m = toMarkers(projects);
    return m.length ? m : FALLBACK;
  }, [projects]);

  useEffect(() => {
    const g = globe.current;
    if (!g || !size.w) return;
    const c = g.controls();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    c.autoRotate = !reduced;
    c.autoRotateSpeed = 0.4;
    c.enableZoom = false;
    c.enablePan = false;
    g.pointOfView({ lat: 18, lng: 60, altitude: size.w < 500 ? 1.9 : 2.1 }, 0);
  }, [size.w]);

  // pause rotation while the visitor is reading a marker
  // open the card towards the side with more room
  const place = (m) => { const box = wrap.current && wrap.current.getBoundingClientRect(); const r = m.getBoundingClientRect(); if (box) m.classList.toggle('left', r.left > Math.min(box.right, window.innerWidth) - (window.innerWidth < 600 ? 200 : 270)); };
  const pause = (on) => { const g = globe.current; if (g) g.controls().autoRotate = !on && !window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  useSiteVersion(); // redraw when the theme changes
  const accent = H.accent;
  const hub = markers[0];
  const arcs = useMemo(() => markers.slice(1).map((l) => ({
    startLat: hub.lat, startLng: hub.lng, endLat: l.lat, endLng: l.lng,
    color: [alpha(accent, 0.9), alpha(H.teal, 0.3)],
  })), [markers, hub, accent]);
  const rings = useMemo(() => markers.map((l) => ({ lat: l.lat, lng: l.lng })), [markers]);

  // transparent skeleton sphere
  const material = useMemo(() => new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.05, depthWrite: false }), [accent]);

  return (
    <div ref={wrap} style={{ position: 'absolute', inset: 0, opacity }}
      onMouseOver={(e) => { const m = e.target.closest && e.target.closest('.gx-marker'); if (m) { place(m); pause(true); } }}
      onMouseOut={(e) => { if (e.target.closest && e.target.closest('.gx-marker')) pause(false); }}
      onClickCapture={(e) => { const m = e.target.closest && e.target.closest('.gx-marker'); if (m) { place(m); pause(true); } }}
    >
      {size.w > 0 && (
        <Globe
          ref={globe}
          width={size.w}
          height={size.h}
          backgroundColor="rgba(0,0,0,0)"
          globeMaterial={material}
          showGraticules
          showAtmosphere
          atmosphereColor={H.mintText}
          atmosphereAltitude={0.14}
          polygonsData={countries}
          polygonCapColor={() => alpha(accent, 0.06)}
          polygonSideColor={() => alpha(accent, 0.02)}
          polygonStrokeColor={() => alpha(H.accentDark, 0.85)}
          polygonAltitude={0.006}
          arcsData={arcs}
          arcColor="color"
          arcDashLength={0.5}
          arcDashGap={1.2}
          arcDashAnimateTime={2600}
          arcStroke={0.5}
          arcAltitudeAutoScale={0.45}
          ringsData={rings}
          ringColor={() => (t) => alpha(H.danger, 0.8 * (1 - t))}
          ringMaxRadius={4}
          ringPropagationSpeed={1.4}
          ringRepeatPeriod={1800}
          htmlElementsData={markers}
          htmlLat="lat"
          htmlLng="lng"
          htmlAltitude={0.01}
          htmlElement={markerElement}
          enablePointerInteraction={false}
        />
      )}
    </div>
  );
}
