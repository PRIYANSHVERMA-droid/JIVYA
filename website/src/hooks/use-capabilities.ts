"use client";

import * as React from "react";

export function usePointerCapability() {
  const [capability, setCapability] = React.useState({
    hasHover: false,
    hasFinePointer: false,
    isMobile: true,
  });

  React.useEffect(() => {
    const update = () => {
      const hasHover = window.matchMedia("(hover: hover)").matches;
      const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
      const isMobile = window.innerWidth < 768 || !(hasHover && hasFinePointer);
      setCapability({ hasHover, hasFinePointer, isMobile });
    };

    update();

    const mqHover = window.matchMedia("(hover: hover)");
    const mqPointer = window.matchMedia("(pointer: fine)");

    mqHover.addEventListener("change", update);
    mqPointer.addEventListener("change", update);
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);

    return () => {
      mqHover.removeEventListener("change", update);
      mqPointer.removeEventListener("change", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return capability;
}

export function usePrefersReducedMotion() {
  const [prefersReduced, setPrefersReduced] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return prefersReduced;
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);

  return matches;
}

export function useIsVisible(options?: IntersectionObserverInit) {
  const [isVisible, setIsVisible] = React.useState(false);
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "50px", ...options }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [options?.threshold, options?.rootMargin]);

  return { ref, isVisible };
}

export function useBodyScrollLock() {
  const lockRef = React.useRef(0);

  const lock = React.useCallback(() => {
    if (lockRef.current === 0) {
      document.body.style.overflow = "hidden";
      const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
      if (scrollBarWidth > 0) {
        document.body.style.paddingRight = `${scrollBarWidth}px`;
      }
    }
    lockRef.current++;
  }, []);

  const unlock = React.useCallback(() => {
    if (lockRef.current > 0) {
      lockRef.current--;
      if (lockRef.current === 0) {
        document.body.style.overflow = "";
        document.body.style.paddingRight = "";
      }
    }
  }, []);

  React.useEffect(() => {
    return () => {
      if (lockRef.current > 0) {
        document.body.style.overflow = "";
        document.body.style.paddingRight = "";
      }
    };
  }, []);

  return { lock, unlock };
}
