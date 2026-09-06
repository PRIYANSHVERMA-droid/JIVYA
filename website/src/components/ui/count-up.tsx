"use client";

import * as React from "react";
import { useIsVisible, usePrefersReducedMotion } from "@/hooks/use-capabilities";

interface CountUpProps {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function CountUp({ end, prefix = "", suffix = "", duration = 1000, className = "" }: CountUpProps) {
  const { ref, isVisible } = useIsVisible({ threshold: 0.1 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [count, setCount] = React.useState(0);
  const hasAnimated = React.useRef(false);

  React.useEffect(() => {
    if (!isVisible || hasAnimated.current || prefersReducedMotion) {
      if (prefersReducedMotion) setCount(end);
      return;
    }

    hasAnimated.current = true;
    const startTime = performance.now();
    let rafId: number;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(Math.floor(easedProgress * end));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isVisible, end, duration, prefersReducedMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}
