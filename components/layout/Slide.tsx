import React from "react";

interface SlideProps {
  index: number;
  label: string;
  children: React.ReactNode;
  cardStyle?: React.CSSProperties;
}

export function Slide({ index, label, children, cardStyle }: SlideProps) {
  return (
    <div
      id={`slide-${index}`}
      style={{
        flexShrink: 0,
        width: "85vw",
        height: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "52px clamp(20px, 3.5vw, 56px) 28px",
        position: "relative",
      }}
    >
      <div style={{ width: "100%", position: "relative" }}>
        {/* Card */}
        <div
          style={{
            width: "100%",
            height: "calc(100dvh - 80px)",
            borderRadius: 4,
            border: "1px solid var(--border)",
            overflow: "hidden",
            background: "var(--card)",
            position: "relative",
            ...cardStyle,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
