'use client';
// Interactive three.js scenes with 3D typography (site font, no CDN):
//  - ReasonCubeScene: one glassy cube, six faces = six reasons; it turns to
//    show the chosen reason's face.
//  - WordSphereScene: framework names floating as 3D words on a sphere; drag
//    to spin, hover a word to highlight it (and its row in the list).
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Billboard, Float, RoundedBox, Sparkles, Text } from '@react-three/drei';
import * as THREE from 'three';
import Scene from './Scene';
import poppins700 from '@fontsource/poppins/files/poppins-latin-700-normal.woff?url';
import inter500 from '@fontsource/inter/files/inter-latin-500-normal.woff?url';
import { H, useContent, live, turned } from '../../site/runtime';
import pageCopy from '../../content/scenes';

const FONT_HEAD = typeof poppins700 === 'string' ? poppins700 : poppins700?.src;
const FONT_TEXT = typeof inter500 === 'string' ? inter500 : inter500?.src;

/* ── Reason cube ──────────────────────────────────────────────────────── */
const FACES = [
  { pos: [0, 0, 1.01], rot: [0, 0, 0], show: [0, 0, 0] },                       // front
  { pos: [1.01, 0, 0], rot: [0, Math.PI / 2, 0], show: [0, -Math.PI / 2, 0] },  // right
  { pos: [0, 0, -1.01], rot: [0, Math.PI, 0], show: [0, Math.PI, 0] },          // back
  { pos: [-1.01, 0, 0], rot: [0, -Math.PI / 2, 0], show: [0, Math.PI / 2, 0] }, // left
  { pos: [0, 1.01, 0], rot: [-Math.PI / 2, 0, 0], show: [Math.PI / 2, 0, 0] },  // top
  { pos: [0, -1.01, 0], rot: [Math.PI / 2, 0, 0], show: [-Math.PI / 2, 0, 0] }, // bottom
];
const FACE_COLS = live(() => [H.accent, H.sea, H.teal, H.aqua, H.sky, H.mint]);

function Face({ i, item, on }) {
  const f = FACES[i];
  const c = FACE_COLS[i % FACE_COLS.length];
  return (
    <group position={f.pos} rotation={f.rot}>
      <mesh>
        <planeGeometry args={[1.72, 1.72]} />
        <meshStandardMaterial color="#FFFFFF" emissive={on ? '#FFFFFF' : turned('#EAF7F2')} emissiveIntensity={on ? 0.55 : 0.4} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.74, 0.002]}><planeGeometry args={[1.72, 0.06]} /><meshBasicMaterial color={c} /></mesh>
      <Text font={FONT_HEAD} position={[-0.7, 0.48, 0.01]} anchorX="left" anchorY="top" fontSize={0.36} color={c}>
        {String(i + 1).padStart(2, '0')}
      </Text>
      <Text font={FONT_HEAD} position={[-0.7, -0.02, 0.01]} anchorX="left" anchorY="top" fontSize={0.15} maxWidth={1.42} lineHeight={1.2} color={H.ink}>
        {item?.title || ''}
      </Text>
    </group>
  );
}

function Cube({ items, active }) {
  const ref = useRef();
  const mouse = useRef([0, 0]);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const e = useMemo(() => new THREE.Euler(), []);
  const tilt = useMemo(() => new THREE.Quaternion(), []);
  useEffect(() => {
    const on = (ev) => { mouse.current = [(ev.clientX / window.innerWidth) * 2 - 1, -((ev.clientY / window.innerHeight) * 2 - 1)]; };
    window.addEventListener('pointermove', on, { passive: true });
    return () => window.removeEventListener('pointermove', on);
  }, []);
  useFrame((s, d) => {
    if (!ref.current) return;
    const f = FACES[active % FACES.length];
    const t = s.clock.elapsedTime;
    e.set(f.show[0] + 0.22 + mouse.current[1] * 0.12 + Math.sin(t * 0.8) * 0.03, f.show[1] - 0.32 + mouse.current[0] * 0.18, 0);
    q.setFromEuler(e);
    ref.current.quaternion.slerp(q, Math.min(1, d * 3.2));
    ref.current.position.y = Math.sin(t * 1.1) * 0.06;
  });
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(2.04, 2.04, 2.04)), []);
  return (
    <group ref={ref}>
      <RoundedBox args={[2, 2, 2]} radius={0.12} smoothness={4}>
        <meshPhysicalMaterial color={turned('#DDF4EC')} roughness={0.2} metalness={0.05} clearcoat={1} transmission={0.25} thickness={1} />
      </RoundedBox>
      <lineSegments geometry={edges}><lineBasicMaterial color={H.accent} transparent opacity={0.55} /></lineSegments>
      {FACES.map((_, i) => <Face key={i} i={i} item={items[i]} on={i === active} />)}
    </group>
  );
}

