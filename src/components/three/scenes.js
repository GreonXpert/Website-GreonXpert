'use client';
// three.js scenes used across the Home page. Each is a plain r3f scene graph
// rendered inside <Scene> (which handles visibility, DPR and reduced motion).
import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Html, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import Scene from './Scene';
import { H, useContent, live, turned } from '../../site/runtime';
import pageCopy from '../../content/scenes';

const APP_COLORS = live(() => [H.accent, H.aqua, H.sky]);

/* ── Floating glass shapes (hero accents, section backgrounds) ───────────── */
function GlassShape({ geometry, position, scale = 1, color = H.accent, speed = 1.2 }) {
  return (
    <Float speed={speed} rotationIntensity={1.2} floatIntensity={1.4}>
      <mesh position={position} scale={scale}>
        {geometry}
        <meshPhysicalMaterial color={color} roughness={0.15} metalness={0.1} transmission={0.6} thickness={0.8} transparent opacity={0.42} clearcoat={1} />
      </mesh>
    </Float>
  );
}

export function FloatingShapes({ dark = false, density = 1 }) {
  const c = dark ? H.mint : H.accent;
  const shapes = [
    [<icosahedronGeometry key="g" args={[0.7, 0]} />, [-6, 3.4, -1.5], 0.7, c],
    [<torusGeometry key="g" args={[0.55, 0.2, 24, 64]} />, [5, -2.3, -0.5], 0.9, H.teal],
    [<octahedronGeometry key="g" args={[0.6, 0]} />, [1.4, 3, -2.5], 0.7, c],
    [<dodecahedronGeometry key="g" args={[0.5, 0]} />, [-5.8, -3.4, -1.5], 0.7, H.teal],
    [<torusKnotGeometry key="g" args={[0.35, 0.12, 96, 12]} />, [5.4, 2.6, -3], 0.8, c],
  ].slice(0, Math.max(2, Math.round(5 * density)));
  return (
    <Scene camera={{ position: [0, 0, 7], fov: 50 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} />
      <pointLight position={[-4, -2, 3]} intensity={6} color={H.accent} />
      {shapes.map(([geo, pos, s, col], i) => <GlassShape key={i} geometry={geo} position={pos} scale={s} color={col} speed={1 + i * 0.25} />)}
      <Sparkles count={40} scale={[10, 6, 4]} size={2.2} speed={0.4} color={c} opacity={0.6} />
    </Scene>
  );
}

/* ── Problem: scattered data points that converge into one governed sphere ── */
function ConvergingPoints({ count = 1400 }) {
  const ref = useRef();
  const start = useRef(null);
  const { scattered, ordered, colors } = useMemo(() => {
    const s = new Float32Array(count * 3);
    const o = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const clusters = [[-3, 1.5, 0], [-1, -1.8, 0.5], [2.8, 1.8, -0.5], [3, -1.4, 0], [0, 2.4, -1]];
    const palette = [H.amber, H.blue, H.violet, H.pink, H.slate].map((h) => new THREE.Color(h));
    const green = new THREE.Color(H.accent);
    for (let i = 0; i < count; i += 1) {
      const k = i % clusters.length;
      const [cx, cy, cz] = clusters[k];
      s[i * 3] = cx + (Math.random() - 0.5) * 1.6;
      s[i * 3 + 1] = cy + (Math.random() - 0.5) * 1.2;
      s[i * 3 + 2] = cz + (Math.random() - 0.5) * 1.2;
      // fibonacci sphere = ordered, governed
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.9;
      o[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      o[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      o[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[k].clone().lerp(green, 0); // start colour
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    return { scattered: s, ordered: o, colors: col };
  }, [count]);
  const positions = useMemo(() => scattered.slice(), [scattered]);
  const base = useMemo(() => colors.slice(), [colors]);
  const green = useMemo(() => new THREE.Color(H.accent), []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    if (start.current === null) start.current = state.clock.elapsedTime;
    // loop: scattered (2s) → converge (3s) → hold (3s) → scatter (2s)
    const t = (state.clock.elapsedTime - start.current) % 10;
    let p = 0;
    if (t < 2) p = 0; else if (t < 5) p = (t - 2) / 3; else if (t < 8) p = 1; else p = 1 - (t - 8) / 2;
    const e = p * p * (3 - 2 * p);
    const pos = ref.current.geometry.attributes.position;
    const col = ref.current.geometry.attributes.color;
    for (let i = 0; i < count * 3; i += 1) pos.array[i] = scattered[i] + (ordered[i] - scattered[i]) * e;
    for (let i = 0; i < count; i += 1) {
      col.array[i * 3] = base[i * 3] + (green.r - base[i * 3]) * e;
      col.array[i * 3 + 1] = base[i * 3 + 1] + (green.g - base[i * 3 + 1]) * e;
      col.array[i * 3 + 2] = base[i * 3 + 2] + (green.b - base[i * 3 + 2]) * e;
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
    ref.current.rotation.y += delta * 0.15 * e;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={base.slice()} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.08} vertexColors transparent opacity={0.95} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export function ConvergeScene() {
  const tx = useContent(pageCopy, 'convergeScene');
  return (
    <Scene camera={{ position: [0, 0, 7.5], fov: 45 }} label={tx.animationScatteredDataPoints}>
      <ConvergingPoints />
    </Scene>
  );
}

/* ── Ecosystem: governed core with three orbiting applications ───────────── */
function Orbiter({ radius, speed, color, offset, tilt }) {
  const ref = useRef();
  useFrame((s) => {
    const t = s.clock.elapsedTime * speed + offset;
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius * Math.sin(tilt), Math.sin(t) * radius * Math.cos(tilt));
  });
  return (
    <group>
      <mesh rotation={[Math.PI / 2 - tilt, 0, 0]}>
        <torusGeometry args={[radius, 0.008, 8, 128]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} />
      </mesh>
      <mesh ref={ref}>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} roughness={0.25} metalness={0.2} />
      </mesh>
    </group>
  );
}

function Core() {
  const ref = useRef();
  useFrame((_, d) => { ref.current.rotation.y += d * 0.4; ref.current.rotation.x += d * 0.15; });
  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.8, 1]} />
        <meshStandardMaterial color={H.accent} emissive={H.teal} emissiveIntensity={0.35} roughness={0.2} metalness={0.4} flatShading />
      </mesh>
      <mesh scale={1.25}>
        <icosahedronGeometry args={[0.8, 1]} />
        <meshBasicMaterial color={H.accent} wireframe transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

export function EcosystemScene() {
  const tx = useContent(pageCopy, 'ecosystemScene');
  return (
    <Scene camera={{ position: [0, 0.6, 6], fov: 45 }} label={tx.animationTheGreonData}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 4]} intensity={1.5} />
      <pointLight position={[0, 0, 0]} intensity={8} color={H.accent} />
      <Core />
      {APP_COLORS.map((c, i) => <Orbiter key={c} radius={1.7 + i * 0.55} speed={0.5 - i * 0.1} color={c} offset={i * 2.1} tilt={0.35 + i * 0.25} />)}
      <Sparkles count={50} scale={[7, 4, 4]} size={2} speed={0.3} color={H.accent} opacity={0.5} />
    </Scene>
  );
}

/* ── GreOn Connect: data packets flowing through the five steps ──────────── */
function FlowPipe({ steps = 5 }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(
    Array.from({ length: steps }, (_, i) => new THREE.Vector3(-4 + (8 / (steps - 1)) * i, Math.sin(i * 1.3) * 0.6, Math.cos(i * 0.9) * 0.4)),
  ), [steps]);
  const pts = useMemo(() => curve.getPoints(160), [curve]);
  const packets = useRef([]);
  useFrame((s) => {
    packets.current.forEach((m, i) => {
      if (!m) return;
      const t = (s.clock.elapsedTime * 0.12 + i / packets.current.length) % 1;
      m.position.copy(curve.getPointAt(t));
      const k = 0.6 + 0.4 * Math.sin(t * Math.PI);
      m.scale.setScalar(k);
    });
  });
  const nodes = useMemo(() => Array.from({ length: steps }, (_, i) => curve.getPointAt(i / (steps - 1))), [curve, steps]);
  return (
    <group>
      <Line points={pts} color={H.accent} lineWidth={2} transparent opacity={0.5} />
      {nodes.map((p, i) => (
        <Float key={i} speed={1.5} rotationIntensity={0.6} floatIntensity={0.4}>
          <mesh position={p}>
            <octahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial color={H.accent} emissive={H.accent} emissiveIntensity={0.45} roughness={0.2} metalness={0.3} />
          </mesh>
        </Float>
      ))}
      {Array.from({ length: 22 }, (_, i) => (
        <mesh key={i} ref={(m) => { packets.current[i] = m; }}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#FFFFFF' : H.mintText} />
        </mesh>
      ))}
    </group>
  );
}

export function ConnectScene() {
  const tx = useContent(pageCopy, 'connectScene');
  return (
    <Scene camera={{ position: [0, 0, 6.5], fov: 50 }} label={tx.animationDataPacketsFlowing}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 4, 5]} intensity={1.2} />
      <FlowPipe />
      <Sparkles count={60} scale={[10, 4, 3]} size={2} speed={0.5} color={H.mintText} opacity={0.6} />
    </Scene>
  );
}

