"use client";

import { SlideReveal } from "@/components/ui/SlideReveal";

export function FieldNotesSlide() {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 40,
      }}
    >
      <SlideReveal delay={0.05}>
        <h2
          style={{
            fontFamily: "var(--font-homemade), cursive",
            fontSize: "clamp(30px, 4.5vw, 58px)",
            color: "var(--red)",
            lineHeight: 1.3,
          }}
        >
          Rohith&apos;s
          <br />
          field notes
        </h2>
      </SlideReveal>

      <SlideReveal delay={0.12}>
        <span
          style={{
            fontFamily: "var(--font-jetbrains), monospace",
            fontSize: 11,
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--muted)",
          }}
        >
          soon —
        </span>
      </SlideReveal>
    </div>
  );
}