export function ReasonCubeScene({ items = [], active = 0 }) {
  const tx = useContent(pageCopy, 'reasonCubeScene');
  return (
    <Scene camera={{ position: [0, 0.3, 5.6], fov: 42 }} label={tx.animationACubeWith}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 5, 6]} intensity={1.4} />
      <pointLight position={[-3, -2, 3]} intensity={6} color={H.accent} />
      <Cube items={items} active={Math.max(0, Math.min(active, 5))} />
      {/* glow plate under the cube */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.75, 0]}>
        <circleGeometry args={[1.6, 48]} />
        <meshBasicMaterial color={H.accent} transparent opacity={0.12} />
      </mesh>
      <Sparkles count={40} scale={[5, 4, 4]} size={2.2} speed={0.4} color={H.accent} opacity={0.55} />
    </Scene>
  );
}

/* ── Word sphere ──────────────────────────────────────────────────────── */
export const REL_COLORS = live(() => ({ Software: H.relSoftware, Advisory: H.teal, Methodology: H.relMethod, Readiness: H.relReady, '': turned('#7C9590') }));

function Word({ w, pos, lit, hot, onHover }) {
  const ref = useRef();
  useFrame((_, d) => {
    if (!ref.current) return;
    const target = hot ? 1.45 : lit ? 1 : 0.85;
    const s = ref.current.scale.x + (target - ref.current.scale.x) * Math.min(1, d * 8);
    ref.current.scale.setScalar(s);
  });
  const c = REL_COLORS[w.rel] || REL_COLORS[''];
  return (
    <Billboard position={pos}>
      <group ref={ref}>
        <Text
          font={FONT_TEXT}
          fontSize={0.15}
          maxWidth={1.25}
          textAlign="center"
          lineHeight={1.1}
          color={hot ? H.danger : c}
          fillOpacity={lit ? 1 : 0.18}
          anchorX="center"
          anchorY="middle"
          outlineWidth={hot ? 0.012 : 0}
          outlineColor="#ffffff"
          onPointerOver={(e) => { e.stopPropagation(); onHover(w.name); document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { onHover(''); document.body.style.cursor = ''; }}
        >
          {w.name}
        </Text>
      </group>
    </Billboard>
  );
}

function Sphere({ words, highlight, isLit, onHover }) {
  const ref = useRef();
  const drag = useRef({ on: false, x: 0, v: 0.12 });
  const R = 1.7;
  const pts = useMemo(() => words.map((_, i) => {
    const n = Math.max(words.length, 1);
    const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    return [R * Math.cos(theta) * Math.sin(phi), R * Math.cos(phi) * 0.8, R * Math.sin(theta) * Math.sin(phi)];
  }), [words]);
  useFrame((_, d) => {
    if (!ref.current) return;
    const dr = drag.current;
    if (!dr.on) dr.v += (0.12 - dr.v) * Math.min(1, d * 0.8); // ease back to idle spin
    // pause the spin while a word is highlighted so it can be read
    ref.current.rotation.y += (highlight ? 0 : dr.v) * d;
    ref.current.rotation.x = Math.sin(ref.current.rotation.y * 0.5) * 0.12;
  });
  return (
    <group
      onPointerDown={(e) => { drag.current.on = true; drag.current.x = e.clientX; document.body.style.cursor = 'grabbing'; }}
      onPointerUp={() => { drag.current.on = false; document.body.style.cursor = ''; }}
      onPointerLeave={() => { drag.current.on = false; }}
      onPointerMove={(e) => {
        const dr = drag.current;
        if (!dr.on) return;
        const dx = e.clientX - dr.x;
        dr.x = e.clientX;
        if (ref.current) ref.current.rotation.y += dx * 0.008;
        dr.v = dx * 0.25;
      }}
    >
      {/* invisible hit sphere so dragging works anywhere on the ball */}
      <mesh><sphereGeometry args={[R + 0.25, 24, 24]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>
      <group ref={ref}>
        <mesh><sphereGeometry args={[R * 0.55, 32, 32]} /><meshBasicMaterial color={H.accent} transparent opacity={0.06} /></mesh>
        <mesh><icosahedronGeometry args={[R * 0.98, 2]} /><meshBasicMaterial color={H.accent} wireframe transparent opacity={0.07} /></mesh>
        {words.map((w, i) => (
          <Word key={w.name + i} w={w} pos={pts[i]} lit={isLit(w)} hot={highlight === w.name} onHover={onHover} />
        ))}
      </group>
    </group>
  );
}

// scale the sphere down on narrow canvases so long names never spill off
function Fit({ size, children }) {
  const vw = useThree((st) => st.viewport.width);
  const vh = useThree((st) => st.viewport.height);
  const k = Math.min(1, vw / size, vh / size);
  return <group scale={k}>{children}</group>;
}

export function WordSphereScene({ words = [], highlight = '', rel = '', group = '', onHover = () => {} }) {
  const tx = useContent(pageCopy, 'wordSphereScene');
  const isLit = (w) => (!rel || w.rel === rel) && (!group || w.group === group);
  return (
    <Scene interactive camera={{ position: [0, 0, 6], fov: 45 }} label={tx.interactiveFrameworkNamesFloating}>
      <ambientLight intensity={1} />
      <Fit size={4.3}><Sphere words={words} highlight={highlight} isLit={isLit} onHover={onHover} /></Fit>
      <Sparkles count={30} scale={[6, 5, 4]} size={2} speed={0.3} color={H.accent} opacity={0.4} />
    </Scene>
  );
}


/* ── Product sculptures (Ecosystem cards) ─────────────────────────────── */
// Small 3D motion graphics that show what each product does, not generic
// shapes: Zero Carbon = Scope 1-3 bars stepping down to net zero; ESGLink =
// one data foundation feeding several disclosure pathways; Carbon Project OS
// = a contour-mapped project site being scanned, monitored and verified.
function usePointer() {
  const m = useRef([0, 0]);
  useEffect(() => {
    const on = (ev) => { m.current = [(ev.clientX / window.innerWidth) * 2 - 1, -((ev.clientY / window.innerHeight) * 2 - 1)]; };
    window.addEventListener('pointermove', on, { passive: true });
    return () => window.removeEventListener('pointermove', on);
  }, []);
  return m;
}

function TiltRig({ base = [0.35, -0.5], sway = 0.12, children }) {
  const ref = useRef();
  const m = usePointer();
  useFrame((s, d) => {
    if (!ref.current) return;
    const t = s.clock.elapsedTime;
    const k = Math.min(1, d * 3);
    ref.current.rotation.x += (base[0] - m.current[1] * 0.12 - ref.current.rotation.x) * k;
    ref.current.rotation.y += (base[1] + m.current[0] * 0.25 + Math.sin(t * 0.4) * sway - ref.current.rotation.y) * k;
  });
  return <group ref={ref}>{children}</group>;
}

const mix = (a, b, f) => `#${new THREE.Color(a).lerp(new THREE.Color(b), f).getHexString()}`;

/** A thin 3D tube through points (more reliable than screen-space lines in small canvases). */
function Tube({ points, color, radius = 0.014, closed = false, opacity = 1 }) {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p))), closed, 'catmullrom', 0.1);
    return new THREE.TubeGeometry(curve, Math.max(points.length * 3, 24), radius, 6, closed);
  }, [points, radius, closed]);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo}><meshBasicMaterial color={color} transparent={opacity < 1} opacity={opacity} depthWrite={opacity >= 1} /></mesh>;
}

