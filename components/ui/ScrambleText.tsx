"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

interface ScrambleTextProps {
  text: string;
  delay?: number;        // ms before scramble starts
  duration?: number;     // ms total scramble duration
  style?: React.CSSProperties;
}

export function ScrambleText({ text, delay = 0, duration = 800, style }: ScrambleTextProps) {
  const [display, setDisplay] = useState(() => text.split("").map(() => randomChar()).join(""));
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const frameRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isInView) {
      // Scramble back when out of view
      setDisplay(text.split("").map(() => randomChar()).join(""));
      return;
    }

    const startTime = performance.now() + delay;
    let raf: number;

    const step = (now: number) => {
      if (now < startTime) {
        raf = requestAnimationFrame(step);
        return;
      }

      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // How many characters are "locked in" from the left
      const locked = Math.floor(progress * text.length);

      const result = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          if (i < locked) return char;
          return randomChar();
        })
        .join("");

      setDisplay(result);

      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isInView, text, delay, duration]);

  return (
    <span ref={ref} style={style} suppressHydrationWarning>
      {display}
    </span>
  );
}
