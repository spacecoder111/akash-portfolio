"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  maxTilt?: number;
  glowColor?: string;
  id?: string;
}

export function TiltCard({
  children,
  className,
  innerClassName,
  maxTilt = 3.2,
  glowColor = "rgba(37, 99, 235, 0.12)",
  id,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glow, setGlow] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    setStyle({
      transform: `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(0)`,
    });
    setGlow({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setStyle({ transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)" });
    setGlow((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      id={id}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        ...style,
        transition: glow.active
          ? "transform 110ms ease-out, border-color 200ms ease, box-shadow 240ms ease"
          : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease, box-shadow 240ms ease",
        transformStyle: "preserve-3d",
      }}
      className={cn("bento-card bento-card-hover relative overflow-hidden", className)}
    >
      {/* Soft pointer-following specular sheen */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, ${glowColor}, transparent 60%)`,
        }}
        aria-hidden="true"
      />
      <div className={cn("relative z-10 h-full", innerClassName)}>{children}</div>
    </div>
  );
}
