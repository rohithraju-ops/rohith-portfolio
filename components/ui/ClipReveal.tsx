"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface ClipRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
  className?: string;
}

// Clip-mask text reveal — parent clips overflow, child rises from below boundary.
// Creates a sharp editorial "materialization" rather than a soft opacity fade.
export function ClipReveal({
  children,
  delay = 0,
  duration = 0.6,
  style,
  className,
}: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  return (
    <div
      ref={ref}
      style={{ overflow: "hidden", ...style }}
      className={className}
    >
      <motion.div
        initial={{ y: "110%" }}
        animate={isInView ? { y: "0%" } : { y: "110%" }}
        transition={{
          duration,
          delay,
          ease: [0.2, 0.8, 0.2, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