/* ── Standards: slowly turning lattice ───────────────────────────────────── */
function Lattice() {
  const ref = useRef();
  useFrame((_, d) => { ref.current.rotation.y += d * 0.08; ref.current.rotation.x += d * 0.03; });
  return (
    <group ref={ref}>
      <mesh><dodecahedronGeometry args={[2.4, 0]} /><meshBasicMaterial color={H.accent} wireframe transparent opacity={0.22} /></mesh>
      <mesh><icosahedronGeometry args={[1.6, 0]} /><meshBasicMaterial color={H.teal} wireframe transparent opacity={0.28} /></mesh>
      <mesh><octahedronGeometry args={[0.9, 0]} /><meshStandardMaterial color={H.accent} emissive={H.accent} emissiveIntensity={0.3} flatShading /></mesh>
    </group>
  );
}

export function LatticeScene() {
  return (
    <Scene camera={{ position: [0, 0, 6], fov: 45 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 3, 3]} intensity={1} />
      <Lattice />
    </Scene>
  );
}

/* ── Closing band: rolling wave of particles ─────────────────────────────── */
function Wave({ w = 70, h = 34 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const a = new Float32Array(w * h * 3);
    let k = 0;
    for (let i = 0; i < w; i += 1) for (let j = 0; j < h; j += 1) { a[k++] = (i - w / 2) * 0.22; a[k++] = 0; a[k++] = (j - h / 2) * 0.22; }
    return a;
  }, [w, h]);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    const p = ref.current.geometry.attributes.position;
    for (let i = 0; i < w * h; i += 1) {
      const x = p.array[i * 3];
      const z = p.array[i * 3 + 2];
      p.array[i * 3 + 1] = Math.sin(x * 0.55 + t * 0.9) * 0.35 + Math.cos(z * 0.7 + t * 0.6) * 0.25;
    }
    p.needsUpdate = true;
  });
  return (
    <points ref={ref} rotation={[0.35, 0, 0]} position={[0, -1.2, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={w * h} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color={H.mint} transparent opacity={0.75} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export function WaveScene() {
  return (
    <Scene camera={{ position: [0, 1.4, 6], fov: 55 }}>
      <Wave />
    </Scene>
  );
}

/* ── Application cards: one small 3D emblem per product ──────────────── */
// carbon  → CO₂ molecule with orbiting particles (Zero Carbon)
// esg     → three interlocking rings (ESGLink: one foundation, many pathways)
// project → floating island with trees (Carbon Project OS)
function Spin({ children, speed = 0.5, tilt = 0.2 }) {
  const ref = useRef();
  useFrame((s, d) => {
    if (!ref.current) return;
    ref.current.rotation.y += d * speed;
    ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.6) * tilt;
  });
  return <group ref={ref}>{children}</group>;
}

function Molecule({ color }) {
  const bond = (x) => (
    <mesh position={[x / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.08, 0.08, Math.abs(x), 16]} />
      <meshStandardMaterial color={turned('#CFE9E2')} roughness={0.3} />
    </mesh>
  );
  return (
    <Spin speed={0.7}>
      <mesh><sphereGeometry args={[0.55, 48, 48]} /><meshStandardMaterial color={turned('#2B3A37')} roughness={0.25} metalness={0.4} /></mesh>
      {[-1.25, 1.25].map((x) => (
        <group key={x}>
          {bond(x)}
          <mesh position={[x, 0, 0]}><sphereGeometry args={[0.42, 48, 48]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.2} metalness={0.2} /></mesh>
        </group>
      ))}
      <mesh rotation={[Math.PI / 2.4, 0, 0]}><torusGeometry args={[1.75, 0.012, 8, 128]} /><meshBasicMaterial color={color} transparent opacity={0.45} /></mesh>
    </Spin>
  );
}

function Links({ color }) {
  const cols = [color, H.aqua, H.sky];
  return (
    <Spin speed={0.45} tilt={0.35}>
      {cols.map((c, i) => (
        <Float key={c} speed={2} rotationIntensity={0.4} floatIntensity={0.3}>
          <mesh position={[(i - 1) * 0.95, 0, 0]} rotation={[i % 2 ? Math.PI / 2 : 0, 0, 0]}>
            <torusGeometry args={[0.62, 0.17, 32, 96]} />
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.25} roughness={0.2} metalness={0.45} />
          </mesh>
        </Float>
      ))}
    </Spin>
  );
}

function Island({ color }) {
  const trees = [[-0.7, 0.2], [0.1, -0.5], [0.6, 0.35], [-0.15, 0.55], [0.75, -0.35]];
  return (
    <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.6}>
      <Spin speed={0.35} tilt={0.08}>
        <group rotation={[0.35, 0, 0]} position={[0, -0.2, 0]}>
          <mesh><cylinderGeometry args={[1.35, 0.9, 0.35, 7]} /><meshStandardMaterial color={color} roughness={0.6} flatShading /></mesh>
          <mesh position={[0, -0.45, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.9, 0.8, 7]} /><meshStandardMaterial color="#6B5B4B" roughness={0.9} flatShading /></mesh>
          {trees.map(([x, z], i) => (
            <group key={i} position={[x, 0.18, z]} scale={0.8 + (i % 3) * 0.15}>
              <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[0.04, 0.05, 0.25, 6]} /><meshStandardMaterial color="#6B5B4B" /></mesh>
              <mesh position={[0, 0.45, 0]}><coneGeometry args={[0.22, 0.55, 7]} /><meshStandardMaterial color={i % 2 ? H.accent : H.accentDark} flatShading /></mesh>
            </group>
          ))}
        </group>
      </Spin>
    </Float>
  );
}

