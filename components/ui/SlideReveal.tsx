"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface SlideRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  fromX?: number;
  fromY?: number;
  fromScale?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function SlideReveal({
  children,
  delay = 0,
  duration = 0.5,
  fromX = 0,
  fromY = 16,
  fromScale = 1,
  className,
  style,
}: SlideRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, x: fromX, y: fromY, scale: fromScale }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0, scale: 1 }
          : { opacity: 0, x: fromX, y: fromY, scale: fromScale }
      }
      transition={{
        duration,
        delay,
        ease: [0.2, 0.8, 0.2, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
