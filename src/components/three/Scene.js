'use client';
// Shared <Canvas> wrapper for every 3D scene on the site:
//  - renders only while on screen (frameloop paused when scrolled away)
//  - caps pixel ratio so phones stay smooth
//  - honours prefers-reduced-motion (renders a still frame)
import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

export function useInView(ref, rootMargin = '200px') {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

export default function Scene({ children, camera = { position: [0, 0, 6], fov: 45 }, style, className, label, interactive = false }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { if (inView) setMounted(true); }, [inView]); // lazy-create the WebGL context

  return (
    <div ref={ref} className={className} style={{ position: 'absolute', inset: 0, ...style }} aria-hidden={label ? undefined : true} role={label ? 'img' : undefined} aria-label={label}>
      {mounted && (
        <Canvas
          dpr={[1, 1.75]}
          camera={camera}
          frameloop={inView && !reduced ? 'always' : 'demand'}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          // interactive scenes take pointer input; touch keeps vertical page scrolling
          style={interactive ? { touchAction: 'pan-y', cursor: 'grab' } : { pointerEvents: 'none' }}
        >
          {children}
        </Canvas>
      )}
    </div>
  );
}