export function ProductEmblem({ variant = 'carbon', color = H.accent }) {
  const Body = variant === 'esg' ? Links : variant === 'project' ? Island : Molecule;
  return (
    <Scene camera={{ position: [0, 0.3, 4.6], fov: 45 }}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <pointLight position={[-3, -1, 2]} intensity={6} color={color} />
      <Body color={color} />
      <Sparkles count={24} scale={[4, 2.6, 2]} size={2.4} speed={0.5} color={color} opacity={0.7} />
    </Scene>
  );
}

/* ── GreOn Connect: sources → validation core → governed dashboard ───── */
// Left: operational sources (meter, sensor, ERP doc, fleet). Packets travel
// to a spinning validation core, turn green, and flow on into a holographic
// dashboard whose bars keep rising — "Capture → Validate → Govern → Analyse → Act".
const SOURCE_COLORS = live(() => [H.amber, H.blue, H.violet, H.pink]);

function SourceNode({ position, color, kind }) {
  const ref = useRef();
  useFrame((s) => { if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.6 + position[1]; });
  const geo = kind === 0 ? <boxGeometry args={[0.42, 0.55, 0.3]} />
    : kind === 1 ? <cylinderGeometry args={[0.2, 0.2, 0.55, 20]} />
    : kind === 2 ? <boxGeometry args={[0.38, 0.5, 0.06]} />
    : <capsuleGeometry args={[0.16, 0.3, 6, 16]} />;
  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={position}>
        <mesh ref={ref}>{geo}<meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.3} metalness={0.3} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.42, 0.01, 8, 48]} /><meshBasicMaterial color={color} transparent opacity={0.5} /></mesh>
      </group>
    </Float>
  );
}

function ValidationCore() {
  const a = useRef(); const b = useRef(); const c = useRef();
  useFrame((s, d) => {
    if (a.current) { a.current.rotation.x += d * 0.6; a.current.rotation.y += d * 0.9; }
    if (b.current) b.current.rotation.z += d * 1.2;
    if (c.current) { const k = 1 + Math.sin(s.clock.elapsedTime * 2.5) * 0.08; c.current.scale.setScalar(k); }
  });
  return (
    <group>
      <mesh ref={a}><icosahedronGeometry args={[0.55, 0]} /><meshStandardMaterial color={H.accent} emissive={H.accent} emissiveIntensity={0.6} roughness={0.15} metalness={0.5} flatShading /></mesh>
      <mesh ref={b}><torusGeometry args={[0.95, 0.035, 12, 96]} /><meshStandardMaterial color={H.mintText} emissive={H.mint} emissiveIntensity={0.8} /></mesh>
      <mesh ref={c} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.25, 0.012, 8, 96]} /><meshBasicMaterial color={H.mint} transparent opacity={0.5} /></mesh>
      <pointLight intensity={10} color={H.accent} distance={5} />
    </group>
  );
}

function Dashboard({ position }) {
  const bars = useRef([]);
  useFrame((s) => {
    bars.current.forEach((m, i) => {
      if (!m) return;
      const h = 0.25 + (Math.sin(s.clock.elapsedTime * 1.2 + i * 0.9) * 0.5 + 0.5) * 0.9;
      m.scale.y = h;
      m.position.y = -0.55 + (0.5 * h) / 2;
    });
  });
  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
      <group position={position} rotation={[0, -0.45, 0]}>
        <mesh><planeGeometry args={[1.9, 1.45]} /><meshBasicMaterial color={H.dark2} transparent opacity={0.55} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, 0, 0.001]}><planeGeometry args={[1.9, 1.45]} /><meshBasicMaterial color={H.mint} wireframe transparent opacity={0.15} /></mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} ref={(m) => { bars.current[i] = m; }} position={[-0.68 + i * 0.34, -0.3, 0.05]}>
            <boxGeometry args={[0.2, 0.5, 0.06]} />
            <meshStandardMaterial color={i === 4 ? '#FFFFFF' : H.mint} emissive={H.accent} emissiveIntensity={0.5} />
          </mesh>
        ))}
        <mesh position={[0, 0.55, 0.05]}><boxGeometry args={[1.4, 0.06, 0.02]} /><meshBasicMaterial color={H.mintText} /></mesh>
      </group>
    </Float>
  );
}

function Packets({ sources, core, out }) {
  const refs = useRef([]);
  const curvesIn = useMemo(() => sources.map((p) => new THREE.QuadraticBezierCurve3(new THREE.Vector3(...p), new THREE.Vector3((p[0] + core[0]) / 2, p[1] * 0.4, 0.6), new THREE.Vector3(...core))), [sources, core]);
  const curveOut = useMemo(() => new THREE.QuadraticBezierCurve3(new THREE.Vector3(...core), new THREE.Vector3((core[0] + out[0]) / 2, 0.6, 0.4), new THREE.Vector3(...out)), [core, out]);
  const N = 28;
  const meta = useMemo(() => Array.from({ length: N }, (_, i) => ({ src: i % sources.length, offset: i / N })), [sources.length]);
  const green = useMemo(() => new THREE.Color(H.mint), []);
  useFrame((s) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const { src, offset } = meta[i];
      const t = (s.clock.elapsedTime * 0.18 + offset) % 1;
      if (t < 0.55) {
        m.position.copy(curvesIn[src].getPoint(t / 0.55));
        m.material.color.set(SOURCE_COLORS[src]);
      } else {
        m.position.copy(curveOut.getPoint((t - 0.55) / 0.45));
        m.material.color.copy(green);
      }
    });
  });
  return (
    <group>
      {curvesIn.map((c, i) => <Line key={i} points={c.getPoints(40)} color={SOURCE_COLORS[i]} lineWidth={1} transparent opacity={0.35} />)}
      <Line points={curveOut.getPoints(40)} color={H.mint} lineWidth={1.5} transparent opacity={0.5} />
      {meta.map((_, i) => (
        <mesh key={i} ref={(m) => { refs.current[i] = m; }}>
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

// shrink the whole flow to fit narrow (phone) canvases
function FitWidth({ width, children }) {
  const vw = useThree((st) => st.viewport.width);
  const k = Math.min(1, vw / width);
  return <group scale={k}>{children}</group>;
}

export function ConnectFlowScene() {
  const tx = useContent(pageCopy, 'connectFlowScene');
  const sources = [[-3.6, 1.35, 0], [-3.9, 0.45, 0.2], [-3.9, -0.45, 0.2], [-3.6, -1.35, 0]];
  const core = [0, 0, 0];
  const out = [3.4, 0, 0];
  return (
    <Scene camera={{ position: [0, 0.4, 7], fov: 48 }} label={tx.animationDataFromMeters}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[2, 4, 5]} intensity={1.3} />
      <FitWidth width={9.6}>
        {sources.map((p, i) => <SourceNode key={i} position={p} color={SOURCE_COLORS[i]} kind={i} />)}
        <ValidationCore />
        <Dashboard position={out} />
        <Packets sources={sources} core={core} out={[out[0] - 0.9, out[1], out[2] + 0.2]} />
      </FitWidth>
      <Sparkles count={70} scale={[10, 4, 3]} size={2} speed={0.4} color={H.mintText} opacity={0.55} />
    </Scene>
  );
}

/* ── Advisory: a rising path of four platforms with a guide orb climbing ── */
// Assess → Plan → Deliver → Enable: each platform is a step; the orb hops up
// them in turn, a ring pulses where it lands, then the loop starts again.
function AdvisoryPath({ steps = 4 }) {
  const orb = useRef();
  const pulse = useRef();
  const group = useRef();
  const pts = useMemo(() => Array.from({ length: steps }, (_, i) => {
    // centred, rising left → right, gently zig-zagging in depth
    const span = steps > 1 ? i / (steps - 1) : 0;
    return new THREE.Vector3(-1.7 + span * 3.4, -1.05 + span * 2.1, i % 2 ? -0.45 : 0.35);
  }), [steps]);
  const cols = [H.blue, H.violet, H.accent, H.mint];
  useFrame((s) => {
    const t = (s.clock.elapsedTime * 0.55) % steps;
    const i = Math.floor(t);
    const f = t - i;
    const a = pts[i];
    const b = pts[(i + 1) % steps];
    const hop = i === steps - 1 ? 0 : Math.sin(Math.min(f * 1.4, 1) * Math.PI) * 0.6;
    const k = i === steps - 1 ? 0 : Math.min(f * 1.4, 1);
    if (orb.current) orb.current.position.set(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k + 0.32 + hop, a.z + (b.z - a.z) * k);
    if (pulse.current) {
      const land = i === steps - 1 ? pts[i] : (k >= 1 ? b : a);
      pulse.current.position.set(land.x, land.y + 0.13, land.z);
      const p = (f * 1.6) % 1;
      pulse.current.scale.setScalar(0.6 + p * 1.2);
      pulse.current.material.opacity = 0.7 * (1 - p);
    }
    if (group.current) group.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.25) * 0.35;
  });
  return (
    <group ref={group}>
      <Line points={pts.map((p) => [p.x, p.y + 0.13, p.z])} color={H.accent} lineWidth={2} dashed dashSize={0.12} gapSize={0.08} transparent opacity={0.7} />
      {pts.map((p, i) => (
        <Float key={i} speed={1.4} rotationIntensity={0.08} floatIntensity={0.25}>
          <group position={p}>
            <mesh><cylinderGeometry args={[0.55, 0.62, 0.22, 6]} /><meshStandardMaterial color={cols[i % cols.length]} emissive={cols[i % cols.length]} emissiveIntensity={0.25} roughness={0.25} metalness={0.35} flatShading /></mesh>
            <mesh position={[0, 0.115, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.32, 0.38, 32]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.6} /></mesh>
          </group>
        </Float>
      ))}
      <mesh ref={orb}><sphereGeometry args={[0.18, 32, 32]} /><meshStandardMaterial color="#ffffff" emissive={H.mint} emissiveIntensity={1.2} /></mesh>
      <mesh ref={pulse} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.4, 0.46, 40]} /><meshBasicMaterial color={H.accent} transparent opacity={0.6} side={THREE.DoubleSide} /></mesh>
    </group>
  );
}

