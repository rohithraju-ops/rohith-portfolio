"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface HighlightRevealProps {
  children: string;
  delay?: number; // ms
}

export function HighlightReveal({ children, delay = 0 }: HighlightRevealProps) {
  // Attach ref to a block-level wrapper so IntersectionObserver fires reliably
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const d = delay / 1000;

  return (
    <span ref={ref} style={{ display: "inline" }}>
      <motion.strong
        style={{
          fontWeight: 600,
          color: "var(--text)",
          borderRadius: 2,
          padding: "0 2px",
          display: "inline",
        }}
        animate={
          isInView
            ? {
                backgroundColor: [
                  "rgba(255,255,0,0)",
                  "rgba(255,255,0,0.42)",
                  "rgba(255,255,0,0)",
                ],
                filter: ["blur(4px)", "blur(0px)", "blur(0px)"],
                opacity: [0.3, 1, 1],
              }
            : {
                backgroundColor: "rgba(255,255,0,0)",
                filter: "blur(0px)",
                opacity: 1,
              }
        }
        transition={{ delay: d, duration: 0.9, times: [0, 0.38, 1], ease: "easeOut" }}
      >
        {children}
      </motion.strong>
    </span>
  );
}