function Pulse({ position, color, size = 0.12 }) {
  const ref = useRef();
  useFrame((s) => {
    if (!ref.current) return;
    const p = (s.clock.elapsedTime * 0.7) % 1;
    ref.current.scale.setScalar(1 + p * 2.6);
    ref.current.material.opacity = 0.55 * (1 - p);
  });
  return (
    <Billboard position={position}>
      <mesh ref={ref}><ringGeometry args={[size * 0.75, size, 32]} /><meshBasicMaterial color={color} transparent depthWrite={false} /></mesh>
    </Billboard>
  );
}

/* Zero Carbon — emission bars (Scope 1·2·3) stepping down to net zero */
function ReductionBars({ color }) {
  const tx = useContent(pageCopy, 'reductionBars');
  const N = 7;
  const W = 0.3;
  const GAP = 0.42;
  const bars = useRef([]);
  const shades = [color, mix(color, '#ffffff', 0.4), mix(color, '#ffffff', 0.72)];
  const split = [0.3, 0.33, 0.37];
  const hs = useMemo(() => Array.from({ length: N }, (_, i) => 0.14 + 1.5 * Math.pow(1 - i / N, 1.15)), []);
  const x0 = -((N - 1) * GAP) / 2;
  const top = useMemo(() => [...hs.map((h, i) => [x0 + i * GAP, h + 0.08, 0]), [x0 + N * GAP, 0.06, 0]], [hs, x0]);
  const zero = top[top.length - 1];
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    bars.current.forEach((g, i) => {
      if (!g) return;
      const grow = THREE.MathUtils.smoothstep(t * 1.1 - i * 0.18, 0, 1);
      g.scale.y = Math.max(0.001, grow * (0.94 + 0.06 * Math.sin(t * 1.6 - i * 0.7)));
    });
  });
  return (
    <group position={[0.25, -0.68, 0]}>
      <RoundedBox args={[N * GAP + 0.55, 0.06, 0.8]} radius={0.03} position={[GAP / 2, -0.03, 0]}>
        <meshStandardMaterial color="#ffffff" roughness={0.5} transparent opacity={0.85} />
      </RoundedBox>
      {hs.map((h, i) => {
        let y = 0;
        return (
          <group key={i} ref={(el) => { bars.current[i] = el; }} position={[x0 + i * GAP, 0, 0]}>
            {split.map((f, k) => {
              const seg = h * f;
              const mesh = (
                <mesh key={k} position={[0, y + seg / 2, 0]}>
                  <boxGeometry args={[W, Math.max(seg - 0.012, 0.005), W]} />
                  <meshStandardMaterial color={shades[k]} roughness={0.35} metalness={0.05} />
                </mesh>
              );
              y += seg;
              return mesh;
            })}
          </group>
        );
      })}
      {/* reduction pathway to net zero */}
      <Tube points={top} color={color} radius={0.012} opacity={0.85} />
      <mesh position={zero}><sphereGeometry args={[0.07, 20, 20]} /><meshBasicMaterial color={color} /></mesh>
      <Pulse position={zero} color={color} />
      <Billboard position={[zero[0], zero[1] + 0.3, 0]}>
        <Text font={FONT_HEAD} fontSize={0.14} color={H.ink} anchorX="center">{tx.netZero}</Text>
      </Billboard>
      <Billboard position={[x0 - 0.05, hs[0] + 0.32, 0]}>
        <Text font={FONT_TEXT} fontSize={0.11} color={turned('#3D5A53')} anchorX="left">{tx.scope123}</Text>
      </Billboard>
    </group>
  );
}

