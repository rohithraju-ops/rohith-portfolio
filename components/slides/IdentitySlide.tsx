"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { YellowBlob } from "@/components/ui/YellowBlob";
import { ClipReveal } from "@/components/ui/ClipReveal";
import { SlideReveal } from "@/components/ui/SlideReveal";
import { ScrambleText } from "@/components/ui/ScrambleText";

const tags = [
  { label: "data science", rotate: "-1.5deg" },
  { label: "analytics", rotate: "1deg" },
  { label: "engineering", rotate: "-0.8deg" },
];

const nameStyle: React.CSSProperties = {
  fontFamily: "-apple-system, 'Helvetica Neue', 'Arial Black', Helvetica, sans-serif",
  fontSize: "clamp(72px, 11.5vw, 152px)",
  fontWeight: 900,
  letterSpacing: "-0.045em",
  lineHeight: 0.88,
  color: "var(--name-color)",
  userSelect: "none",
  display: "block",
};

export function IdentitySlide() {
  const [nameHovered, setNameHovered] = useState(false);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";
  const nameColor = isDark ? "#F0F0F0" : "#0A0A0A";
  const periodColor = "#FF4D00";

  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const mouseX = useSpring(rawX, { stiffness: 50, damping: 18 });
  const mouseY = useSpring(rawY, { stiffness: 50, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width);
    rawY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <div
      style={{
        position: "relative",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 40px 32px",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { rawX.set(0.5); rawY.set(0.5); }}
    >
      {/* Yellow blob — top-right, height:100% + aspect-ratio:1/1, clipped by card */}
      <YellowBlob nameHovered={nameHovered} mouseX={mouseX} mouseY={mouseY} />

      {/* Status row — top-left */}
      <SlideReveal delay={0.55} style={{ position: "absolute", top: 32, left: 36 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <motion.div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--green)",
              flexShrink: 0,
            }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          />
          <span
            style={{
              fontFamily: "var(--font-space), 'Space Grotesk', sans-serif",
              fontSize: 10,
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--muted)",
            }}
          >
            Now — Increasing RAM Prices
          </span>
        </div>
      </SlideReveal>

      {/* Hero name — each word is its own clip reveal */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        <div
          onMouseEnter={() => setNameHovered(true)}
          onMouseLeave={() => setNameHovered(false)}
          style={{ textAlign: "center" }}
        >
          <ClipReveal delay={0.05}>
            <span style={{ ...nameStyle, color: nameColor }}>ROHITH</span>
          </ClipReveal>
          <ClipReveal delay={0.15}>
            <span style={{ ...nameStyle, color: nameColor }}>RAJU<span style={{ color: periodColor }}>.</span></span>
          </ClipReveal>
        </div>

        {/* Tags */}
        <SlideReveal delay={0.4}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
            {tags.map(({ label, rotate }, i) => (
              <span key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {i > 0 && (
                  <span
                    style={{
                      fontFamily: "var(--font-space), 'Space Grotesk', sans-serif",
                      fontSize: 13,
                      color: "var(--muted)",
                      opacity: 0.4,
                      userSelect: "none",
                    }}
                  >
                    /
                  </span>
                )}
                <span
                  style={{
                    display: "inline-block",
                    background: "rgba(255, 255, 0, 0.18)",
                    border: "1px solid rgba(255, 255, 0, 0.45)",
                    borderRadius: 3,
                    padding: "3px 9px",
                    transform: `rotate(${rotate})`,
                  }}
                >
                  <ScrambleText
                    text={label}
                    delay={400 + i * 150}
                    duration={1400}
                    style={{
                      display: "inline-block",
                      fontFamily: "var(--font-space), 'Space Grotesk', sans-serif",
                      fontSize: 13,
                      fontWeight: 500,
                      letterSpacing: "0.02em",
                      color: "var(--text)",
                    }}
                  />
                </span>
              </span>
            ))}
          </div>
        </SlideReveal>
      </div>

      {/* Corner text — bottom-right */}
      <SlideReveal delay={0.5} style={{ position: "absolute", bottom: 24, right: 32 }}>
        <span
          style={{
            fontFamily: "var(--font-space), 'Space Grotesk', sans-serif",
            fontSize: 10,
            fontWeight: 400,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--muted)",
          }}
        >
          Tempe, AZ · ASU &apos;26
        </span>
      </SlideReveal>
    </div>
  );
}
