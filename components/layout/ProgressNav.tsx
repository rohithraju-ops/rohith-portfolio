"use client";

import { motion } from "framer-motion";
import { useSlideStore } from "@/context/SlideContext";

const LABELS = [
  "Rohith Raju",
  "Manifesto",
  "Selected Work",
  "About",
  "Contact",
  "Field Notes",
];

export function ProgressNav() {
  const { currentSlide, goTo, totalSlides } = useSlideStore();

  return (
    <div
      style={{
        position: "fixed",
        top: 18,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        gap: 5,
      }}
    >
      {Array.from({ length: totalSlides }).map((_, i) => (
        <button
          key={i}
          onClick={() => goTo(i)}
          title={LABELS[i]}
          style={{
            background: "none",
            border: "none",
            padding: "6px 0",
            display: "flex",
            alignItems: "center",
          }}
        >
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            style={{
              height: 14,
              borderRadius: 2,
              background:
                currentSlide === i ? "var(--text)" : "rgba(128, 128, 128, 0.3)",
            }}
            animate={{
              width: currentSlide === i ? 26 : 3,
            }}
            initial={false}
          />
        </button>
      ))}
    </div>
  );
}
