"use client";

import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function DarkModeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      style={{
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 200,
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: 100,
        padding: "5px 10px",
        fontFamily: "var(--font-space), 'Space Grotesk', sans-serif",
        fontSize: 9,
        fontWeight: 500,
        letterSpacing: "0.1em",
        color: "var(--text)",
        minWidth: 48,
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={isDark ? "light" : "dark"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          style={{ display: "block" }}
        >
          {isDark ? "LIGHT" : "DARK"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
