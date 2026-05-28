"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useSlideStore } from "@/context/SlideContext";

export function ScrollHint() {
  const { hasNavigated } = useSlideStore();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (hasNavigated) setVisible(false);
  }, [hasNavigated]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 200,
            fontFamily: "var(--font-space), 'Space Grotesk', sans-serif",
            fontSize: 9,
            fontWeight: 500,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--muted)",
            pointerEvents: "none",
          }}
        >
          → scroll / arrow keys
        </motion.div>
      )}
    </AnimatePresence>
  );
}
