"use client";

import * as React from "react";
import { usePointerCapability, usePrefersReducedMotion } from "@/hooks/use-capabilities";

import gsap from "gsap";

interface ThreeDCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

export function ThreeDCard({
  children,
  className = "",
  maxTilt = 12,
  glare = true,
}: ThreeDCardProps) {
  const { hasHover, hasFinePointer } = usePointerCapability();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDesktop = hasHover && hasFinePointer;

  const cardRef = React.useRef<HTMLDivElement>(null);
  const floatTweenRef = React.useRef<gsap.core.Tween | null>(null);
  const [rotateX, setRotateX] = React.useState(0);
  const [rotateY, setRotateY] = React.useState(0);
  const [glarePosition, setGlarePosition] = React.useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = React.useState(false);
  const [hasAnimated, setHasAnimated] = React.useState(false);

  // GSAP continuous gentle floating float physics when idle
  React.useEffect(() => {
    if (prefersReducedMotion || !cardRef.current) return;

    floatTweenRef.current = gsap.to(cardRef.current, {
      y: -8,
      duration: 3,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    return () => {
      floatTweenRef.current?.kill();
    };
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !isDesktop) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width;
    const yPct = mouseY / height;

    const rX = (yPct - 0.5) * -maxTilt * 2;
    const rY = (xPct - 0.5) * maxTilt * 2;

    setRotateX(rX);
    setRotateY(rY);
    setGlarePosition({
      x: xPct * 100,
      y: yPct * 100,
      opacity: 0.25,
    });
  };

  const handleMouseEnter = () => {
    if (isDesktop) {
      setIsHovered(true);
      floatTweenRef.current?.pause();
    }
  };

  const handleMouseLeave = () => {
    if (!isDesktop) return;
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setGlarePosition((p) => ({ ...p, opacity: 0 }));
    floatTweenRef.current?.play();
  };

  // Entrance animation for mobile (and desktop on first load)
  React.useEffect(() => {
    if (prefersReducedMotion) return;
    if (!isDesktop && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isDesktop, prefersReducedMotion, hasAnimated]);

  const transformStyle = isDesktop
    ? isHovered
      ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
      : "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    : hasAnimated
      ? "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
      : "rotateX(0deg) rotateY(0deg) scale3d(0.98, 0.98, 0.98)";

  const transitionStyle = isDesktop
    ? isHovered
      ? "transform 0.1s ease-out"
      : "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)"
    : prefersReducedMotion
      ? "none"
      : "transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)";

  return (
    <div
      style={{ perspective: "1000px" }}
      className="inline-block w-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: transformStyle,
          transformStyle: "preserve-3d",
          transition: transitionStyle,
        }}
        className={`relative ${className}`}
      >
        {children}

        {glare && isDesktop && (
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden transition-opacity duration-300"
            style={{
              opacity: glarePosition.opacity,
              background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 65%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}
