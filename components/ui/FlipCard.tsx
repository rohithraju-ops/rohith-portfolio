"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Project } from "@/components/data/projects";

function renderSummary(text: string) {
  return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
    i % 2 === 1
      ? <strong key={i} style={{ color: "var(--text)", fontWeight: 600 }}>{part}</strong>
      : part
  );
}

const monoStyle = (size = 9): React.CSSProperties => ({
  fontFamily: "var(--font-jetbrains), monospace",
  fontSize: size,
  fontWeight: 400,
  textTransform: "uppercase" as const,
  letterSpacing: "0.08em",
  color: "var(--muted)",
});

const displayStyle: React.CSSProperties = {
  fontFamily: "-apple-system, 'Helvetica Neue', 'Arial Black', Helvetica, sans-serif",
  fontWeight: 900,
  letterSpacing: "-0.04em",
  lineHeight: 0.92,
  color: "var(--text)",
};

export function FlipCard({ project }: { project: Project }) {
  const [flipped, setFlipped] = useState(false);
  const words = project.codename.split(" ");

  return (
    <div
      style={{ perspective: "1000px", height: "100%", cursor: "pointer" }}
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
        }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        whileTap={{ scale: 0.975 }}
      >
        {/* ── FRONT ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 3,
            overflow: "hidden",
            padding: "clamp(14px, 1.5vw, 20px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* top: date */}
          <span style={monoStyle()}>{project.date}</span>

          {/* center: codename */}
          <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "center" }}>
            {/* ghost metric watermark */}
            <span
              aria-hidden
              style={{
                position: "absolute",
                right: -8,
                bottom: -12,
                ...displayStyle,
                fontSize: "clamp(56px, 7.5vw, 96px)",
                color: "var(--text)",
                opacity: 0.06,
                userSelect: "none",
                pointerEvents: "none",
                lineHeight: 1,
              }}
            >
              {project.metric}
            </span>

            <div>
              {words.map((word, i) => (
                <p
                  key={word}
                  style={{
                    ...displayStyle,
                    fontSize: "clamp(28px, 4vw, 52px)",
                    margin: 0,
                  }}
                >
                  {word}{i === words.length - 1 ? "." : ""}
                </p>
              ))}
            </div>
          </div>

          {/* bottom: flip hint */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <span style={monoStyle(8)}>reveal ↺</span>
          </div>
        </div>

        {/* ── BACK ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 3,
            padding: "clamp(14px, 1.5vw, 20px)",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {/* date + metric */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <span style={monoStyle()}>{project.date}</span>
            <span
              style={{
                ...displayStyle,
                fontSize: "clamp(18px, 2vw, 26px)",
                letterSpacing: "-0.03em",
                lineHeight: 1,
              }}
            >
              {project.metric}
            </span>
          </div>

          {/* title */}
          <h3
            style={{
              ...displayStyle,
              fontSize: "clamp(13px, 1.4vw, 17px)",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            {project.title}
          </h3>

          {/* chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {project.chips.map((chip) => (
              <span
                key={chip}
                style={{
                  ...monoStyle(8),
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 2,
                  padding: "2px 6px",
                }}
              >
                {chip}
              </span>
            ))}
          </div>

          {/* summary */}
          <p
            style={{
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "clamp(10px, 0.9vw, 12px)",
              fontWeight: 400,
              color: "var(--muted)",
              lineHeight: 1.55,
              flex: 1,
              overflowY: "auto",
              margin: 0,
            }}
          >
            {renderSummary(project.summary)}
          </p>

          {/* links */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            {project.repoPrivate ? (
              <span style={monoStyle()}>Repo private</span>
            ) : (
              project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    fontFamily: "var(--font-jetbrains), monospace",
                    fontSize: 9,
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--text)",
                    textDecoration: "underline",
                    textDecorationColor: "var(--border)",
                    textUnderlineOffset: 3,
                  }}
                >
                  {link.label}
                </a>
              ))
            )}

            {/* back hint */}
            <span style={{ ...monoStyle(8), marginLeft: "auto" }}>← back</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
