'use client';

import { useEffect, useRef } from 'react';

/** Extrusion depth: number of solid layers behind the polished face, each 1.2px further back. */
const LAYERS = 24;
const STEP = 1.2;

// Same geometry as <Logo /> (viewBox 24 4 140 114) so the 3D mark lands on the flat navbar mark.
const RULE = 'M40 12H141';
const J = 'M56 12V84C56 100 48 108 32 108';
const O = 'M108 28a33 40 0 1 0 .01 0ZM108 35a21 34 0 1 1-.01 0Z';

const mix = (from: number[], to: number[], t: number) =>
  `rgb(${from.map((v, i) => Math.round(v + (to[i] - v) * t)).join(',')})`;

function SideLayer({ depth, z }: { depth: number; z: number }) {
  // Near the face the walls catch warm light; toward the back they fall into shadow.
  const j = mix([68, 53, 36], [12, 10, 8], depth);
  const brass = mix([156, 116, 63], [52, 36, 17], depth);
  const rule = mix([128, 91, 47], [42, 30, 15], depth);
  return (
    <svg viewBox="24 4 140 114" className="jo-3d-layer" aria-hidden style={{ transform: `translateZ(${z}px)` }}>
      <path d={RULE} stroke={rule} strokeWidth="2.6" fill="none" />
      <path d={J} stroke={j} strokeWidth="13" strokeLinejoin="round" fill="none" />
      <path d={O} fill={brass} fillRule="evenodd" />
      <circle cx="154" cy="102" r="6" fill={brass} />
    </svg>
  );
}

function FaceSvg() {
  return (
    <svg viewBox="24 4 140 114" className="jo-3d-layer" aria-hidden>
      <defs>
        <linearGradient id="jo3-ink" x1="0.08" y1="0" x2="0.92" y2="1">
          <stop offset="0" stopColor="#544838" />
          <stop offset="0.22" stopColor="#221c15" />
          <stop offset="0.58" stopColor="#0a0807" />
          <stop offset="0.86" stopColor="#16120e" />
          <stop offset="1" stopColor="#2f261b" />
        </linearGradient>
        <linearGradient id="jo3-brass" x1="0.04" y1="0" x2="0.96" y2="1">
          <stop offset="0" stopColor="#6f4d22" />
          <stop offset="0.14" stopColor="#b78e52" />
          <stop offset="0.3" stopColor="#f4e4bb" />
          <stop offset="0.45" stopColor="#c69c5c" />
          <stop offset="0.62" stopColor="#8b6534" />
          <stop offset="0.8" stopColor="#dbb97a" />
          <stop offset="1" stopColor="#6b4a20" />
        </linearGradient>
        <linearGradient id="jo3-rule" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7c5627" />
          <stop offset="0.26" stopColor="#d8b878" />
          <stop offset="0.5" stopColor="#f7e9c5" />
          <stop offset="0.74" stopColor="#b48a4e" />
          <stop offset="1" stopColor="#7c5627" />
        </linearGradient>
        <linearGradient id="jo3-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff8e7" stopOpacity="0.82" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="jo3-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="130">
          <rect x="0" y="0" width="200" height="130" fill="#000" />
          <path d={RULE} stroke="#fff" strokeWidth="2.6" fill="none" />
          <path d={J} stroke="#fff" strokeWidth="13" strokeLinejoin="round" fill="none" />
          <path d={O} fill="#fff" fillRule="evenodd" />
          <circle cx="154" cy="102" r="6" fill="#fff" />
        </mask>
      </defs>
      <path d={RULE} stroke="url(#jo3-rule)" strokeWidth="2.6" fill="none" />
      <path d={J} stroke="url(#jo3-ink)" strokeWidth="13" strokeLinejoin="round" fill="none" />
      <path d={O} fill="url(#jo3-brass)" fillRule="evenodd" />
      <circle cx="154" cy="102" r="6" fill="url(#jo3-brass)" />
      {/* a slow specular sweep clipped to the mark */}
      <g mask="url(#jo3-mask)">
        <g transform="skewX(-16)">
          <rect className="jo-sheen" x="-84" y="-4" width="44" height="132" fill="url(#jo3-sheen)" />
        </g>
      </g>
    </svg>
  );
}

/**
 * The JO mark as a polished, extruded 3D object for the intro screen.
 * It drifts and follows the pointer, then settles flat for the hand-off into the navbar.
 */
export function Logo3D({ exiting = false, className = '' }: { exiting?: boolean; className?: string }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const exitingRef = useRef(exiting);
  exitingRef.current = exiting;

  useEffect(() => {
    const scene = sceneRef.current;
    const tilt = tiltRef.current;
    if (!scene || !tilt) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let px = 0;
    let py = 0;
    let flat = 0;
    const start = performance.now();

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      px += (tx - px) * 0.06;
      py += (ty - py) * 0.06;
      flat += ((exitingRef.current ? 1 : 0) - flat) * (exitingRef.current ? 0.2 : 0.08);
      const live = 1 - flat;
      const ry = (-23 + Math.sin(t * 0.52) * 9 + px * 22) * live;
      const rx = (7 + Math.sin(t * 0.41 + 0.7) * 3.5 - py * 13) * live;
      tilt.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      tilt.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      scene.style.setProperty('--px', px.toFixed(3));
      scene.style.setProperty('--py', py.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={sceneRef} className={`jo-3d ${className}`} data-exiting={exiting ? 'true' : 'false'} aria-hidden>
      <div className="jo-3d-glow" />
      <div className="jo-3d-pulse" />
      <div className="jo-3d-shadow" />
      <div className="jo-3d-enter">
        <div ref={tiltRef} className="jo-3d-tilt">
          <div className="jo-3d-orbit jo-3d-orbit-a" />
          <div className="jo-3d-orbit jo-3d-orbit-b" />
          <div className="jo-3d-stack">
            {Array.from({ length: LAYERS - 1 }, (_, k) => LAYERS - 1 - k).map((i) => (
              <SideLayer key={i} depth={i / (LAYERS - 1)} z={-i * STEP} />
            ))}
            <div className="jo-3d-face" style={{ transform: 'translateZ(0.5px)' }}>
              <FaceSvg />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
