"use client";

import * as React from "react";
import { usePointerCapability, usePrefersReducedMotion } from "@/hooks/use-capabilities";
import { splitText, animate } from "animejs";

export function AnimatedHeadline() {
  const containerRef = React.useRef<HTMLHeadingElement>(null);
  const line1Ref = React.useRef<HTMLSpanElement>(null);
  const line2Ref = React.useRef<HTMLSpanElement>(null);
  const { isMobile } = usePointerCapability();
  const prefersReducedMotion = usePrefersReducedMotion();

  React.useEffect(() => {
    if (prefersReducedMotion || !line1Ref.current || !line2Ref.current) return;

    const el1 = line1Ref.current;
    const el2 = line2Ref.current;
    const staggerDelay = isMobile ? 35 : 50;

    // Anime.js splitText for granular typography segmentation
    const splitter1 = splitText(el1, { words: true, chars: false, lines: false });
    const splitter2 = splitText(el2, { words: true, chars: false, lines: false });

    // Anime.js staggered entrance with spring-like cubic bezier
    const anim1 = animate(splitter1.words, {
      opacity: [0, 1],
      translateY: ["2rem", 0],
      rotateX: [-30, 0],
      duration: 700,
      delay: (_el: unknown, i = 0) => (i ?? 0) * staggerDelay,
      ease: "outExpo",
    });

    const anim2 = animate(splitter2.words, {
      opacity: [0, 1],
      translateY: ["2rem", 0],
      rotateX: [-30, 0],
      duration: 750,
      delay: (_el: unknown, i = 0) => 250 + (i ?? 0) * staggerDelay,
      ease: "outExpo",
    });

    return () => {
      anim1.pause();
      anim2.pause();
      splitter1.revert();
      splitter2.revert();
    };
  }, [isMobile, prefersReducedMotion]);

  return (
    <h1
      ref={containerRef}
      className="text-4xl sm:text-6xl xl:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.08] perspective-[1000px]"
    >
      <span ref={line1Ref} className="inline-block">
        Healthcare that listens.
      </span>{" "}
      <br />
      <span
        ref={line2Ref}
        className="inline-block text-brand-600 dark:text-brand-400"
      >
        Before you even arrive.
      </span>
    </h1>
  );
}
