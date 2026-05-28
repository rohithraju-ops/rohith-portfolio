"use client";

import { motion, useTransform, MotionValue } from "framer-motion";

const f = (n: number) => Math.round(n * 100) / 100;

// Evenly-spaced horizontal lines — the SVG displacement filter turns them into
// organic topographic contours with curves, convergences, and closed-loop peaks.
const LINE_Y = Array.from({ length: 24 }, (_, i) => f(-10 + i * 5.2));

interface YellowBlobProps {
  nameHovered: boolean;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

export function YellowBlob({ nameHovered, mouseX, mouseY }: YellowBlobProps) {
  const mx = useTransform(mouseX, [0, 1], [-5, 5]);
  const my = useTransform(mouseY, [0, 1], [-5, 5]);

  return (
    <motion.div
      style={{
        position: "absolute",
        right: 0,
        top: 0,
        height: "100%",
        aspectRatio: "1 / 1",
        borderRadius: "50%",
        background: "var(--yellow)",
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={
        nameHovered
          ? { scale: 1.06, opacity: 1, x: 18, y: -12 }
          : { scale: 1, opacity: 1, x: 0, y: 0 }
      }
      transition={
        nameHovered
          ? { type: "spring", stiffness: 140, damping: 22 }
          : { type: "spring", stiffness: 60, damping: 12, delay: 0.1 }
      }
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          {/* fractalNoise drives the displacement — creates terrain-like contours */}
          <filter id="topo" x="-50%" y="-50%" width="200%" height="200%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.013 0.010"
              numOctaves="5"
              seed="17"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="26"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        {/* Outer motion.g provides the mouse parallax.
            Inner static g holds the filter so the distorted result shifts as one piece. */}
        <motion.g style={{ x: mx, y: my }}>
          <g filter="url(#topo)">
            {LINE_Y.map((y, i) => (
              <line
                key={i}
                x1="-50" y1={y} x2="150" y2={y}
                stroke="rgba(0,0,0,0.11)"
                strokeWidth="0.4"
                strokeLinecap="round"
              />
            ))}
          </g>
        </motion.g>
      </svg>
    </motion.div>
  );
}
