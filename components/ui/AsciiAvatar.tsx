"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const LINES = [
  "        _..._        ",
  "      .~(|||)~.      ",
  "     ((//'~`\\))     ",
  "     (! -   - !)     ",
  "     (. O   O .)     ",
  "      |   W   |      ",
  "      !  ·-·  !      ",
  "       !.\\¡/.!       ",
  "      /`-. .-'\\      ",
  " _.-~'\\_/\\ /\\_/`~-._ ",
  "'         V         `",
];

export function AsciiAvatar() {
  const ref = useRef<HTMLPreElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.4 });
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setRevealed(0);
      return;
    }
    let i = 0;
    const tick = setInterval(() => {
      i += 1;
      setRevealed(i);
      if (i >= LINES.length) clearInterval(tick);
    }, 75);
    return () => clearInterval(tick);
  }, [isInView]);

  return (
    <pre
      ref={ref}
      style={{
        fontFamily: "var(--font-jetbrains), monospace",
        fontSize: "clamp(12px, 1.8vw, 24px)",
        lineHeight: 1.3,
        color: "var(--text)",
        margin: 0,
        userSelect: "none",
        pointerEvents: "none",
      }}
    >
      {LINES.map((line, i) => (
        <span
          key={i}
          style={{
            display: "block",
            opacity: i < revealed ? 1 : 0,
            transition: "opacity 0.12s ease",
          }}
        >
          {line}
        </span>
      ))}
    </pre>
  );
}