export function AdvisoryScene() {
  const tx = useContent(pageCopy, 'advisoryScene');
  return (
    <Scene camera={{ position: [0, 0.1, 7], fov: 45 }} label={tx.animationAGuideMoves}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 5, 4]} intensity={1.5} />
      <pointLight position={[-2, 2, 2]} intensity={6} color={H.accent} />
      <FitWidth width={5.6}><AdvisoryPath /></FitWidth>
      <Sparkles count={40} scale={[6, 4, 3]} size={2} speed={0.4} color={H.accent} opacity={0.55} />
    </Scene>
  );
}

/* ── Solution finder: a compass whose needle swings to the chosen statement ── */
function Compass({ index = 0, count = 8 }) {
  const needle = useRef();
  const ringA = useRef();
  const ringB = useRef();
  const target = useRef(0);
  const ticks = useMemo(() => Array.from({ length: Math.max(count, 1) }, (_, i) => (i / Math.max(count, 1)) * Math.PI * 2), [count]);
  useFrame((s, d) => {
    // shortest-path ease toward the chosen direction
    const goal = -(index / Math.max(count, 1)) * Math.PI * 2;
    let diff = goal - target.current;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    target.current += diff * Math.min(1, d * 4);
    if (needle.current) needle.current.rotation.z = target.current + Math.sin(s.clock.elapsedTime * 3) * 0.02;
    if (ringA.current) ringA.current.rotation.z += d * 0.15;
    if (ringB.current) { ringB.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.5) * 0.25; ringB.current.rotation.y += d * 0.3; }
  });
  return (
    <group rotation={[1.05, 0, 0]}>
      {/* dial (tilted toward the viewer) */}
      <mesh><cylinderGeometry args={[1.75, 1.75, 0.08, 64]} /><meshStandardMaterial color={H.heroEnd} roughness={0.35} metalness={0.1} transparent opacity={0.85} /></mesh>
      <group rotation={[Math.PI / 2, 0, 0]}>
        <mesh position={[0, 0, -0.05]}><torusGeometry args={[1.78, 0.06, 16, 96]} /><meshStandardMaterial color={H.accent} emissive={H.accentDark} emissiveIntensity={0.3} metalness={0.5} roughness={0.25} /></mesh>
        <group ref={ringA} position={[0, 0, -0.06]}>
          {ticks.map((a, i) => (
            <mesh key={i} position={[Math.sin(a) * 1.45, Math.cos(a) * 1.45, 0]} rotation={[0, 0, -a]}>
              <boxGeometry args={[i === index ? 0.12 : 0.06, i === index ? 0.32 : 0.2, 0.04]} />
              <meshStandardMaterial color={i === index ? H.accent : turned('#9DB8B1')} emissive={i === index ? H.accent : '#000'} emissiveIntensity={i === index ? 0.8 : 0} />
            </mesh>
          ))}
        </group>
        {/* needle */}
        <group ref={needle} position={[0, 0, -0.14]}>
          <mesh position={[0, 0.55, 0]}><coneGeometry args={[0.16, 1.1, 4]} /><meshStandardMaterial color={H.accent} emissive={H.accent} emissiveIntensity={0.5} flatShading /></mesh>
          <mesh position={[0, -0.4, 0]} rotation={[0, 0, Math.PI]}><coneGeometry args={[0.12, 0.8, 4]} /><meshStandardMaterial color={turned('#2B3A37')} flatShading /></mesh>
          <mesh><sphereGeometry args={[0.15, 24, 24]} /><meshStandardMaterial color="#ffffff" metalness={0.6} roughness={0.2} /></mesh>
        </group>
      </group>
      {/* gyroscope ring */}
      <mesh ref={ringB} position={[0, 0.35, 0]}><torusGeometry args={[2.15, 0.015, 8, 128]} /><meshBasicMaterial color={H.accent} transparent opacity={0.45} /></mesh>
    </group>
  );
}

export function CompassScene({ index = 0, count = 8 }) {
  const tx = useContent(pageCopy, 'compassScene');
  return (
    <Scene camera={{ position: [0, 0.1, 6.4], fov: 45 }} label={tx.animationACompassNeedle}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <pointLight position={[0, 1.5, 1.5]} intensity={6} color={H.accent} />
      <FitWidth width={4.8}><Compass index={index} count={count} /></FitWidth>
      <Sparkles count={30} scale={[5, 3, 3]} size={2} speed={0.4} color={H.accent} opacity={0.5} />
    </Scene>
  );
}

/* ── Selected work: wireframe globe with a pin per project ───────────────── */
// The globe turns to face the project you hover; that pin grows and pulses.
const toXYZ = (lat, lng, r) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return [-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)];
};

