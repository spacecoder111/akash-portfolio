"use client";

import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "@/components/layout/ThemeProvider";

class CanvasBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

const LAYERS = [
  { name: "Auto-SRE", color: "#0d9488", darkColor: "#14b8a6", y: -0.58, size: 1.62 },
  { name: "JobConnect", color: "#059669", darkColor: "#10b981", y: -0.26, size: 1.44 },
  { name: "Twiggy Genie", color: "#ea580c", darkColor: "#f97316", y: 0.05, size: 1.26 },
  { name: "AURA RAG", color: "#2563eb", darkColor: "#3b82f6", y: 0.36, size: 1.08 },
];

function WebGLStack({
  isDark,
  hoveredLayer,
  setHoveredLayer,
}: {
  isDark: boolean;
  hoveredLayer: string | null;
  setHoveredLayer: (name: string | null) => void;
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    const t = state.clock.elapsedTime;
    ringRef.current.rotation.z = t * 0.35;
    ringRef.current.rotation.x = Math.PI / 2.25 + Math.sin(t * 0.5) * 0.1;
  });

  return (
    <group scale={0.96}>
      {LAYERS.map((l, idx) => {
        const isHovered = hoveredLayer === l.name;
        return (
          <RoundedBox
            key={l.name}
            args={[l.size, 0.2, l.size]}
            radius={0.045}
            position={[
              idx % 2 === 0 ? 0.04 : -0.05,
              l.y + (isHovered ? 0.08 : 0),
              idx % 2 === 0 ? 0.03 : -0.03,
            ]}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredLayer(l.name);
            }}
            onPointerOut={() => setHoveredLayer(null)}
          >
            <meshStandardMaterial
              color={isDark ? l.darkColor : l.color}
              roughness={0.24}
              metalness={0.25}
              emissive={isHovered ? l.darkColor : "#000000"}
              emissiveIntensity={isHovered ? 0.28 : 0}
            />
          </RoundedBox>
        );
      })}

      {/* Frosted glass top slab */}
      <RoundedBox args={[0.82, 0.16, 0.82]} radius={0.04} position={[0, 0.65, 0]}>
        <meshPhysicalMaterial
          color={isDark ? "#e2e8f0" : "#ffffff"}
          roughness={0.14}
          metalness={0.06}
          transmission={0.55}
          thickness={0.35}
          ior={1.45}
        />
      </RoundedBox>

      {/* Orbiting subtle halo */}
      <mesh ref={ringRef} position={[0, 0.02, 0]}>
        <torusGeometry args={[1.38, 0.018, 12, 64]} />
        <meshStandardMaterial
          color={isDark ? "#93c5fd" : "#2563eb"}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>
    </group>
  );
}