/* ESGLink — one data foundation, several disclosure pathways */
function Pathways({ color, tags }) {
  const tx = useContent(pageCopy, 'pathways');
  const labels = (tags && tags.length ? tags : ['BRSR', 'GRI', 'ISSB']).slice(0, 3);
  const key = labels.join('|');
  const ys = useMemo(() => (labels.length === 1 ? [0] : labels.length === 2 ? [0.42, -0.42] : [0.7, 0, -0.7]), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const plates = useRef([]);
  const dots = useRef([]);
  const curves = useMemo(() => ys.map((y) => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.55, 0, 0), new THREE.Vector3(0.05, y * 0.35, 0.15), new THREE.Vector3(0.6, y, 0), new THREE.Vector3(1.0, y, 0),
  ])), [ys]);
  const linePts = useMemo(() => curves.map((c) => c.getPoints(40)), [curves]);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    plates.current.forEach((p, i) => { if (p) p.position.y = (i - 1) * 0.24 + Math.sin(t * 1.3 + i) * 0.025; });
    dots.current.forEach((d, j) => {
      if (!d) return;
      const c = curves[j % curves.length];
      const u = (t * 0.32 + Math.floor(j / curves.length) * 0.5 + (j % curves.length) * 0.17) % 1;
      d.position.copy(c.getPoint(u));
      d.scale.setScalar(0.6 + Math.sin(u * Math.PI) * 0.6);
    });
  });
  return (
    <group position={[-0.15, 0, 0]}>
      {/* the foundation: three stacked data layers */}
      <group position={[-1.15, 0, 0]} rotation={[0.45, 0.35, 0]}>
        {[0, 1, 2].map((i) => (
          <group key={i} ref={(el) => { plates.current[i] = el; }}>
            <RoundedBox args={[1.05, 0.09, 0.8]} radius={0.04}>
              <meshPhysicalMaterial color={i === 2 ? color : mix(color, '#ffffff', 0.55 + i * 0.12)} roughness={0.25} clearcoat={1} transparent opacity={0.92} />
            </RoundedBox>
          </group>
        ))}
        <Billboard position={[0, -0.55, 0.45]}>
          <Text font={FONT_TEXT} fontSize={0.11} color={turned('#3D5A53')} anchorX="center">{tx.oneEsgDataset}</Text>
        </Billboard>
      </group>
      {linePts.map((pts, i) => <Tube key={i} points={pts} color={color} radius={0.016} opacity={0.6} />)}
      {Array.from({ length: curves.length * 2 }, (_, j) => (
        <mesh key={j} ref={(el) => { dots.current[j] = el; }}><sphereGeometry args={[0.06, 14, 14]} /><meshBasicMaterial color={color} /></mesh>
      ))}
      {/* disclosure pathway tags */}
      {labels.map((l, i) => (
        <Float key={l} speed={1.6} rotationIntensity={0.15} floatIntensity={0.25}>
          <group position={[1.45, ys[i], 0]}>
            <RoundedBox args={[1.0, 0.38, 0.08]} radius={0.07}>
              <meshStandardMaterial color="#ffffff" roughness={0.4} />
            </RoundedBox>
            <mesh position={[-0.38, 0, 0.045]}><circleGeometry args={[0.05, 20]} /><meshBasicMaterial color={color} /></mesh>
            <Text font={FONT_HEAD} position={[0.06, 0, 0.045]} fontSize={0.155} maxWidth={0.8} color={H.ink} anchorX="center" anchorY="middle">{l}</Text>
          </group>
        </Float>
      ))}
    </group>
  );
}