function WorkGlobeBody({ points = [], active = 0 }) {
  const globe = useRef();
  const pulse = useRef();
  const R = 1.55;
  const pins = useMemo(() => points.map((p) => ({ ...p, xyz: toXYZ(p.lat, p.lng, R) })), [points]);
  const graticule = useMemo(() => {
    const lines = [];
    for (let lat = -60; lat <= 60; lat += 30) lines.push(Array.from({ length: 65 }, (_, i) => toXYZ(lat, -180 + i * 5.625, R)));
    for (let lng = -180; lng < 180; lng += 30) lines.push(Array.from({ length: 33 }, (_, i) => toXYZ(-90 + i * 5.625, lng, R)));
    return lines;
  }, []);
  useFrame((s, d) => {
    if (!globe.current) return;
    const p = pins[active];
    // rotate so the active pin faces the camera; drift slowly when there are no pins
    // Euler XYZ applies Y first: turn the pin's azimuth to face +Z, then tilt by latitude
    const goalY = p ? -Math.atan2(p.xyz[0], p.xyz[2]) : globe.current.rotation.y + d * 0.2;
    const goalX = p ? (p.lat * Math.PI) / 180 * 0.8 : 0.2;
    let dy = goalY - globe.current.rotation.y;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    globe.current.rotation.y += dy * Math.min(1, d * 2.5);
    globe.current.rotation.x += (goalX - globe.current.rotation.x) * Math.min(1, d * 2.5);
    if (pulse.current && p) {
      const k = (s.clock.elapsedTime * 0.9) % 1;
      pulse.current.position.set(...p.xyz);
      pulse.current.lookAt(0, 0, 0);
      pulse.current.scale.setScalar(0.6 + k * 1.6);
      pulse.current.material.opacity = 0.8 * (1 - k);
    }
  });
  return (
    <group ref={globe}>
      <mesh><sphereGeometry args={[R * 0.995, 48, 48]} /><meshStandardMaterial color={turned('#E9F8F3')} transparent opacity={0.55} roughness={0.6} /></mesh>
      {graticule.map((pts, i) => <Line key={i} points={pts} color={H.accent} lineWidth={0.8} transparent opacity={0.35} />)}
      {pins.map((p, i) => {
        const on = i === active;
        const [x, y, z] = p.xyz;
        const out = toXYZ(p.lat, p.lng, R + (on ? 0.32 : 0.2));
        return (
          <group key={i}>
            <Line points={[[x, y, z], out]} color={on ? H.danger : H.accentDark} lineWidth={on ? 2.2 : 1.4} />
            <mesh position={out}><sphereGeometry args={[on ? 0.085 : 0.055, 20, 20]} /><meshStandardMaterial color={on ? H.danger : H.accentDark} emissive={on ? H.danger : H.accentDark} emissiveIntensity={on ? 0.8 : 0.3} /></mesh>
          </group>
        );
      })}
      <mesh ref={pulse}><ringGeometry args={[0.07, 0.1, 32]} /><meshBasicMaterial color={H.danger} transparent opacity={0.8} side={THREE.DoubleSide} /></mesh>
    </group>
  );
}

export function WorkGlobeScene({ points = [], active = 0 }) {
  const tx = useContent(pageCopy, 'workGlobeScene');
  return (
    <Scene camera={{ position: [0, 0, 6.2], fov: 45 }} label={tx.animationAGlobeTurns}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 3, 5]} intensity={1.2} />
      <FitWidth width={3.8}><WorkGlobeBody points={points} active={active} /></FitWidth>
      <Sparkles count={30} scale={[5, 4, 3]} size={2} speed={0.3} color={H.accent} opacity={0.5} />
    </Scene>
  );
}

/* ── Standards: constellation of frameworks on one ring per category ────── */
// Each category is a tilted orbit; each framework is a node coloured by how
// GreOn works with it. Hovering a category brightens its orbit; choosing a
// relationship (Software / Advisory / …) lights up only those nodes.
export const REL_COLORS = live(() => ({ Software: H.accent, Advisory: H.teal, Methodology: H.sky, Readiness: '#E3A03A', '': turned('#9DB8B1') }));

function Orbit({ radius, tilt, spin, nodes, dim, highlightRel, speed }) {
  const ref = useRef();
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * speed; });
  return (
    <group rotation={[tilt, 0, spin]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, dim ? 0.006 : 0.014, 8, 160]} />
        <meshBasicMaterial color={H.accent} transparent opacity={dim ? 0.15 : 0.6} />
      </mesh>
      <group ref={ref}>
        {nodes.map((rel, i) => {
          const a = (i / Math.max(nodes.length, 1)) * Math.PI * 2;
          const lit = !highlightRel || rel === highlightRel;
          const c = REL_COLORS[rel] || REL_COLORS[''];
          return (
            <mesh key={i} position={[Math.cos(a) * radius, 0, Math.sin(a) * radius]} scale={lit && !dim ? 1.25 : 0.8}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial color={c} emissive={c} emissiveIntensity={lit && !dim ? 0.9 : 0.1} transparent opacity={lit ? (dim ? 0.45 : 1) : 0.18} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function ConstellationCore() {
  const ref = useRef();
  useFrame((s, d) => { if (ref.current) { ref.current.rotation.y += d * 0.5; ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.6) * 0.3; } });
  return (
    <group ref={ref}>
      <mesh><octahedronGeometry args={[0.42, 0]} /><meshStandardMaterial color={H.accent} emissive={H.accentDark} emissiveIntensity={0.5} metalness={0.4} roughness={0.2} flatShading /></mesh>
      <mesh scale={1.5}><octahedronGeometry args={[0.42, 0]} /><meshBasicMaterial color={H.accent} wireframe transparent opacity={0.3} /></mesh>
    </group>
  );
}

export function StandardsScene({ groups = [], activeGroup = -1, activeRel = '' }) {
  const tx = useContent(pageCopy, 'standardsScene');
  const tilts = [0.45, -0.35, 0.9, -0.8, 0.2, -0.6];
  return (
    <Scene camera={{ position: [0, 0.4, 6.6], fov: 45 }} label={tx.animationFrameworksOrbitThe}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={1.3} />
      <pointLight position={[0, 0, 0]} intensity={6} color={H.accent} />
      <FitWidth width={5.4}>
        <ConstellationCore />
        {groups.map((g, i) => (
          <Orbit key={i} radius={1.05 + i * 0.42} tilt={tilts[i % tilts.length]} spin={(i % 2 ? -1 : 1) * 0.25 * i}
            nodes={g.rels} dim={activeGroup >= 0 && activeGroup !== i} highlightRel={activeRel} speed={0.12 + (i % 2 ? -0.05 : 0.04) * (i + 1)} />
        ))}
      </FitWidth>
      <Sparkles count={40} scale={[6, 4, 4]} size={2} speed={0.3} color={H.accent} opacity={0.5} />
    </Scene>
  );
}

/* ── Insights: floating stack of article pages that fans open ─────────────── */
function Page({ index, total, color }) {
  const ref = useRef();
  const lines = useRef();
  useFrame((s) => {
    if (!ref.current) return;
    const t = s.clock.elapsedTime;
    const open = (Math.sin(t * 0.6) * 0.5 + 0.5); // 0 → stacked, 1 → fanned
    const k = index - (total - 1) / 2;
    ref.current.position.set(k * 0.55 * open, Math.sin(t * 1.2 + index) * 0.06 + k * 0.05, -Math.abs(k) * 0.25 * open + index * 0.02);
    ref.current.rotation.set(-0.12, k * 0.32 * open, k * 0.08 * open);
  });
  return (
    <group ref={ref}>
      <mesh><boxGeometry args={[1.35, 1.75, 0.03]} /><meshStandardMaterial color="#FFFFFF" roughness={0.4} metalness={0.05} /></mesh>
      {/* header band */}
      <mesh position={[0, 0.62, 0.02]}><boxGeometry args={[1.2, 0.36, 0.01]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} /></mesh>
      {/* text lines */}
      <group ref={lines}>
        {[0.25, 0.1, -0.05, -0.2, -0.35, -0.5].map((y, i) => (
          <mesh key={i} position={[i === 5 ? -0.2 : 0, y, 0.02]}><boxGeometry args={[i === 5 ? 0.7 : 1.1, 0.045, 0.005]} /><meshBasicMaterial color={turned('#CFE3DD')} /></mesh>
        ))}
      </group>
    </group>
  );
}

export function PagesScene() {
  const tx = useContent(pageCopy, 'pagesScene');
  const cols = [H.sky, H.teal, H.accent];
  return (
    <Scene camera={{ position: [0, 0.1, 4.1], fov: 45 }} label={tx.animationAStackOf}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[2, 4, 5]} intensity={1.4} />
      <pointLight position={[-2, -1, 3]} intensity={5} color={H.accent} />
      <FitWidth width={4}>
        <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.5}>
          {cols.map((c, i) => <Page key={i} index={i} total={cols.length} color={c} />)}
        </Float>
      </FitWidth>
      <Sparkles count={35} scale={[5, 3.5, 3]} size={2.2} speed={0.4} color={H.accent} opacity={0.6} />
    </Scene>
  );
}

/* ── Selected work: tilted 3D world map with glowing project beacons ──────── */
// Country outlines (same open GeoJSON the hero globe uses) drawn on a tilted
// plane; each project is a light beam with a pulsing ground ring. The map
// glides and zooms toward the project you hover; arcs link the locations.
const MAP_W = 6;
const MAP_H = 3;
const project2D = (lat, lng) => [(lng / 180) * (MAP_W / 2), -(lat / 90) * (MAP_H / 2)];
let worldPromise = null;
const loadWorld = () => {
  if (!worldPromise) {
    worldPromise = fetch('/data/world.geojson')
      .then((r) => r.json()).then((d) => d.features || []).catch(() => []);
  }
  return worldPromise;
};

function CountryOutlines() {
  const [geo, setGeo] = useState(null);
  useEffect(() => {
    let alive = true;
    loadWorld().then((features) => {
      if (!alive || !features.length) return;
      const pos = [];
      const ring = (coords) => {
        for (let i = 0; i < coords.length - 1; i += 1) {
          const [x1, z1] = project2D(coords[i][1], coords[i][0]);
          const [x2, z2] = project2D(coords[i + 1][1], coords[i + 1][0]);
          if (Math.abs(x1 - x2) > MAP_W / 2) continue; // skip dateline wraps
          pos.push(x1, 0, z1, x2, 0, z2);
        }
      };
      features.forEach((f) => {
        const g = f.geometry || {};
        if (g.type === 'Polygon') g.coordinates.forEach(ring);
        if (g.type === 'MultiPolygon') g.coordinates.forEach((poly) => poly.forEach(ring));
      });
      const bg = new THREE.BufferGeometry();
      bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      setGeo(bg);
    });
    return () => { alive = false; };
  }, []);
  if (!geo) return null;
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color={H.accentDark} transparent opacity={0.75} />
    </lineSegments>
  );
}