// Genuine interactive drag-to-rotate CSS 3D fallback so it works smoothly on ALL devices
function InteractiveCss3DStack({
  isDark,
  hoveredLayer,
  setHoveredLayer,
}: {
  isDark: boolean;
  hoveredLayer: string | null;
  setHoveredLayer: (name: string | null) => void;
}) {
  const [rot, setRot] = useState({ x: 56, z: -34 });
  const dragRef = useRef<{ active: boolean; sx: number; sy: number; rx: number; rz: number }>({
    active: false,
    sx: 0,
    sy: 0,
    rx: 56,
    rz: -34,
  });

  // Gentle idle spin when not dragging
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!dragRef.current.active) {
        setRot((prev) => ({ x: prev.x, z: prev.z + dt * 16 }));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      sx: e.clientX,
      sy: e.clientY,
      rx: rot.x,
      rz: rot.z,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.sx;
    const dy = e.clientY - dragRef.current.sy;
    setRot({
      x: Math.max(20, Math.min(78, dragRef.current.rx - dy * 0.35)),
      z: dragRef.current.rz + dx * 0.48,
    });
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const cssLayers = [
    { name: "Auto-SRE", color: isDark ? "#14b8a6" : "#0d9488", z: 0, size: 112 },
    { name: "JobConnect", color: isDark ? "#10b981" : "#059669", z: 22, size: 96 },
    { name: "Twiggy Genie", color: isDark ? "#f97316" : "#ea580c", z: 44, size: 80 },
    { name: "AURA RAG", color: isDark ? "#3b82f6" : "#2563eb", z: 66, size: 64 },
  ];

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="flex h-full w-full cursor-grab items-center justify-center touch-none select-none active:cursor-grabbing"
      style={{ perspective: "680px" }}
      aria-label="Interactive 3D project stack — drag to rotate"
    >
      <div
        className="relative h-28 w-28"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${rot.x}deg) rotateZ(${rot.z}deg)`,
          transition: dragRef.current.active ? "none" : "transform 60ms linear",
        }}
      >
        {cssLayers.map((l) => {
          const hovered = hoveredLayer === l.name;
          return (
            <div
              key={l.name}
              onPointerEnter={() => setHoveredLayer(l.name)}
              onPointerLeave={() => setHoveredLayer(null)}
              style={{
                width: `${l.size}px`,
                height: `${l.size}px`,
                marginLeft: `-${l.size / 2}px`,
                marginTop: `-${l.size / 2}px`,
                backgroundColor: l.color,
                transform: `translateZ(${l.z + (hovered ? 8 : 0)}px)`,
                boxShadow: hovered
                  ? `0 12px 26px ${l.color}88`
                  : "0 10px 18px rgba(0,0,0,0.22)",
                transition: "transform 180ms ease, box-shadow 180ms ease",
              }}
              className="absolute left-1/2 top-1/2 rounded-xl border border-white/25"
            />
          );
        })}
        {/* Frosted glass cap */}
        <div
          style={{
            width: "48px",
            height: "48px",
            marginLeft: "-24px",
            marginTop: "-24px",
            transform: "translateZ(88px)",
            background: isDark
              ? "rgba(255,255,255,0.28)"
              : "rgba(255,255,255,0.72)",
          }}
          className="absolute left-1/2 top-1/2 rounded-lg border border-white/60 shadow-sm backdrop-blur-sm"
        />
      </div>
    </div>
  );
}

export function StudioPrismCard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [canWebGL, setCanWebGL] = useState(false);
  const [hoveredLayer, setHoveredLayer] = useState<string | null>(null);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const ok = !!(
        window.WebGLRenderingContext &&
        (c.getContext("webgl2") || c.getContext("webgl"))
      );
      if (ok && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCanWebGL(true);
      }
    } catch {
      setCanWebGL(false);
    }
  }, []);

  return (
    <div className="bento-card relative flex h-[204px] flex-col justify-between overflow-hidden rounded-2xl p-4 sm:h-[218px]">
      {/* Subtle studio wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 80% 80% at 50% 48%, rgba(37,99,235,0.2), rgba(234,88,12,0.12) 48%, rgba(21,21,24,0.94) 85%)"
            : "radial-gradient(ellipse 80% 80% at 50% 48%, rgba(37,99,235,0.11), rgba(234,88,12,0.08) 48%, rgba(242,241,237,0.92) 85%)",
        }}
        aria-hidden="true"
      />

      {/* Full-card interactive 3D canvas layer */}
      <div className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing">
        {canWebGL ? (
          <CanvasBoundary
            fallback={
              <InteractiveCss3DStack
                isDark={isDark}
                hoveredLayer={hoveredLayer}
                setHoveredLayer={setHoveredLayer}
              />
            }
          >
            <Canvas
              dpr={[1, 2]}
              camera={{ position: [2.85, 1.8, 3.2], fov: 36 }}
              gl={{ antialias: true, alpha: true }}
            >
              <ambientLight intensity={isDark ? 0.65 : 0.92} />
              <directionalLight position={[5, 8, 5]} intensity={isDark ? 1.55 : 1.35} color="#ffffff" />
              <pointLight position={[-3, 1.5, 2]} intensity={isDark ? 2.2 : 1.1} color="#60a5fa" />
              <pointLight position={[3, -1, 1.5]} intensity={isDark ? 1.5 : 0.7} color="#fb923c" />
              <Environment resolution={128} frames={1}>
                <Lightformer form="rect" intensity={2} position={[0, 5, 4]} scale={[10, 4, 1]} color="#ffffff" />
                <Lightformer form="rect" intensity={1.4} position={[-5, 1, 2]} scale={[6, 4, 1]} color="#93c5fd" />
              </Environment>
              <Suspense fallback={null}>
                <WebGLStack
                  isDark={isDark}
                  hoveredLayer={hoveredLayer}
                  setHoveredLayer={setHoveredLayer}
                />
              </Suspense>
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableDamping
                dampingFactor={0.07}
                autoRotate
                autoRotateSpeed={1.6}
                rotateSpeed={0.9}
              />
            </Canvas>
          </CanvasBoundary>
        ) : (
          <InteractiveCss3DStack
            isDark={isDark}
            hoveredLayer={hoveredLayer}
            setHoveredLayer={setHoveredLayer}
          />
        )}
      </div>

      {/* Non-blocking corner labels so drag works across the entire card */}
      <div className="pointer-events-none relative z-20 flex items-center justify-between text-[11px] font-medium text-ink-secondary">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
          Vadodara, India
        </span>
        <span className="tabular-mono text-[10px] text-ink-muted">IST · UTC+5:30</span>
      </div>

      <div className="pointer-events-none relative z-20 flex items-center justify-between text-[11px] text-ink-muted">
        <span className="font-medium text-ink">
          {hoveredLayer ? `Layer: ${hoveredLayer}` : "Interactive 3D Stack"}
        </span>
        <span>Drag to spin 360°</span>
      </div>
    </div>
  );
}
