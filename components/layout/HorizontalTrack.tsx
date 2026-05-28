"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSlideStore } from "@/context/SlideContext";

const SLIDE_VW = 0.85;
const GAP = 24;

export function HorizontalTrack({ children }: { children: React.ReactNode }) {
  const { currentSlide } = useSlideStore();
  const [vw, setVw] = useState(1440);

  useEffect(() => {
    setVw(window.innerWidth);
    const update = () => setVw(window.innerWidth);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const slideWidth = vw * SLIDE_VW;
  const x = (vw - slideWidth) / 2 - currentSlide * (slideWidth + GAP);

  return (
    <div
      style={{
        width: "100vw",
        height: "100dvh",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <motion.div
        initial={false}
        style={{
          display: "flex",
          height: "100%",
          willChange: "transform",
          gap: GAP,
        }}
        animate={{ x }}
        transition={{
          type: "spring",
          stiffness: 320,
          damping: 40,
          mass: 0.85,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