/* Carbon Project OS — contour-mapped site: scanned, monitored, verified */
function ProjectSite({ color }) {
  const tx = useContent(pageCopy, 'projectSite');
  const RINGS = 6;
  const scan = useRef();
  const pin = useRef();
  const sensors = useRef([]);
  const rings = useMemo(() => Array.from({ length: RINGS }, (_, k) => {
    const r = 1.35 * (1 - k / (RINGS + 0.6));
    const pts = [];
    for (let a = 0; a <= 64; a += 1) {
      const th = (a / 64) * Math.PI * 2;
      const rr = r * (1 + 0.13 * Math.sin(3 * th + k * 0.6) + 0.06 * Math.sin(5 * th - k));
      pts.push([Math.cos(th) * rr + k * 0.04, k * 0.13, Math.sin(th) * rr * 0.8]);
    }
    return pts;
  }), []);
  const sensorPos = useMemo(() => [[0.9, 0.02, 0.45], [-1.0, 0.02, -0.2], [-0.35, 0.15, 0.75], [0.55, 0.28, -0.55], [-0.6, 0.27, -0.45]], []);
  const peak = [RINGS * 0.04 - 0.04, RINGS * 0.13, 0];
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (scan.current) {
      const p = (t * 0.35) % 1;
      scan.current.scale.set(0.1 + p * 1.6, 0.1 + p * 1.6, 1);
      scan.current.material.opacity = 0.5 * Math.sin(p * Math.PI);
    }
    if (pin.current) pin.current.position.y = peak[1] + 0.32 + Math.sin(t * 2) * 0.05;
    sensors.current.forEach((m, i) => { if (m) m.material.opacity = 0.35 + 0.65 * Math.max(0, Math.sin(t * 2.2 - i * 1.3)); });
  });
  return (
    <group position={[0.3, -0.25, 0]} scale={1.05}>
      {rings.map((pts, k) => (
        <Tube key={k} points={pts.slice(0, -1)} closed color={k === RINGS - 1 ? color : mix(color, turned('#9FB8B2'), 0.5 - k * 0.08)} radius={k === 0 ? 0.014 : 0.011} opacity={Math.min(1, 0.55 + k * 0.09)} />
      ))}
      {/* expanding survey scan on the ground */}
      <mesh ref={scan} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[0.9, 1, 64]} />
        <meshBasicMaterial color={color} transparent depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      {/* monitoring sensors */}
      {sensorPos.map((p, i) => (
        <mesh key={i} position={p} ref={(el) => { sensors.current[i] = el; }}>
          <sphereGeometry args={[0.045, 14, 14]} /><meshBasicMaterial color={color} transparent />
        </mesh>
      ))}
      {/* verified pin on the site */}
      <group ref={pin} position={[peak[0], peak[1] + 0.32, 0]}>
        <mesh position={[0, -0.14, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.07, 0.2, 20]} /><meshStandardMaterial color={color} /></mesh>
        <mesh><sphereGeometry args={[0.1, 24, 24]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} /></mesh>
        <Billboard position={[0.2, 0.18, 0]}>
          <mesh position={[0.55, 0, -0.01]}><planeGeometry args={[1.3, 0.3]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.92} /></mesh>
          <Text font={FONT_HEAD} position={[0.55, 0, 0]} fontSize={0.13} color={H.ink} anchorX="center" anchorY="middle">{tx.verificationReady}</Text>
        </Billboard>
      </group>
      <Pulse position={[peak[0], peak[1] + 0.01, 0]} color={color} size={0.14} />
    </group>
  );
}

export function ProductSculptureScene({ variant = 'carbon', color = H.accent, tags = [] }) {
  const tx = useContent(pageCopy, 'productSculptureScene');
  const label = {
    carbon: tx.animationScope12,
    esg: tx.animationOneEsgDataset,
    project: tx.animationAContourMapped,
  }[variant];
  return (
    <Scene camera={{ position: [0, 0.3, 5.2], fov: 34 }} label={label}>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 5, 4]} intensity={1.3} />
      <pointLight position={[-3, 1, 3]} intensity={4} color={color} />
      <Fit size={3.15}>
        {variant === 'carbon' && <TiltRig base={[0.28, -0.42]}><ReductionBars color={color} /></TiltRig>}
        {variant === 'esg' && <TiltRig base={[0.06, -0.22]} sway={0.06}><Pathways color={color} tags={tags} /></TiltRig>}
        {variant === 'project' && <TiltRig base={[0.62, -0.3]} sway={0.2}><ProjectSite color={color} /></TiltRig>}
      </Fit>
    </Scene>
  );
}
