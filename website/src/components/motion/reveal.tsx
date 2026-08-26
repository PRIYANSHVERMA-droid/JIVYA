"use client";

import * as React from "react";
import { animate, stagger } from "animejs";

interface RevealProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  delay?: number;
  duration?: number;
  className?: string;
  staggerChildren?: boolean;
  staggerDelay?: number;
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 750,
  className = "",
  staggerChildren = false,
  staggerDelay = 80,
}: RevealProps) {
  const elementRef = React.useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = React.useState(false);

  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const params: Record<string, any> = {
            opacity: [0, 1],
            duration,
            ease: "outCubic",
          };

          if (direction === "up") params.translateY = [25, 0];
          if (direction === "down") params.translateY = [-25, 0];
          if (direction === "left") params.translateX = [25, 0];
          if (direction === "right") params.translateX = [-25, 0];

          try {
            if (staggerChildren && elementRef.current) {
              animate(elementRef.current.children, {
                ...params,
                delay: stagger(staggerDelay, { start: delay }),
              });
            } else if (elementRef.current) {
              animate(elementRef.current, {
                ...params,
                delay,
              });
            }
          } catch (_) {
            if (elementRef.current) {
              elementRef.current.style.opacity = "1";
            }
          }

          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [direction, delay, duration, staggerChildren, staggerDelay, hasAnimated]);

  return (
    <div
      ref={elementRef}
      className={`opacity-0 transition-opacity duration-300 ${className}`}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </div>
  );
}

