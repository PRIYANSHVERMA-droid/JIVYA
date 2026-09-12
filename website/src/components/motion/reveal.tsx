"use client";

import * as React from "react";
import { usePointerCapability, usePrefersReducedMotion } from "@/hooks/use-capabilities";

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
  duration = 600,
  className = "",
  staggerChildren = false,
  staggerDelay = 100,
}: RevealProps) {
  // Content must remain readable even if an observer is unavailable or delayed.
  // Motion is progressive enhancement, never a prerequisite for visibility.
  const [isVisible, setIsVisible] = React.useState(true);
  const elementRef = React.useRef<HTMLDivElement>(null);
  const { isMobile } = usePointerCapability();
  const prefersReducedMotion = usePrefersReducedMotion();

  const mobileDuration = isMobile ? Math.round(duration * 0.7) : duration;
  const mobileTranslateY = isMobile ? 3 : 6; // 12px vs 24px

  React.useEffect(() => {
    // If reduced motion is preferred, show immediately
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    // Fast timer fallback so content is never blank if an observer is delayed.
    const fallbackTimer = setTimeout(() => {
      setIsVisible(true);
    }, 400 + delay);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "50px" }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [delay, prefersReducedMotion]);

  const getTransformClass = () => {
    if (isVisible) return "translate-x-0 translate-y-0";
    const isSmallY = mobileTranslateY === 3;
    switch (direction) {
      case "up":
        return isSmallY ? "translate-y-3" : "translate-y-6";
      case "down":
        return isSmallY ? "-translate-y-3" : "-translate-y-6";
      case "left":
        return "translate-x-6";
      case "right":
        return "-translate-x-6";
      default:
        return "";
    }
  };

  return (
    <div
      ref={elementRef}
      className={"transition-all ease-out " + getTransformClass() + " " + className}
      style={{
        transitionDuration: mobileDuration + "ms",
        transitionDelay: delay + "ms",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}
