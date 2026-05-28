"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { ClipReveal } from "@/components/ui/ClipReveal";
import { TechRain } from "@/components/ui/TechRain";

// Alternate lines are indented — creates visual rhythm (rauno.me offset technique)
const lines = [
  { text: "Builds models.", indent: false },
  { text: "Breaks models.", indent: true },
  { text: "Occasionally", indent: false },
  { text: "ships models.", indent: true },
];

export function ManifestoSlide() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        height: "100%",
        display: "flex",
        alignItems: "center",
        padding: "clamp(32px, 5vw, 72px) clamp(32px, 6vw, 80px) clamp(120px, 18vw, 200px)",
        overflow: "hidden",
      }}
    >
      <TechRain />
      <div style={{ position: "relative", zIndex: 1 }}>
        {lines.map(({ text, indent }, i) => (
          <ClipReveal
            key={text}
            delay={isInView ? i * 0.09 : 0}
            duration={0.65}
            style={{ paddingLeft: indent ? "clamp(24px, 3.5vw, 56px)" : 0 }}
          >
            <p
              style={{
                fontFamily:
                  "-apple-system, 'Helvetica Neue', 'Arial Black', Helvetica, sans-serif",
                fontSize: "clamp(40px, 6.2vw, 82px)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                lineHeight: 1.0,
                color: "#0A0A0A",
                whiteSpace: "nowrap",
              }}
            >
              {text.endsWith(".") ? (
                <>{text.slice(0, -1)}<span style={{ color: "var(--red)" }}>.</span></>
              ) : text}
            </p>
          </ClipReveal>
        ))}
      </div>
    </div>
  );
}
