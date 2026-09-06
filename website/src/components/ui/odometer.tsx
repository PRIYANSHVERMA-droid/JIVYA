"use client";

import * as React from "react";
import { usePrefersReducedMotion } from "@/hooks/use-capabilities";

interface OdometerProps {
  value: number | string;
  className?: string;
  digitClassName?: string;
}

interface DigitItem {
  char: string;
  key: string | number;
  animating: boolean;
}

export function Odometer({ value, className = "", digitClassName = "" }: OdometerProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const valueStr = String(value);
  const [prevValue, setPrevValue] = React.useState(valueStr);
  const [digits, setDigits] = React.useState<DigitItem[]>(
    valueStr.split("").map((d, i) => ({ char: d, key: i, animating: false }))
  );

  React.useEffect(() => {
    const newStr = String(value);
    if (newStr === prevValue) return;

    if (prefersReducedMotion) {
      const newDigits: DigitItem[] = newStr.split("").map((d, i) => ({ char: d, key: `${i}-${Date.now()}`, animating: false }));
      setDigits(newDigits);
      setPrevValue(newStr);
      return;
    }

    // Animate each digit that changed
    const newDigits: DigitItem[] = newStr.split("").map((d, i) => {
      const prevDigit = prevValue[i];
      return { char: d, key: `${i}-${Date.now()}`, animating: prevDigit !== undefined && prevDigit !== d };
    });

    setDigits(newDigits);
    setPrevValue(newStr);

    // Reset animating state after animation completes
    const timer = setTimeout(() => {
      setDigits((curr) => curr.map((d) => ({ ...d, animating: false })));
    }, 400);

    return () => clearTimeout(timer);
  }, [value, prefersReducedMotion, prevValue]);

  return (
    <span className={`inline-flex ${className}`} style={{ fontFamily: "monospace", fontVariantNumeric: "tabular-nums" }}>
      {digits.map(({ char, key, animating }, i) => (
        <span
          key={key}
          className={`relative inline-block overflow-hidden ${digitClassName}`}
          style={{ minWidth: "1.25ch", textAlign: "center" }}
        >
          <span
            className="block transition-transform duration-300 ease-out"
            style={{
              transform: animating && !prefersReducedMotion ? "translateY(-100%)" : "translateY(0)",
            }}
          >
            {char}
          </span>
        </span>
      ))}
    </span>
  );
}
