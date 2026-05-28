"use client";

import { projects } from "@/components/data/projects";
import { SlideReveal } from "@/components/ui/SlideReveal";
import { ScribbleUnderline } from "@/components/ui/ScribbleUnderline";
import { FlipCard } from "@/components/ui/FlipCard";

const staggerDelays = [0.08, 0.13, 0.18, 0.23];

export function WorkSlide() {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "clamp(24px, 3vw, 40px) clamp(24px, 3.5vw, 48px)",
        gap: 20,
      }}
    >
      {/* Header */}
      <SlideReveal delay={0.05}>
        <div>
          <h2
            style={{
              fontFamily:
                "-apple-system, 'Helvetica Neue', 'Arial Black', Helvetica, sans-serif",
              fontSize: "clamp(22px, 3vw, 38px)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              color: "var(--text)",
              lineHeight: 1,
            }}
          >
            Selected work
          </h2>
          <ScribbleUnderline />
        </div>
      </SlideReveal>

      {/* 2×2 flip card grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          gap: 14,
          flex: 1,
          minHeight: 0,
        }}
      >
        {projects.map((project, i) => (
          <SlideReveal key={project.id} delay={staggerDelays[i]} style={{ height: "100%", minHeight: 0 }}>
            <FlipCard project={project} />
          </SlideReveal>
        ))}
      </div>
    </div>
  );
}