function Beacon({ x, z, on }) {
  const beam = useRef();
  const ring = useRef();
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (beam.current) beam.current.scale.y = on ? 1 + Math.sin(t * 3) * 0.08 : 0.55;
    if (ring.current) {
      const k = (t * (on ? 0.9 : 0.5)) % 1;
      ring.current.scale.setScalar((on ? 0.6 : 0.4) + k * (on ? 1.8 : 1));
      ring.current.material.opacity = (on ? 0.9 : 0.5) * (1 - k);
    }
  });
  const c = on ? H.danger : H.accent;
  return (
    <group position={[x, 0, z]}>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[0.04, 0.058, 40]} />
        <meshBasicMaterial color={c} transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
      <group ref={beam}>
        <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.008, 0.02, 0.4, 12]} /><meshBasicMaterial color={c} transparent opacity={0.85} /></mesh>
        <mesh position={[0, 0.42, 0]}><sphereGeometry args={[on ? 0.05 : 0.035, 20, 20]} /><meshStandardMaterial color={c} emissive={c} emissiveIntensity={1} /></mesh>
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}><circleGeometry args={[0.024, 24]} /><meshBasicMaterial color={c} /></mesh>
    </group>
  );
}

function MapArcs({ pts }) {
  const dots = useRef([]);
  const curves = useMemo(() => {
    const out = [];
    for (let i = 0; i < pts.length - 1; i += 1) {
      const a = new THREE.Vector3(pts[i][0], 0.02, pts[i][1]);
      const b = new THREE.Vector3(pts[i + 1][0], 0.02, pts[i + 1][1]);
      const mid = a.clone().lerp(b, 0.5); mid.y = 0.25 + a.distanceTo(b) * 0.25;
      out.push(new THREE.QuadraticBezierCurve3(a, mid, b));
    }
    return out;
  }, [pts]);
  useFrame((s) => {
    dots.current.forEach((m, i) => {
      if (!m || !curves[i]) return;
      m.position.copy(curves[i].getPoint((s.clock.elapsedTime * 0.35 + i * 0.3) % 1));
    });
  });
  return (
    <group>
      {curves.map((c, i) => <Line key={i} points={c.getPoints(40)} color={H.accent} lineWidth={1.4} dashed dashSize={0.06} gapSize={0.04} transparent opacity={0.7} />)}
      {curves.map((_, i) => (
        <mesh key={`d${i}`} ref={(m) => { dots.current[i] = m; }}><sphereGeometry args={[0.025, 10, 10]} /><meshBasicMaterial color="#ffffff" /></mesh>
      ))}
    </group>
  );
}

function WorldMap({ points = [], active = 0, labels = [] }) {
  const group = useRef();
  const pts = useMemo(() => points.map((p) => project2D(p.lat, p.lng)), [points]);
  useFrame((_, d) => {
    if (!group.current) return;
    const p = pts[active];
    const zoom = p ? 1.6 : 1.2;
    const tx = p ? -p[0] * zoom : 0;
    const tz = p ? -p[1] * zoom : 0;
    const k = Math.min(1, d * 2.2);
    group.current.position.x += (tx - group.current.position.x) * k;
    group.current.position.z += (tz - group.current.position.z) * k;
    const s = group.current.scale.x + (zoom - group.current.scale.x) * k;
    group.current.scale.setScalar(s);
  });
  return (
    <group rotation={[0.72, 0, 0]} position={[0, -0.35, 0]}>
      <group ref={group}>
        {/* map plane + grid */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.012, 0]}>
          <planeGeometry args={[MAP_W * 3, MAP_H * 4]} />
          <meshBasicMaterial color={turned('#EAF7F2')} />
        </mesh>
        <gridHelper args={[MAP_W * 3, 72, turned('#CDEDE3'), turned('#DDF3EC')]} scale={[1, 1, (MAP_H * 4) / (MAP_W * 3)]} position={[0, -0.006, 0]} />
        <CountryOutlines />
        <MapArcs pts={pts} />
        {pts.map(([x, z], i) => <Beacon key={i} x={x} z={z} on={i === active} />)}
        {pts[active] && labels[active] && (
          <Html position={[pts[active][0], 0.5, pts[active][1]]} center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
            <div className="gx-maptag"><small>{labels[active].kicker}</small><b>{labels[active].title}</b></div>
          </Html>
        )}
      </group>
    </group>
  );
}

