"use client";

import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      if (svgRef.current) {
        // translate so crosshair center (10,10) sits exactly at pointer
        svgRef.current.style.transform = `translate3d(${e.clientX - 10}px,${e.clientY - 10}px,0)`;
      }
    };

    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      setHovered(!!el.closest("a, button, [role='button'], input, select, textarea, label"));
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [visible]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 99999,
        pointerEvents: "none",
        width: 20,
        height: 20,
        opacity: visible ? 1 : 0,
        transition: "opacity 0.3s",
        // parked off-screen until first mousemove
        transform: "translate3d(-100px,-100px,0)",
        willChange: "transform",
      }}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <line
        x1="10" y1="2" x2="10" y2="18"
        stroke="var(--text)"
        strokeWidth={hovered ? 2 : 1.5}
        strokeLinecap="round"
        style={{ transition: "stroke-width 0.12s ease" }}
      />
      <line
        x1="2" y1="10" x2="18" y2="10"
        stroke="var(--text)"
        strokeWidth={hovered ? 2 : 1.5}
        strokeLinecap="round"
        style={{ transition: "stroke-width 0.12s ease" }}
      />
    </svg>
  );
}
