"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function ScribbleUnderline({ maxWidth = 220 }: { maxWidth?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });

  return (
    <svg
      ref={ref}
      viewBox="0 0 220 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: `min(${maxWidth}px, 90%)`,
        height: Math.round(maxWidth * 12 / 220),
        display: "block",
        marginTop: 6,
      }}
    >
      <motion.path
        d="M2,8 C18,2 36,11 54,7 C72,3 90,10 108,6 C126,2 144,10 162,6 C180,2 198,10 218,7"
        stroke="var(--red)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={
          isInView
            ? { pathLength: 1, opacity: 1 }
            : { pathLength: 0, opacity: 0 }
        }
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
      />
    </svg>
  );
}