export function WorldMapScene({ points = [], active = 0, labels = [] }) {
  const tx = useContent(pageCopy, 'worldMapScene');
  return (
    <Scene camera={{ position: [0, 0.2, 4.4], fov: 42 }} label={tx.animationAWorldMap}>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 4, 5]} intensity={1} />
      <WorldMap points={points} active={active} labels={labels} />
      <Sparkles count={30} scale={[6, 3.5, 2]} size={2} speed={0.3} color={H.accent} opacity={0.45} />
    </Scene>
  );
}

/* ── Selected work: full-width dotted world map (dot-matrix) ─────────────── */
// Land is sampled from the open world GeoJSON into a grid of dots (one
// InstancedMesh), the map tilts gently with the pointer, and each project
// gets a map pin with a pulsing ring; arcs link the projects. The active
// project's pin turns red and shows a floating tag.
const DOT_W = 8;
const DOT_H = 4;
const dotXY = (lat, lng) => [(lng / 180) * (DOT_W / 2), (lat / 90) * (DOT_H / 2)];

function inRing(lng, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]; const [xj, yj] = ring[j];
    if (((yi > lat) !== (yj > lat)) && (lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}

let landDotsPromise = null;
const loadLandDots = (step = 2.2) => {
  if (!landDotsPromise) {
    landDotsPromise = loadWorld().then((features) => {
      const polys = [];
      features.forEach((f) => {
        const g = f.geometry || {};
        const add = (poly) => {
          const outer = poly[0];
          let minX = 999; let maxX = -999; let minY = 999; let maxY = -999;
          outer.forEach(([x, y]) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); });
          polys.push({ outer, holes: poly.slice(1), minX, maxX, minY, maxY });
        };
        if (g.type === 'Polygon') add(g.coordinates);
        if (g.type === 'MultiPolygon') g.coordinates.forEach(add);
      });
      const dots = [];
      for (let lat = -58; lat <= 80; lat += step) {
        for (let lng = -180; lng <= 180; lng += step) {
          for (const p of polys) {
            if (lng < p.minX || lng > p.maxX || lat < p.minY || lat > p.maxY) continue;
            if (inRing(lng, lat, p.outer) && !p.holes.some((h) => inRing(lng, lat, h))) { dots.push(dotXY(lat, lng)); break; }
          }
        }
      }
      return dots;
    }).catch(() => []);
  }
  return landDotsPromise;
};

function LandDots() {
  const ref = useRef();
  const [dots, setDots] = useState([]);
  useEffect(() => { let alive = true; loadLandDots().then((d) => alive && setDots(d)); return () => { alive = false; }; }, []);
  useEffect(() => {
    const m = ref.current;
    if (!m || !dots.length) return;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    dots.forEach(([x, y], i) => {
      o.position.set(x, y, 0);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      // subtle tone variation by latitude
      c.set(H.accent).lerp(new THREE.Color(H.teal), Math.min(1, Math.abs(y) / (DOT_H / 2)));
      m.setColorAt(i, c);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [dots]);
  if (!dots.length) return null;
  return (
    <instancedMesh ref={ref} args={[null, null, dots.length]}>
      <circleGeometry args={[0.022, 8]} />
      <meshBasicMaterial transparent opacity={0.55} />
    </instancedMesh>
  );
}

function MapPin({ x, y, on }) {
  const ring = useRef();
  const head = useRef();
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (ring.current) {
      const k = (t * (on ? 0.8 : 0.45) + x) % 1;
      ring.current.scale.setScalar((on ? 0.8 : 0.5) + k * (on ? 2.4 : 1.4));
      ring.current.material.opacity = (on ? 0.85 : 0.5) * (1 - k);
    }
    if (head.current) head.current.position.z = 0.18 + (on ? Math.sin(t * 3) * 0.03 : 0);
  });
  const c = on ? H.danger : H.accentDark;
  return (
    <group position={[x, y, 0.01]}>
      <mesh ref={ring}><ringGeometry args={[0.05, 0.07, 40]} /><meshBasicMaterial color={c} transparent opacity={0.8} side={THREE.DoubleSide} /></mesh>
      <mesh><circleGeometry args={[0.04, 24]} /><meshBasicMaterial color={c} /></mesh>
      <mesh position={[0, 0, 0.09]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.007, 0.007, 0.18, 8]} /><meshBasicMaterial color={c} /></mesh>
      <mesh ref={head} position={[0, 0, 0.18]}><sphereGeometry args={[on ? 0.075 : 0.05, 20, 20]} /><meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.9} /></mesh>
    </group>
  );
}

function DotArcs({ pts }) {
  const dots = useRef([]);
  const curves = useMemo(() => {
    const out = [];
    for (let i = 0; i < pts.length - 1; i += 1) {
      const a = new THREE.Vector3(pts[i][0], pts[i][1], 0.02);
      const b = new THREE.Vector3(pts[i + 1][0], pts[i + 1][1], 0.02);
      const mid = a.clone().lerp(b, 0.5); mid.z = 0.25 + a.distanceTo(b) * 0.22;
      out.push(new THREE.QuadraticBezierCurve3(a, mid, b));
    }
    return out;
  }, [pts]);
  // build the line points once per curve set, not on every render
  const lines = useMemo(() => curves.map((c) => c.getPoints(48)), [curves]);
  useFrame((s) => {
    dots.current.forEach((m, i) => { if (m && curves[i]) m.position.copy(curves[i].getPoint((s.clock.elapsedTime * 0.3 + i * 0.27) % 1)); });
  });
  return (
    <group>
      {lines.map((p, i) => <Line key={i} points={p}color={H.accent} lineWidth={1.6} dashed dashSize={0.07} gapSize={0.05} transparent opacity={0.75} />)}
      {curves.map((_, i) => <mesh key={`d${i}`} ref={(m) => { dots.current[i] = m; }}><sphereGeometry args={[0.028, 10, 10]} /><meshBasicMaterial color={H.teal} /></mesh>)}
    </group>
  );
}

// fill the canvas width exactly; tilt follows the pointer for depth
function DotMapRig({ children }) {
  const ref = useRef();
  const mouse = useRef([0, 0]);
  const vw = useThree((st) => st.viewport.width);
  const k = (vw / DOT_W) * 0.98;
  // the canvas ignores pointer events (so the page scrolls normally) — follow the window pointer instead
  useEffect(() => {
    const on = (e) => { mouse.current = [(e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1)]; };
    window.addEventListener('pointermove', on, { passive: true });
    return () => window.removeEventListener('pointermove', on);
  }, []);
  useFrame((s, d) => {
    if (!ref.current) return;
    const tx = -0.32 + mouse.current[1] * 0.06;
    const ty = mouse.current[0] * 0.08;
    ref.current.rotation.x += (tx - ref.current.rotation.x) * Math.min(1, d * 2);
    ref.current.rotation.y += (ty - ref.current.rotation.y) * Math.min(1, d * 2);
  });
  return <group ref={ref} scale={k} position={[0, 0.08 * k, 0]}>{children}</group>;
}

export function DotMapScene({ points = [], active = -1, labels = [] }) {
  const tx = useContent(pageCopy, 'dotMapScene');
  const pts = useMemo(() => points.map((p) => dotXY(p.lat, p.lng)), [points]);
  return (
    <Scene camera={{ position: [0, 0, 6], fov: 35 }} label={tx.animationADottedWorld}>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 3, 5]} intensity={1} />
      <DotMapRig>
        <LandDots />
        <DotArcs pts={pts} />
        {pts.map(([x, y], i) => <MapPin key={i} x={x} y={y} on={i === active} />)}
        {pts[active] && labels[active] && (
          <Html position={[pts[active][0], pts[active][1], 0.3]} center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
            <div className="gx-maptag"><small>{labels[active].kicker}</small><b>{labels[active].title}</b></div>
          </Html>
        )}
      </DotMapRig>
    </Scene>
  );
}

/* ── Why GreOn: honeycomb — six strengths locked around one core ─────────── */
// Six hexagonal tiles (one per reason) sit around a central GreOn hex; the
// cluster turns slowly, tiles breathe, and the active reason's tile rises and
// glows with a light beam linking it to the core.
const HEX_COLS = live(() => [H.accent, H.sea, H.teal, H.aqua, H.sky, H.mint]);

function HexTile({ angle, radius, color, on, index }) {
  const ref = useRef();
  const mat = useRef();
  useFrame((s, d) => {
    if (!ref.current) return;
    const t = s.clock.elapsedTime;
    const lift = on ? 0.55 : Math.sin(t * 1.2 + index) * 0.06;
    ref.current.position.y += (lift - ref.current.position.y) * Math.min(1, d * 4);
    if (mat.current) mat.current.emissiveIntensity += ((on ? 0.9 : 0.15) - mat.current.emissiveIntensity) * Math.min(1, d * 4);
  });
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  return (
    <group position={[x, 0, z]}>
      <group ref={ref}>
        <mesh rotation={[0, Math.PI / 6, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.32, 6]} />
          <meshStandardMaterial ref={mat} color={color} emissive={color} emissiveIntensity={0.15} roughness={0.25} metalness={0.35} flatShading />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, Math.PI / 6]} position={[0, 0.165, 0]}>
          <ringGeometry args={[0.42, 0.5, 6]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={on ? 0.9 : 0.45} />
        </mesh>
      </group>
      {on && (
        <Line points={[[0, 0.2, 0], [-x, 0.2, -z]]} color="#ffffff" lineWidth={2.5} transparent opacity={0.85} />
      )}
    </group>
  );
}

function Honeycomb({ active = 0, count = 6 }) {
  const group = useRef();
  const core = useRef();
  useFrame((s, d) => {
    if (group.current) group.current.rotation.y += d * 0.12;
    if (core.current) core.current.scale.setScalar(1 + Math.sin(s.clock.elapsedTime * 2) * 0.04);
  });
  const n = Math.max(1, Math.min(count, 6));
  return (
    <group rotation={[0.62, 0, 0]}>
      <group ref={group}>
        <group ref={core}>
          <mesh rotation={[0, Math.PI / 6, 0]}>
            <cylinderGeometry args={[0.62, 0.62, 0.46, 6]} />
            <meshStandardMaterial color={H.dark2} emissive={H.accent} emissiveIntensity={0.35} metalness={0.5} roughness={0.2} flatShading />
          </mesh>
          <mesh position={[0, 0.5, 0]}><octahedronGeometry args={[0.22, 0]} /><meshStandardMaterial color={H.mint} emissive={H.mint} emissiveIntensity={0.9} flatShading /></mesh>
        </group>
        {Array.from({ length: n }, (_, i) => (
          <HexTile key={i} index={i} angle={(i / n) * Math.PI * 2 - Math.PI / 2} radius={1.12} color={HEX_COLS[i % HEX_COLS.length]} on={i === active} />
        ))}
      </group>
    </group>
  );
}

export function HoneycombScene({ active = 0, count = 6 }) {
  const tx = useContent(pageCopy, 'honeycombScene');
  return (
    <Scene camera={{ position: [0, 0.6, 5.6], fov: 45 }} label={tx.animationSixHexagonTiles}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 6, 4]} intensity={1.6} />
      <pointLight position={[0, 2, 0]} intensity={8} color={H.accent} />
      <FitWidth width={3.8}><Honeycomb active={active} count={count} /></FitWidth>
      <Sparkles count={40} scale={[5, 4, 4]} size={2.2} speed={0.4} color={H.accent} opacity={0.55} />
    </Scene>
  );
}

/* ── Closing band: glowing portal over a particle wave, with rising sparks ── */
function RisingSparks({ count = 260 }) {
  const ref = useRef();
  const seeds = useMemo(() => Array.from({ length: count }, () => [(Math.random() - 0.5) * 9, Math.random() * 4 - 1.5, (Math.random() - 0.5) * 3, 0.15 + Math.random() * 0.45]), [count]);
  const positions = useMemo(() => new Float32Array(count * 3), [count]);
  useFrame((s) => {
    if (!ref.current) return;
    const t = s.clock.elapsedTime;
    const p = ref.current.geometry.attributes.position;
    seeds.forEach(([x, y, z, sp], i) => {
      const yy = ((y + t * sp + 1.5) % 4) - 1.5;
      p.array[i * 3] = x + Math.sin(t * 0.6 + i) * 0.08;
      p.array[i * 3 + 1] = yy;
      p.array[i * 3 + 2] = z;
    });
    p.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} /></bufferGeometry>
      <pointsMaterial size={0.045} color={H.mintSoft} transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Portal() {
  const outer = useRef(); const inner = useRef(); const knot = useRef(); const rig = useRef();
  const mouse = useRef([0, 0]);
  useEffect(() => {
    const on = (e) => { mouse.current = [(e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1)]; };
    window.addEventListener('pointermove', on, { passive: true });
    return () => window.removeEventListener('pointermove', on);
  }, []);
  useFrame((s, d) => {
    const t = s.clock.elapsedTime;
    if (outer.current) outer.current.rotation.z += d * 0.15;
    if (inner.current) { inner.current.rotation.z -= d * 0.35; inner.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.03); }
    if (knot.current) { knot.current.rotation.x += d * 0.3; knot.current.rotation.y += d * 0.45; }
    if (rig.current) {
      rig.current.rotation.y += (mouse.current[0] * 0.25 - rig.current.rotation.y) * Math.min(1, d * 2);
      rig.current.rotation.x += (-mouse.current[1] * 0.15 - rig.current.rotation.x) * Math.min(1, d * 2);
    }
  });
  return (
    <group ref={rig} position={[0, 0.25, -1.2]}>
      <mesh ref={outer}><torusGeometry args={[2.3, 0.035, 16, 200]} /><meshStandardMaterial color={H.mint} emissive={H.accent} emissiveIntensity={1.1} /></mesh>
      <mesh ref={inner}><torusGeometry args={[1.85, 0.012, 8, 200]} /><meshBasicMaterial color={H.mintSoft} transparent opacity={0.6} /></mesh>
      <mesh rotation={[0, 0, Math.PI / 4]}><torusGeometry args={[2.75, 0.008, 8, 200]} /><meshBasicMaterial color={H.mint} transparent opacity={0.3} /></mesh>
      <mesh ref={knot} position={[0, 0, -0.6]}><torusKnotGeometry args={[0.55, 0.14, 160, 16]} /><meshStandardMaterial color={H.accent} emissive={H.accentDark} emissiveIntensity={0.5} metalness={0.6} roughness={0.2} transparent opacity={0.35} /></mesh>
      <pointLight intensity={14} color={H.accent} distance={8} />
    </group>
  );
}

export function ClosingScene() {
  return (
    <Scene camera={{ position: [0, 0.8, 6.5], fov: 55 }}>
      <ambientLight intensity={0.5} />
      <Portal />
      <RisingSparks />
      <Wave />
    </Scene>
  );
}
